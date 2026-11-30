import { lazy, Suspense, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText/SplitText';
import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal';
import { MaterialExplorer } from '../components/custom/MaterialExplorer';
import { Section12Footer } from '../components/sections/Section12Footer';
import { getMaterialSwatches, getStudioMomentsTrail } from '../lib/content';
import { AppLink } from '../lib/router';
import { useInViewport, useIsTouchOrCoarse, usePrefersReducedMotion } from '../lib/useMediaCapabilities';

const ImageTrail = lazy(() => import('../components/reactbits/ImageTrail/ImageTrail'));

interface StudioPageProps {
  onOpenInquiry: (defaultType?: string) => void;
}

export function StudioPage({ onOpenInquiry }: StudioPageProps) {
  const materials = getMaterialSwatches();
  const trailImages = getStudioMomentsTrail();
  const trailRef = useRef<HTMLDivElement | null>(null);
  const trailInView = useInViewport(trailRef, '150px');
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="bg-[var(--color-ivory)] pt-28 sm:pt-36">
      <div className="atelier-container space-y-24 pb-24">
        {/* Studio Manifesto Header */}
        <header className="grid items-end gap-10 border-b border-[var(--border-hairline)] pb-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="atelier-label block text-[var(--color-mushroom)]">
              Studio Monograph · Milan · London · New York
            </span>
            <SplitText
              text="Architecture Rooted in Tactile Permanence."
              tag="h1"
              splitType="words"
              effect="rise"
              trigger="load"
              duration={0.95}
              className="font-display text-[clamp(2.6rem,5.2vw,4.75rem)] leading-[0.98] font-light text-[var(--color-charcoal)]"
              textAlign="left"
            />
          </div>
          <div className="space-y-4 lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--color-mushroom)]">
              Atelier Noir operates as an intimate architectural studio dedicated to residential penthouses, heritage villas, and quiet cultural spaces.
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="cursor-target atelier-label inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
            >
              <span>Schedule a Studio Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Studio Moments — Bounded ImageTrail on desktop hover; calm editorial plate strip on touch/reduced motion */}
        <section ref={trailRef} aria-labelledby="studio-moments-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="atelier-label block text-[var(--color-mushroom)]">01 · Visual Notes</span>
              <h2 id="studio-moments-heading" className="mt-1 font-display text-4xl font-light text-[var(--color-charcoal)]">
                Studio Moments
              </h2>
            </div>
            <span className="atelier-label text-[var(--color-mushroom)]">
              {!isTouch && !reducedMotion
                ? 'Move pointer across canvas to reveal study plates'
                : 'Selected architectural frames'}
            </span>
          </div>

          {!isTouch && !reducedMotion ? (
            <div className="relative h-[440px] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-obsidian)]">
              <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
                <span className="atelier-label text-[var(--color-champagne)]">Atelier Study Board</span>
                <p className="mt-2 font-display text-3xl font-light text-[var(--color-ivory)] sm:text-4xl">
                  Light, Stone & Proportion in Motion
                </p>
              </div>
              {trailInView && (
                <Suspense fallback={null}>
                  <ImageTrail
                    items={trailImages}
                    size={210}
                    aspectRatio={4 / 5}
                    radius={2}
                    threshold={58}
                    lifetime={1.15}
                    stack={6}
                  />
                </Suspense>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {trailImages.slice(0, 4).map((src, idx) => (
                <div key={src} className="aspect-[4/5] overflow-hidden border border-[var(--border-hairline)]">
                  <img
                    src={src}
                    alt={`Atelier Noir studio detail study ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Material Explorer (OrbitImages) */}
        <section aria-labelledby="material-archive-heading" className="space-y-8 border-t border-[var(--border-hairline)] pt-16">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <span className="atelier-label block text-[var(--color-mushroom)]">02 · Materiality</span>
              <h2 id="material-archive-heading" className="font-display text-4xl font-light text-[var(--color-charcoal)] sm:text-5xl">
                The Material Library
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-mushroom)] lg:col-span-5">
              Every sample in our archive is unsealed, tactile, and selected directly from European quarries and foundries.
            </p>
          </div>

          <MaterialExplorer materials={materials} />
        </section>

        {/* Studio Locations (Demonstration) */}
        <section className="space-y-10 border-t border-[var(--border-hairline)] pt-16">
          <ScrollReveal
            as="h2"
            effect="rise"
            mode="enter"
            textClassName="font-display text-4xl font-light text-[var(--color-charcoal)]"
          >
            International Practice (Demonstration Locations)
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { city: 'Milan Atelier', address: 'Via Solferino 18, Brera · 20121 Milano', phone: '+39 02 0000 0140' },
              { city: 'London Studio', address: '24 Mount Street, Mayfair · W1K 2TH', phone: '+44 20 0000 0192' },
              { city: 'New York Salon', address: '48 Franklin Street, Tribeca · NY 10013', phone: '+1 212 000 0184' }
            ].map(office => (
              <div key={office.city} className="space-y-2 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-7">
                <h3 className="font-display text-2xl font-normal text-[var(--color-charcoal)]">{office.city}</h3>
                <p className="text-sm text-[var(--color-mushroom)]">{office.address}</p>
                <p className="atelier-label pt-2 text-[var(--color-charcoal)]">{office.phone}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <AppLink
              href="/inquire"
              className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 bg-[var(--color-charcoal)] px-7 py-3 text-[var(--color-ivory)] hover:bg-[var(--color-obsidian)]"
            >
              <span>Initiate a Project Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </section>
      </div>

      <Section12Footer />
    </div>
  );
}
