import React, { useEffect, useState } from 'react';
import { SECTIONS, SectionId } from '../../types';
import { useSmoothScroll } from './SmoothScrollProvider';

interface LeftProgressNavProps {
  activeSection: SectionId;
  scrollProgress: number; // 0 to 1
}

export const LeftProgressNav: React.FC<LeftProgressNavProps> = ({
  activeSection,
  scrollProgress,
}) => {
  const { scrollTo } = useSmoothScroll();
  const [hoveredSection, setHoveredSection] = useState<SectionId | null>(null);

  // Active section metadata
  const currentSectionMeta = SECTIONS.find((s) => s.id === activeSection) || SECTIONS[0];

  const handleSectionClick = (sectionId: SectionId) => {
    scrollTo(`#${sectionId}`);
  };

  // Calculate tip position (clamped between 0 and 320px)
  const tipPosition = Math.min(Math.max(scrollProgress * 320, 0), 320);

  return (
    <nav
      aria-label="Section Navigation"
      className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-start select-none"
    >
      {/* Container for track and floating pill */}
      <div className="relative h-[320px] w-6 flex items-center justify-center">
        {/* Vertical Track */}
        <div className="relative w-[2px] h-[320px] bg-[#d6cfc2] rounded-full overflow-hidden shadow-inner">
          {/* Active progress fill */}
          <div
            className="w-full bg-[#1e293b] transition-all duration-150 ease-out rounded-full"
            style={{ height: `${Math.min(scrollProgress * 100, 100)}%` }}
          />
        </div>

        {/* Ticks for each section along the track */}
        <div className="absolute inset-0 flex flex-col justify-between items-center pointer-events-none py-1">
          {SECTIONS.map((section, idx) => {
            const isActive = section.id === activeSection;
            return (
              <button
                key={section.id}
                onClick={() => handleSectionClick(section.id)}
                onMouseEnter={() => setHoveredSection(section.id)}
                onMouseLeave={() => setHoveredSection(null)}
                aria-label={`Scroll to ${section.label}`}
                className="pointer-events-auto group relative w-4 h-4 flex items-center justify-center -ml-[7px]"
                style={{ top: `${(idx / (SECTIONS.length - 1)) * 100}%`, position: 'absolute' }}
              >
                {/* Tick dot */}
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-[#2563eb] ring-2 ring-[#2563eb]/30 scale-125'
                      : 'w-1.5 h-1.5 bg-[#8d8272] group-hover:scale-150 group-hover:bg-[#1e293b]'
                  }`}
                />

                {/* Hover label for tick */}
                <span
                  className={`absolute left-6 px-2 py-0.5 rounded bg-[#f4efe6] border border-[#1e293b]/20 text-[11px] font-mono text-[#1e293b] whitespace-nowrap shadow-sm transition-opacity duration-150 pointer-events-none ${
                    hoveredSection === section.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {section.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic floating white pill attached to progress tip */}
        <div
          className="absolute left-6 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#1e293b] rounded-full shadow-[2px_2px_0px_#1e293b] transition-all duration-150 ease-out pointer-events-none whitespace-nowrap"
          style={{ top: `${tipPosition}px` }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse" />
          <span className="text-[11px] font-mono font-semibold tracking-wider text-[#1e293b] uppercase">
            {currentSectionMeta.label}
          </span>
        </div>
      </div>
    </nav>
  );
};

