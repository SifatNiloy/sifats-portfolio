import React from 'react';
import { Briefcase, GraduationCap, MapPin, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { revealDelay } from '../ui/reveal';

export const AboutScene: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  const facts = [
    { icon: Briefcase, label: 'Currently', value: personal.currentRole },
    { icon: GraduationCap, label: 'Education', value: 'MSc in CSE (Data Science), UIU' },
    { icon: MapPin, label: 'Based in', value: personal.location },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="section bg-paper-light">
      <div className="container-page">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div data-reveal className="reveal-left lg:col-span-5 lg:sticky lg:top-24">
            <figure className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl hatch"
              />
              <div className="relative overflow-hidden rounded-3xl bg-ink shadow-float ring-1 ring-ink/10">
                <picture>
                  <source srcSet="/profile.webp" type="image/webp" />
                  <img
                    src="/profile.jpg"
                    alt="Sifat Niloy writing code at a desk"
                    width={1100}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-[28%_center] brightness-110 contrast-105"
                  />
                </picture>
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/80 px-4 py-3 text-white backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-sm">
                    <span className="block font-semibold">Sifat Niloy</span>
                    <span className="block text-xs text-white/70">{personal.currentRole}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Story */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              kicker="About me"
              id="about-title"
              title={
                <>
                  Backend engineer who connects <span className="marker">systems to intelligence</span>.
                </>
              }
            />

            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-ink-faded">
              {personal.about.map((p, i) => (
                <p key={i} data-reveal style={revealDelay(i * 80)} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>

            <dl data-reveal className="mt-10 grid gap-3 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-4 shadow-sm sm:last:col-span-2"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blueprint">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-mono uppercase tracking-wider text-ink-light">{label}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div
              data-reveal
              className="mt-10 flex flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <blockquote className="flex items-center gap-4">
                <img
                  src="/signature.png"
                  alt="Sifat's signature"
                  width={164}
                  height={120}
                  loading="lazy"
                  className="h-12 w-auto"
                />
                <p className="font-handwriting text-2xl leading-tight text-ink">“{personal.motto}”</p>
              </blockquote>
              <div className="flex gap-2">
                <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-secondary !px-4 !py-2 text-sm">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary !px-4 !py-2 text-sm">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
