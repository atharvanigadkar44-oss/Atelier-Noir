import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent';
import { BeforeAfterSlider } from '../custom/BeforeAfterSlider';
import { getBeforeAfterPairs } from '../../lib/content';
import { usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section05BeforeAfter() {
  const pairs = getBeforeAfterPairs();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-12">
        <AnimatedContent
          direction="horizontal"
          distance={reducedMotion ? 0 : 28}
          duration={0.9}
          trigger={reducedMotion ? 'mount' : 'scroll'}
        >
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <span className="atelier-label block text-[var(--color-mushroom)]">
                04 · Architectural Transformation
              </span>
              <h2
                id="transformations-heading"
                className="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
              >
                Every Space Has a Story Waiting to Unfold.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-mushroom)] lg:col-span-4">
              Drag the divider—or use arrow keys—to trace how raw structural framing evolves into resolved stone, timber, and light.
            </p>
          </div>
        </AnimatedContent>

        <BeforeAfterSlider pairs={pairs} />
      </div>
    </section>
  );
}
