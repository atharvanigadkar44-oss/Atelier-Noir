import SplitText from '../components/reactbits/SplitText/SplitText';
import { DirectContactForm, InquiryWizard } from '../components/custom/InquiryWizard';
import { Section12Footer } from '../components/sections/Section12Footer';
import { useRouter } from '../lib/router';

export function InquirePage() {
  const { searchParams } = useRouter();
  const initialType = searchParams.get('type') ?? undefined;

  return (
    <div className="bg-[var(--color-ivory)] pt-28 sm:pt-36">
      <div className="atelier-container space-y-20 pb-24">
        <header className="grid items-end gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <span className="atelier-label block text-[var(--color-mushroom)]">
              Private Commissions · New Inquiries
            </span>
            <SplitText
              text="Begin a Dialogue."
              tag="h1"
              splitType="words"
              effect="rise"
              trigger="load"
              duration={0.9}
              className="font-display text-[clamp(2.65rem,5.5vw,5rem)] leading-[0.98] font-light text-[var(--color-charcoal)]"
              textAlign="left"
            />
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-mushroom)] lg:col-span-4">
            Share your spatial coordinates and architectural aspirations. Our partners review every commission brief personally within two business days.
          </p>
        </header>

        <div className="grid items-start gap-14 lg:grid-cols-12">
          {/* Primary Multi-Step Commission Questionnaire */}
          <div className="border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-6 sm:p-10 lg:col-span-7">
            <div className="mb-8 space-y-2">
              <span className="atelier-label block text-[var(--color-bronze)]">Commission Questionnaire</span>
              <h2 className="font-display text-3xl font-light text-[var(--color-charcoal)]">
                Three-Step Project Dossier
              </h2>
            </div>
            <InquiryWizard defaultProjectType={initialType} />
          </div>

          {/* Direct Studio Contact & Office Information */}
          <div className="space-y-10 lg:col-span-5">
            <div className="space-y-5 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-6 sm:p-8">
              <div className="space-y-1">
                <span className="atelier-label block text-[var(--color-mushroom)]">General & Press Notes</span>
                <h2 className="font-display text-3xl font-light text-[var(--color-charcoal)]">Direct Studio Message</h2>
              </div>
              <DirectContactForm />
            </div>

            <div className="space-y-4 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--color-mushroom)]">
              <span className="atelier-label block text-[var(--color-charcoal)]">Direct Correspondence (Demo)</span>
              <p>
                Email:{' '}
                <a
                  href="mailto:studio@ateliernoir.example"
                  className="text-[var(--color-charcoal)] underline decoration-[var(--color-taupe)] underline-offset-4"
                >
                  studio@ateliernoir.example
                </a>
              </p>
              <p>Studio Hours: Monday – Friday · 09:30 – 18:30 CET / GMT</p>
            </div>
          </div>
        </div>
      </div>

      <Section12Footer />
    </div>
  );
}
