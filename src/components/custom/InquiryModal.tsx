/* CUSTOM — not React Bits */
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { InquiryWizard } from './InquiryWizard';

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultProjectType?: string;
}

export function InquiryModal({ open, onClose, defaultProjectType }: InquiryModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(33,31,28,0.72)] p-4 backdrop-blur-sm"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-ivory)] p-6 shadow-2xl sm:p-10">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <span className="atelier-label block text-[var(--color-mushroom)]">New Commission</span>
            <h2 id="inquiry-modal-title" className="mt-1.5 font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
              Begin a Dialogue.
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close commission inquiry modal"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <InquiryWizard defaultProjectType={defaultProjectType} compact />
      </div>
    </div>
  );
}
