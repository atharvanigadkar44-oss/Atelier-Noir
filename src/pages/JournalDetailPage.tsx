import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText/SplitText';
import FadeContent from '../components/reactbits/FadeContent/FadeContent';
import { Section12Footer } from '../components/sections/Section12Footer';
import { getJournalArticles, getJournalBySlug } from '../lib/content';
import { AppLink } from '../lib/router';

interface JournalDetailPageProps {
  slug: string;
}

export function JournalDetailPage({ slug }: JournalDetailPageProps) {
  const article = getJournalBySlug(slug);
  const others = getJournalArticles().filter(item => item.slug !== slug);

  if (!article) {
    return (
      <div className="bg-[var(--color-ivory)] pt-36 pb-24">
        <div className="atelier-container space-y-6 text-center">
          <span className="atelier-label block text-[var(--color-mushroom)]">Essay Unavailable</span>
          <h1 className="font-display text-5xl font-light text-[var(--color-charcoal)]">Article Not Found</h1>
          <AppLink
            href="/#journal"
            className="atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </AppLink>
        </div>
        <Section12Footer />
      </div>
    );
  }

  return (
    <article className="bg-[var(--color-ivory)] pt-28 sm:pt-36">
      <div className="atelier-container max-w-4xl space-y-12 pb-24">
        <header className="space-y-6 border-b border-[var(--border-hairline)] pb-10">
          <AppLink
            href="/#journal"
            className="atelier-label inline-flex min-h-[40px] items-center gap-2 text-[var(--color-mushroom)] hover:text-[var(--color-charcoal)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Journal Essays</span>
          </AppLink>

          <p className="atelier-label text-[var(--color-bronze)]">
            {article.category} · {article.readTime} · {article.date}
          </p>

          <SplitText
            text={article.title}
            tag="h1"
            splitType="words"
            effect="rise"
            trigger="load"
            duration={0.9}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
            textAlign="left"
          />

          <p className="text-lg leading-relaxed text-[var(--color-mushroom)]">{article.excerpt}</p>
        </header>

        <figure className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)]">
          <img src={article.image} alt={article.alt} className="aspect-[16/10] w-full object-cover" />
        </figure>

        <FadeContent effect="fade" duration={0.8} trigger="mount">
          <div className="space-y-6 text-base leading-[1.85] text-[var(--color-charcoal)]/90 sm:text-lg">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </FadeContent>

        <aside className="space-y-6 border-t border-[var(--border-hairline)] pt-12">
          <h2 className="atelier-label text-[var(--color-mushroom)]">Continue Reading</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map(item => (
              <AppLink
                key={item.slug}
                href={`/journal/${item.slug}`}
                className="group flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-6 transition-colors hover:border-[var(--color-taupe)]"
              >
                <div className="space-y-2">
                  <span className="atelier-label block text-[var(--color-mushroom)]">
                    {item.category} · {item.readTime}
                  </span>
                  <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] group-hover:text-[var(--color-bronze)]">
                    {item.title}
                  </h3>
                </div>
                <span className="atelier-label inline-flex items-center gap-1.5 text-[var(--color-charcoal)]">
                  <span>Read Essay</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </aside>
      </div>

      <Section12Footer />
    </article>
  );
}
