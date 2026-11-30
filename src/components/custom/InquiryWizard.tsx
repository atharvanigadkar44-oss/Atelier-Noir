/* CUSTOM — not React Bits */
import { useEffect, useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BUDGET_RANGES,
  DESIGN_STYLES,
  INQUIRY_STEP_FIELDS,
  PROJECT_TYPES,
  contactSchema,
  inquirySchema,
  type ContactPayload,
  type InquiryPayload
} from '../../lib/inquirySchema';

const STORAGE_KEY = 'atelier_noir_inquiry_draft_v1';

interface InquiryWizardProps {
  defaultProjectType?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; id: string }
  | { status: 'error'; message: string };

function isValidProjectType(val?: string): val is InquiryPayload['projectType'] {
  return Boolean(val && (PROJECT_TYPES as readonly string[]).includes(val));
}

export function InquiryWizard({ defaultProjectType, onSuccess, compact = false }: InquiryWizardProps) {
  const formId = useId();
  const [step, setStep] = useState(0);
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  const initialDefaults: Partial<InquiryPayload> = (() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Partial<InquiryPayload>) : {};
    } catch {
      return {};
    }
  })();

  const resolvedProjectType: InquiryPayload['projectType'] = isValidProjectType(defaultProjectType)
    ? defaultProjectType
    : isValidProjectType(initialDefaults.projectType)
      ? initialDefaults.projectType
      : 'Private Residence';

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setError,
    formState: { errors }
  } = useForm<InquiryPayload>({
    resolver: zodResolver(inquirySchema) as never,
    mode: 'onBlur',
    defaultValues: {
      fullName: initialDefaults.fullName ?? '',
      email: initialDefaults.email ?? '',
      phone: initialDefaults.phone ?? '',
      projectType: resolvedProjectType,
      location: initialDefaults.location ?? '',
      approximateArea: initialDefaults.approximateArea ?? '',
      estimatedBudget: initialDefaults.estimatedBudget ?? '$350K – $750K',
      preferredStyle: initialDefaults.preferredStyle ?? 'Warm Minimalism',
      projectDescription: initialDefaults.projectDescription ?? '',
      website: ''
    }
  });

  const watched = watch();
  useEffect(() => {
    try {
      const { website: _honeypot, ...safeDraft } = watched;
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safeDraft));
    } catch {
      // Ignore storage quota errors
    }
  }, [watched]);

  const stepLabels = ['01 Client Details', '02 Spatial Scope', '03 Direction & Brief'];

  const handleNextStep = async () => {
    const fieldsToCheck = INQUIRY_STEP_FIELDS[step] ?? [];
    const valid = await trigger(fieldsToCheck);
    if (valid) {
      setSubmission({ status: 'idle' });
      setStep(prev => Math.min(2, prev + 1));
    }
  };

  const onSubmit = async (values: InquiryPayload) => {
    setSubmission({ status: 'submitting' });
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) {
          for (const [key, messages] of Object.entries(json.fieldErrors)) {
            if (messages?.[0]) {
              setError(key as keyof InquiryPayload, { message: messages[0] });
            }
          }
        }
        setSubmission({
          status: 'error',
          message:
            json.error ||
            'Unable to send inquiry right now. Please review your details or email studio@ateliernoir.example.'
        });
        return;
      }

      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      setSubmission({ status: 'success', id: json.id ?? 'received' });
      onSuccess?.();
    } catch {
      setSubmission({
        status: 'error',
        message: 'Network interruption while reaching the studio server. Your draft remains saved.'
      });
    }
  };

  if (submission.status === 'success') {
    return (
      <div
        role="status"
        className="border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-8 text-[var(--color-charcoal)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze)]" aria-hidden="true" />
          <div className="space-y-3">
            <span className="atelier-label block text-[var(--color-mushroom)]">Inquiry Dispatched</span>
            <h3 className="font-display text-3xl font-light">Thank you. Your commission brief is with our directors.</h3>
            <p className="text-sm text-[var(--color-mushroom)]">
              Reference ID: <span className="font-medium text-[var(--color-charcoal)]">{submission.id}</span>. Our Milan and London partners review every architectural dossier within two business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setSubmission({ status: 'idle' });
              }}
              className="atelier-label mt-2 inline-flex min-h-[44px] cursor-pointer items-center border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)]"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentStepErrors = INQUIRY_STEP_FIELDS[step]
    .map(field => errors[field]?.message)
    .filter((msg): msg is string => Boolean(msg));

  const inputBase =
    'mt-2 w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-mushroom)]/70 transition-colors focus:border-[var(--color-charcoal)] focus:outline-none';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={compact ? 'space-y-6' : 'space-y-8'}>
      {/* Step indicator */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {stepLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (idx < step) setStep(idx);
              }}
              disabled={idx > step}
              className={`atelier-label cursor-pointer text-left transition-colors disabled:cursor-default ${
                idx === step
                  ? 'text-[var(--color-charcoal)]'
                  : idx < step
                    ? 'text-[var(--color-bronze)] hover:text-[var(--color-charcoal)]'
                    : 'text-[var(--color-mushroom)]/60'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="h-[2px] w-full bg-[var(--border-hairline)]">
          <div
            className="h-full bg-[var(--color-charcoal)] transition-all duration-300"
            style={{ width: `${((step + 1) / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Hidden honeypot for spam bots */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {currentStepErrors.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[var(--color-bronze)]/50 bg-[var(--color-ivory-soft)] px-4 py-3 text-xs text-[var(--color-charcoal)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze)]" aria-hidden="true" />
          <span>{currentStepErrors[0]}</span>
        </div>
      )}

      {/* Step 0: Client Contact */}
      {step === 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor={`${formId}-fullName`} className="atelier-label block text-[var(--color-mushroom)]">
              Full Name *
            </label>
            <input
              id={`${formId}-fullName`}
              type="text"
              autoComplete="name"
              placeholder="e.g. Elena Rossi"
              className={inputBase}
              {...register('fullName')}
            />
            {errors.fullName && <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor={`${formId}-email`} className="atelier-label block text-[var(--color-mushroom)]">
              Email Address *
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              placeholder="name@domain.com"
              className={inputBase}
              {...register('email')}
            />
            {errors.email && <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor={`${formId}-phone`} className="atelier-label block text-[var(--color-mushroom)]">
              Telephone *
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              autoComplete="tel"
              placeholder="+44 20 7946 0192"
              className={inputBase}
              {...register('phone')}
            />
            {errors.phone && <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.phone.message}</p>}
          </div>
        </div>
      )}

      {/* Step 1: Project Coordinates */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <span className="atelier-label block text-[var(--color-mushroom)]">Commission Typology *</span>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {PROJECT_TYPES.map(type => (
                <label
                  key={type}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between border px-4 py-2.5 text-sm transition-colors ${
                    watched.projectType === type
                      ? 'border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-[var(--color-ivory)]'
                      : 'border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] text-[var(--color-charcoal)] hover:border-[var(--color-taupe)]'
                  }`}
                >
                  <span>{type}</span>
                  <input type="radio" value={type} className="sr-only" {...register('projectType')} />
                </label>
              ))}
            </div>
            {errors.projectType && (
              <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.projectType.message}</p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${formId}-location`} className="atelier-label block text-[var(--color-mushroom)]">
                Location / City *
              </label>
              <input
                id={`${formId}-location`}
                type="text"
                placeholder="e.g. Milan, London, Lake Como"
                className={inputBase}
                {...register('location')}
              />
              {errors.location && <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.location.message}</p>}
            </div>

            <div>
              <label htmlFor={`${formId}-area`} className="atelier-label block text-[var(--color-mushroom)]">
                Approximate Area *
              </label>
              <input
                id={`${formId}-area`}
                type="text"
                placeholder="e.g. 520 sq m / 5,600 sq ft"
                className={inputBase}
                {...register('approximateArea')}
              />
              {errors.approximateArea && (
                <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.approximateArea.message}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Budget, Direction & Vision */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <span className="atelier-label block text-[var(--color-mushroom)]">Estimated Investment Range *</span>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {BUDGET_RANGES.map(range => (
                <label
                  key={range}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between border px-4 py-2.5 text-sm transition-colors ${
                    watched.estimatedBudget === range
                      ? 'border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-[var(--color-ivory)]'
                      : 'border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] text-[var(--color-charcoal)] hover:border-[var(--color-taupe)]'
                  }`}
                >
                  <span>{range}</span>
                  <input type="radio" value={range} className="sr-only" {...register('estimatedBudget')} />
                </label>
              ))}
            </div>
            {errors.estimatedBudget && (
              <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.estimatedBudget.message}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-style`} className="atelier-label block text-[var(--color-mushroom)]">
              Architectural Direction *
            </label>
            <select id={`${formId}-style`} className={inputBase} {...register('preferredStyle')}>
              {DESIGN_STYLES.map(style => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
            {errors.preferredStyle && (
              <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.preferredStyle.message}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-desc`} className="atelier-label block text-[var(--color-mushroom)]">
              Project Vision & Target Timeline *
            </label>
            <textarea
              id={`${formId}-desc`}
              rows={4}
              placeholder="Share the architectural context, key rooms, desired atmosphere, and target schedule..."
              className={inputBase}
              {...register('projectDescription')}
            />
            {errors.projectDescription && (
              <p className="mt-1.5 text-xs text-[var(--color-bronze)]">{errors.projectDescription.message}</p>
            )}
          </div>
        </div>
      )}

      {submission.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[var(--color-bronze)] bg-[rgba(142,110,78,0.1)] px-4 py-3 text-sm text-[var(--color-charcoal)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze)]" aria-hidden="true" />
          <span>{submission.message}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep(prev => Math.max(0, prev - 1))}
            className="atelier-label inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[var(--color-mushroom)] hover:text-[var(--color-charcoal)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous Step
          </button>
        ) : (
          <span className="text-xs text-[var(--color-mushroom)]">Draft auto-saved locally</span>
        )}

        {step < 2 ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="cursor-target atelier-label inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3 text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-obsidian)]"
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submission.status === 'submitting'}
            className="cursor-target atelier-label inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3 text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-obsidian)] disabled:opacity-60"
          >
            {submission.status === 'submitting' ? 'Sending Brief…' : 'Send Commission Brief'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  );
}

export function DirectContactForm() {
  const formId = useId();
  const [status, setStatus] = useState<SubmissionState>({ status: 'idle' });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema) as never,
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' }
  });

  const onSubmit = async (values: ContactPayload) => {
    setStatus({ status: 'submitting' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok || !json.ok) {
        setStatus({
          status: 'error',
          message:
            json.error || 'Message could not be delivered right now. Please write to studio@ateliernoir.example.'
        });
        return;
      }
      reset();
      setStatus({ status: 'success', id: json.id ?? 'sent' });
    } catch {
      setStatus({
        status: 'error',
        message: 'Network error while reaching the studio server.'
      });
    }
  };

  const inputBase =
    'mt-2 w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-mushroom)]/70 focus:border-[var(--color-charcoal)] focus:outline-none';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div aria-hidden="true" className="hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="atelier-label block text-[var(--color-mushroom)]">
            Name *
          </label>
          <input id={`${formId}-name`} type="text" placeholder="Your name" className={inputBase} {...register('name')} />
          {errors.name && <p className="mt-1 text-xs text-[var(--color-bronze)]">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor={`${formId}-cemail`} className="atelier-label block text-[var(--color-mushroom)]">
            Email *
          </label>
          <input
            id={`${formId}-cemail`}
            type="email"
            placeholder="name@domain.com"
            className={inputBase}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--color-bronze)]">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-subject`} className="atelier-label block text-[var(--color-mushroom)]">
          Subject *
        </label>
        <input
          id={`${formId}-subject`}
          type="text"
          placeholder="Press, exhibition, or general architectural inquiry"
          className={inputBase}
          {...register('subject')}
        />
        {errors.subject && <p className="mt-1 text-xs text-[var(--color-bronze)]">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor={`${formId}-msg`} className="atelier-label block text-[var(--color-mushroom)]">
          Message *
        </label>
        <textarea
          id={`${formId}-msg`}
          rows={4}
          placeholder="How may the studio assist you?"
          className={inputBase}
          {...register('message')}
        />
        {errors.message && <p className="mt-1 text-xs text-[var(--color-bronze)]">{errors.message.message}</p>}
      </div>

      {status.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[var(--color-bronze)] bg-[rgba(142,110,78,0.1)] px-4 py-3 text-sm text-[var(--color-charcoal)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze)]" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      {status.status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] px-4 py-3 text-sm text-[var(--color-charcoal)]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze)]" aria-hidden="true" />
          <span>Message received (Ref: {status.id}). Thank you for writing to ATELIER NOIR.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status.status === 'submitting'}
        className="atelier-label inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 border border-[var(--color-charcoal)] px-7 py-3 text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] disabled:opacity-60"
      >
        {status.status === 'submitting' ? 'Sending…' : 'Send Studio Note'}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
