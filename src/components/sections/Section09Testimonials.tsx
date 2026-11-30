import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SplitText from '../reactbits/SplitText/SplitText';
import BlurText from '../reactbits/BlurText/BlurText';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent';
import { getTestimonials } from '../../lib/content';
import { usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section09Testimonials() {
  const testimonials = getTestimonials();
  const [index, setIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const current = testimonials[index] ?? testimonials[0];

  const handlePrev = () => setIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () => setIndex(prev => (prev + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-10 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <span className="atelier-label block text-[var(--color-mushroom)]">
              08 · Client Reflections (Demonstration Content)
            </span>
            <div id="testimonials-heading">
              <SplitText
                text="Words From Those Who Live It."
                tag="h2"
                splitType="words"
                effect="rise"
                trigger="view"
                duration={0.85}
                className="font-display text-[clamp(2.25rem,4.6vw,4.15rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
                textAlign="left"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client reflection"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-hairline)] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="atelier-label min-w-[48px] text-center tabular-nums text-[var(--color-mushroom)]">
              0{index + 1} / 0{testimonials.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client reflection"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-hairline)] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <blockquote className="min-h-[170px]">
              <BlurText
                key={current.id}
                text={`“${current.quote}”`}
                animateBy="words"
                effect="blur"
                trigger="load"
                delay={25}
                stepDuration={0.32}
                className="font-display text-[clamp(1.65rem,3vw,2.65rem)] leading-[1.22] font-light text-[var(--color-charcoal)]"
              />
            </blockquote>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <p className="font-display text-2xl font-normal text-[var(--color-charcoal)]">{current.clientName}</p>
              <p className="atelier-label mt-1 text-[var(--color-mushroom)]">
                {current.role} · {current.projectTitle} · {current.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatedContent
              key={current.id}
              distance={reducedMotion ? 0 : 20}
              duration={0.65}
              trigger="mount"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[2px] border border-[var(--border-hairline)]">
                <img
                  src={current.image}
                  alt={current.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
