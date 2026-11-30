import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactSchema,
  escapeHtml,
  inquirySchema,
  isHoneypotTriggered,
  SlidingWindowLimiter
} from './inquirySchema';

test('inquirySchema accepts a complete valid architectural inquiry', () => {
  const result = inquirySchema.safeParse({
    fullName: 'Elena Rostova',
    email: 'elena@example.com',
    phone: '+39 02 5550 1928',
    projectType: 'Penthouse',
    location: 'Milan, Italy',
    approximateArea: '480 sq m',
    estimatedBudget: '$750K – $1.5M',
    preferredStyle: 'Warm Minimalism',
    projectDescription: 'Full gut architectural interior renovation of a top-floor residence overlooking Brera.',
    website: ''
  });
  assert.equal(result.success, true);
});

test('inquirySchema rejects invalid email and short description', () => {
  const result = inquirySchema.safeParse({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    projectType: 'Penthouse',
    location: 'M',
    approximateArea: '',
    estimatedBudget: '$750K – $1.5M',
    preferredStyle: 'Warm Minimalism',
    projectDescription: 'Too short'
  });
  assert.equal(result.success, false);
});

test('contactSchema validates direct studio contact messages', () => {
  const ok = contactSchema.safeParse({
    name: 'Marco Bellini',
    email: 'marco@example.com',
    subject: 'Press & Archive Request',
    message: 'Requesting architectural press plates for Villa Solenne.'
  });
  assert.equal(ok.success, true);

  const bad = contactSchema.safeParse({
    name: 'M',
    email: 'bad',
    subject: 'Hi',
    message: 'Short'
  });
  assert.equal(bad.success, false);
});

test('escapeHtml neutralizes HTML injection characters', () => {
  assert.equal(escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
});

test('honeypot detection flags populated hidden website field', () => {
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered('   '), false);
  assert.equal(isHoneypotTriggered('https://spam.example'), true);
});

test('SlidingWindowLimiter blocks requests exceeding window threshold', () => {
  const limiter = new SlidingWindowLimiter(2, 1000);
  assert.equal(limiter.allow('127.0.0.1', 100), true);
  assert.equal(limiter.allow('127.0.0.1', 200), true);
  assert.equal(limiter.allow('127.0.0.1', 300), false);
  assert.equal(limiter.allow('127.0.0.1', 1200), true);
});
