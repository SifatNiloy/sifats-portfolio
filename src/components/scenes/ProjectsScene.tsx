import React from 'react';
import { ArrowUpRight, Database, Github, Globe, Lock, Server } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

const BrowserFrame: React.FC<{ project: ProjectItem; children: React.ReactNode }> = ({ project, children }) => (
  <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-float transition-transform duration-500 group-hover:-translate-y-1">
    <div className="flex items-center gap-3 border-b border-ink/10 bg-slate-50 px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-ink/10 bg-white px-3 py-1 font-mono text-xs text-ink-light">
        {project.url ? (
          <Globe className="h-3 w-3 shrink-0 text-blueprint" aria-hidden="true" />
        ) : (
          <Lock className="h-3 w-3 shrink-0 text-ink-light" aria-hidden="true" />
        )}
        <span className="truncate">{project.url ?? 'internal · private repository'}</span>
      </div>
    </div>
    {children}
  </div>
);

const PawslyfDiagram: React.FC = () => {
  const roles = ['Pet owners', 'Doctors', 'Org admins', 'Super admins'];
  return (
    <div className="relative flex aspect-[16/10] flex-col justify-center gap-4 bg-slate-950 p-5 sm:p-8 font-mono text-xs text-slate-300 blueprint-grid-dark">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {roles.map((r) => (
          <div key={r} className="rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-2 text-center text-[11px] sm:text-xs">
            {r}
          </div>
        ))}
      </div>
      <div className="mx-auto h-5 w-px bg-gradient-to-b from-slate-600 to-sky-400" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-sky-400/50 bg-sky-400/10 px-4 py-3">
        <Server className="h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" />
        <div>
          <p className="font-semibold text-white">Role-based REST API</p>
          <p className="text-[11px] text-slate-400">Auth · access control · org ↔ doctor links</p>
        </div>
      </div>
      <div className="mx-auto h-5 w-px bg-gradient-to-b from-sky-400 to-emerald-400" aria-hidden="true" />
      <div className="mx-auto flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-emerald-200">
        <Database className="h-4 w-4" aria-hidden="true" />
        PostgreSQL · Docker
      </div>
    </div>
  );
};

const ProjectMedia: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const liveLink = project.links.find((l) => l.kind === 'live');
  const body = project.image ? (
    <picture>
      {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        width={1024}
        height={560}
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </picture>
  ) : (
    <PawslyfDiagram />
  );

  return (
    <BrowserFrame project={project}>
      {liveLink ? (
        <a href={liveLink.url} target="_blank" rel="noreferrer" className="block overflow-hidden" aria-label={`Open ${project.title} live site`}>
          {body}
        </a>
      ) : (
        <div className="overflow-hidden">{body}</div>
      )}
    </BrowserFrame>
  );
};

export const ProjectsScene: React.FC = () => {
  const projects = PORTFOLIO_DATA.projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-paper-light">
      <div className="container-page">
        <SectionHeading
          index="05"
          kicker="Projects"
          id="projects-title"
          title="Selected work."
          description="Production platforms I've engineered at work, plus a personal project I designed and shipped end to end."
        />

        <div className="space-y-20 md:space-y-28">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={project.id}
                aria-labelledby={`project-${project.id}`}
                className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div data-reveal className={`lg:col-span-7 ${flip ? 'lg:order-last reveal-right' : 'reveal-left'}`}>
                  <ProjectMedia project={project} />
                </div>

                <div data-reveal className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-semibold text-blueprint">0{i + 1}</span>
                    <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
                    <span className="uppercase tracking-wider text-ink-light">{project.tag}</span>
                  </div>
                  <h3 id={`project-${project.id}`} className="mt-3 font-sketch text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-light">
                    {project.context} · {project.year}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-ink-faded text-pretty">{project.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm sm:text-base leading-relaxed text-ink">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blueprint" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    {project.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.url + link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`btn !py-2 !px-4 text-sm ${link.kind === 'live' ? 'btn-primary' : 'btn-secondary'}`}
                      >
                        {link.kind === 'code' ? (
                          <Github className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        )}
                        {link.label}
                      </a>
                    ))}
                    {project.note && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-ink/20 px-3 py-2 text-sm text-ink-light">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.note}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div data-reveal className="mt-20 text-center">
          <a
            href={PORTFOLIO_DATA.personal.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
