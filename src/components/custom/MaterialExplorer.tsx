import { lazy, Suspense, useRef, useState } from 'react';
import type { MaterialSwatch } from '../../content/studioData';
import { useInViewport, usePrefersReducedMotion } from '../../lib/useMediaCapabilities';

const OrbitImages = lazy(() => import('../reactbits/OrbitImages/OrbitImages'));

interface MaterialExplorerProps {
  materials: MaterialSwatch[];
}

export function MaterialExplorer({ materials }: MaterialExplorerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(containerRef, '200px');
  const reducedMotion = usePrefersReducedMotion();

  const active = materials[selectedIdx] ?? materials[0];

  return (
    <div ref={containerRef} className="grid items-center gap-10 lg:grid-cols-12">
      {/* Orbital Visual Stage */}
      <div className="relative overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-6 lg:col-span-7">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="atelier-label text-[var(--color-mushroom)]">Tactile Archive · Orbital Study</span>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setOrbitPaused(p => !p)}
              className="atelier-label min-h-[36px] cursor-pointer text-[var(--color-charcoal)] underline decoration-[var(--color-taupe)] underline-offset-4"
            >
              {orbitPaused ? 'Resume Orbit' : 'Pause Orbit'}
            </button>
          )}
        </div>

        <div className="flex min-h-[340px] items-center justify-center sm:min-h-[420px]">
          {inView ? (
            <Suspense
              fallback={
                <div className="grid grid-cols-3 gap-4">
                  {materials.map(m => (
                    <img key={m.id} src={m.image} alt={m.alt} className="h-24 w-24 rounded-full object-cover" />
                  ))}
                </div>
              }
            >
              <OrbitImages
                images={materials.map(m => ({ src: m.image, alt: m.alt }))}
                shape="ellipse"
                radiusX={155}
                radiusY={95}
                itemSize={76}
                duration={28}
                paused={reducedMotion || orbitPaused}
                showPath
                pathColor="rgba(55, 51, 46, 0.16)"
                pathWidth={1}
                draggable
                responsive
                onItemClick={index => {
                  setSelectedIdx(index);
                }}
                centerContent={
                  <div className="pointer-events-none text-center">
                    <span className="atelier-label block text-[var(--color-mushroom)]">Selected</span>
                    <span className="font-display text-lg text-[var(--color-charcoal)]">{active.name}</span>
                  </div>
                }
              />
            </Suspense>
          ) : (
            <div className="h-[340px] w-full bg-[var(--color-ivory)]/60" />
          )}
        </div>
      </div>

      {/* Material Detail & Accessible Swatch Selector */}
      <div className="space-y-8 lg:col-span-5">
        <div className="space-y-4">
          <span className="atelier-label block text-[var(--color-mushroom)]">
            Material Library · 0{selectedIdx + 1} / 0{materials.length}
          </span>
          <h3 className="font-display text-4xl font-light text-[var(--color-charcoal)]">{active.name}</h3>
          <p className="text-sm text-[var(--color-mushroom)]">
            <span className="font-medium text-[var(--color-charcoal)]">Provenance:</span> {active.origin}
          </p>
          <p className="text-base leading-relaxed text-[var(--color-charcoal)]/90">{active.character}</p>
          <p className="atelier-label pt-1 text-[var(--color-bronze)]">Specified in: {active.usedIn}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="listbox" aria-label="Studio materials">
          {materials.map((mat, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={mat.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                className={`group cursor-pointer border p-2.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-[var(--color-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] text-[var(--color-charcoal)] hover:border-[var(--color-taupe)]'
                }`}
              >
                <div className="mb-2 aspect-square w-full overflow-hidden">
                  <img
                    src={mat.image}
                    alt={mat.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="block text-xs font-medium leading-tight">{mat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
