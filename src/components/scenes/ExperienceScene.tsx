import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceScene: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;
  const listRef = useRef<HTMLOListElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(fill, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 60%', scrub: 0.4 },
        }
      );
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-paper-light">
      <div className="container-page">
        <SectionHeading
          index="03"
          kicker="Experience"
          id="experience-title"
          title="Where I've built things."
          description="Two years of shipping production backends, grounded in a graduate degree in data science."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Rail */}
          <div aria-hidden="true" className="absolute left-[19px] top-10 bottom-10 w-0.5 bg-ink/10 sm:left-[23px]">
            <div ref={fillRef} className="h-full w-full origin-top bg-gradient-to-b from-emerald-500 via-orange-400 to-blue-500" />
          </div>

          <ol ref={listRef}>
            {experience.map((item, i) => {
              const Icon = item.type === 'work' ? Briefcase : GraduationCap;
              return (
                <li
                  key={item.id}
                  data-reveal
                  className="relative grid grid-cols-[40px_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[48px_1fr] sm:gap-6"
                >
                  {/* End the rail at the last dot instead of the bottom of the last card. */}
                  {i === experience.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-[60px] bottom-0 w-2 bg-paper-light sm:left-5 sm:top-[68px]"
                    />
                  )}
                  <span
                    className="relative z-10 mt-5 grid h-10 w-10 place-items-center rounded-full border-2 bg-white sm:h-12 sm:w-12"
                    style={{ borderColor: item.color }}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: item.color }} aria-hidden="true" />
                  </span>

                  <article
                    className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-7"
                    style={{ borderTop: `4px solid ${item.color}` }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-paper-cream px-2 py-0.5 font-mono text-xs font-semibold text-ink">
                        {item.period}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-ink-light">
                        {item.type === 'work' ? 'Work' : 'Education'}
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-sketch text-xl sm:text-2xl font-bold leading-snug text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-blueprint">{item.organization}</p>

                    {item.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5 text-sm sm:text-base leading-relaxed text-ink-faded">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: item.color }}
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.tags.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/5 pt-4" aria-label="Technologies">
                        {item.tags.map((tag) => (
                          <li key={tag} className="chip">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
