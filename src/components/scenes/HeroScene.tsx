import React from 'react';
import { ArrowDown, ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { ROLE_LENSES, RoleLens } from '../../types';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';
import { ParticleName } from '../ui/ParticleName';

interface HeroSceneProps {
  currentRole: RoleLens;
  onRoleChange: (role: RoleLens) => void;
  onOpenQuickView: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ currentRole, onRoleChange, onOpenQuickView }) => {
  const { scrollTo } = useSmoothScroll();
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper-light paper-dots pt-24 pb-10 sm:pt-28"
    >
      {/* Soft colour wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 text-center sm:px-8">
        <p className="hero-in inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-xs sm:text-sm text-ink-faded shadow-sm backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {personal.availability}
          <span className="hidden sm:inline text-ink-pencil">·</span>
          <span className="hidden sm:inline">{personal.location}</span>
        </p>

        <h1 id="hero-title" className="sr-only">
          Sifat Niloy, {personal.primaryTitles[currentRole]}
        </h1>

        <div className="hero-in mt-6 flex w-full justify-center sm:mt-8" style={{ animationDelay: '80ms' }}>
          <ParticleName />
        </div>

        <p
          key={currentRole}
          className="mt-4 sm:mt-6 font-mono text-sm sm:text-lg md:text-xl font-semibold uppercase tracking-[0.2em] text-ink animate-fade-in"
        >
          {personal.primaryTitles[currentRole]}
        </p>

        <p
          key={`${currentRole}-tagline`}
          className="mt-4 max-w-2xl text-base sm:text-lg text-ink-faded leading-relaxed text-pretty animate-fade-in"
        >
          {personal.taglines[currentRole]}{' '}
          <span className="text-ink font-medium">Currently {personal.currentRole}.</span>
        </p>

        {/* Role lens */}
        <div className="hero-in mt-6 flex flex-col items-center gap-2" style={{ animationDelay: '160ms' }}>
          <span className="text-xs font-mono uppercase tracking-wider text-ink-light">View my profile as</span>
          <div
            role="radiogroup"
            aria-label="Role focus"
            className="inline-flex gap-0.5 sm:gap-1 rounded-xl border border-ink/10 bg-white/80 p-1 shadow-sm backdrop-blur"
          >
            {ROLE_LENSES.map((role) => {
              const active = role.id === currentRole;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onRoleChange(role.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-2.5 sm:py-1.5 text-[13px] sm:px-3 sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-faded hover:bg-paper-cream hover:text-ink'
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTAs */}
        <div
          className="hero-in mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={{ animationDelay: '240ms' }}
        >
          <button type="button" onClick={() => scrollTo('#projects')} className="btn btn-primary justify-center">
            View my work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={onOpenQuickView} className="btn btn-secondary justify-center">
            <FileText className="h-4 w-4" aria-hidden="true" />
            View resume
          </button>
          <div className="flex items-center justify-center gap-2 sm:ml-1">
            <a href={personal.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
              <Github className="h-5 w-5" />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={`mailto:${personal.email}`} className="icon-btn" aria-label={`Email ${personal.email}`}>
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

      </div>

      <button
        type="button"
        onClick={() => scrollTo('#about')}
        className="relative mx-auto mt-8 hidden flex-col items-center gap-1 text-xs font-mono uppercase tracking-widest text-ink-light hover:text-ink transition-colors [@media(min-height:760px)]:flex"
      >
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce-slow" aria-hidden="true" />
      </button>
    </section>
  );
};
