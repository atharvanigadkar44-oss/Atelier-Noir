import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  contactSchema,
  escapeHtml,
  inquirySchema,
  isHoneypotTriggered,
  SlidingWindowLimiter
} from './src/lib/inquirySchema';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Rate limit: max 6 submissions per IP per 10 minutes
const inquiryLimiter = new SlidingWindowLimiter(6, 10 * 60 * 1000);

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

async function sendViaResend(params: {
  subject: string;
  replyTo: string;
  html: string;
  text: string;
}): Promise<{ ok: true; id: string } | { ok: false; status: number; code: string; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim() || 'ATELIER NOIR <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return {
      ok: false,
      status: 503,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Inquiry delivery is not configured yet (RESEND_API_KEY or INQUIRY_TO_EMAIL is missing on the server). Please contact studio@ateliernoir.example directly.'
    };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: params.replyTo,
        subject: params.subject,
        html: params.html,
        text: params.text
      })
    });

    const data = (await response.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        code: 'EMAIL_PROVIDER_ERROR',
        error: data?.message || 'Unable to deliver inquiry through the email provider right now.'
      };
    }

    return { ok: true, id: data.id || 'queued' };
  } catch {
    return {
      ok: false,
      status: 502,
      code: 'EMAIL_NETWORK_ERROR',
      error: 'Network error while contacting the email delivery service.'
    };
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /dev/',
        'Disallow: /api/',
        `Sitemap: ${(process.env.APP_URL || '').replace(/\/$/, '')}/sitemap.xml`
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const routes = [
      '/',
      '/projects',
      '/projects/the-aurelia-residence',
      '/projects/villa-solenne',
      '/projects/the-obsidian-penthouse',
      '/projects/casa-verde',
      '/projects/the-ivory-residence',
      '/projects/the-monolith-estate',
      '/experience',
      '/studio',
      '/inquire',
      '/journal/the-beauty-of-timeless-materials',
      '/journal/the-language-of-minimalist-architecture',
      '/journal/designing-spaces-that-feel-like-home'
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map(route => `  <url><loc>${escapeHtml(origin + route)}</loc></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.post('/api/inquiry', async (req, res) => {
    const ip = getClientIp(req);
    if (!inquiryLimiter.allow(`inquiry:${ip}`)) {
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many submissions in a short period. Please wait a few minutes before trying again.'
      });
    }

    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check the highlighted fields.',
        fieldErrors: parsed.error.flatten().fieldErrors
      });
    }

    const data = parsed.data;
    if (isHoneypotTriggered(data.website)) {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_SUBMISSION',
        error: 'Submission rejected.'
      });
    }

    const html = `
      <div style="font-family: Georgia, serif; color: #211F1C; max-width: 640px;">
        <h2 style="font-weight: 400; border-bottom: 1px solid #D2C4B2; padding-bottom: 12px;">
          ATELIER NOIR — New Commission Inquiry
        </h2>
        <p><strong>Client:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(data.projectType)}</p>
        <p><strong>Location:</strong> ${escapeHtml(data.location)}</p>
        <p><strong>Approximate Area:</strong> ${escapeHtml(data.approximateArea)}</p>
        <p><strong>Estimated Budget:</strong> ${escapeHtml(data.estimatedBudget)}</p>
        <p><strong>Preferred Style:</strong> ${escapeHtml(data.preferredStyle)}</p>
        <hr style="border: none; border-top: 1px solid #D2C4B2; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(data.projectDescription)}</p>
      </div>
    `;

    const text = [
      'ATELIER NOIR — New Commission Inquiry',
      `Client: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Project Type: ${data.projectType}`,
      `Location: ${data.location}`,
      `Approximate Area: ${data.approximateArea}`,
      `Estimated Budget: ${data.estimatedBudget}`,
      `Preferred Style: ${data.preferredStyle}`,
      '',
      data.projectDescription
    ].join('\n');

    const sent = await sendViaResend({
      subject: `ATELIER NOIR Commission Inquiry — ${data.fullName} (${data.projectType})`,
      replyTo: data.email,
      html,
      text
    });

    if (!sent.ok) {
      return res.status(sent.status).json(sent);
    }

    return res.status(200).json({ ok: true, id: sent.id });
  });

  app.post('/api/contact', async (req, res) => {
    const ip = getClientIp(req);
    if (!inquiryLimiter.allow(`contact:${ip}`)) {
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many messages in a short period. Please try again shortly.'
      });
    }

    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check all contact fields.',
        fieldErrors: parsed.error.flatten().fieldErrors
      });
    }

    const data = parsed.data;
    if (isHoneypotTriggered(data.website)) {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_SUBMISSION',
        error: 'Submission rejected.'
      });
    }

    const html = `
      <div style="font-family: Georgia, serif; color: #211F1C; max-width: 640px;">
        <h2 style="font-weight: 400; border-bottom: 1px solid #D2C4B2; padding-bottom: 12px;">
          ATELIER NOIR — Studio Message
        </h2>
        <p><strong>From:</strong> ${escapeHtml(data.name)} (${escapeHtml(data.email)})</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <hr style="border: none; border-top: 1px solid #D2C4B2; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `;

    const sent = await sendViaResend({
      subject: `ATELIER NOIR Studio Note — ${data.subject}`,
      replyTo: data.email,
      html,
      text: `${data.name} (${data.email})\nSubject: ${data.subject}\n\n${data.message}`
    });

    if (!sent.ok) {
      return res.status(sent.status).json(sent);
    }

    return res.status(200).json({ ok: true, id: sent.id });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ATELIER NOIR server running on http://localhost:${PORT}`);
  });
}

startServer();
