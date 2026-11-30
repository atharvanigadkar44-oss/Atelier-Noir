import { useMemo, useState } from 'react';
import AnimatedList, { type AnimatedListEntry } from '../reactbits/AnimatedList/AnimatedList';
import CountUp from '../reactbits/CountUp/CountUp';
import { getProcessMetrics, getProcessStages } from '../../lib/content';

export function Section07Process() {
  const stages = getProcessStages();
  const metrics = getProcessMetrics();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const listItems: AnimatedListEntry[] = useMemo(
    () =>
      stages.map(stage => ({
        id: stage.id,
        meta: stage.meta,
        title: stage.title,
        description: stage.duration
      })),
    [stages]
  );

  const activeStage = stages[selectedIdx] ?? stages[0];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--color-ivory)] py-20 sm:py-28 lg:py-36"
    >
      <div className="atelier-container space-y-14">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="atelier-label block text-[var(--color-mushroom)]">06 · Architectural Method</span>
            <h2
              id="process-heading"
              className="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] leading-[1.03] font-light text-[var(--color-charcoal)]"
            >
              A Thoughtful Journey. A Beautiful Result.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-mushroom)] lg:col-span-5">
            Five disciplined architectural phases take a commission from initial daylight calibration through artisan stone fabrication to final handover.
          </p>
        </div>

        {/* Synced Horizontal CSS Timeline Progress */}
        <div className="space-y-3">
          <div className="grid grid-cols-5 gap-2">
            {stages.map((stage, idx) => {
              const active = idx === selectedIdx;
              const passed = idx <= selectedIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="cursor-pointer space-y-2 text-left"
                >
                  <div className="h-[2px] w-full bg-[var(--border-hairline)]">
                    <div
                      className={`h-full transition-all duration-300 ${
                        active
                          ? 'w-full bg-[var(--color-bronze)]'
                          : passed
                            ? 'w-full bg-[var(--color-charcoal)]'
                            : 'w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`atelier-label hidden sm:block ${
                      active ? 'text-[var(--color-charcoal)]' : 'text-[var(--color-mushroom)]'
                    }`}
                  >
                    {stage.meta} · {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive AnimatedList + Detail Dossier */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <AnimatedList
              items={listItems}
              initialSelectedIndex={selectedIdx}
              onItemSelect={(_item, index) => setSelectedIdx(index)}
              theme="light"
              frame={false}
              accentColor="#A99680"
              enableArrowNavigation
              loop
              showGradients={false}
              displayScrollbar={false}
              maxHeight="none"
              width="100%"
              gap={10}
              radius={2}
            />
          </div>

          <div className="flex flex-col justify-between gap-8 border border-[var(--border-hairline)] bg-[var(--color-ivory-soft)] p-8 sm:p-10 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="atelier-label text-[var(--color-bronze)]">
                  Phase {activeStage.meta} · {activeStage.duration}
                </span>
                <span className="atelier-label text-[var(--color-mushroom)]">
                  {selectedIdx + 1} / {stages.length}
                </span>
              </div>

              <h3 className="font-display text-4xl font-light text-[var(--color-charcoal)]">{activeStage.title}</h3>
              <p className="text-base leading-relaxed text-[var(--color-charcoal)]/90">{activeStage.summary}</p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <span className="atelier-label block text-[var(--color-mushroom)]">Key Deliverable</span>
              <p className="mt-1.5 font-display text-2xl font-normal text-[var(--color-charcoal)]">
                {activeStage.deliverable}
              </p>
            </div>
          </div>
        </div>

        {/* Process Demonstration Metrics */}
        <div className="grid gap-6 border-t border-[var(--border-hairline)] pt-10 sm:grid-cols-3">
          {metrics.map(item => (
            <div key={item.label} className="space-y-1">
              <div className="font-display text-4xl font-light text-[var(--color-charcoal)] sm:text-5xl">
                <CountUp to={item.value} suffix={item.suffix} mode="count" easing="easeOut" duration={1.5} />
              </div>
              <p className="text-xs tracking-wide text-[var(--color-mushroom)]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
