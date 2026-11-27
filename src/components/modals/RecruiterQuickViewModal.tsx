import React, { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { RoleLens } from '../../types';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

interface RecruiterQuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole: RoleLens;
}

const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const ResumeSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-6 print:mt-4">
    <h3 className="mb-3 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
      {title}
    </h3>
    {children}
  </section>
);

/** Title and organisation on the left, dates on the right. */
const EntryHeading: React.FC<{ title: string; detail?: React.ReactNode; date: string }> = ({ title, detail, date }) => (
  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 print:flex-row print:items-baseline print:justify-between">
    <h4 className="text-sm font-bold text-slate-900">
      {title}
      {detail && <span className="font-normal text-slate-600"> · {detail}</span>}
    </h4>
    <span className="shrink-0 text-[0.8125rem] text-slate-500">{date}</span>
  </div>
);

const ResumeLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target={href.startsWith('mailto') ? undefined : '_blank'}
    rel="noreferrer"
    className="underline decoration-slate-300 underline-offset-2 hover:text-blueprint hover:decoration-blueprint"
  >
    {children}
  </a>
);

export const RecruiterQuickViewModal: React.FC<RecruiterQuickViewModalProps> = ({ isOpen, onClose, initialRole }) => {
  const { lenis } = useSmoothScroll();
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const { personal, experience, skillCategories } = PORTFOLIO_DATA;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Focus the document so arrow keys and Page Down scroll it straight away.
    bodyRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, lenis, onClose]);

  if (!isOpen) return null;

  // The browser uses the page title as the default PDF file name.
  const savePdf = () => {
    const title = document.title;
    document.title = 'Sifat-Niloy-Resume';
    window.print();
    document.title = title;
  };

  const work = experience.filter((e) => e.type === 'work');
  const education = experience.filter((e) => e.type === 'education');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
    >
      {/* Backdrop (must stay the first child: print CSS hides it) */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div
        id="recruiter-quick-view-printable"
        className="relative z-10 flex h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-float animate-modal-in sm:h-[90vh] sm:rounded-xl"
      >
        {/* Toolbar */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 sm:px-10 print:hidden">
          <p id="quick-view-title" className="text-sm font-semibold text-slate-900">
            Resume
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={savePdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blueprint-dark"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable resume */}
        <div
          ref={bodyRef}
          tabIndex={-1}
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain !outline-none px-5 py-6 text-slate-700 sm:px-10 sm:py-8"
        >
          <header>
            <h2 className="font-sketch text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {personal.fullName}
            </h2>
            <p className="mt-1 text-base font-medium text-blueprint">{personal.primaryTitles[initialRole]}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-slate-600">
              <li>{personal.location}</li>
              <li>
                <ResumeLink href={`mailto:${personal.email}`}>{personal.email}</ResumeLink>
              </li>
              <li>
                <ResumeLink href={personal.github}>{shortUrl(personal.github)}</ResumeLink>
              </li>
              <li>
                <ResumeLink href={personal.linkedin}>{shortUrl(personal.linkedin)}</ResumeLink>
              </li>
            </ul>
          </header>

          <p className="mt-5 text-sm leading-relaxed print:mt-3">{personal.summary}</p>

          <ResumeSection title="Skills">
            <dl className="space-y-1.5 text-[0.8125rem] leading-relaxed">
              {skillCategories.map((cat) => (
                <div key={cat.title} className="sm:flex sm:gap-4 print:flex print:gap-4">
                  <dt className="shrink-0 font-semibold text-slate-900 sm:w-44 print:w-44">{cat.title}</dt>
                  <dd>{cat.skills.map((s) => (s.detail ? `${s.name} (${s.detail})` : s.name)).join(', ')}</dd>
                </div>
              ))}
            </dl>
          </ResumeSection>

          <ResumeSection title="Experience">
            <div className="space-y-5 print:space-y-3">
              {work.map((item) => (
                <article key={item.id} className="print-break-inside-avoid">
                  <EntryHeading title={item.title} detail={item.organization} date={item.period} />
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[0.8125rem] leading-relaxed marker:text-slate-400">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Education">
            {education.map((item) => (
              <div key={item.id} className="print-break-inside-avoid">
                <EntryHeading title={item.title} detail={item.organization} date={item.period} />
              </div>
            ))}
          </ResumeSection>
        </div>
      </div>
    </div>
  );
};
