import { ArrowUpRight } from 'lucide-react';
import BlurText from '../reactbits/BlurText/BlurText';
import FadeContent from '../reactbits/FadeContent/FadeContent';
import GlareHover from '../reactbits/GlareHover/GlareHover';
import { getServices } from '../../lib/content';
import { AppLink } from '../../lib/router';
import { usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section04Services() {
  const services = getServices();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-16">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="atelier-label block text-[var(--color-mushroom)]">03 · Disciplines</span>
            <div id="services-heading">
              <BlurText
                text="From Vision to Reality."
                effect="drift"
                animateBy="words"
                trigger="view"
                stepDuration={0.5}
                className="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
              />
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-mushroom)] lg:col-span-5">
            Four integrated architectural disciplines carried seamlessly from early massing studies through quarry slab selection and final lighting calibration.
          </p>
        </div>

        {/* Varied Editorial Service Cards */}
        <div className="space-y-10">
          {/* 01 — Featured Wide Architectural Band */}
          {services[0] && (
            <FadeContent effect="develop" duration={0.9} trigger={reducedMotion ? 'mount' : 'scroll'}>
              <article className="grid items-stretch border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <GlareHover
                    glareColor="#D2C4B2"
                    glareOpacity={0.18}
                    borderRadius="0px"
                    width="100%"
                    height="100%"
                    className="h-full w-full"
                  >
                    <div className="aspect-[16/10] h-full w-full overflow-hidden">
                      <img
                        src={services[0].image}
                        alt={services[0].alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </GlareHover>
                </div>
                <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[var(--color-mushroom)]">
                      <span className="atelier-label text-[var(--color-bronze)]">{services[0].number}</span>
                      <span className="atelier-label">{services[0].subtitle}</span>
                    </div>
                    <h3 className="font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
                      {services[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-mushroom)]">{services[0].description}</p>
                    <p className="atelier-label pt-2 text-[var(--color-charcoal)]/80">
                      {services[0].deliverables.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <AppLink
                      href={services[0].href}
                      className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
                    >
                      <span>Commission Residential Work</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </article>
            </FadeContent>
          )}

          {/* 02 & 03 — Twin Split Disciplines */}
          <div className="grid gap-10 lg:grid-cols-2">
            {services.slice(1, 3).map((service, index) => (
              <FadeContent
                key={service.id}
                effect="fade"
                delay={index * 0.12}
                duration={0.85}
                trigger={reducedMotion ? 'mount' : 'scroll'}
              >
                <article className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-9">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[var(--color-mushroom)]">
                        <span className="atelier-label text-[var(--color-bronze)]">{service.number}</span>
                        <span className="atelier-label">{service.subtitle}</span>
                      </div>
                      <h3 className="font-display text-3xl font-light text-[var(--color-charcoal)]">{service.title}</h3>
                      <p className="text-sm leading-relaxed text-[var(--color-mushroom)]">{service.description}</p>
                      <p className="atelier-label pt-2 text-[var(--color-charcoal)]/80">
                        {service.deliverables.join(' · ')}
                      </p>
                    </div>
                    <AppLink
                      href={service.href}
                      className="cursor-target atelier-label inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
                    >
                      <span>Inquire on {service.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </article>
              </FadeContent>
            ))}
          </div>

          {/* 04 — Horizontal Curated Strip */}
          {services[3] && (
            <FadeContent effect="focus" duration={0.85} trigger={reducedMotion ? 'mount' : 'scroll'}>
              <article className="grid items-center gap-8 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-7 sm:p-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex items-center gap-4">
                    <span className="atelier-label text-[var(--color-bronze)]">{services[3].number}</span>
                    <span className="atelier-label text-[var(--color-mushroom)]">{services[3].subtitle}</span>
                  </div>
                  <h3 className="font-display text-3xl font-light text-[var(--color-charcoal)] sm:text-4xl">
                    {services[3].title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-mushroom)]">
                    {services[3].description}
                  </p>
                  <p className="atelier-label text-[var(--color-charcoal)]/80">
                    {services[3].deliverables.join(' · ')}
                  </p>
                  <div className="pt-2">
                    <AppLink
                      href={services[3].href}
                      className="cursor-target atelier-label inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--color-charcoal)] pb-1 text-[var(--color-charcoal)] hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
                    >
                      <span>Explore Bespoke Commissions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
                <div className="aspect-[16/10] overflow-hidden lg:col-span-5">
                  <img
                    src={services[3].image}
                    alt={services[3].alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>
            </FadeContent>
          )}
        </div>
      </div>
    </section>
  );
}
