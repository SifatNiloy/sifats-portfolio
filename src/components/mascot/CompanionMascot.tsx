import React, { useEffect, useState } from 'react';
import { SectionId } from '../../types';

interface CompanionMascotProps {
  activeSection: SectionId;
  scrollProgress: number;
  isSleeping?: boolean;
}

const SECTION_DIALOGUES: Record<SectionId, string> = {
  hero: "Architecting scalable full-stack applications and low-latency backend systems.",
  about: "Deep-dive into Sifat's background in Data Science (UIU) and core engineering philosophy.",
  metaphor: "Interactive 3-tier architecture: Persistence, Backend APIs, and Applied AI orchestration.",
  journey: "Chronological career progression from Computer Science foundations to high-traffic production systems.",
  skills: "Core technical stack spanning modern backend frameworks, databases, and AI tooling.",
  projects: "Featured production platforms: Exam Binary, Pawslyf, and Peubi.",
  creative: "Beyond code: architectural photography, visual systems design, and tech tutorials.",
  contact: "Ready to architect high-impact systems. Open to full-time engineering roles.",
};

export const CompanionMascot: React.FC<CompanionMascotProps> = ({
  activeSection,
  scrollProgress,
}) => {
  const [blinking, setBlinking] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [customQuote, setCustomQuote] = useState<string | null>(null);

  // Blinking loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 200);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Dialogue synchronized to current active scene
  const currentDialogue = customQuote || SECTION_DIALOGUES[activeSection];

  const handleClickMascot = () => {
    setBouncing(true);
    const quips = [
      "Architecting clean code and scalable data layers.",
      "Engineered from first principles with type safety and resilience.",
      "Optimizing API endpoints for low latency and high concurrency.",
      "Connecting modern LLM workflows to robust backend infrastructure.",
      "Turning complex system requirements into elegant production solutions.",
    ];
    const picked = quips[Math.floor(Math.random() * quips.length)];
    setCustomQuote(picked);
    setTimeout(() => {
      setBouncing(false);
      setTimeout(() => setCustomQuote(null), 3500);
    }, 500);
  };

  return (
    <div
      aria-label="Sparky the Companion Mascot"
      className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end pointer-events-none select-none transition-transform duration-300 ease-out"
      style={{
        transform: `translateY(${Math.sin(scrollProgress * Math.PI * 4) * 8}px)`,
      }}
    >
      {/* Speech Bubble */}
      <div
        className="pointer-events-auto max-w-[260px] md:max-w-[300px] mb-2 p-3 bg-[#fffef9] border-2 border-[#1e293b] rounded-lg shadow-[3px_3px_0px_#1e293b] relative text-left transition-all"
        style={{ borderTopColor: '#f59e0b', borderTopWidth: '4px' }}
      >
        <div className="flex items-center gap-1.5 mb-1 pb-1 border-b border-[#1e293b]/10">
          <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-ping" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#b45309] font-bold">
            Sparky · The Architect Pen
          </span>
        </div>
        <p className="text-xs font-mono text-[#1e293b] leading-relaxed">
          {currentDialogue}
        </p>

        {/* Speech Bubble Tail */}
        <div
          className="absolute -bottom-2 right-8 w-3 h-3 bg-[#fffef9] border-r-2 border-b-2 border-[#1e293b] rotate-45"
        />
      </div>

      {/* SVG Animated Character */}
      <button
        onClick={handleClickMascot}
        title="Click Sparky for a tip!"
        aria-label="Sparky Mascot"
        className={`pointer-events-auto relative w-16 h-20 cursor-pointer group transition-transform ${
          bouncing ? 'scale-110 -translate-y-2' : 'hover:scale-105'
        }`}
      >
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-[2px_4px_0px_rgba(30,41,59,0.3)] overflow-visible"
        >
          {/* Animated Glowing Nib aura */}
          <circle
            cx="50"
            cy="110"
            r="8"
            className="fill-blue-400 opacity-60 animate-ping origin-center"
          />

          {/* Pencil Body (Golden Yellow Hexagonal drafting pencil) */}
          <path
            d="M32 30 L68 30 L68 85 L50 110 L32 85 Z"
            fill="#fbbf24"
            stroke="#1e293b"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Hexagonal pencil facet lines */}
          <line x1="44" y1="30" x2="44" y2="85" stroke="#d97706" strokeWidth="2" />
          <line x1="56" y1="30" x2="56" y2="85" stroke="#fef08a" strokeWidth="2" />

          {/* Pencil Wooden cone */}
          <polygon
            points="32,85 68,85 50,110"
            fill="#fed7aa"
            stroke="#1e293b"
            strokeWidth="2.5"
          />

          {/* Graphite / Cyber Nib Tip */}
          <polygon
            points="46,102 54,102 50,112"
            fill="#2563eb"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* Pencil Metal Ferrule */}
          <rect
            x="32"
            y="20"
            width="36"
            height="10"
            fill="#cbd5e1"
            stroke="#1e293b"
            strokeWidth="3"
            rx="2"
          />
          <line x1="32" y1="25" x2="68" y2="25" stroke="#64748b" strokeWidth="1.5" />

          {/* Rubber Eraser Top */}
          <path
            d="M34 20 C34 10, 66 10, 66 20 Z"
            fill="#f472b6"
            stroke="#1e293b"
            strokeWidth="3"
          />

          {/* Cute Eyes */}
          {blinking ? (
            <>
              {/* Closed Eyes line */}
              <line x1="40" y1="52" x2="46" y2="52" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="54" y1="52" x2="60" y2="52" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Open Eyes */}
              <circle cx="43" cy="52" r="3.5" fill="#1e293b" />
              <circle cx="57" cy="52" r="3.5" fill="#1e293b" />
              {/* Eye shine */}
              <circle cx="44.5" cy="50.5" r="1.2" fill="#ffffff" />
              <circle cx="58.5" cy="50.5" r="1.2" fill="#ffffff" />
            </>
          )}

          {/* Cute Smile */}
          <path
            d="M46 62 Q50 67 54 62"
            fill="none"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="38" cy="58" rx="2.5" ry="1.5" fill="#f87171" opacity="0.6" />
          <ellipse cx="62" cy="58" rx="2.5" ry="1.5" fill="#f87171" opacity="0.6" />

          {/* Animated little pencil legs */}
          <g className="transition-transform group-hover:translate-y-[-2px]">
            <line x1="42" y1="85" x2="38" y2="98" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="38" y1="98" x2="33" y2="98" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

            <line x1="58" y1="85" x2="62" y2="98" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="62" y1="98" x2="67" y2="98" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Little architect ruler / set square in hand */}
          <path
            d="M66 58 L78 64 L72 74 Z"
            fill="#60a5fa"
            stroke="#1e293b"
            strokeWidth="1.5"
            opacity="0.9"
          />
        </svg>
      </button>
    </div>
  );
};

