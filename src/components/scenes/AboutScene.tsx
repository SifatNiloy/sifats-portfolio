import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { ExternalLink, Terminal, Cpu, Database, Server, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ========================================================
// AUTHENTIC JAGGED SPIRAL-TORN LEFT EDGE SVG
// ========================================================
const TornSpiralEdgeSVG: React.FC<{ height?: number }> = ({ height = 480 }) => (
  <svg
    width="16"
    height={height}
    viewBox={`0 0 16 ${height}`}
    className="absolute top-0 -left-3.5 h-full w-4 overflow-visible pointer-events-none select-none"
  >
    <path
      d={`
        M 16,0
        L 8,12 L 16,24 L 6,36 L 16,48 L 7,60 L 16,72 L 8,84 L 16,96
        L 6,108 L 16,120 L 7,132 L 16,144 L 8,156 L 16,168 L 6,180 L 16,192
        L 7,204 L 16,216 L 8,228 L 16,240 L 6,252 L 16,264 L 7,276 L 16,288
        L 8,300 L 16,312 L 6,324 L 16,336 L 7,348 L 16,360 L 8,372 L 16,384
        L 6,396 L 16,408 L 8,420 L 16,432 L 7,444 L 16,456 L 8,468 L 16,${height}
        Z
      `}
      fill="#fffefb"
    />
  </svg>
);

export const AboutScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);

  // Animation DOM Refs (Zero useState during scroll scrub for locked 60fps)
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const githubNoteRef = useRef<HTMLDivElement | null>(null);
  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);
  const fullSheetRef = useRef<HTMLDivElement | null>(null);

  const [isHoveringPortrait, setIsHoveringPortrait] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    if (!section || !pinContainer) return;

    // Use gsap.context for bulletproof cleanup and zero DOM pollution
    const ctx = gsap.context(() => {
      // Elements
      const card1 = card1Ref.current;
      const card2 = card2Ref.current;
      const card3 = card3Ref.current;
      const fullSheet = fullSheetRef.current;
      const portrait = portraitRef.current;
      const githubNote = githubNoteRef.current;

      // Initially hide pinContainer so it NEVER shows at scroll 0% (Hero section)
      gsap.set(pinContainer, { autoAlpha: 0 });
      gsap.set(card1, { y: 0, scale: 1, rotate: 2, opacity: 1, pointerEvents: 'auto' });
      gsap.set(card2, { y: 60, scale: 0.92, rotate: -4, opacity: 0, pointerEvents: 'none' });
      gsap.set(card3, { y: 60, scale: 0.92, rotate: 4, opacity: 0, pointerEvents: 'none' });
      gsap.set(fullSheet, { y: 60, scale: 0.88, rotate: -2, opacity: 0, pointerEvents: 'none' });
      gsap.set(portrait, { opacity: 1, y: 0, pointerEvents: 'auto' });
      gsap.set(githubNote, { opacity: 0, y: 25, pointerEvents: 'none' });

      // Pure GSAP ScrollTrigger Timeline: Elegant tactile paper shuffle & page peel (No 3D toys)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3000',
          pin: pinContainer,
          pinSpacing: true,
          scrub: 0.5,
          onEnter: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(pinContainer, { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(pinContainer, { autoAlpha: 1 }),
        },
      });

      // ----------------------------------------------------
      // STAGE 1: Note 01 holds, then peels away to reveal Note 02 (0.00 -> 0.35)
      // ----------------------------------------------------
      tl.to(
        card1,
        {
          y: -50,
          scale: 0.88,
          rotate: -8,
          opacity: 0,
          duration: 0.18,
          ease: 'power2.in',
          onComplete: () => {
            if (card1) card1.style.pointerEvents = 'none';
          },
        },
        0.18
      ).to(
        card2,
        {
          y: 0,
          scale: 1,
          rotate: -2,
          opacity: 1,
          duration: 0.18,
          ease: 'power2.out',
          onStart: () => {
            if (card2) card2.style.pointerEvents = 'auto';
          },
        },
        0.20
      );

      // ----------------------------------------------------
      // STAGE 2: Note 02 holds, then peels away to reveal Note 03 (0.35 -> 0.68)
      // ----------------------------------------------------
      tl.to(
        card2,
        {
          y: -50,
          scale: 0.88,
          rotate: 8,
          opacity: 0,
          duration: 0.18,
          ease: 'power2.in',
          onComplete: () => {
            if (card2) card2.style.pointerEvents = 'none';
          },
        },
        0.50
      ).to(
        card3,
        {
          y: 0,
          scale: 1,
          rotate: 1.5,
          opacity: 1,
          duration: 0.18,
          ease: 'power2.out',
          onStart: () => {
            if (card3) card3.style.pointerEvents = 'auto';
          },
        },
        0.52
      );

      // ----------------------------------------------------
      // STAGE 3: Note 03 peels away & Left column shifts to GitHub (0.68 -> 1.00)
      // ----------------------------------------------------
      tl.to(
        card3,
        {
          y: -50,
          scale: 0.88,
          rotate: -6,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            if (card3) card3.style.pointerEvents = 'none';
          },
        },
        0.74
      )
        // Left Column Transition to GitHub continuation
        .to(portrait, { opacity: 0, y: -25, duration: 0.14, ease: 'power2.in' }, 0.74)
        .to(
          githubNote,
          {
            opacity: 1,
            y: 0,
            duration: 0.16,
            ease: 'power2.out',
            onStart: () => {
              if (githubNote) githubNote.style.pointerEvents = 'auto';
            },
          },
          0.78
        )
        // Right Column: Full Page Engineering Dossier Unfolds
        .to(
          fullSheet,
          {
            y: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.22,
            ease: 'back.out(1.2)',
            onStart: () => {
              if (fullSheet) fullSheet.style.pointerEvents = 'auto';
            },
          },
          0.78
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-[#fbfaf6] text-[#1e293b] select-none"
      style={{ height: '350vh' }}
    >
      {/* Pinned Viewport Container */}
      <div
        ref={pinContainerRef}
        className="opacity-0 invisible h-screen w-full flex items-center justify-center px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ======================================================== */}
          {/* LEFT COLUMN: ENLARGED PORTRAIT FRAME & GITHUB NOTE (5 cols) */}
          {/* ======================================================== */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-start justify-center">

            {/* Handwritten Header */}
            <div className="font-handwriting text-[#2563eb] text-3xl sm:text-4xl font-bold mb-3 tracking-wide">
              About me
            </div>

            {/* ENLARGED PORTRAIT FRAME (Visible 0% -> 74%) */}
            <div
              ref={portraitRef}
              onMouseEnter={() => setIsHoveringPortrait(true)}
              onMouseLeave={() => setIsHoveringPortrait(false)}
              className="relative w-[340px] sm:w-[420px] lg:w-[450px] h-[480px] sm:h-[540px] lg:h-[580px] rounded-[32px] bg-[#ebe5d8] cursor-pointer group transition-transform duration-300 hover:scale-[1.015] shadow-sm will-change-transform"
            >
              {/* Soft Cross-Hatched Pencil Shadow Underneath */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-[32px] pointer-events-none -z-10"
                style={{
                  background:
                    'repeating-linear-gradient(45deg, rgba(30, 41, 59, 0.14) 0px, rgba(30, 41, 59, 0.14) 1.5px, transparent 1.5px, transparent 6px)',
                }}
              />

              {/* Hand-Drawn Double Ink Border SVG Overlay (Responsive with non-scaling-stroke) */}
              <svg
                className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none z-20 overflow-visible"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {/* Primary hand-drawn ink stroke */}
                <rect
                  x="1.8"
                  y="1.8"
                  width="96.4"
                  height="96.4"
                  rx="6.5"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Secondary sketchy offset outline */}
                <rect
                  x="1"
                  y="1"
                  width="98"
                  height="98"
                  rx="7.5"
                  fill="none"
                  stroke="rgba(30, 41, 59, 0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="8 4 16 4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Portrait Image with Illustrated Sketch & Warm Paper Blend */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Sifat Niloy coding in Ubuntu"
                  className="w-full h-full object-cover object-center transition-all duration-500 ease-out"
                  style={{
                    filter: isHoveringPortrait
                      ? 'contrast(1.05) brightness(1.05) saturate(1.1)'
                      : 'contrast(1.15) brightness(1.08) saturate(0.85)',
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                {/* Subtle paper halftone texture */}
                <div className="absolute inset-0 bg-[#f4efe6]/15 mix-blend-multiply pointer-events-none" />

                {/* Bottom Vignette Caption Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#1e293b]/90 backdrop-blur-md text-white px-4 py-2.5 rounded-xl border border-white/20 text-xs font-mono flex items-center shadow-lg">
                  <span className="flex items-center gap-2 text-[#fef08a] font-bold text-xs sm:text-sm">
                    <Terminal className="w-4 h-4" />
                    <span>Sifat Niloy</span>
                  </span>
                </div>
              </div>
            </div>

            {/* "MY JOURNEY CONTINUES ON GITHUB" NOTE (Fades in 74% -> 100%) */}
            <div
              ref={githubNoteRef}
              className="absolute top-12 left-0 w-full max-w-[400px] pointer-events-none will-change-transform"
            >
              <h4 className="font-handwriting text-3xl sm:text-5xl text-[#2563eb] font-bold underline decoration-[#2563eb] decoration-2 underline-offset-6 mb-4 leading-tight">
                My journey continues on GitHub
              </h4>
              <p className="font-handwriting text-xl sm:text-2xl text-[#334155] leading-relaxed mb-6">
                All production repositories, experimental AI agents, schemas, and LLM pipelines are published under{' '}
                <span className="font-bold text-[#1e293b]">github.com/SifatNiloy</span>.
              </p>
              <div className="flex items-center gap-4 text-sm font-mono text-[#1e293b] font-bold pointer-events-auto">
                <a
                  href="https://github.com/SifatNiloy"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1e293b] text-white hover:bg-[#2563eb] rounded-lg shadow-sm transition-colors text-xs font-mono"
                >
                  <span>Open GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com/in/sifat-niloy?originalSubdomain=bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#1e293b] hover:text-[#2563eb] border border-[#1e293b] rounded-lg shadow-sm transition-colors text-xs font-mono"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: 3 LINED NOTEBOOK CARDS & ENGINEERING DOSSIER (7 cols) */}
          {/* ======================================================== */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[520px]">

            {/* Subtle Drafting Board Cross-Hatch Background */}
            <div
              className="absolute w-[440px] sm:w-[500px] lg:w-[540px] h-[500px] rounded-3xl pointer-events-none -z-10"
              style={{
                background: `
                  repeating-linear-gradient(45deg, rgba(120, 110, 95, 0.12) 0px, rgba(120, 110, 95, 0.12) 1.5px, transparent 1.5px, transparent 6px)
                `,
                maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
              }}
            />

            {/* ======================================================== */}
            {/* CARD 1: WHO I AM (0.00 -> 0.35) */}
            {/* ======================================================== */}
            <div
              ref={card1Ref}
              className="absolute z-30 w-[380px] sm:w-[460px] lg:w-[500px] min-h-[480px] bg-[#fffefb] rounded-xl p-8 sm:p-10 text-[#1e293b] select-none will-change-transform"
              style={{
                boxShadow: '0 20px 42px -10px rgba(100, 90, 75, 0.22), 0 4px 12px rgba(100, 90, 75, 0.1)',
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(147, 197, 253, 0.45) 33px, rgba(147, 197, 253, 0.45) 34px)',
                lineHeight: '34px',
              }}
            >
              <TornSpiralEdgeSVG height={480} />

              {/* Top Sticky Tag */}
              <div className="absolute top-4 right-6 bg-[#fef08a] border border-[#1e293b] px-2.5 py-0.5 rounded text-[10px] font-mono font-bold text-[#1e293b] shadow-sm rotate-[2deg]">
                Note 01 / 03
              </div>

              <div className="font-handwriting text-[#2563eb] text-2xl font-bold mb-1">
                Who I am
              </div>

              <h3 className="font-handwriting text-3xl sm:text-4xl font-extrabold text-[#1e293b] mb-3 relative inline-block">
                Sifat Niloy, Dhaka.
                {/* Hand-drawn blue underline */}
                <svg className="absolute -bottom-2 left-0 w-full h-3 overflow-visible text-[#2563eb]" viewBox="0 0 180 10">
                  <path d="M 0,5 Q 90,11 180,4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </h3>

              <p className="font-handwriting text-xl sm:text-2xl text-[#334155] leading-[34px] pt-1 mb-4">
                Software & AI Engineer: I build scalable backend APIs and wire them to modern LLMs to power intelligent systems under the hood.
              </p>

              {/* Meaningful Engineering Spec Box (Replaces 3D toy) */}
              <div className="bg-[#f8fafc] border border-[#1e293b]/20 rounded-lg p-3.5 mt-2 space-y-1.5 font-mono text-xs text-[#334155] shadow-sm">
                <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-1.5 text-[11px] font-bold text-[#2563eb]">
                  <span className="flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5" />
                    <span>SYSTEM ARCHITECTURE FOCUS</span>
                  </span>
                  <span className="bg-[#dbeafe] text-[#1e40af] px-1.5 py-0.2 rounded text-[10px]">PRODUCTION</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#64748b]">Core Stack:</span>
                  <span className="font-bold text-[#0f172a]">TypeScript · Node.js · FastAPI · Python</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#64748b]">Databases:</span>
                  <span className="font-bold text-[#0f172a]">MongoDB · MySQL · PostgreSQL</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#64748b]">Applied Intelligence:</span>
                  <span className="font-bold text-[#0f172a]">OpenAI API · LangChain · RAG</span>
                </div>
              </div>

              {/* Bottom Notebook Footnote */}
              <div className="absolute bottom-4 left-8 right-8 pt-2 border-t border-[#1e293b]/15 flex items-center justify-between text-xs font-mono text-[#64748b]">
                <span>MSc in Data Science · UIU</span>
                <span>Backend & AI Systems</span>
              </div>
            </div>

            {/* ======================================================== */}
            {/* CARD 2: MY PATH (0.20 -> 0.68) */}
            {/* ======================================================== */}
            <div
              ref={card2Ref}
              className="absolute z-30 w-[380px] sm:w-[460px] lg:w-[500px] min-h-[480px] bg-[#fffefb] rounded-xl p-8 sm:p-10 text-[#1e293b] select-none will-change-transform"
              style={{
                boxShadow: '0 20px 42px -10px rgba(100, 90, 75, 0.22), 0 4px 12px rgba(100, 90, 75, 0.1)',
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(147, 197, 253, 0.45) 33px, rgba(147, 197, 253, 0.45) 34px)',
                lineHeight: '34px',
              }}
            >
              <TornSpiralEdgeSVG height={480} />

              <div className="absolute top-4 right-6 bg-[#bfdbfe] border border-[#1e293b] px-2.5 py-0.5 rounded text-[10px] font-mono font-bold text-[#1e40af] shadow-sm rotate-[-2deg]">
                Note 02 / 03
              </div>

              <div className="font-handwriting text-[#2563eb] text-2xl font-bold mb-1">
                My path
              </div>

              <h3 className="font-handwriting text-2xl sm:text-3xl font-extrabold text-[#1e293b] mb-3 relative inline-block">
                Backend APIs & Applied AI Engineering.
                <svg className="absolute -bottom-2 left-0 w-full h-3 overflow-visible text-[#2563eb]" viewBox="0 0 240 10">
                  <path d="M 0,6 Q 120,2 240,6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </h3>

              <p className="font-handwriting text-xl sm:text-2xl text-[#334155] leading-[34px] pt-1 mb-3">
                From architecting scalable backend APIs and cutting latency by 30% at Examinabinary, to rigorous AI evaluation at SuperAnnotate, to shipping intelligent full-stack systems at Nexulyze.
              </p>

              {/* Hand-Drawn Engineering Flowchart Diagram */}
              <div className="bg-[#f0f9ff] border-2 border-dashed border-[#0284c7]/40 rounded-xl p-3.5 my-2">
                <div className="text-[10px] font-mono font-bold text-[#0369a1] tracking-wider uppercase mb-2">
                  ARCHITECTURAL TRANSITION PIPELINE:
                </div>
                <div className="grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="bg-white border border-[#bae6fd] rounded p-1.5 shadow-sm">
                    <span className="text-[10px] font-bold text-[#0284c7] block">ADVANCED CS & DATA</span>
                    <span className="text-xs font-semibold text-[#1e293b]">MSc Data Science</span>
                    <span className="text-[9px] text-[#64748b] block mt-0.5">United Int. University</span>
                  </div>
                  <div className="bg-white border border-[#bae6fd] rounded p-1.5 shadow-sm">
                    <span className="text-[10px] font-bold text-[#f59e0b] block">HIGH-TRAFFIC BACKEND</span>
                    <span className="text-xs font-semibold text-[#1e293b]">Examinabinary</span>
                    <span className="text-[9px] text-[#64748b] block mt-0.5">Backend APIs (-30% ms)</span>
                  </div>
                  <div className="bg-white border border-[#bae6fd] rounded p-1.5 shadow-sm">
                    <span className="text-[10px] font-bold text-[#10b981] block">APPLIED AI & QA</span>
                    <span className="text-xs font-semibold text-[#1e293b]">SuperAnnotate & Nexulyze</span>
                    <span className="text-[9px] text-[#64748b] block mt-0.5">LLM Pipelines & RAG</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-8 right-8 pt-2 border-t border-[#1e293b]/15 flex items-center justify-between text-xs font-mono text-[#64748b]">
                <span>Scalable API Services</span>
                <span>Agile & Production</span>
              </div>
            </div>

            {/* ======================================================== */}
            {/* CARD 3: MY MOTTO (0.52 -> 0.74) */}
            {/* ======================================================== */}
            <div
              ref={card3Ref}
              className="absolute z-30 w-[380px] sm:w-[460px] lg:w-[500px] min-h-[480px] bg-[#fffefb] rounded-xl p-8 sm:p-10 text-[#1e293b] select-none will-change-transform"
              style={{
                boxShadow: '0 20px 42px -10px rgba(100, 90, 75, 0.22), 0 4px 12px rgba(100, 90, 75, 0.1)',
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(147, 197, 253, 0.45) 33px, rgba(147, 197, 253, 0.45) 34px)',
                lineHeight: '34px',
              }}
            >
              <TornSpiralEdgeSVG height={480} />

              <div className="absolute top-4 right-6 bg-[#bbf7d0] border border-[#1e293b] px-2.5 py-0.5 rounded text-[10px] font-mono font-bold text-[#166534] shadow-sm rotate-[2.5deg]">
                Note 03 / 03
              </div>

              <div className="font-handwriting text-[#2563eb] text-2xl font-bold mb-1">
                My motto
              </div>

              <h3 className="font-handwriting text-2xl sm:text-3xl font-extrabold text-[#1e293b] mb-2 leading-snug">
                "Clean architecture first.{' '}
                <span className="relative inline-block text-[#2563eb]">
                  Intelligence
                  <svg className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible text-[#2563eb]" viewBox="0 0 120 10">
                    <path d="M 0,5 Q 60,11 120,4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </span>{' '}
                second."
              </h3>

              <p className="font-handwriting text-xl sm:text-2xl text-[#334155] leading-[34px] pt-1 mb-3">
                Every production feature relies on strictly validated schemas, low-latency API contracts, and rigorously evaluated model outputs.
              </p>

              {/* Meaningful 3-Tier Architecture Blueprint Stack (Replaces 3D toy) */}
              <div className="bg-[#fefce8] border-2 border-[#ca8a04]/40 rounded-xl p-3 my-2 space-y-1.5 font-mono">
                <div className="flex items-center justify-between text-[10px] text-[#854d0e] font-bold uppercase pb-1 border-b border-[#fef08a]">
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>3-TIER SYSTEM SPECIFICATION</span>
                  </span>
                  <span>STABILITY &gt; HYPE</span>
                </div>

                <div className="bg-white/90 border border-[#fde047] rounded p-1.5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#7c3aed]">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>AI Reasoning Layer</span>
                  </span>
                  <span className="text-[10px] text-[#64748b]">LangChain · RAG · Tutors</span>
                </div>

                <div className="bg-white/90 border border-[#fde047] rounded p-1.5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#2563eb]">
                    <Server className="w-3.5 h-3.5" />
                    <span>Low-Latency API Gateway</span>
                  </span>
                  <span className="text-[10px] text-[#64748b]">TypeScript · Express · FastAPI</span>
                </div>

                <div className="bg-white/90 border border-[#fde047] rounded p-1.5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#059669]">
                    <Database className="w-3.5 h-3.5" />
                    <span>Database Foundation</span>
                  </span>
                  <span className="text-[10px] text-[#64748b]">MongoDB · MySQL · PostgreSQL</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-8 right-8 pt-2 border-t border-[#1e293b]/15 flex items-center justify-between text-xs font-mono text-[#64748b]">
                <span>Resilience & Scalability</span>
                <span>Open Source Code</span>
              </div>
            </div>

            {/* ======================================================== */}
            {/* FINALE: LARGE FULL-PAGE NOTEBOOK SHEET WITH SIGNATURE (0.78 -> 1.00) */}
            {/* ======================================================== */}
            <div
              ref={fullSheetRef}
              className="absolute z-40 w-[420px] sm:w-[500px] lg:w-[540px] max-h-[540px] bg-[#fffefb] rounded-2xl p-7 sm:p-9 text-[#1e293b] select-none shadow-sketch-lg will-change-transform overflow-hidden flex flex-col justify-between border-2 border-[#1e293b]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 29px, rgba(147, 197, 253, 0.35) 29px, rgba(147, 197, 253, 0.35) 30px)',
                lineHeight: '30px',
              }}
            >
              <TornSpiralEdgeSVG height={540} />

              {/* Sheet Top Header */}
              <div className="border-b border-[#1e293b]/20 pb-2 mb-2 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#2563eb] uppercase font-bold">
                    ENGINEERING DOSSIER · SUMMARY
                  </span>
                  <h4 className="font-handwriting text-2xl font-bold text-[#1e293b]">
                    {PORTFOLIO_DATA.personal.fullName}
                  </h4>
                </div>
                <div className="text-[10px] font-mono text-[#64748b] bg-white px-2 py-0.5 rounded border border-[#1e293b]/20">
                  {PORTFOLIO_DATA.personal.location}
                </div>
              </div>

              {/* Bio Pillars */}
              <div className="space-y-2 text-xs font-sans text-[#334155] leading-relaxed">
                <p>
                  <strong className="text-[#1e293b] font-mono">Backend Architecture:</strong> Scalable TypeScript & Node.js RESTful APIs optimized for high concurrency with 30% lower latency.
                </p>
                <p>
                  <strong className="text-[#1e293b] font-mono">Applied AI & LLMs:</strong> End-to-end RAG workflows, LangChain & LlamaIndex pipelines, prompt auditing, and AI data evaluation.
                </p>
                <p>
                  <strong className="text-[#1e293b] font-mono">Academic Foundation:</strong> MSc in Computer Science & Engineering (Major in Data Science, United International University).
                </p>
              </div>

              {/* Bottom Signature & GitHub Profile Link */}
              <div className="pt-3 border-t border-[#1e293b]/20 flex items-center justify-between mt-2">
                <div>
                  <span className="text-[10px] font-mono text-[#64748b] block mb-0.5 uppercase tracking-wider">
                    Engineer Signature:
                  </span>
                  {/* Real Handwritten Signature Photo */}
                  <div className="h-9 w-32 overflow-hidden flex items-center">
                    <img
                      src="/sifats-handwritten-sign-photo.PNG"
                      alt="Sifat Niloy handwritten signature"
                      className="h-full w-auto object-contain filter contrast-125 mix-blend-multiply"
                    />
                  </div>
                </div>

                <a
                  href="https://github.com/SifatNiloy"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f8fafc] hover:bg-[#f1f5f9] border border-[#cbd5e1] hover:border-[#2563eb] rounded-lg text-xs font-mono text-[#1e293b] hover:text-[#2563eb] transition-colors shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#2563eb]" />
                  <span>github.com/SifatNiloy</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
