import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../reactbits/ScrollReveal/ScrollReveal';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent';
import CountUp from '../reactbits/CountUp/CountUp';
import { getStudioMetrics, getStudioPrinciples } from '../../lib/content';
import { AppLink } from '../../lib/router';

export function Section02StudioIntro() {
  const principles = getStudioPrinciples();
  const metrics = getStudioMetrics();

  return (
    <section
      id="studio-intro"
      aria-labelledby="studio-intro-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-16">
        {/* Header Grid */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="atelier-label block text-[var(--color-mushroom)]">01 · The Studio</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-mushroom)]">
              Founded as an architectural practice uniting classical European stonework with restrained contemporary form.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div id="studio-intro-heading">
              <ScrollReveal
                as="h2"
                effect="rise"
                mode="enter"
                splitBy="words"
                stagger={0.04}
                duration={0.95}
                textClassName="font-display text-[clamp(2.25rem,4.8vw,4.35rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
              >
                Designing the Art of Living.
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Asymmetric Visual + Manifesto + Principles */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <AnimatedContent wipe="up" distance={24} duration={1} threshold={0.15}>
              <figure className="group overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-obsidian)]">
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src="/images/studio-courtyard.webp"
                    alt="Limestone Mediterranean villa archway overlooking olive trees designed by Atelier Noir"
                    width={1376}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 bg-[var(--color-ivory-soft)] px-5 py-3.5 text-xs text-[var(--color-mushroom)]">
                  <span>Villa Solenne Threshold Study · Lake Como</span>
                  <span className="atelier-label text-[var(--color-charcoal)]">Demonstration Archive</span>
                </figcaption>
              </figure>
            </AnimatedContent>

            {/* Demo Studio Metrics with CountUp */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-7">
              {metrics.map(metric => (
                <div key={metric.label}>
                  <div className="font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
                    <CountUp
                      to={metric.value}
                      suffix={metric.suffix}
                      mode="roll"
                      easing="expo"
                      duration={1.6}
                    />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[var(--color-mushroom)]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:pl-6">
            <p className="text-lg leading-relaxed font-light text-[var(--color-charcoal)] sm:text-xl">
              Every commission begins with silence and daylight. Rather than layering ornament onto a room, we edit structural proportions, carve shadow reveals, and assemble raw mineral and timber surfaces built to endure generations.
            </p>

            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {principles.map(principle => (
                <article key={principle.number} className="grid gap-3 py-6 sm:grid-cols-12">
                  <span className="atelier-label pt-1 text-[var(--color-bronze)] sm:col-span-2">
                    {principle.number}
                  </span>
                  <div className="space-y-2 sm:col-span-10">
                    <h3 className="font-display text-2xl font-normal text-[var(--color-charcoal)]">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-mushroom)]">{principle.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <AppLink
              href="/studio"
              className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
            >
              <span>Inside the Studio & Material Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
