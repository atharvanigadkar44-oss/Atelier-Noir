/* CUSTOM — not React Bits */
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { BeforeAfterPair } from '../../content/studioData';

export interface BeforeAfterSliderProps {
  pairs: BeforeAfterPair[];
  initialIndex?: number;
}

export function BeforeAfterSlider({ pairs, initialIndex = 0 }: BeforeAfterSliderProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [percent, setPercent] = useState(54);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activePair = pairs[activeIndex] ?? pairs[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(98, Math.max(2, Math.round(raw * 10) / 10));
    setPercent(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPercent(prev => Math.max(0, prev - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPercent(prev => Math.min(100, prev + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPercent(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPercent(100);
    }
  };

  if (!activePair) return null;

  return (
    <div className="space-y-8">
      {/* Pair switcher */}
      <div
        role="tablist"
        aria-label="Architectural transformation comparisons"
        className="flex flex-wrap items-center gap-6 border-b border-[var(--border-hairline)] pb-4"
      >
        {pairs.map((pair, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={pair.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveIndex(idx);
                setPercent(54);
              }}
              className={`min-h-[44px] cursor-pointer text-left transition-colors ${
                selected
                  ? 'text-[var(--color-charcoal)] underline decoration-[var(--color-bronze)] underline-offset-[10px]'
                  : 'text-[var(--color-mushroom)] hover:text-[var(--color-charcoal)]'
              }`}
            >
              <span className="atelier-label block">
                0{idx + 1} · {pair.location}
              </span>
              <span className="font-display text-xl font-normal tracking-tight">{pair.title}</span>
            </button>
          );
        })}
      </div>

      {/* Comparison Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--color-obsidian)] select-none md:aspect-[16/9]"
      >
        {/* After layer (base full frame) */}
        <img
          src={activePair.afterImage}
          alt={activePair.afterAlt}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Before layer (clipped on right to reveal After) */}
        <img
          src={activePair.beforeImage}
          alt={activePair.beforeAlt}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Corner framing labels (zero pill borders) */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 bg-[rgba(33,31,28,0.72)] px-3 py-1.5 backdrop-blur-sm">
          <span className="atelier-label text-[var(--color-ivory)]">{activePair.beforeLabel}</span>
        </div>
        <div className="pointer-events-none absolute top-4 right-4 z-10 bg-[rgba(33,31,28,0.72)] px-3 py-1.5 backdrop-blur-sm">
          <span className="atelier-label text-[var(--color-champagne)]">{activePair.afterLabel}</span>
        </div>

        {/* Hairline Divider & Accessible Slider Handle */}
        <div
          style={{ left: `${percent}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-px bg-[var(--color-ivory)] shadow-[0_0_16px_rgba(33,31,28,0.65)]" />
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${activePair.beforeLabel} and ${activePair.afterLabel} for ${activePair.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          aria-valuetext={`${Math.round(percent)}% structural shell visible`}
          onKeyDown={handleKeyDown}
          style={{ left: `${percent}%` }}
          className="cursor-target absolute top-1/2 z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-[var(--color-champagne)] bg-[rgba(33,31,28,0.88)] text-[var(--color-ivory)] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        >
          <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      {/* Caption footer */}
      <div className="flex flex-col justify-between gap-2 text-sm text-[var(--color-mushroom)] sm:flex-row sm:items-center">
        <p>{activePair.scope}</p>
        <span className="atelier-label tabular-nums text-[var(--color-charcoal)]">
          Shell {Math.round(percent)}% · Completed {Math.round(100 - percent)}%
        </span>
      </div>
    </div>
  );
}
