import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText/SplitText';
import ChromaGrid from '../components/reactbits/ChromaGrid/ChromaGrid';
import Masonry from '../components/reactbits/Masonry/Masonry';
import { Section12Footer } from '../components/sections/Section12Footer';
import type { ProjectCategory } from '../content/studioData';
import { getProjects } from '../lib/content';
import { AppLink, useRouter } from '../lib/router';
import { useIsDesktop, useIsTouchOrCoarse, usePrefersReducedMotion } from '../lib/useMediaCapabilities';

const CATEGORIES: ProjectCategory[] = ['All', 'Residential', 'Penthouse', 'Hospitality', 'Cultural'];

interface ProjectsPageProps {
  onOpenInquiry: (defaultType?: string) => void;
}

export function ProjectsPage({ onOpenInquiry }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const { navigate } = useRouter();
  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();

  const allProjects = getProjects('All');
  const filtered = useMemo(() => getProjects(activeCategory), [activeCategory]);

  const chromaItems = useMemo(
    () =>
      allProjects.slice(0, 4).map(project => ({
        image: project.image,
        title: project.title,
        subtitle: `${project.location} · ${project.category}`,
        accent: '#A99680',
        borderColor: '#A99680',
        url: `/projects/${project.slug}`,
        alt: project.alt
      })),
    [allProjects]
  );

  const masonryItems = useMemo(
    () =>
      filtered.map(project => ({
        id: project.slug,
        img: project.image,
        width: project.width,
        height: project.height,
        title: project.title,
        description: `${project.location} · ${project.category} · ${project.year}`,
        alt: project.alt,
        span: project.span
      })),
    [filtered]
  );

  return (
    <div className="bg-[var(--color-ivory)] pt-28 sm:pt-36">
      <div className="atelier-container space-y-16 pb-24">
        <header className="grid items-end gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <span className="atelier-label block text-[var(--color-mushroom)]">
              Studio Archive · Demonstration Monograph Index
            </span>
            <SplitText
              text="Selected Commissions."
              tag="h1"
              splitType="words"
              effect="rise"
              trigger="load"
              duration={0.9}
              className="font-display text-[clamp(2.65rem,5.5vw,5rem)] leading-[0.98] font-light text-[var(--color-charcoal)]"
              textAlign="left"
            />
          </div>
          <div className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[var(--color-mushroom)]">
              Private residences, alpine sanctuaries, collector galleries, and Mediterranean villas conceived with unsealed stone and enduring European craft.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppLink
                href="/experience"
                className="atelier-label inline-flex min-h-[40px] items-center gap-1.5 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:text-[var(--color-bronze)]"
              >
                <span>Open 3D Dome Gallery</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="atelier-label min-h-[40px] cursor-pointer text-[var(--color-bronze)] hover:text-[var(--color-charcoal)]"
              >
                Start a Commission
              </button>
            </div>
          </div>
        </header>

        {/* Studio Archive Teaser via ChromaGrid */}
        <section aria-labelledby="archive-spotlight-heading" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 id="archive-spotlight-heading" className="atelier-label text-[var(--color-mushroom)]">
              Curated Material Spotlight · Hover to Illuminate
            </h2>
            <span className="atelier-label text-[var(--color-taupe)]">04 Highlights</span>
          </div>
          <ChromaGrid
            items={chromaItems}
            columns={4}
            minCardWidth={240}
            gap={18}
            radius={280}
            grayscale={0.55}
            dim={0.18}
            reveal="spotlight"
            aspectRatio="4/5"
            cardRadius={2}
            theme="light"
            frame={false}
          />
        </section>

        {/* Filterable Full Portfolio Masonry */}
        <section aria-labelledby="full-catalog-heading" className="space-y-8 border-t border-[var(--border-hairline)] pt-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 id="full-catalog-heading" className="font-display text-4xl font-light text-[var(--color-charcoal)]">
              Complete Index
            </h2>

            <div role="tablist" aria-label="Filter archive by category" className="flex flex-wrap gap-6 border-b border-[var(--border-hairline)] pb-2">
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

          <Masonry
            key={activeCategory}
            items={masonryItems}
            columns="auto"
            columnWidth={isDesktop ? 330 : 240}
            gap={22}
            radius={2}
            animateFrom="bottom"
            blurToFocus={!reducedMotion}
            revealOnScroll
            hoverEffect="zoom"
            focusOnHover={!isTouch}
            captions={isTouch ? 'always' : 'hover'}
            parallax={reducedMotion || isTouch ? 0 : 0.06}
            lightbox={false}
            draggable={false}
            onItemClick={item => navigate(`/projects/${item.id}`)}
          />
        </section>
      </div>

      <Section12Footer />
    </div>
  );
}
