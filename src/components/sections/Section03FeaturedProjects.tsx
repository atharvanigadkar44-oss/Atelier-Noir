import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SplitText from '../reactbits/SplitText/SplitText';
import TiltedCard from '../reactbits/TiltedCard/TiltedCard';
import Masonry from '../reactbits/Masonry/Masonry';
import type { ProjectCategory } from '../../content/studioData';
import { getFeaturedMomentProject, getProjects } from '../../lib/content';
import { AppLink, useRouter } from '../../lib/router';
import { useIsDesktop, useIsTouchOrCoarse, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

const CATEGORIES: ProjectCategory[] = ['All', 'Residential', 'Penthouse', 'Hospitality', 'Cultural'];

export function Section03FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const { navigate } = useRouter();
  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();

  const featured = getFeaturedMomentProject();
  const filteredProjects = useMemo(() => getProjects(activeCategory), [activeCategory]);

  const masonryItems = useMemo(
    () =>
      filteredProjects.map(project => ({
        id: project.slug,
        img: project.image,
        width: project.width,
        height: project.height,
        title: project.title,
        description: `${project.location} · ${project.category} · ${project.year}`,
        alt: project.alt,
        span: project.span
      })),
    [filteredProjects]
  );

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-14">
        {/* Heading + Category Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="atelier-label block text-[var(--color-mushroom)]">
              02 · Selected Commissions (Demonstration Portfolio)
            </span>
            <div id="featured-projects-heading">
              <SplitText
                text="Spaces That Tell Stories."
                tag="h2"
                splitType="words"
                effect="blur"
                trigger="view"
                duration={0.9}
                className="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
                textAlign="left"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by typology"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] pb-2"
          >
            {CATEGORIES.map(category => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`atelier-label min-h-[40px] cursor-pointer transition-colors ${
                    selected
                      ? 'text-[var(--color-charcoal)] underline decoration-[var(--color-bronze)] underline-offset-[10px]'
                      : 'text-[var(--color-mushroom)] hover:text-[var(--color-charcoal)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Architectural Moment — TiltedCard */}
        {activeCategory === 'All' && (
          <div className="grid items-center gap-8 border-b border-[var(--border-hairline)] pb-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TiltedCard
                imageSrc={featured.image}
                altText={featured.alt}
                captionText={`${featured.title} · ${featured.location}`}
                containerHeight="clamp(300px, 44vw, 480px)"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={reducedMotion || isTouch ? 0 : 6}
                scaleOnHover={reducedMotion || isTouch ? 1 : 1.02}
                glare={reducedMotion ? 0 : 0.22}
                glareColor="#D2C4B2"
                radius="2px"
                showTooltip={!isTouch}
                onClick={() => navigate(`/projects/${featured.slug}`)}
                className="cursor-target w-full"
              />
            </div>

            <div className="space-y-5 lg:col-span-5 lg:pl-6">
              <span className="atelier-label block text-[var(--color-bronze)]">
                Featured Monograph · {featured.location} · {featured.year}
              </span>
              <h3 className="font-display text-4xl font-light text-[var(--color-charcoal)] sm:text-5xl">
                {featured.title}
              </h3>
              <p className="text-base leading-relaxed text-[var(--color-mushroom)]">{featured.summary}</p>
              <p className="atelier-label text-[var(--color-charcoal)]/80">
                {featured.materials.slice(0, 3).join(' · ')}
              </p>
              <div className="pt-2">
                <AppLink
                  href={`/projects/${featured.slug}`}
                  className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-charcoal)] px-6 py-3 text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
                >
                  <span>Examine Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </div>
        )}

        {/* Asymmetric Masonry Grid */}
        <div className="pt-2">
          <Masonry
            key={activeCategory}
            items={masonryItems}
            columns="auto"
            columnWidth={isDesktop ? 320 : 240}
            gap={22}
            radius={2}
            animateFrom="bottom"
            stagger={0.05}
            duration={0.65}
            blurToFocus={!reducedMotion}
            revealOnScroll
            hoverEffect="zoom"
            focusOnHover={!isTouch}
            captions={isTouch ? 'always' : 'hover'}
            parallax={reducedMotion || isTouch ? 0 : 0.08}
            lightbox={false}
            draggable={false}
            onItemClick={item => {
              navigate(`/projects/${item.id}`);
            }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8">
          <p className="text-sm text-[var(--color-mushroom)]">
            Showing {filteredProjects.length} architectural case {filteredProjects.length === 1 ? 'study' : 'studies'} (demonstration catalog).
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <AppLink
              href="/experience"
              className="atelier-label inline-flex min-h-[44px] items-center gap-1.5 text-[var(--color-mushroom)] hover:text-[var(--color-charcoal)]"
            >
              <span>Enter 3D Dome Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
            <AppLink
              href="/projects"
              className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
            >
              <span>View Full Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
