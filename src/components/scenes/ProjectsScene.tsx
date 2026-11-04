import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/portfolioData';
import { ExternalLink, ArrowLeft, ArrowRight, Globe, Github, Server, Cpu, Layers, Sparkles, CheckCircle2, Terminal } from 'lucide-react';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const projects = PORTFOLIO_DATA.projects;

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    if (!section || !pinContainer) return;

    const ctx = gsap.context(() => {
      // Locked 60fps GSAP ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2400',
          pin: pinContainer,
          pinSpacing: true,
          scrub: 0.5,
          onEnter: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(pinContainer, { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onUpdate: (self) => {
            const idx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length)
            );
            setActiveProjectIndex(idx);
          },
        },
      });

      gsap.set(pinContainer, { autoAlpha: 0 });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [projects.length]);

  const currentProject: ProjectItem = projects[activeProjectIndex] || projects[0];

  const handleNav = (dir: 'prev' | 'next') => {
    const nextIdx = dir === 'next' ? Math.min(projects.length - 1, activeProjectIndex + 1) : Math.max(0, activeProjectIndex - 1);
    if (sectionRef.current) {
      const start = sectionRef.current.offsetTop;
      const step = 2400 / (projects.length - 1);
      scrollTo(start + nextIdx * step);
    }
  };

  const handleSelectProject = (idx: number) => {
    setActiveProjectIndex(idx);
    if (sectionRef.current) {
      const start = sectionRef.current.offsetTop;
      const step = 2400 / (projects.length - 1);
      scrollTo(start + idx * step);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-[#fbfaf6] overflow-hidden"
      style={{ minHeight: '320vh' }}
    >
      <div
        ref={pinContainerRef}
        className="h-screen w-full flex flex-col justify-between items-center px-4 md:px-8 py-6 md:py-8 overflow-hidden relative opacity-0 invisible"
      >
        {/* Top Header Bar */}
        <div className="z-10 w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#1e293b]/15 pb-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-handwriting text-3xl md:text-4xl text-[#2563eb] font-bold">
                My projects
              </span>
              <span className="text-xs font-mono text-[#64748b] bg-white/80 px-2 py-0.5 rounded border border-[#1e293b]/15">
                06 / FEATURED SHOWCASE
              </span>
            </div>
            <p className="text-xs font-mono text-[#475569] mt-0.5">
              "Production SaaS applications, cloud microservices, and applied AI systems."
            </p>
          </div>

          {/* Interactive Project Switcher Tabs */}
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-sm p-1 rounded-lg border border-[#1e293b]/20 text-xs font-mono shadow-sm">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => handleSelectProject(idx)}
                className={`px-3 py-1 rounded transition-all whitespace-nowrap ${
                  activeProjectIndex === idx
                    ? 'bg-[#2563eb] text-white font-bold shadow-sm'
                    : 'text-[#64748b] hover:text-[#1e293b] hover:bg-[#f4efe6]'
                }`}
              >
                0{idx + 1} · {p.title}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid: Left 55% High-Fidelity Project Showcase Mockup, Right 45% Notebook Details Card */}
        <div className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto min-h-[520px] max-h-[600px]">
          
          {/* LEFT COLUMN (55% / 7 cols): High-Fidelity Interactive Project Mockup */}
          <div className="lg:col-span-7 relative h-full flex items-center justify-center">
            
            {/* PROJECT 1: PEUBI (High-Performance Hardware & Storage Storefront) */}
            {currentProject.id === 'peubi' && (
              <div className="w-full relative animate-fade-in">
                {/* Washi Tape Accent */}
                <div className="absolute -top-3.5 left-8 w-24 h-6 bg-[#fde68a]/80 border-t border-b border-[#f59e0b]/40 rotate-[-2deg] z-20 shadow-sm pointer-events-none" />

                {/* Sticky Note: Personal Project Live on Netlify */}
                <div className="absolute -top-3 right-4 z-20 bg-[#fef08a] border border-[#1e293b] px-3 py-1 rounded shadow-[2px_2px_0px_#1e293b] rotate-[3deg] text-[11px] font-mono font-bold text-[#1e293b] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live on Netlify 🚀</span>
                </div>

                {/* Dark Browser Frame Window */}
                <div className="bg-[#0f172a] border-2 border-[#1e293b] rounded-2xl shadow-sketch-lg overflow-hidden transition-all duration-300 hover:shadow-[8px_8px_0px_#1e293b]">
                  {/* macOS Browser Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e293b] border-b border-[#334155] select-none">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#dc2626]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#d97706]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#10b981] border border-[#059669]/40 inline-block" />
                    </div>

                    {/* URL Bar */}
                    <a
                      href="https://peubi.netlify.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-4 py-1 bg-[#0f172a] hover:bg-[#1e293b] text-[#94a3b8] hover:text-[#38bdf8] text-xs font-mono rounded-md border border-[#334155] transition-colors"
                    >
                      <Globe className="w-3 h-3 text-[#38bdf8]" />
                      <span>https://peubi.netlify.app</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-[#64748b]" />
                    </a>

                    <span className="text-[10px] font-mono text-[#34d399] bg-[#064e3b] px-2 py-0.5 rounded border border-[#059669]/50">
                      SSL SECURE
                    </span>
                  </div>

                  {/* High-Resolution Peubi Image Preview with Click Overlay */}
                  <div className="relative group overflow-hidden bg-[#090d16]">
                    <img
                      src="/peubi.jpg"
                      alt="Peubi E-Commerce Hardware Storefront"
                      className="w-full h-[320px] sm:h-[350px] object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Hover Clickable Action Overlay */}
                    <a
                      href="https://peubi.netlify.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="absolute inset-0 bg-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 text-white"
                    >
                      <div className="px-5 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-mono text-sm font-bold rounded-lg border-2 border-white shadow-lg flex items-center gap-2 transform -translate-y-2 group-hover:translate-y-0 transition-transform">
                        <span>Visit Live Storefront</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono text-[#cbd5e1]">
                        11 hardware products · NVMe, SSD, RAM & USB
                      </span>
                    </a>
                  </div>

                  {/* Browser Footer Metadata Bar */}
                  <div className="flex flex-wrap items-center justify-between px-4 py-2 bg-[#1e293b] border-t border-[#334155] text-[11px] font-mono text-[#94a3b8]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                      <span>Hardware Categories: NVMe · Portable SSD · RAM · USB</span>
                    </div>
                    <span className="text-[#38bdf8] font-bold">Personal Project</span>
                  </div>
                </div>
              </div>
            )}

            {/* PROJECT: EXAM BINARY (Production AI EdTech SaaS Platform) */}
            {currentProject.id === 'exam-binary' && (
              <div className="w-full relative animate-fade-in">
                {/* Washi Tape Accent */}
                <div className="absolute -top-3.5 left-8 w-24 h-6 bg-[#bfdbfe]/80 border-t border-b border-[#3b82f6]/40 rotate-[-2deg] z-20 shadow-sm pointer-events-none" />

                {/* Sticky Note */}
                <div className="absolute -top-3 right-4 z-20 bg-[#dbeafe] border border-[#1e293b] px-3 py-1 rounded shadow-[2px_2px_0px_#1e293b] rotate-[3deg] text-[11px] font-mono font-bold text-[#1e40af] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  <span>Automated AI Exams 🎓</span>
                </div>

                {/* Clean SaaS Window Frame */}
                <div className="bg-[#ffffff] border-2 border-[#1e293b] rounded-2xl shadow-sketch-lg overflow-hidden transition-all duration-300 hover:shadow-[8px_8px_0px_#1e293b]">
                  {/* macOS Browser Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#f8fafc] border-b border-[#e2e8f0] select-none">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#dc2626]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#d97706]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#10b981] border border-[#059669]/40 inline-block" />
                    </div>

                    {/* URL Bar */}
                    <a
                      href="https://exambinary.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-4 py-1 bg-white hover:bg-[#f1f5f9] text-[#475569] hover:text-[#2563eb] text-xs font-mono rounded-md border border-[#cbd5e1] transition-colors"
                    >
                      <Globe className="w-3 h-3 text-[#2563eb]" />
                      <span>exambinary.com</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-[#64748b]" />
                    </a>

                    <span className="text-[10px] font-mono text-[#166534] bg-[#dcfce7] px-2 py-0.5 rounded border border-[#bbf7d0]">
                      PRODUCTION LIVE
                    </span>
                  </div>

                  {/* Real High-Resolution Exam Binary Dashboard Image Preview */}
                  <div className="relative group overflow-hidden bg-[#f1f5f9]">
                    <img
                      src="/exambinary.jpg"
                      alt="Exam Binary Educational AI SaaS Platform"
                      className="w-full h-[320px] sm:h-[350px] object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Hover Clickable Action Overlay */}
                    <a
                      href="https://exambinary.com"
                      target="_blank"
                      rel="noreferrer"
                      className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 text-white"
                    >
                      <div className="px-5 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-mono text-sm font-bold rounded-lg border-2 border-white shadow-lg flex items-center gap-2 transform -translate-y-2 group-hover:translate-y-0 transition-transform">
                        <span>Visit Live Platform</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono text-[#cbd5e1]">
                        Automated AI exams & tutor streaming
                      </span>
                    </a>
                  </div>

                  {/* Browser Footer Metadata Bar */}
                  <div className="flex flex-wrap items-center justify-between px-4 py-2 bg-[#f8fafc] border-t border-[#e2e8f0] text-[11px] font-mono text-[#64748b]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
                      <span>Stack: TypeScript · Express.js · MongoDB · OpenAI API · LangChain</span>
                    </div>
                    <span className="text-[#2563eb] font-bold">Production EdTech</span>
                  </div>
                </div>
              </div>
            )}

            {/* PROJECT 2: PAWSLYF (NEXULYZE) */}
            {currentProject.id === 'nexulyze-pawslyf' && (
              <div className="w-full relative animate-fade-in">
                {/* Washi Tape Accent */}
                <div className="absolute -top-3.5 left-8 w-24 h-6 bg-[#fed7aa]/80 border-t border-b border-[#f97316]/40 rotate-[-2deg] z-20 shadow-sm pointer-events-none" />

                {/* macOS Browser Mockup Frame */}
                <div className="bg-white border-2 border-[#1e293b] rounded-2xl shadow-sketch-lg overflow-hidden">
                  {/* macOS Browser Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#f8fafc] border-b border-[#e2e8f0] select-none">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#dc2626]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#d97706]/40 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-[#10b981] border border-[#059669]/40 inline-block" />
                    </div>

                    {/* URL Bar */}
                    <div className="flex items-center gap-1.5 px-4 py-1 bg-white text-[#475569] text-xs font-mono rounded-md border border-[#cbd5e1]">
                      <Globe className="w-3 h-3 text-[#2563eb]" />
                      <span>pawslyf.com</span>
                    </div>

                    <span className="text-[10px] font-mono text-[#0284c7] bg-[#e0f2fe] px-2 py-0.5 rounded border border-[#bae6fd]">
                      PRODUCTION SYSTEM
                    </span>
                  </div>

                  {/* Left Side Image Area: Filled with Total Dark */}
                  <div className="relative w-full h-[320px] sm:h-[350px] bg-[#020617] flex flex-col items-center justify-center p-6 select-none overflow-hidden">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="w-12 h-12 rounded-xl bg-[#0f172a] border border-[#1e293b] flex items-center justify-center text-[#64748b]">
                        <Terminal className="w-5 h-5 text-[#38bdf8]" />
                      </div>
                      <span className="text-xs font-mono font-bold text-white tracking-wider">
                        PAWSLYF · BACKEND ARCHITECTURE
                      </span>
                      <span className="text-[11px] font-mono text-[#64748b]">
                        Pet-Care Platform Ecosystem
                      </span>
                    </div>
                  </div>

                  {/* Browser Footer Metadata Bar */}
                  <div className="flex flex-wrap items-center justify-between px-4 py-2 bg-[#f8fafc] border-t border-[#e2e8f0] text-[11px] font-mono text-[#64748b]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                      <span>Stack: Node.js · TypeScript · Express.js · PostgreSQL · Docker</span>
                    </div>
                    <span className="text-[#2563eb] font-bold">Nexulyze</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN (45% / 5 cols): Tilted Ruled Notebook Project Sheet */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              key={currentProject.id}
              className="w-full bg-white border-2 border-[#1e293b] rounded-2xl p-6 sm:p-7 shadow-sketch-lg transform rotate-[1deg] transition-all duration-300 animate-fade-in relative"
            >
              {/* Top Tag & Index */}
              <div className="flex items-center justify-between border-b border-[#1e293b]/15 pb-2 mb-2.5">
                <span className="text-xs font-mono font-bold text-[#2563eb] tracking-widest uppercase">
                  {currentProject.index}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border border-[#1e293b] font-semibold ${
                  currentProject.id === 'peubi' ? 'bg-[#fef08a] text-[#1e293b]' : 'bg-[#dbeafe] text-[#1e40af]'
                }`}>
                  {currentProject.tag || 'PRODUCTION SYSTEM'}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-handwriting font-bold text-[#2563eb] mb-1">
                {currentProject.title}
              </h3>

              {/* Mascot Quote Pill */}
              <div className="mb-3 px-3 py-1.5 bg-[#fef08a]/60 border border-[#f59e0b] rounded-md text-xs font-mono text-[#78350f] flex items-center gap-1.5">
                <span>💡</span>
                <span className="italic">"{currentProject.mascotQuote}"</span>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm font-sans text-[#334155] leading-relaxed mb-3">
                {currentProject.summary}
              </p>

              {/* Engineering Highlights */}
              <div className="space-y-1.5 mb-3.5">
                {currentProject.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-[#1e293b] font-medium leading-normal">
                    <span className="text-[#2563eb] font-mono font-bold">▸</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Bar */}
              <div className="pt-2 pb-2.5 border-t border-[#1e293b]/15 text-[11px] font-mono text-[#2563eb] font-semibold">
                {currentProject.tech}
              </div>

              {/* Action Buttons (Only shown when public links exist) */}
              {currentProject.links && currentProject.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#1e293b]/15">
                  {currentProject.links.map((link, idx) => {
                    const isLive = link.label.toLowerCase().includes('live');
                    return (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-[#1e293b] font-bold transition-all shadow-sm ${
                          isLive
                            ? 'bg-[#2563eb] text-white hover:bg-[#1d4ed8] shadow-[2px_2px_0px_#1e293b]'
                            : 'bg-[#f4efe6] text-[#1e293b] hover:bg-[#e2d9cc]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Navigation & Manual Step Controls */}
        <div className="z-10 w-full max-w-7xl flex justify-end items-center text-[11px] font-mono text-[#64748b] pt-2 border-t border-[#1e293b]/15">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => handleNav('prev')}
              disabled={activeProjectIndex === 0}
              title="Previous Project"
              className="p-1.5 bg-white hover:bg-[#fef08a] disabled:opacity-40 text-[#1e293b] border border-[#1e293b] rounded shadow-sm transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-bold text-[#1e293b]">
              0{activeProjectIndex + 1} / 0{projects.length}
            </span>
            <button
              onClick={() => handleNav('next')}
              disabled={activeProjectIndex === projects.length - 1}
              title="Next Project"
              className="p-1.5 bg-white hover:bg-[#fef08a] disabled:opacity-40 text-[#1e293b] border border-[#1e293b] rounded shadow-sm transition-all"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
