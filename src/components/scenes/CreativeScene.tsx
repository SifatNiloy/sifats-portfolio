import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { SocialIcon } from '../ui/Icons';
import { revealDelay } from '../ui/reveal';

const ACCENTS = [
  'bg-blue-50 text-blue-600',
  'bg-sky-50 text-sky-600',
  'bg-red-50 text-red-600',
  'bg-emerald-50 text-emerald-600',
];

export const CreativeScene: React.FC = () => (
  <section id="creative" aria-labelledby="creative-title" className="section bg-paper-cream/60 border-y border-ink/5">
    <div className="container-page">
      <SectionHeading
        index="06"
        kicker="Beyond code"
        id="creative-title"
        title="Outside the editor."
        description="Photography, design and teaching keep my eye for detail sharp. Explaining systems on camera makes me better at building them."
      />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {PORTFOLIO_DATA.creative.map((item, i) => (
          <li key={item.url} data-reveal style={revealDelay(i * 70)}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${ACCENTS[i % ACCENTS.length]}`}>
                  <SocialIcon name={item.icon} className="h-5 w-5" />
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-ink-pencil transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-sketch text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-0.5 truncate font-mono text-xs text-ink-light">
                {item.name} · {item.handle}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-faded">{item.description}</p>
              <span className="mt-5 text-sm font-semibold text-blueprint">{item.cta} →</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
