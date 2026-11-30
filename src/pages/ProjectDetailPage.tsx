import { lazy, Suspense, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText/SplitText';
import FadeContent from '../components/reactbits/FadeContent/FadeContent';
import { Section12Footer } from '../components/sections/Section12Footer';
import { getProjectBySlug, getRelatedProjects } from '../lib/content';
import { AppLink } from '../lib/router';
import { useInViewport, useIsTouchOrCoarse, usePrefersReducedMotion } from '../lib/useMediaCapabilities';

const CircularGallery = lazy(() => import('../components/reactbits/CircularGallery/CircularGallery'));

interface ProjectDetailPageProps {
  slug: string;
  onOpenInquiry: (defaultType?: string) => void;
}

export function ProjectDetailPage({ slug, onOpenInquiry }: ProjectDetailPageProps) {
  const project = getProjectBySlug(slug);
  const related = getRelatedProjects(slug, 3);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(galleryRef, '200px');
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();

  if (!project) {
    return (
      <div className="bg-[var(--color-ivory)] pt-36 pb-24">
        <div className="atelier-container space-y-6 text-center">
          <span className="atelier-label block text-[var(--color-mushroom)]">Case Study Unavailable</span>
          <h1 className="font-display text-5xl font-light text-[var(--color-charcoal)]">Commission Not Found</h1>
          <AppLink
            href="/projects"
            className="atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Archive</span>
          </AppLink>
        </div>
        <Section12Footer />
      </div>
    );
  }

  return (
    <article className="bg-[var(--color-ivory)]">
      {/* Full Architectural Hero */}
      <header className="relative flex min-h-[78svh] items-end overflow-hidden bg-[var(--color-obsidian)] pt-28 pb-14 text-[var(--color-ivory)]">
        <img
          src={project.image}
          alt={project.alt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(33,31,28,0.45) 0%, rgba(33,31,28,0.3) 40%, rgba(33,31,28,0.9) 100%)'
          }}
        />
        <div className="atelier-container relative z-10 space-y-5">
          <AppLink
            href="/projects"
            className="atelier-label inline-flex min-h-[40px] items-center gap-2 text-[var(--color-champagne)] hover:text-[var(--color-ivory)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Selected Commissions</span>
          </AppLink>

          <p className="atelier-label text-[var(--color-champagne)]">
            {project.location} · {project.category} · {project.year} · Demonstration Monograph
          </p>

          <SplitText
            text={project.title}
            tag="h1"
            splitType="words"
            effect="rise"
            trigger="load"
            duration={0.95}
            className="font-display text-[clamp(2.75rem,6vw,5.4rem)] leading-[0.98] font-light text-[var(--color-ivory)]"
            textAlign="left"
          />
        </div>
      </header>

      {/* Architectural Dossier & Concept */}
      <section className="atelier-container grid gap-12 border-b border-[var(--border-hairline)] py-20 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <h2 className="atelier-label text-[var(--color-mushroom)]">Architectural Specification</h2>
          <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {project.architecturalDetails.map(detail => (
              <div key={detail.label} className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="text-[var(--color-mushroom)]">{detail.label}</dt>
                <dd className="text-right font-medium text-[var(--color-charcoal)]">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-3 pt-2">
            <h3 className="atelier-label text-[var(--color-mushroom)]">Primary Material Palette</h3>
            <p className="text-sm leading-relaxed text-[var(--color-charcoal)]">
              {project.materials.join(' · ')}
            </p>
            <p className="text-xs text-[var(--color-mushroom)]">{project.moodboardNote}</p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-8 lg:pl-8">
          <FadeContent effect="fade" duration={0.8} trigger="mount">
            <h2 className="font-display text-4xl font-light text-[var(--color-charcoal)]">Spatial Concept</h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-charcoal)]/90">{project.summary}</p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-mushroom)]">{project.concept}</p>
          </FadeContent>

          <div className="pt-4">
            <button
              type="button"
              onClick={() =>
                onOpenInquiry(project.category === 'Penthouse' ? 'Penthouse' : 'Private Residence')
              }
              className="cursor-target atelier-label inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3 text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-obsidian)]"
            >
              <span>Inquire About a Similar Commission</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Spatial Plate Sequence: WebGL CircularGallery on desktop hover, clean responsive grid on touch/reduced-motion */}
      <section ref={galleryRef} className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] py-20">
        <div className="atelier-container space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="atelier-label block text-[var(--color-mushroom)]">Spatial Sequence</span>
              <h2 className="mt-1 font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
                Interior Studies & Plates
              </h2>
            </div>
            {!isTouch && !reducedMotion && (
              <span className="atelier-label text-[var(--color-mushroom)]">Drag or scroll horizontally</span>
            )}
          </div>

          {!isTouch && !reducedMotion ? (
            <div className="h-[460px] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-obsidian)]">
              {inView ? (
                <Suspense fallback={<div className="h-full w-full bg-[var(--color-obsidian)]" />}>
                  <CircularGallery
                    items={project.gallery}
                    bend={2.2}
                    textColor="#EAE3D9"
                    borderRadius={0.03}
                    scrollSpeed={1.6}
                    itemAspect={4 / 3}
                    snap
                  />
                </Suspense>
              ) : null}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {project.gallery.map(plate => (
                <figure key={plate.image} className="border border-[var(--border-hairline)] bg-[var(--color-ivory)]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={plate.image} alt={plate.alt} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="px-4 py-3 text-xs tracking-wide text-[var(--color-charcoal)]">
                    {plate.text}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Case Studies */}
      <section className="atelier-container space-y-10 py-20">
        <h2 className="font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
          Adjacent Architectural Studies
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {related.map(item => (
            <AppLink
              key={item.slug}
              href={`/projects/${item.slug}`}
              className="group block border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="space-y-1 p-5">
                <span className="atelier-label block text-[var(--color-mushroom)]">
                  {item.location} · {item.category}
                </span>
                <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)]">{item.title}</h3>
              </div>
            </AppLink>
          ))}
        </div>
      </section>

      <Section12Footer />
    </article>
  );
}
