import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    stage: 1,
    tag: 'STAGE 01 · SYSTEM DESIGN',
    title: 'It starts with architectural intent.',
    subtitle: 'Domain modeling, data contracts, and scalable endpoint specifications.',
    activeIcon: 'sketch',
  },
  {
    stage: 2,
    tag: 'STAGE 02 · BACKEND & VALIDATION',
    title: 'Engineered with strict structure.',
    subtitle: 'Type-safe TypeScript interfaces, Zod schema validation, and low-latency REST endpoints.',
    activeIcon: 'structure',
  },
  {
    stage: 3,
    tag: 'STAGE 03 · PERSISTENCE & PIPELINES',
    title: 'Grounding in robust data.',
    subtitle: 'PostgreSQL relational schemas, MongoDB document storage, and Vector DB embedding index.',
    activeIcon: 'substance',
  },
  {
    stage: 4,
    tag: 'STAGE 04 · INTELLIGENT PRODUCTION',
    title: 'Connecting intelligence to production.',
    subtitle: 'Wiring modern LLM orchestration with LangChain & LlamaIndex for real-time RAG inference.',
    activeIcon: 'life',
  },
];

export const MetaphorScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    const svg = svgRef.current;
    if (!section || !pinContainer || !svg) return;

    const ctx = gsap.context(() => {
      // Elements inside SVG
      const sketchLines = svg.querySelector('.layer-sketch');
      const structureLines = svg.querySelector('.layer-structure');
      const pastelFills = svg.querySelector('.layer-fills');
      const livingPulses = svg.querySelector('.layer-living');

      // Build locked 60fps GSAP timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2800',
          pin: pinContainer,
          pinSpacing: true,
          scrub: 0.5,
          onEnter: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(pinContainer, { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onUpdate: (self) => {
            const idx = Math.min(
              STAGES.length - 1,
              Math.floor(self.progress * STAGES.length)
            );
            setActiveStageIndex(idx);
          },
        },
      });

      // Initial state
      gsap.set(pinContainer, { autoAlpha: 0 });
      gsap.set(sketchLines, { opacity: 1 });
      gsap.set(structureLines, { opacity: 0.15 });
      gsap.set(pastelFills, { opacity: 0 });
      gsap.set(livingPulses, { opacity: 0 });

      // Timeline transitions:
      tl.to(
        structureLines,
        { opacity: 1, duration: 0.3, ease: 'power1.out' },
        0.22
      ).to(
        sketchLines,
        { opacity: 0.35, duration: 0.3 },
        0.22
      );

      tl.to(
        pastelFills,
        { opacity: 1, duration: 0.35, ease: 'power1.out' },
        0.48
      );

      tl.to(
        livingPulses,
        { opacity: 1, duration: 0.35, ease: 'power1.out' },
        0.72
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const currentStage = STAGES[activeStageIndex];

  return (
    <section
      id="metaphor"
      ref={sectionRef}
      className="relative w-full bg-[#fbfaf6] overflow-hidden select-none"
      style={{ minHeight: '340vh' }}
    >
      <div
        ref={pinContainerRef}
        className="h-screen w-full flex flex-col justify-between items-center px-4 md:px-8 py-8 overflow-hidden relative"
      >
        {/* Top Minimal Blueprint Bar */}
        <div className="z-10 w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#1e293b]/15 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-handwriting text-3xl md:text-4xl text-[#2563eb] font-bold">
              Architectural Metaphor
            </span>
            <span className="text-xs font-mono text-[#64748b] bg-white/80 px-2.5 py-1 rounded border border-[#1e293b]/15">
              03 / FROM SKETCH TO INTELLIGENT SYSTEM
            </span>
          </div>

          {/* 4 Stage Pills Bar */}
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#1e293b]/20 text-xs font-mono shadow-sm">
            {STAGES.map((s, idx) => (
              <span
                key={s.stage}
                className={`transition-all ${
                  activeStageIndex === idx
                    ? 'text-[#2563eb] font-bold underline decoration-2'
                    : 'text-[#94a3b8]'
                }`}
              >
                0{s.stage}
              </span>
            ))}
          </div>
        </div>

        {/* Main Grid: Left 30% Stage Text, Right 70% 2.5D Isometric Architecture Blueprint */}
        <div className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto h-[580px]">
          
          {/* LEFT COLUMN (30% / 4 cols): Clean Stage Typography */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="bg-white border-2 border-[#1e293b] rounded-2xl p-6 sm:p-8 shadow-sketch-lg animate-fade-in">
              <div className="flex items-center justify-between border-b border-[#1e293b]/15 pb-2.5 mb-3.5">
                <span className="text-xs font-mono font-bold tracking-widest text-[#2563eb]">
                  {currentStage.tag}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] animate-pulse" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-sketch text-[#1e293b] mb-3 leading-tight">
                "{currentStage.title}"
              </h3>

              <p className="text-sm font-sans text-[#334155] leading-relaxed mb-5">
                {currentStage.subtitle}
              </p>

              {/* Stage Indicators */}
              <div className="pt-3.5 border-t border-[#1e293b]/15 space-y-2 text-xs sm:text-sm font-mono">
                <div className="flex items-center justify-between text-[#64748b]">
                  <span className="font-medium text-[#1e293b]">Tier 1: Persistence Layer</span>
                  <span className={activeStageIndex >= 1 ? 'text-emerald-600 font-bold' : ''}>
                    {activeStageIndex >= 1 ? '● Ready' : '○ Pending'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#64748b]">
                  <span className="font-medium text-[#1e293b]">Tier 2: Backend & APIs</span>
                  <span className={activeStageIndex >= 2 ? 'text-emerald-600 font-bold' : ''}>
                    {activeStageIndex >= 2 ? '● Validated' : '○ Pending'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#64748b]">
                  <span className="font-medium text-[#1e293b]">Tier 3: AI Orchestration</span>
                  <span className={activeStageIndex >= 3 ? 'text-emerald-600 font-bold' : ''}>
                    {activeStageIndex >= 3 ? '● Live' : '○ Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (70% / 8 cols): 2.5D Isometric Software Architecture Blueprint */}
          <div className="lg:col-span-8 relative h-full flex items-center justify-center">
            <svg
              ref={svgRef}
              viewBox="0 0 920 640"
              className="w-full h-full max-h-[580px] select-none overflow-visible"
            >
              <defs>
                {/* Crisp drop shadow for blueprint badge pills */}
                <filter id="badgeShadow" x="-10%" y="-20%" width="125%" height="150%">
                  <feDropShadow dx="2" dy="2.5" stdDeviation="0" floodColor="#1e293b" floodOpacity="0.85" />
                </filter>
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#2563eb" floodOpacity="0.25" />
                </filter>
              </defs>

              {/* ======================================================== */}
              {/* LAYER 1: LOOSE HAND-DRAWN PENCIL SKETCH (Stage 1) */}
              {/* ======================================================== */}
              <g className="layer-sketch" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 5" fill="none">
                {/* Light pencil drafts of the 3 tier platforms */}
                <polygon points="460,390 740,480 460,570 180,480" />
                <polygon points="460,230 700,310 460,390 220,310" />
                <polygon points="460,90 650,160 460,230 270,160" />
              </g>

              {/* ======================================================== */}
              {/* LAYER 3: PASTEL WATERCOLOR FILLS (Stage 3 & 4) */}
              {/* ======================================================== */}
              <g className="layer-fills transition-opacity duration-300">
                {/* Bottom Tier Platform: Soft Mint Emerald (#d1fae5) */}
                <polygon points="460,390 740,480 460,570 180,480" fill="#d1fae5" opacity="0.85" />
                <polygon points="180,480 460,570 460,585 180,495" fill="#a7f3d0" />
                <polygon points="740,480 460,570 460,585 740,495" fill="#6ee7b7" />

                {/* Database Cylinders Fills */}
                <path d="M 280,460 C 280,440 360,440 360,460 L 360,495 C 360,515 280,515 280,495 Z" fill="#e0e7ff" />
                <ellipse cx="320" cy="460" rx="40" ry="16" fill="#c7d2fe" />

                <path d="M 420,485 C 420,465 500,465 500,485 L 500,520 C 500,540 420,540 420,520 Z" fill="#dcfce7" />
                <ellipse cx="460" cy="485" rx="40" ry="16" fill="#bbf7d0" />

                <path d="M 560,460 C 560,440 640,440 640,460 L 640,495 C 640,515 560,515 560,495 Z" fill="#fef3c7" />
                <ellipse cx="600" cy="460" rx="40" ry="16" fill="#fde68a" />

                {/* Middle Tier Platform: Soft Indigo (#e0e7ff) */}
                <polygon points="460,230 700,310 460,390 220,310" fill="#e0e7ff" opacity="0.9" />
                <polygon points="220,310 460,390 460,405 220,325" fill="#c7d2fe" />
                <polygon points="700,310 460,390 460,405 700,325" fill="#a5b4fc" />

                {/* Backend Nodes Fills */}
                <polygon points="320,280 390,255 430,275 360,300" fill="#dbeafe" />
                <polygon points="420,315 490,290 530,310 460,335" fill="#fef08a" />
                <polygon points="520,280 590,255 630,275 560,300" fill="#dbeafe" />

                {/* Top Tier Platform: Warm Amber/Cream (#fef9c3) */}
                <polygon points="460,90 650,160 460,230 270,160" fill="#fef9c3" opacity="0.92" />
                <polygon points="270,160 460,230 460,242 270,172" fill="#fef08a" />
                <polygon points="650,160 460,230 460,242 650,172" fill="#fde047" />

                {/* Neural Core Hexagon Fill */}
                <circle cx="460" cy="150" r="32" fill="#3b82f6" opacity="0.15" />
              </g>

              {/* ======================================================== */}
              {/* LAYER 2: CRISP DARK-INK ARCHITECTURAL SCHEMATIC (Stage 2+) */}
              {/* ======================================================== */}
              <g className="layer-structure" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" fill="none">
                {/* Bottom Platform Outline */}
                <polygon points="460,390 740,480 460,570 180,480" />
                <line x1="180" y1="480" x2="180" y2="495" />
                <line x1="460" y1="570" x2="460" y2="585" />
                <line x1="740" y1="480" x2="740" y2="495" />
                <line x1="180" y1="495" x2="460" y2="585" />
                <line x1="460" y1="585" x2="740" y2="495" />

                {/* PostgreSQL Database Cylinder */}
                <ellipse cx="320" cy="460" rx="40" ry="16" />
                <line x1="280" y1="460" x2="280" y2="495" />
                <line x1="360" y1="460" x2="360" y2="495" />
                <path d="M 280,495 C 280,515 360,515 360,495" />

                {/* MongoDB Database Cylinder */}
                <ellipse cx="460" cy="485" rx="40" ry="16" />
                <line x1="420" y1="485" x2="420" y2="520" />
                <line x1="500" y1="485" x2="500" y2="520" />
                <path d="M 420,520 C 420,540 500,540 500,520" />

                {/* Vector DB Cylinder / Vault */}
                <ellipse cx="600" cy="460" rx="40" ry="16" />
                <line x1="560" y1="460" x2="560" y2="495" />
                <line x1="640" y1="460" x2="640" y2="495" />
                <path d="M 560,495 C 560,515 640,515 640,495" />

                {/* Inter-Tier Routing Conduits (Pipes) */}
                <path d="M 320,440 L 320,380 L 370,345" strokeDasharray="4 4" stroke="#2563eb" strokeWidth="2" />
                <path d="M 460,465 L 460,390" strokeDasharray="4 4" stroke="#10b981" strokeWidth="2" />
                <path d="M 600,440 L 600,380 L 550,345" strokeDasharray="4 4" stroke="#f59e0b" strokeWidth="2" />

                {/* Middle Platform Outline */}
                <polygon points="460,230 700,310 460,390 220,310" />
                <line x1="220" y1="310" x2="220" y2="325" />
                <line x1="460" y1="390" x2="460" y2="405" />
                <line x1="700" y1="310" x2="700" y2="325" />
                <line x1="220" y1="325" x2="460" y2="405" />
                <line x1="460" y1="405" x2="700" y2="325" />

                {/* Node 1: TypeScript Express Gateway */}
                <polygon points="320,280 390,255 430,275 360,300" />
                <line x1="320" y1="280" x2="320" y2="305" />
                <line x1="360" y1="300" x2="360" y2="325" />
                <line x1="430" y1="275" x2="430" y2="300" />
                <line x1="320" y1="305" x2="360" y2="325" />
                <line x1="360" y1="325" x2="430" y2="300" />

                {/* Node 2: Zod Schema Validation Filter */}
                <polygon points="420,315 490,290 530,310 460,335" />
                <line x1="420" y1="315" x2="420" y2="335" />
                <line x1="460" y1="335" x2="460" y2="355" />
                <line x1="530" y1="310" x2="530" y2="330" />
                <line x1="420" y1="335" x2="460" y2="355" />
                <line x1="460" y1="355" x2="530" y2="330" />

                {/* Node 3: FastAPI & Docker Service */}
                <polygon points="520,280 590,255 630,275 560,300" />
                <line x1="520" y1="280" x2="520" y2="305" />
                <line x1="560" y1="300" x2="560" y2="325" />
                <line x1="630" y1="275" x2="630" y2="300" />
                <line x1="520" y1="305" x2="560" y2="325" />
                <line x1="560" y1="325" x2="630" y2="300" />

                {/* Pipes from Middle Tier to Top Tier */}
                <path d="M 370,250 L 370,205 L 430,175" strokeDasharray="4 4" stroke="#2563eb" strokeWidth="2" />
                <path d="M 550,250 L 550,205 L 490,175" strokeDasharray="4 4" stroke="#f59e0b" strokeWidth="2" />

                {/* Top Platform Outline */}
                <polygon points="460,90 650,160 460,230 270,160" />
                <line x1="270" y1="160" x2="270" y2="172" />
                <line x1="460" y1="230" x2="460" y2="242" />
                <line x1="650" y1="160" x2="650" y2="172" />
                <line x1="270" y1="172" x2="460" y2="242" />
                <line x1="460" y1="242" x2="650" y2="172" />

                {/* Neural Orchestrator Core Cube */}
                <polygon points="430,145 460,125 490,145 460,165" />
                <line x1="430" y1="145" x2="430" y2="175" />
                <line x1="460" y1="165" x2="460" y2="195" />
                <line x1="490" y1="145" x2="490" y2="175" />
                <line x1="430" y1="175" x2="460" y2="195" />
                <line x1="460" y1="195" x2="490" y2="175" />
              </g>

              {/* ======================================================== */}
              {/* HIGH-CONTRAST BIG ARCHITECTURAL BLUEPRINT LABELS (Stage 2+) */}
              {/* ======================================================== */}
              <g className="layer-structure">

                {/* --- TIER 3 (TOP): AI & ORCHESTRATION LAYER --- */}
                <g transform="translate(240, 25)">
                  <rect
                    width="440"
                    height="40"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="24" cy="20" r="5" fill="#3b82f6" className="animate-pulse" />
                  <text
                    x="230"
                    y="25"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="14"
                    fontWeight="800"
                    fill="#1e293b"
                    letterSpacing="0.05em"
                  >
                    TIER 3 · AI & ORCHESTRATION LAYER
                  </text>
                </g>

                {/* Top Core Badge: LangChain · OpenAI API · LlamaIndex */}
                <g transform="translate(275, 78)">
                  <rect
                    width="370"
                    height="32"
                    rx="7"
                    fill="#fef08a"
                    stroke="#1e293b"
                    strokeWidth="2"
                    filter="url(#badgeShadow)"
                  />
                  <text
                    x="185"
                    y="21"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    LangChain · OpenAI API · LlamaIndex
                  </text>
                </g>

                {/* --- TIER 2 (MIDDLE): BACKEND API SERVICES --- */}
                {/* Side Tier Bracket */}
                <g transform="translate(25, 275)">
                  <rect
                    width="200"
                    height="32"
                    rx="6"
                    fill="#e0e7ff"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    filter="url(#badgeShadow)"
                  />
                  <text
                    x="100"
                    y="21"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="12.5"
                    fontWeight="bold"
                    fill="#312e81"
                  >
                    TIER 2: BACKEND & APIS
                  </text>
                </g>

                {/* Node 1: Express.js REST APIs */}
                <g transform="translate(205, 335)">
                  <rect
                    width="185"
                    height="36"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#2563eb" />
                  <text
                    x="102"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#1e293b"
                  >
                    Express.js REST APIs
                  </text>
                </g>

                {/* Node 2: Schema Validation (Zod) */}
                <g transform="translate(365, 375)">
                  <rect
                    width="195"
                    height="36"
                    rx="8"
                    fill="#fef08a"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#ca8a04" />
                  <text
                    x="108"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#1e293b"
                  >
                    Schema Validation (Zod)
                  </text>
                </g>

                {/* Node 3: FastAPI Microservices */}
                <g transform="translate(535, 335)">
                  <rect
                    width="185"
                    height="36"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#10b981" />
                  <text
                    x="102"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#1e293b"
                  >
                    FastAPI Microservices
                  </text>
                </g>

                {/* --- TIER 1 (BOTTOM): PERSISTENCE & VECTOR STORAGE --- */}
                {/* Side Tier Bracket */}
                <g transform="translate(25, 465)">
                  <rect
                    width="200"
                    height="32"
                    rx="6"
                    fill="#d1fae5"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    filter="url(#badgeShadow)"
                  />
                  <text
                    x="100"
                    y="21"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="12.5"
                    fontWeight="bold"
                    fill="#065f46"
                  >
                    TIER 1: PERSISTENCE
                  </text>
                </g>

                {/* Cylinder 1: PostgreSQL */}
                <g transform="translate(225, 525)">
                  <rect
                    width="165"
                    height="36"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#2563eb" />
                  <text
                    x="94"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#1e293b"
                  >
                    PostgreSQL (ACID)
                  </text>
                </g>

                {/* Cylinder 2: MongoDB */}
                <g transform="translate(378, 555)">
                  <rect
                    width="165"
                    height="36"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#166534" />
                  <text
                    x="94"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#166534"
                  >
                    MongoDB (Docs)
                  </text>
                </g>

                {/* Cylinder 3: Vector DB */}
                <g transform="translate(530, 525)">
                  <rect
                    width="165"
                    height="36"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="18" cy="18" r="5" fill="#7c3aed" />
                  <text
                    x="94"
                    y="23"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="800"
                    fill="#7c3aed"
                  >
                    Vector DB (RAG)
                  </text>
                </g>

              </g>

              {/* ======================================================== */}
              {/* LAYER 4: LIVING DATA PACKETS & METRIC TELEMETRY (Stage 4) */}
              {/* ======================================================== */}
              <g className="layer-living transition-opacity duration-300">
                {/* Pulsing Synapse Ring around Neural Core */}
                <circle
                  cx="460"
                  cy="150"
                  r="44"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="animate-spin origin-center"
                  style={{ animationDuration: '14s' }}
                />
                <circle cx="460" cy="150" r="11" fill="#38bdf8" filter="url(#softGlow)" />

                {/* Animated Data Packets along conduits */}
                <circle cx="320" cy="410" r="5" fill="#2563eb" className="animate-ping" />
                <circle cx="460" cy="430" r="5" fill="#10b981" className="animate-ping" />
                <circle cx="600" cy="410" r="5" fill="#f59e0b" className="animate-ping" />

                {/* Floating Telemetry Badges - Large, Bold & Ultra-Crisp */}
                <g transform="translate(660, 95)">
                  <rect
                    width="230"
                    height="40"
                    rx="8"
                    fill="#ffffff"
                    stroke="#10b981"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="20" cy="20" r="4.5" fill="#10b981" className="animate-ping" />
                  <text
                    x="126"
                    y="25"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#065f46"
                  >
                    Real-Time RAG Inference
                  </text>
                </g>

                <g transform="translate(685, 255)">
                  <rect
                    width="215"
                    height="40"
                    rx="8"
                    fill="#ffffff"
                    stroke="#2563eb"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="20" cy="20" r="4.5" fill="#2563eb" className="animate-pulse" />
                  <text
                    x="118"
                    y="25"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#1e40af"
                  >
                    -30% API Latency
                  </text>
                </g>

                <g transform="translate(25, 360)">
                  <rect
                    width="205"
                    height="40"
                    rx="8"
                    fill="#ffffff"
                    stroke="#a855f7"
                    strokeWidth="2.2"
                    filter="url(#badgeShadow)"
                  />
                  <circle cx="20" cy="20" r="4.5" fill="#a855f7" className="animate-pulse" />
                  <text
                    x="112"
                    y="25"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="12.5"
                    fontWeight="bold"
                    fill="#6b21a8"
                  >
                    Type-Safe Contracts
                  </text>
                </g>
              </g>
            </svg>
          </div>

        </div>

        {/* Bottom Status Bar */}
        <div className="z-10 w-full max-w-7xl flex justify-end items-center text-xs font-mono text-[#64748b] pt-2.5 border-t border-[#1e293b]/15">
          <span className="font-handwriting text-lg text-[#2563eb]">
            Stage 0{activeStageIndex + 1} of 04 →
          </span>
        </div>
      </div>
    </section>
  );
};
