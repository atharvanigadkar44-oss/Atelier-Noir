import { z } from 'zod';

export const PROJECT_TYPES = [
  'Private Residence',
  'Penthouse',
  'Villa / Estate',
  'Hospitality & Cultural',
  'Commercial Atelier',
  'Architectural Visualization'
] as const;

export const BUDGET_RANGES = [
  '$150K – $350K',
  '$350K – $750K',
  '$750K – $1.5M',
  '$1.5M+'
] as const;

export const DESIGN_STYLES = [
  'Warm Minimalism',
  'Italian Architectural',
  'Monolithic Stone & Timber',
  'Quiet Contemporary'
] as const;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a valid telephone number.')
    .max(40)
    .regex(/^[+\d\s().-]+$/, 'Phone number may only contain digits, spaces, +, (), ., or -.'),
  projectType: z.enum(PROJECT_TYPES, { message: 'Please select a project type.' }),
  location: z.string().trim().min(2, 'Please enter the project city or region.').max(120),
  approximateArea: z.string().trim().min(2, 'Please provide an approximate area (e.g. 420 sq m / 4,500 sq ft).').max(60),
  estimatedBudget: z.enum(BUDGET_RANGES, { message: 'Please select an estimated investment range.' }),
  preferredStyle: z.enum(DESIGN_STYLES, { message: 'Please select a preferred design direction.' }),
  projectDescription: z
    .string()
    .trim()
    .min(20, 'Please share a brief overview of your space and timeline (at least 20 characters).')
    .max(3000),
  website: z.string().max(200).optional().default('')
});

export type InquiryPayload = z.infer<typeof inquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(160),
  message: z.string().trim().min(15, 'Please write a short message (at least 15 characters).').max(2000),
  website: z.string().max(200).optional().default('')
});

export type ContactPayload = z.infer<typeof contactSchema>;

export const INQUIRY_STEP_FIELDS: (keyof InquiryPayload)[][] = [
  ['fullName', 'email', 'phone'],
  ['projectType', 'location', 'approximateArea'],
  ['estimatedBudget', 'preferredStyle', 'projectDescription']
];

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function isHoneypotTriggered(websiteValue?: string): boolean {
  return Boolean(websiteValue && websiteValue.trim().length > 0);
}

export class SlidingWindowLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number
  ) {}

  allow(key: string, now = Date.now()): boolean {
    const windowStart = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter(ts => ts > windowStart);
    if (recent.length >= this.maxRequests) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    return true;
  }
}
