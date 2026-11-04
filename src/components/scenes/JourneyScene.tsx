import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA, GitTimelineItem } from '../../data/portfolioData';
import { Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const JourneyScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const timelineItems = PORTFOLIO_DATA.gitTimeline;

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    const svg = svgRef.current;
    if (!section || !pinContainer || !svg) return;

    const ctx = gsap.context(() => {
      // 1. Dynamic getTotalLength setup for all branches
      const paths = svg.querySelectorAll<SVGPathElement>('.git-branch-path');

      paths.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      });

      // Track last index to avoid re-rendering React on every scroll frame (60fps locked)
      let lastIdx = -1;

      // 2. GSAP timeline animating strokeDashoffset and serial reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3200',
          pin: pinContainer,
          pinSpacing: true,
          scrub: 0.8,
          onEnter: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(pinContainer, { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onUpdate: (self) => {
            const idx = Math.min(
              timelineItems.length - 1,
              Math.floor((self.progress / 0.85) * timelineItems.length)
            );
            if (idx !== lastIdx) {
              lastIdx = idx;
              setActiveItemIndex(idx);
            }
          },
        },
      });

      gsap.set(pinContainer, { autoAlpha: 0 });

      // Animate each path cleanly and serially along the timeline
      paths.forEach((path, pIdx) => {
        let start = 0;
        let duration = 1;
        if (pIdx === 0) {
          // Base contour draws from start to end
          start = 0;
          duration = 1;
        } else if (pIdx === 1) {
          // Blue education / foundations branch
          start = 0.05;
          duration = 0.35;
        } else if (pIdx === 2) {
          // Orange backend branch (Exambinary)
          start = 0.35;
          duration = 0.28;
        } else if (pIdx === 3) {
          // Emerald Nexulyze SWE II branch
          start = 0.55;
          duration = 0.28;
        } else if (pIdx === 4) {
          // Violet AI focus branch
          start = 0.75;
          duration = 0.25;
        }

        tl.to(
          path,
          {
            strokeDashoffset: 0,
            ease: 'power1.inOut',
            duration,
          },
          start
        );
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [timelineItems.length]);

  const activeItem: GitTimelineItem = timelineItems[activeItemIndex] || timelineItems[0];

  // Exact 5 commit nodes matching chronological career milestones
  const commitNodes = [
    {
      x: 270,
      y: 790,
      badgeX: 295,
      badgeY: 772,
      badgeW: 265,
      lineX2: 295,
      lineY2: 790,
      label: '2020–2023 · CS Foundations',
      color: '#3b82f6',
    },
    {
      x: 210,
      y: 260,
      badgeX: 60,
      badgeY: 195,
      badgeW: 295,
      lineX2: 355,
      lineY2: 213,
      label: '2023–2025 · MSc in Data Science',
      color: '#6366f1',
    },
    {
      x: 385,
      y: 495,
      badgeX: 410,
      badgeY: 477,
      badgeW: 295,
      lineX2: 410,
      lineY2: 495,
      label: '2024–2026 · Exambinary Backend',
      color: '#f97316',
    },
    {
      x: 595,
      y: 355,
      badgeX: 460,
      badgeY: 285,
      badgeW: 280,
      lineX2: 560,
      lineY2: 321,
      label: 'Jun 2026 · Nexulyze (SWE II)',
      color: '#10b981',
    },
    {
      x: 575,
      y: 155,
      badgeX: 360,
      badgeY: 85,
      badgeW: 300,
      lineX2: 540,
      lineY2: 121,
      label: 'Present · Advanced Backend & AI',
      color: '#8b5cf6',
    },
  ];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full bg-[#fbfaf6] overflow-hidden select-none"
      style={{ minHeight: '380vh' }}
    >
      <div
        ref={pinContainerRef}
        className="h-screen w-full flex flex-col justify-between items-center px-4 md:px-8 py-8 overflow-hidden relative opacity-0 invisible"
      >
        {/* Top Header Bar */}
        <div className="z-10 w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#1e293b]/15 pb-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-handwriting text-3xl md:text-4xl text-[#2563eb] font-bold">
                My journey
              </span>
              <span className="text-xs font-mono text-[#64748b] bg-white/80 px-2.5 py-1 rounded border border-[#1e293b]/15">
                04 / CAREER & ENGINEERING TIMELINE
              </span>
            </div>
            <p className="text-xs font-mono text-[#475569] mt-0.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#2563eb]" />
              <code className="bg-[#1e293b] text-white px-2 py-0.5 rounded text-[11px]">
                git log --graph --oneline --all
              </code>
            </p>
          </div>

          {/* Clean Milestone Step Progress Indicator */}
          <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-[#1e293b]/20 text-xs font-mono shadow-sm">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: activeItem.branchColor }}
            />
            <span className="text-[#64748b]">Milestone:</span>
            <span className="font-bold text-[#1e293b]">
              0{activeItemIndex + 1} / 0{timelineItems.length}
            </span>
            <span className="text-[#2563eb] font-bold pl-1 border-l border-[#1e293b]/20">
              {activeItem.hash}
            </span>
          </div>
        </div>

        {/* Main Grid: Left 35% Story Card, Right 65% Anatomical Silhouette SVG */}
        <div className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto min-h-[600px] lg:h-[660px]">
          
          {/* LEFT COLUMN (Story Card) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div
              key={activeItem.id}
              className="bg-white border-2 border-[#1e293b] rounded-2xl p-6 sm:p-7 shadow-sketch-lg transform transition-all duration-300 animate-fade-in"
              style={{
                borderTop: `6px solid ${activeItem.branchColor}`,
                transform: 'rotate(-1deg)',
              }}
            >
              {/* Category & Date */}
              <div className="flex justify-between items-center border-b border-[#1e293b]/15 pb-2.5 mb-3">
                <span className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#64748b]">
                  {activeItem.category}
                </span>
                <span className="text-xs font-mono font-bold text-[#1e293b] bg-[#f4efe6] px-2.5 py-0.5 rounded border border-[#1e293b]/20">
                  {activeItem.date}
                </span>
              </div>

              {/* Title & Organization */}
              <h3 className="text-xl sm:text-2xl font-bold font-sketch text-[#1e293b] mb-1 leading-snug">
                {activeItem.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono font-semibold text-[#2563eb] mb-3">
                {activeItem.organization}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-sm font-sans text-[#334155] leading-relaxed mb-5">
                {activeItem.description}
              </p>

              {/* Skill Pill Badges */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#1e293b]/15">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[11px] font-mono bg-[#f4efe6] text-[#1e293b] rounded border border-[#1e293b]/20 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Timeline Status */}
              <div className="mt-4 pt-3 border-t border-dashed border-[#1e293b]/20 flex items-center justify-between text-xs font-mono">
                <span className="text-[#10b981] font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                  Career Progression · 2020 – Present
                </span>
                <span className="text-[#64748b]">
                  Milestone {activeItemIndex + 1} of {timelineItems.length}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Anatomical Profile SVG with Serial Reveal */}
          <div className="lg:col-span-7 relative h-full flex items-center justify-center">
            <div className="w-full h-full relative flex items-center justify-center">
              <svg
                ref={svgRef}
                viewBox="100 80 660 820"
                className="w-full h-full max-h-[640px] relative z-10 overflow-visible select-none will-change-transform"
              >
                <defs>
                  {/* High-contrast drop shadow for commit badges */}
                  <filter id="badgeGlow" x="-10%" y="-20%" width="125%" height="150%">
                    <feDropShadow dx="2" dy="2" stdDeviation="0" floodColor="#1e293b" floodOpacity="0.85" />
                  </filter>
                  <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#2563eb" floodOpacity="0.3" />
                  </filter>
                </defs>

                {/* 1. FAINT PENCIL UNDER-DRAWING */}
                <path
                  d="M 270,860 C 275,770 265,690 235,610 C 175,490 165,340 235,220 C 305,105 465,85 575,155 C 635,195 655,260 642,325 C 636,355 642,370 682,430 C 696,450 684,468 652,474 C 668,492 670,508 646,518 C 665,530 660,548 635,556 C 644,595 630,632 582,638 C 510,646 475,635 458,690 C 445,735 455,800 470,860"
                  fill="none"
                  stroke="rgba(30, 41, 59, 0.15)"
                  strokeDasharray="4 4"
                  strokeWidth="2.5"
                />

                {/* 2. BASE PROFILE INK CONTOUR */}
                <path
                  className="git-branch-path"
                  d="M 270,860 C 275,770 265,690 235,610 C 175,490 165,340 235,220 C 305,105 465,85 575,155 C 635,195 655,260 642,325 C 636,355 642,370 682,430 C 696,450 684,468 652,474 C 668,492 670,508 646,518 C 665,530 660,548 635,556 C 644,595 630,632 582,638 C 510,646 475,635 458,690 C 445,735 455,800 470,860"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 3. BLUE EDUCATION & FOUNDATIONS BRANCH */}
                <path
                  className="git-branch-path"
                  d="M 270,790 C 195,670 140,480 210,260 C 275,120 450,95 565,175 C 620,215 635,275 642,325"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* 4. ORANGE BACKEND (EXAMBINARY) BRANCH */}
                <path
                  className="git-branch-path"
                  d="M 235,610 C 280,520 345,455 385,495 C 420,530 390,615 340,605 C 295,595 310,515 355,510 C 415,505 445,595 458,690"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* 5. EMERALD NEXULYZE SWE II BRANCH */}
                <path
                  className="git-branch-path"
                  d="M 255,680 C 205,520 220,310 335,205 C 435,125 560,165 605,275 C 625,320 610,345 595,355"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* 6. VIOLET ADVANCED BACKEND & AI BRANCH */}
                <path
                  className="git-branch-path"
                  d="M 385,495 C 440,430 490,320 575,155"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* COMMIT NODES & BADGES WITH SERIAL REVEAL */}
                {commitNodes.map((node, idx) => {
                  const isVisible = idx <= activeItemIndex;
                  const isCurrent = idx === activeItemIndex;

                  return (
                    <g
                      key={node.label}
                      className="commit-node-group cursor-pointer select-none"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                        transformOrigin: `${node.x}px ${node.y}px`,
                        pointerEvents: isVisible ? 'auto' : 'none',
                        transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      onClick={() => setActiveItemIndex(idx)}
                    >
                      {/* Connection leader line from node to badge */}
                      <line
                        x1={node.x}
                        y1={node.y}
                        x2={node.lineX2}
                        y2={node.lineY2}
                        stroke={node.color}
                        strokeWidth={isCurrent ? 2.2 : 1.5}
                        strokeDasharray={isCurrent ? 'none' : '3 3'}
                        className="transition-all duration-300"
                      />

                      {/* Readable Badge Pill Container */}
                      <g transform={`translate(${node.badgeX}, ${node.badgeY})`}>
                        <rect
                          width={node.badgeW}
                          height="36"
                          rx="8"
                          fill={isCurrent ? '#fef08a' : '#ffffff'}
                          stroke="#1e293b"
                          strokeWidth={isCurrent ? 2.5 : 1.8}
                          filter="url(#badgeGlow)"
                          className="transition-all duration-300"
                        />
                        {/* Colored indicator dot */}
                        <circle cx="16" cy="18" r={isCurrent ? 6 : 4.5} fill={node.color} />
                        {/* Crisp Monospace Label */}
                        <text
                          x="30"
                          y="23"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="12.5"
                          fontWeight={isCurrent ? 800 : 700}
                          fill="#1e293b"
                        >
                          {node.label}
                        </text>
                      </g>

                      {/* Main Node Circle on Contour */}
                      <g transform={`translate(${node.x}, ${node.y})`}>
                        {isCurrent && (
                          <circle r="18" fill={node.color} opacity="0.35" className="animate-ping" />
                        )}
                        <circle
                          r={isCurrent ? 10 : 7}
                          fill="#ffffff"
                          stroke={node.color}
                          strokeWidth={isCurrent ? 4 : 3}
                          filter="url(#nodeGlow)"
                          className="transition-all duration-300"
                        />
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

        </div>

        {/* Bottom Status Bar */}
        <div className="z-10 w-full max-w-7xl flex items-center text-xs font-mono text-[#64748b] pt-2.5 border-t border-[#1e293b]/15">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#10b981]" />
            <span>Interactive timeline · Click any milestone node to view details</span>
          </div>
        </div>
      </div>
    </section>
  );
};
