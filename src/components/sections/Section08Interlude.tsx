import ScrollExpand from '../reactbits/ScrollExpand/ScrollExpand';
import Noise from '../reactbits/Noise/Noise';
import GradualBlur from '../reactbits/GradualBlur/GradualBlur';
import { usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

export function Section08Interlude() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Architectural Detail Interlude"
      className="relative overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-ivory)]"
    >
      <GradualBlur position="top" target="parent" height="4.5rem" strength={1.3} opacity={0.7} zIndex={6} />

      <ScrollExpand
        src="/images/interlude-staircase.webp"
        alt="Sculptural Venetian plaster spiral staircase illuminated by natural zenithal daylight"
        title="Beauty Lives in the Details."
        scrollHint="Scroll to expand frame"
        startWidth={58}
        startHeight={68}
        startRadius={2}
        endRadius={0}
        mediaZoom={1.22}
        scrollDistance={0.9}
        holdDistance={0.25}
        overlayScrim={0.42}
        useWindowScroll
        enabled={!reducedMotion}
      >
        <div className="mx-auto max-w-xl text-center">
          <p className="atelier-label text-[var(--color-champagne)]">
            07 · Tactile Precision — Venetian Marmorino Plaster & Pale French Oak
          </p>
        </div>
      </ScrollExpand>

      {!reducedMotion && <Noise opacity={0.04} fps={8} blendMode="overlay" zIndex={4} />}
      <GradualBlur position="bottom" target="parent" height="4.5rem" strength={1.3} opacity={0.7} zIndex={6} />
    </section>
  );
}
