import { ArrowUpRight } from 'lucide-react';
import ScrollFloat from '../reactbits/ScrollFloat/ScrollFloat';
import TiltedCard from '../reactbits/TiltedCard/TiltedCard';
import FadeContent from '../reactbits/FadeContent/FadeContent';
import ShinyText from '../reactbits/ShinyText/ShinyText';
import { getJournalArticles } from '../../lib/content';
import { AppLink, useRouter } from '../../lib/router';
import { useIsTouchOrCoarse, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section10Journal() {
  const articles = getJournalArticles();
  const featured = articles.find(a => a.featured) ?? articles[0];
  const secondary = articles.filter(a => a.slug !== featured.slug);
  const { navigate } = useRouter();
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="atelier-label block text-[var(--color-mushroom)]">09 · Journal & Monographs</span>
            <div id="journal-heading">
              <ScrollFloat
                as="h2"
                effect="float"
                splitBy="words"
                distance={28}
                stagger={0.04}
                textClassName="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
              >
                The Art of Inspiration.
              </ScrollFloat>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--color-mushroom)]">
            Studio essays on material aging, luminous subtraction, and the choreography of contemporary domestic architecture.
          </p>
        </div>

        {/* Featured Essay Card using TiltedCard + ShinyText */}
        <article className="grid items-center gap-10 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <TiltedCard
              imageSrc={featured.image}
              altText={featured.alt}
              captionText={featured.title}
              containerHeight="clamp(260px, 34vw, 380px)"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={reducedMotion || isTouch ? 0 : 5}
              scaleOnHover={reducedMotion || isTouch ? 1 : 1.02}
              glare={reducedMotion ? 0 : 0.16}
              glareColor="#D2C4B2"
              radius="2px"
              showTooltip={false}
              onClick={() => navigate(`/journal/${featured.slug}`)}
              className="cursor-target w-full"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:pl-4">
            <ShinyText
              text={`Featured Essay · ${featured.category} · ${featured.readTime}`}
              color="#6D6256"
              shineColor="#EAE3D9"
              speed={4}
              trigger="view"
              className="atelier-label"
            />
            <h3 className="font-display text-3xl leading-tight font-light text-[var(--color-charcoal)] sm:text-4xl">
              <AppLink href={`/journal/${featured.slug}`} className="hover:text-[var(--color-bronze)]">
                {featured.title}
              </AppLink>
            </h3>
            <p className="text-base leading-relaxed text-[var(--color-mushroom)]">{featured.excerpt}</p>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
              <span className="atelier-label text-[var(--color-mushroom)]">{featured.date}</span>
              <AppLink
                href={`/journal/${featured.slug}`}
                className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 text-[var(--color-charcoal)] hover:text-[var(--color-bronze)]"
              >
                <span>Read Essay</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </article>

        {/* Secondary Editorial Cards */}
        <div className="grid gap-10 md:grid-cols-2">
          {secondary.map((article, idx) => (
            <FadeContent
              key={article.slug}
              effect="fade"
              delay={idx * 0.12}
              duration={0.8}
              trigger={reducedMotion ? 'mount' : 'scroll'}
            >
              <article className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)]">
                <AppLink href={`/journal/${article.slug}`} className="block aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </AppLink>
                <div className="flex flex-1 flex-col justify-between gap-5 p-7">
                  <div className="space-y-3">
                    <span className="atelier-label block text-[var(--color-mushroom)]">
                      {article.category} · {article.readTime}
                    </span>
                    <h3 className="font-display text-3xl font-light text-[var(--color-charcoal)]">
                      <AppLink href={`/journal/${article.slug}`} className="hover:text-[var(--color-bronze)]">
                        {article.title}
                      </AppLink>
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-mushroom)]">{article.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                    <span className="atelier-label text-[var(--color-mushroom)]">{article.date}</span>
                    <AppLink
                      href={`/journal/${article.slug}`}
                      className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-1.5 text-[var(--color-charcoal)] hover:text-[var(--color-bronze)]"
                    >
                      <span>Read</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </article>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
