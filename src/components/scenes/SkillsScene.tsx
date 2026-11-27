import React from 'react';
import { PORTFOLIO_DATA, SkillCategory } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillIcon } from '../ui/Icons';
import { revealDelay } from '../ui/reveal';

const CardHeader: React.FC<{ cat: SkillCategory; large?: boolean }> = ({ cat, large }) => (
  <div className="flex items-start gap-3">
    <span
      className={`grid shrink-0 place-items-center rounded-xl transition-colors ${
        large
          ? 'h-12 w-12 bg-blueprint text-white'
          : 'h-10 w-10 bg-blue-50 text-blueprint group-hover:bg-blueprint group-hover:text-white'
      }`}
    >
      <SkillIcon name={cat.icon} className={large ? 'h-6 w-6' : 'h-5 w-5'} />
    </span>
    <div className="min-w-0">
      <h3 className={`font-sketch font-bold text-ink ${large ? 'text-xl sm:text-2xl' : 'text-lg'}`}>{cat.title}</h3>
      <p className="mt-0.5 text-sm text-ink-light">{cat.subtitle}</p>
    </div>
  </div>
);

/** Core strength: one row per skill, with the specific tools spelled out. */
const FeaturedCard: React.FC<{ cat: SkillCategory }> = ({ cat }) => (
  <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-soft sm:p-8">
    <CardHeader cat={cat} large />
    <ul className="mt-6 divide-y divide-ink/5 border-t border-ink/5" aria-label={`${cat.title} skills`}>
      {cat.skills.map((skill) => (
        <li key={skill.name} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <span className="font-medium text-ink sm:shrink-0">{skill.name}</span>
          {skill.detail && <span className="min-w-0 text-sm text-ink-light sm:text-right">{skill.detail}</span>}
        </li>
      ))}
    </ul>
  </div>
);

const CompactCard: React.FC<{ cat: SkillCategory }> = ({ cat }) => (
  <div className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift">
    <CardHeader cat={cat} />
    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${cat.title} skills`}>
      {cat.skills.map((skill) => (
        <li key={skill.name} className="chip !text-sm">
          {skill.detail ? `${skill.name} (${skill.detail})` : skill.name}
        </li>
      ))}
    </ul>
  </div>
);

export const SkillsScene: React.FC = () => {
  const categories = PORTFOLIO_DATA.skillCategories;
  const featured = categories.filter((c) => c.featured);
  const supporting = categories.filter((c) => !c.featured);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section bg-paper-cream/60 border-y border-ink/5">
      <div className="container-page">
        <SectionHeading
          index="04"
          kicker="Skills"
          id="skills-title"
          title="The stack I ship with."
          description="Python and TypeScript backends with LLMs built in, from embeddings and retrieval to streaming APIs."
        />

        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          {featured.map((cat, i) => (
            <li key={cat.title} data-reveal style={revealDelay(i * 80)}>
              <FeaturedCard cat={cat} />
            </li>
          ))}
        </ul>

        {/* Six-column grid: three cards on the first row, two wider cards on the second. */}
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-6 lg:gap-6">
          {supporting.map((cat, i) => (
            <li
              key={cat.title}
              data-reveal
              style={revealDelay(i * 70)}
              className={`${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${
                i === supporting.length - 1 && supporting.length % 2 === 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <CompactCard cat={cat} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
