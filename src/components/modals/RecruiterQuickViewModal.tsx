import React, { useState, useEffect } from 'react';
import { X, Printer, ExternalLink, Check, Copy } from 'lucide-react';
import { PORTFOLIO_DATA, RoleLens } from '../../data/portfolioData';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

interface RecruiterQuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: RoleLens;
}

export const RecruiterQuickViewModal: React.FC<RecruiterQuickViewModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'fullstack',
}) => {
  const [activeFilter, setActiveFilter] = useState<RoleLens>(
    initialRole === 'all' || initialRole === 'qa' ? 'fullstack' : initialRole
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { lenis } = useSmoothScroll();

  // Scroll lock & Lenis pause to guarantee modal scrolling works 100% reliably
  useEffect(() => {
    if (!isOpen) return;

    // Temporarily stop Lenis smooth scrolling so wheel events go directly to the modal
    lenis?.stop();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      lenis?.start();
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, lenis]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Filter projects by role focus
  const filteredProjects = PORTFOLIO_DATA.projects.filter(
    (p) => !p.roleFocus || p.roleFocus.includes(activeFilter)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in print:static print:inset-auto print:p-0 print:bg-transparent print:backdrop-blur-none print:block print:z-auto"
    >
      {/* Click outside backdrop */}
      <div className="absolute inset-0 print:hidden" onClick={onClose} />

      {/* Modal Card */}
      <div
        id="recruiter-quick-view-printable"
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        className="modal-card relative w-full max-w-4xl h-[88vh] max-h-[88vh] bg-[#fbfaf6] border-2 border-[#1e293b] rounded-xl shadow-[8px_8px_0px_#1e293b] overflow-hidden flex flex-col z-10 print:static print:w-full print:max-w-none print:h-auto print:max-h-none print:shadow-none print:border-none print:bg-white print:p-0 print:m-0 print:overflow-visible"
      >
        {/* Header Bar (Hidden in Print) */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#f4efe6] border-b-2 border-[#1e293b] select-none shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#1e293b]" />
            <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#1e293b]" />
            <span className="w-3 h-3 rounded-full bg-[#10b981] border border-[#1e293b]" />
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1e293b] ml-2">
              Recruiter Quick View · Sifat Niloy
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title="Print or Save as PDF"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#fef08a] text-[#1e293b] text-xs font-mono font-bold border border-[#1e293b] rounded shadow-[2px_2px_0px_#1e293b] transition-all active:translate-x-[1px] active:translate-y-[1px]"
            >
              <Printer className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              title="Close modal"
              className="p-1.5 hover:bg-[#fed7aa] text-[#1e293b] border border-[#1e293b] rounded shadow-[2px_2px_0px_#1e293b] transition-all active:translate-x-[1px] active:translate-y-[1px]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Role Filter Tabs (Hidden in Print) */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-[#fcfbf7] border-b border-[#1e293b]/20 overflow-x-auto shrink-0 print:hidden">
          <span className="text-xs font-mono text-[#64748b]">Filter by Lens:</span>
          {[
            { id: 'fullstack', label: 'Full-Stack' },
            { id: 'backend', label: 'Backend' },
            { id: 'ai', label: 'AI & LLMs' },
            { id: 'mobile', label: 'Mobile App' },
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveFilter(r.id as RoleLens)}
              className={`px-3 py-1 text-xs font-mono rounded transition-all whitespace-nowrap ${
                activeFilter === r.id
                  ? 'bg-[#2563eb] text-white font-bold shadow-[2px_2px_0px_#1e293b]'
                  : 'bg-[#f4efe6] text-[#475569] hover:bg-[#e2d9cc] border border-[#1e293b]/20'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Scrollable Printable Content (Takes flex-1 and min-h-0 so overflow-y-auto scrolls smoothly) */}
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="p-6 md:p-8 overflow-y-auto flex-1 min-h-0 overscroll-contain space-y-6 text-[#1e293b] font-sans print:p-0 print:overflow-visible print:h-auto print:max-h-none print:space-y-4"
        >
          {/* Top Profile Summary */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b-2 border-dashed border-[#1e293b]/30 print:pb-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight font-sketch text-[#1e293b] print:text-2xl">
                {PORTFOLIO_DATA.personal.fullName}
              </h1>
              <p className="text-sm font-mono text-[#2563eb] font-semibold mt-0.5">
                {PORTFOLIO_DATA.personal.primaryTitles[activeFilter]}
              </p>
              <p className="text-xs text-[#64748b] mt-1 font-mono">
                {PORTFOLIO_DATA.personal.location} · {PORTFOLIO_DATA.personal.notebookSummary.headerRole}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fef08a] border border-[#1e293b] rounded text-xs font-mono font-medium shadow-[2px_2px_0px_#1e293b] print:hidden"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied to Clipboard!' : PORTFOLIO_DATA.personal.email}</span>
              </button>
              {/* Clean print contact details */}
              <div className="hidden print:block text-right font-mono text-xs text-[#1e293b]">
                <p className="font-bold">{PORTFOLIO_DATA.personal.email}</p>
                <p className="text-[10px] text-[#64748b] mt-0.5">github.com/SifatNiloy · Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Bio Headline */}
          <div className="bg-[#f4efe6] p-4 rounded-lg border border-[#1e293b]/20 print:bg-[#f8fafc] print:p-3 print:my-2">
            <p className="text-sm leading-relaxed text-[#334155] print:text-xs">
              {PORTFOLIO_DATA.personal.bioCards[0].body} {PORTFOLIO_DATA.personal.bioCards[1].body}
            </p>
          </div>

          {/* Work & Academic Experience */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1e293b] mb-3 flex items-center gap-2 print:text-xs print:mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#f97316] print:hidden" />
              Work & Academic Experience
            </h3>
            <div className="space-y-3.5">
              {PORTFOLIO_DATA.gitTimeline.map((item) => (
                <div
                  key={item.id}
                  className="timeline-card p-3.5 bg-white border border-[#1e293b]/20 rounded-lg shadow-sm print:p-2.5 print:my-1.5 print:border-[#cbd5e1] print:shadow-none print-break-inside-avoid"
                  style={{ borderLeft: `4px solid ${item.branchColor}` }}
                >
                  <div className="flex flex-wrap justify-between items-baseline gap-1 mb-1">
                    <h4 className="font-bold text-sm text-[#1e293b] print:text-xs">{item.title}</h4>
                    <span className="text-xs font-mono text-[#64748b] print:text-[10px]">{item.date}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#2563eb] mb-1 print:text-[11px]">{item.organization}</p>
                  <p className="text-xs text-[#475569] leading-relaxed mb-2 print:text-[11px] print:mb-1">{item.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-mono bg-[#f4efe6] text-[#334155] rounded border border-[#1e293b]/10 print:bg-white print:border-[#e2e8f0] print:text-[9px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-3 print-break-inside-avoid">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1e293b] mb-3 flex items-center gap-2 print:text-xs print:mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2563eb] print:hidden" />
              Key Production & Engineered Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2.5">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="project-card p-4 bg-white border border-[#1e293b]/20 rounded-lg flex flex-col justify-between print:p-2.5 print:border-[#cbd5e1] print:shadow-none print-break-inside-avoid"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#1e293b] mb-1 print:text-xs">{proj.title}</h4>
                    <p className="text-xs text-[#475569] leading-relaxed mb-2.5 print:text-[11px] print:mb-1.5">{proj.summary}</p>
                    <ul className="text-xs text-[#334155] space-y-1 mb-2.5 list-disc list-inside print:text-[10.5px] print:space-y-0.5">
                      {proj.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-[#2563eb] mb-2 print:text-[10px] print:mb-1">{proj.tech}</p>
                    <div className="flex flex-wrap gap-2 print:hidden">
                      {proj.links.map((l, i) => (
                        <a
                          key={i}
                          href={l.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono text-[#1e293b] hover:text-[#2563eb] underline flex items-center gap-1"
                        >
                          <span>{l.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Overview */}
          <div className="space-y-3 print-break-inside-avoid">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1e293b] mb-3 flex items-center gap-2 print:text-xs print:mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10b981] print:hidden" />
              Core Technical Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 print:grid-cols-3 print:gap-2">
              {PORTFOLIO_DATA.skillCategories.map((cat) => (
                <div key={cat.index} className="p-3 bg-[#fcfbf7] border border-[#1e293b]/15 rounded print:p-2 print:bg-white print:border-[#e2e8f0]">
                  <h5 className="font-mono text-xs font-bold text-[#1e293b] mb-1.5 print:text-[10.5px] print:mb-0.5">{cat.title}</h5>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          s.primary
                            ? 'bg-[#dbeafe] text-[#1e40af] font-semibold border border-[#93c5fd] print:bg-slate-100 print:text-slate-800'
                            : 'bg-white text-[#64748b] border border-[#e2e8f0]'
                        }`}
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
