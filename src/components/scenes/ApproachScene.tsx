import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { StageCanvas } from '../ui/StageCanvas';
import { revealDelay } from '../ui/reveal';

const STAGE_LABELS = ['Sketch', 'API', 'Data', 'AI'];

export const ApproachScene: React.FC = () => {
  const stages = PORTFOLIO_DATA.buildStages;
  const [activeStage, setActiveStage] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // On desktop the diagram is sticky and builds up as each stage card crosses the middle of the screen.
  useEffect(() => {
    if (!isDesktop) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardRefs.current.indexOf(entry.target as HTMLLIElement);
            if (idx >= 0) setActiveStage(idx);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [isDesktop]);

  return (
    <section id="approach" aria-labelledby="approach-title" className="section bg-paper-cream/60 border-y border-ink/5">
      <div className="container-page">
        <SectionHeading
          index="02"
          kicker="How I build"
          id="approach-title"
          title="From a rough sketch to an intelligent system."
          description="Every project I ship follows the same path: agree on the contract, build typed and validated APIs, ground them in solid data, then add AI where it adds real value."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <ol className="space-y-4 lg:col-span-5 lg:space-y-6 lg:py-[8vh]">
            {stages.map((stage, i) => {
              const active = isDesktop && i === activeStage;
              return (
                <li
                  key={stage.step}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  data-reveal
                  style={revealDelay(i * 60)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStage(i)}
                    disabled={!isDesktop}
                    aria-pressed={isDesktop ? active : undefined}
                    className={`group w-full rounded-2xl border bg-white p-5 sm:p-6 text-left transition-all duration-300 disabled:cursor-default ${
                      active
                        ? 'border-blueprint/40 shadow-lift ring-1 ring-blueprint/20'
                        : 'border-ink/10 shadow-soft lg:hover:border-ink/20'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold transition-colors ${
                          active ? 'bg-blueprint text-white' : 'bg-blue-50 text-blueprint'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-mono uppercase tracking-wider text-ink-light">
                          Stage {stage.step} · {STAGE_LABELS[i]}
                        </p>
                        <h3 className="mt-1 font-sketch text-lg sm:text-xl font-bold text-ink">{stage.title}</h3>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink-faded">{stage.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools">
                          {stage.tools.map((tool) => (
                            <li key={tool} className="chip">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="hidden md:block lg:col-span-7 order-first lg:order-none" data-reveal>
            <div className="lg:sticky lg:top-28">
              <StageCanvas stage={activeStage} onStageChange={setActiveStage} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
