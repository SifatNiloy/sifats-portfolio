import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SECTIONS } from '../../types';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

interface FooterSceneProps {
  onOpenQuickView: () => void;
}

export const FooterScene: React.FC<FooterSceneProps> = ({ onOpenQuickView }) => {
  const { scrollTo } = useSmoothScroll();
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const mailto = `mailto:${personal.email}?subject=${encodeURIComponent('Hello Sifat, opportunity to discuss')}`;

  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); fall back to opening the mail client.
      window.location.href = mailto;
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 50,
        spread: 60,
        startVelocity: 28,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#2563eb', '#f59e0b', '#10b981'],
      });
    }
  };

  const contactRows = [
    { icon: Mail, label: 'Email', value: personal.email, href: mailto },
    { icon: Linkedin, label: 'LinkedIn', value: 'in/sifat-niloy', href: personal.linkedin },
    { icon: Github, label: 'GitHub', value: 'SifatNiloy', href: personal.github },
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative bg-ink text-slate-300">
      <div className="absolute inset-0 blueprint-grid-dark opacity-60" aria-hidden="true" />

      <div className="container-page relative py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 md:gap-4 font-mono text-lg md:text-xl text-slate-400">
              <span className="font-semibold text-sky-400">07</span>
              <span className="h-0.5 w-10 md:w-12 bg-white/20" aria-hidden="true" />
              <span className="font-handwriting text-4xl md:text-5xl font-bold leading-none text-sky-400">Contact</span>
            </p>
            <h2
              id="contact-title"
              className="mt-4 font-sketch text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05] text-balance"
            >
              Let's build something reliable together.
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-400 text-pretty">
              I'm open to full-time backend, applied AI and full-stack engineering roles. If you're hiring or have a
              project in mind, my inbox is open and I usually reply within a day.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={mailto} className="btn btn-light justify-center">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-ghost-dark justify-center" aria-live="polite">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <button type="button" onClick={onOpenQuickView} className="btn btn-ghost-dark justify-center">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </button>
            </div>
          </div>

          <div data-reveal className="lg:col-span-5">
            <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              {contactRows.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/5 text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-mono uppercase tracking-wider text-slate-500">{label}</span>
                      <span className="block truncate text-sm sm:text-base font-medium text-white">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 px-5 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/5 text-sky-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-mono uppercase tracking-wider text-slate-500">Location</span>
                  <span className="block text-sm sm:text-base font-medium text-white">
                    {personal.location}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 text-sm">
              {SECTIONS.filter((s) => s.id !== 'hero' && s.id !== 'contact').map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(`#${s.id}`);
                    }}
                    className="inline-block min-w-[2.5rem] py-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} {personal.fullName}</p>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:bg-white hover:text-ink"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
