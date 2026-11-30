import { useRef } from 'react';
import VariableProximity from '../reactbits/VariableProximity/VariableProximity';
import TrueFocus from '../reactbits/TrueFocus/TrueFocus';
import ScrollReveal from '../reactbits/ScrollReveal/ScrollReveal';
import GradualBlur from '../reactbits/GradualBlur/GradualBlur';
import { usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section06Philosophy() {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      ref={containerRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-[var(--color-obsidian)] py-24 text-[var(--color-ivory)] sm:py-32 lg:py-40"
    >
      <GradualBlur position="top" target="parent" height="4rem" strength={1.3} opacity={0.65} zIndex={2} />

      <div className="atelier-container relative z-10 space-y-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline-dark)] pb-10 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="atelier-label block text-[var(--color-taupe)]">05 · Design Philosophy</span>
            <h2
              id="philosophy-heading"
              className="font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.03] font-light text-[var(--color-ivory)]"
            >
              Less, But Never Ordinary.
            </h2>
          </div>

          <TrueFocus
            sentence="Clarity · Restraint · Permanence"
            separator=" · "
            focusStyle="brackets"
            borderColor="#A99680"
            blurAmount={reducedMotion ? 0 : 4}
            unfocusedOpacity={0.55}
            animationDuration={0.55}
            pauseBetweenAnimations={1.6}
          />
        </div>

        {/* VariableProximity statement — uses variable Manrope font without opsz */}
        <div className="max-w-5xl">
          <p className="text-[clamp(1.35rem,2.6vw,2.25rem)] leading-[1.45] font-light text-[var(--color-champagne)]">
            <VariableProximity
              label="Architecture should quiet the visual noise of contemporary life—replacing excess with proportion, grazing daylight, unsealed quarry stone, and acoustic serenity."
              containerRef={containerRef}
              fromFontVariationSettings="'wght' 300"
              toFontVariationSettings="'wght' 700"
              fromColor="#D2C4B2"
              toColor="#EAE3D9"
              radius={150}
              falloff="gaussian"
              scale={1.01}
            />
          </p>
        </div>

        <div className="grid gap-10 border-t border-[var(--border-hairline-dark)] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="atelier-label text-[var(--color-taupe)]">Atelier Manifesto</span>
          </div>
          <div className="lg:col-span-8">
            <blockquote>
              <ScrollReveal
                as="p"
                effect="fade"
                mode="enter"
                splitBy="words"
                highlightColor="#EAE3D9"
                baseOpacity={0.35}
                textClassName="font-display text-2xl leading-snug font-light text-[var(--color-ivory)] sm:text-3xl"
              >
                “We measure a room not by what fills it, but by how light moves across stone between dawn and evening.”
              </ScrollReveal>
            </blockquote>
          </div>
        </div>
      </div>

      <GradualBlur position="bottom" target="parent" height="4.5rem" strength={1.3} opacity={0.65} zIndex={2} />
    </section>
  );
}
