import { ArrowUp, ArrowUpRight } from 'lucide-react';
import BlurText from '../reactbits/BlurText/BlurText';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent';
import GradualBlur from '../reactbits/GradualBlur/GradualBlur';
import Magnet from '../reactbits/Magnet/Magnet';
import { AppLink } from '../../lib/router';
import { useIsDesktop, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section12Footer() {
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-hairline-dark)] bg-[var(--color-obsidian)] pt-20 pb-14 text-[var(--color-ivory)]">
      <GradualBlur position="top" target="parent" height="3.5rem" strength={1.1} opacity={0.5} zIndex={1} />

      <div className="atelier-container relative z-10 space-y-16">
        <div className="grid gap-10 border-b border-[var(--border-hairline-dark)] pb-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-display text-3xl font-light tracking-[0.14em] uppercase text-[var(--color-ivory)]">
              ATELIER NOIR
            </span>
            <BlurText
              text="Architecture & Interior Design sculpted with timeless restraint."
              animateBy="words"
              effect="focus"
              trigger="view"
              className="max-w-sm text-base leading-relaxed text-[var(--color-champagne)]"
            />
          </div>

          <AnimatedContent
            distance={reducedMotion ? 0 : 12}
            duration={0.55}
            trigger="mount"
            className="grid gap-8 sm:grid-cols-3 lg:col-span-7"
          >
            <div className="space-y-3">
              <span className="atelier-label block text-[var(--color-taupe)]">Navigation</span>
              <ul className="space-y-2 text-sm text-[var(--color-champagne)]">
                <li>
                  <AppLink href="/projects" className="hover:text-[var(--color-ivory)]">
                    Selected Work
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/studio" className="hover:text-[var(--color-ivory)]">
                    Studio & Materiality
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/experience" className="hover:text-[var(--color-ivory)]">
                    3D Dome Experience
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/inquire" className="hover:text-[var(--color-ivory)]">
                    Start a Commission
                  </AppLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="atelier-label block text-[var(--color-taupe)]">Studios (Demo)</span>
              <ul className="space-y-2 text-sm text-[var(--color-champagne)]">
                <li>Milan · Via Solferino 18</li>
                <li>London · Mayfair W1K</li>
                <li>New York · Tribeca NY</li>
                <li className="pt-1">
                  <a href="mailto:studio@ateliernoir.example" className="underline decoration-[var(--color-taupe)] underline-offset-4 hover:text-[var(--color-ivory)]">
                    studio@ateliernoir.example
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="atelier-label block text-[var(--color-taupe)]">Connect</span>
              <div className="flex flex-col items-start gap-2.5 text-sm text-[var(--color-champagne)]">
                {[
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'Architectural Digest', href: 'https://architecturaldigest.com' },
                  { label: 'Pinterest Archive', href: 'https://pinterest.com' }
                ].map(item =>
                  isDesktop && !reducedMotion ? (
                    <Magnet key={item.label} padding={20} magnetStrength={0.22} maxOffset={6}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[var(--color-ivory)]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </Magnet>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--color-ivory)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </div>
          </AnimatedContent>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="atelier-label text-[var(--color-taupe)]">
            © 2026 ATELIER NOIR · ALL RIGHTS RESERVED · DEMONSTRATION PORTFOLIO
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of page"
            className="cursor-target atelier-label inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[var(--border-hairline-dark)] px-4 py-2 text-[var(--color-champagne)] transition-colors hover:border-[var(--color-ivory)] hover:text-[var(--color-ivory)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
