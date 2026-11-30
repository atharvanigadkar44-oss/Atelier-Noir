import { ArrowUpRight } from 'lucide-react';
import SplitText from '../reactbits/SplitText/SplitText';
import BlurText from '../reactbits/BlurText/BlurText';
import Magnet from '../reactbits/Magnet/Magnet';
import GlareHover from '../reactbits/GlareHover/GlareHover';
import FadeContent from '../reactbits/FadeContent/FadeContent';
import Noise from '../reactbits/Noise/Noise';
import { AppLink } from '../../lib/router';
import { useIsDesktop, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

interface Section11FinalCtaProps {
  onOpenInquiry: () => void;
}

export function Section11FinalCta({ onOpenInquiry }: Section11FinalCtaProps) {
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="commission"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[var(--color-obsidian)] py-28 text-[var(--color-ivory)] sm:py-36 lg:py-44"
    >
      <img
        src="/images/final-cta.webp"
        alt="Moody travertine hearth and velvet architectural salon in evening light"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(33,31,28,0.88) 0%, rgba(33,31,28,0.68) 50%, rgba(33,31,28,0.95) 100%)'
        }}
      />

      {!reducedMotion && <Noise opacity={0.045} fps={10} blendMode="overlay" zIndex={3} />}

      <div className="atelier-container relative z-10">
        <FadeContent effect="mist" duration={1.1} trigger={reducedMotion ? 'mount' : 'scroll'}>
          <div className="mx-auto max-w-4xl space-y-8 text-center">
            <span className="atelier-label block text-[var(--color-champagne)]">
              10 · Commissions & Private Consultations
            </span>

            <div id="final-cta-heading">
              <SplitText
                text="Your Space Deserves Something Extraordinary."
                tag="h2"
                splitType="words"
                effect="rise"
                trigger="view"
                duration={0.95}
                className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[1.02] font-light text-[var(--color-ivory)]"
                textAlign="center"
              />
            </div>

            <div className="mx-auto max-w-2xl">
              <BlurText
                text="We accept a limited number of private residential, penthouse, and cultural commissions each year across Europe and North America."
                animateBy="words"
                effect="drift"
                trigger="view"
                className="text-base leading-relaxed text-[var(--color-champagne)] sm:text-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
              {isDesktop && !reducedMotion ? (
                <Magnet padding={44} magnetStrength={0.28} maxOffset={12}>
                  <GlareHover
                    glareColor="#EAE3D9"
                    glareOpacity={0.26}
                    borderRadius="2px"
                    background="transparent"
                  >
                    <button
                      type="button"
                      onClick={onOpenInquiry}
                      className="cursor-target atelier-label inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 bg-[var(--color-ivory)] px-8 py-3.5 text-[var(--color-obsidian)] transition-colors hover:bg-[var(--color-champagne)]"
                    >
                      <span>Start a Commission</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </GlareHover>
                </Magnet>
              ) : (
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="atelier-label inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 bg-[var(--color-ivory)] px-8 py-3.5 text-[var(--color-obsidian)]"
                >
                  <span>Start a Commission</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <AppLink
                href="/inquire"
                className="cursor-target atelier-label inline-flex min-h-[50px] items-center gap-2 border border-[var(--color-champagne)]/45 px-7 py-3.5 text-[var(--color-ivory)] transition-colors hover:border-[var(--color-ivory)]"
              >
                <span>Open Full Questionnaire</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
