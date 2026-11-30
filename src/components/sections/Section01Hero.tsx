import { useEffect } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../reactbits/SplitText/SplitText';
import BlurText from '../reactbits/BlurText/BlurText';
import TextType from '../reactbits/TextType/TextType';
import Magnet from '../reactbits/Magnet/Magnet';
import GlareHover from '../reactbits/GlareHover/GlareHover';
import GradualBlur from '../reactbits/GradualBlur/GradualBlur';
import { useIsDesktop, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

gsap.registerPlugin(ScrollTrigger);

interface Section01HeroProps {
  onExploreWork: () => void;
  onStartProject: () => void;
}

export function Section01Hero({ onExploreWork, onStartProject }: Section01HeroProps) {
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const refreshAfterFonts = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Ignore font check errors
      }
      ScrollTrigger.refresh();
    };
    refreshAfterFonts();
  }, []);

  return (
    <section
      aria-label="Atelier Noir Architectural Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-ivory)]"
    >
      {/* Background Architectural Photograph */}
      <img
        src="/images/hero-penthouse.webp"
        alt="Sunlit double-aspect travertine and oak penthouse salon designed by Atelier Noir"
        width={1920}
        height={1072}
        fetchPriority="high"
        onLoad={() => ScrollTrigger.refresh()}
        className="hero-slow-zoom pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Calibrated Editorial Scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(33,31,28,0.52) 0%, rgba(33,31,28,0.22) 38%, rgba(33,31,28,0.78) 78%, rgba(33,31,28,0.92) 100%)'
        }}
      />

      {/* Main Content Container positioned within 100svh */}
      <div className="atelier-container relative z-10 flex flex-col justify-end pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pb-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-[var(--color-champagne)]">
              <span className="atelier-label">ATELIER NOIR</span>
              <span aria-hidden="true" className="text-[var(--color-taupe)]">
                ·
              </span>
              <span className="atelier-label">MILAN · LONDON · NEW YORK</span>
            </div>

            <SplitText
              text="Spaces Beyond Imagination."
              tag="h1"
              splitType="words, chars"
              effect="rise"
              trigger="load"
              delay={35}
              duration={1.05}
              mask
              className="font-display text-[clamp(2.85rem,7vw,6.25rem)] leading-[0.98] font-light tracking-[-0.025em] text-[var(--color-ivory)]"
              textAlign="left"
            />

            <div className="max-w-xl">
              <BlurText
                text="Interior architecture sculpted in monolithic stone, quiet timber joinery, and calibrated natural light."
                trigger="load"
                effect="focus"
                animateBy="words"
                delay={45}
                stepDuration={0.42}
                className="text-base leading-relaxed text-[var(--color-champagne)] sm:text-lg"
              />
            </div>

            <div className="flex items-center gap-3 pt-1 text-xs tracking-[0.18em] text-[var(--color-taupe)] uppercase">
              <span>Practice Focus</span>
              <span aria-hidden="true">—</span>
              {reducedMotion ? (
                <span className="text-[var(--color-ivory)]">Private Residences & Penthouses</span>
              ) : (
                <TextType
                  as="span"
                  text={[
                    'Private Penthouses',
                    'Mediterranean Villas',
                    'Collector Galleries',
                    'Bespoke Stone & Millwork'
                  ]}
                  typingSpeed={42}
                  initialDelay={0}
                  deletingSpeed={24}
                  pauseDuration={2400}
                  loop
                  showCursor
                  cursorStyle="bar"
                  cursorColor="#D2C4B2"
                  className="text-[var(--color-ivory)]"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-4">
              {isDesktop && !reducedMotion ? (
                <Magnet padding={40} magnetStrength={0.25} maxOffset={10}>
                  <GlareHover
                    glareColor="#EAE3D9"
                    glareOpacity={0.26}
                    glareSize={45}
                    borderRadius="2px"
                    background="transparent"
                  >
                    <button
                      type="button"
                      onClick={onExploreWork}
                      className="cursor-target atelier-label inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 border border-[var(--color-champagne)]/55 bg-[var(--color-ivory)] px-6 py-3 text-[var(--color-obsidian)] transition-colors hover:bg-[var(--color-champagne)]"
                    >
                      <span>Explore Selected Work</span>
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </GlareHover>
                </Magnet>
              ) : (
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="atelier-label inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 border border-[var(--color-champagne)]/55 bg-[var(--color-ivory)] px-6 py-3 text-[var(--color-obsidian)]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onStartProject}
                className="cursor-target atelier-label inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-[var(--color-ivory)]/35 bg-[rgba(33,31,28,0.45)] px-6 py-3 text-[var(--color-ivory)] backdrop-blur-sm transition-colors hover:border-[var(--color-champagne)]"
              >
                <span>Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="hidden items-center gap-3 pt-2 lg:flex" aria-hidden="true">
              <span className="atelier-label text-[var(--color-champagne)]/80">Scroll to enter</span>
              <span className="block h-10 w-px overflow-hidden bg-[var(--color-ivory)]/20">
                <span className="scroll-indicator-line block h-full w-full bg-[var(--color-champagne)]" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle atmospheric bottom blur */}
      <GradualBlur position="bottom" target="parent" height="5.5rem" strength={1.6} opacity={0.8} zIndex={5} />
    </section>
  );
}
