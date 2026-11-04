import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const SkillsScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const clustersRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const categories = PORTFOLIO_DATA.skillCategories;

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    if (!section || !pinContainer) return;

    const total = categories.length;
    const ctx = gsap.context(() => {
      // Build pure GSAP ScrollTrigger timeline for 60fps locked performance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3200',
          pin: pinContainer,
          pinSpacing: true,
          scrub: 0.5,
          onEnter: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(pinContainer, { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(pinContainer, { autoAlpha: 1 }),
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.floor(self.progress * total)
            );
            setActiveCategoryIndex(idx);
          },
        },
      });

      // Initial state
      gsap.set(pinContainer, { autoAlpha: 0 });

      // Choreograph each 3D category plane along the Z-axis with dedicated non-overlapping slots
      clustersRef.current.forEach((el, i) => {
        if (!el) return;

        if (i === 0) {
          // Initial active category 0 is already in sharp focus
          gsap.set(el, {
            transformPerspective: 1200,
            z: 0,
            rotateY: 0,
            rotateX: 0,
            opacity: 1,
            filter: 'blur(0px)',
            pointerEvents: 'auto',
          });

          // Exits at the end of its slot (0.7 -> 1.0)
          tl.to(
            el,
            {
              z: 350,
              opacity: 0,
              filter: 'blur(6px)',
              ease: 'power1.in',
              duration: 0.3,
              onComplete: () => {
                el.style.pointerEvents = 'none';
              },
            },
            0.7
          );
        } else {
          // Categories 1..N start deep in background, invisible
          gsap.set(el, {
            transformPerspective: 1200,
            z: -450,
            rotateY: 10,
            rotateX: 4,
            opacity: 0,
            filter: 'blur(8px)',
            pointerEvents: 'none',
          });

          // Fly in from background (i - 0.3 -> i)
          tl.to(
            el,
            {
              z: 0,
              rotateY: 0,
              rotateX: 0,
              opacity: 1,
              filter: 'blur(0px)',
              ease: 'power1.out',
              duration: 0.3,
              onStart: () => {
                el.style.pointerEvents = 'auto';
              },
            },
            i - 0.3
          );

          // If not the last category, fly forward and exit (i + 0.7 -> i + 1.0)
          if (i < total - 1) {
            tl.to(
              el,
              {
                z: 350,
                opacity: 0,
                filter: 'blur(6px)',
                ease: 'power1.in',
                duration: 0.3,
                onComplete: () => {
                  el.style.pointerEvents = 'none';
                },
              },
              i + 0.7
            );
          }
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [categories.length]);

  const currentCategory = categories[activeCategoryIndex] || categories[0];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full bg-[#fbfaf6] overflow-hidden"
      style={{ minHeight: '340vh' }}
    >
      <div
        ref={pinContainerRef}
        className="h-screen w-full flex flex-col justify-between items-center px-4 md:px-8 py-8 relative overflow-hidden opacity-0 invisible"
      >
        {/* Top Minimal Blueprint Bar */}
        <div className="z-20 w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#1e293b]/15 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-handwriting text-3xl md:text-4xl text-[#2563eb] font-bold">
              My skills
            </span>
            <span className="text-xs font-mono text-[#64748b] bg-white/80 px-2 py-0.5 rounded border border-[#1e293b]/15">
              05 / CORE TECHNICAL SKILLS
            </span>
          </div>

          {/* Category Step Markers */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#1e293b]/20 text-xs font-mono">
            {categories.map((c, idx) => (
              <span
                key={c.index}
                className={`transition-colors ${
                  idx === activeCategoryIndex
                    ? 'text-[#2563eb] font-bold underline'
                    : 'text-[#94a3b8]'
                }`}
              >
                0{idx + 1}
              </span>
            ))}
          </div>
        </div>

        {/* Center Stage: 3D Perspective Container (Preserve-3D) */}
        <div
          className="relative w-full max-w-5xl h-[520px] flex items-center justify-center my-auto"
          style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        >
          {categories.map((cat, catIdx) => (
            <div
              key={cat.index}
              ref={(el) => (clustersRef.current[catIdx] = el)}
              className="absolute inset-0 flex flex-col items-center justify-center text-center select-none will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Category Handwritten Header */}
              <div className="mb-6">
                <span className="font-handwriting text-3xl sm:text-5xl text-[#2563eb] font-bold tracking-wide block">
                  * {cat.title} *
                </span>
                <span className="text-xs font-mono text-[#64748b] tracking-widest uppercase mt-1 block">
                  {cat.subtitle}
                </span>
              </div>

              {/* Skill Words Layout: Organic 2-3 Row Grid with Zero Blurriness */}
              <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-4 sm:gap-y-6 max-w-4xl px-4">
                {cat.skills.map((skill) => {
                  const isPrimary = skill.primary;
                  return (
                    <div
                      key={skill.name}
                      className="transition-transform duration-200 hover:scale-105 cursor-default"
                    >
                      {isPrimary ? (
                        /* Primary Daily Driver Skill: Large, Bold Italic, Solid Cobalt Blue with Architectural Shadow & Right Padding to Prevent Glyph Clipping */
                        <span
                          className="font-sketch font-extrabold italic tracking-tight text-3xl sm:text-5xl md:text-6xl text-[#2563eb] inline-block whitespace-nowrap pr-3 sm:pr-4"
                          style={{
                            textShadow: '2px 3px 0px rgba(37, 99, 235, 0.18)',
                          }}
                        >
                          {skill.name}
                        </span>
                      ) : (
                        /* Supporting Skill: Clean Graphite Ink at High Contrast */
                        <span className="font-sketch font-bold italic tracking-tight text-2xl sm:text-4xl md:text-5xl text-[#334155] hover:text-[#1e293b] inline-block whitespace-nowrap pr-2 sm:pr-3">
                          {skill.name}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Bottom-Left HUD */}
        <div className="z-20 w-full max-w-7xl flex justify-between items-end mb-2 pointer-events-none">
          <div className="max-w-md pointer-events-auto">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#2563eb]">
                {currentCategory.index}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-ping" />
            </div>

            <h3 className="font-handwriting text-3xl sm:text-4xl text-[#1e293b] font-bold leading-tight">
              {currentCategory.title}
            </h3>

            <p className="text-xs font-sans text-[#475569] leading-relaxed mt-1 max-w-sm">
              {currentCategory.subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
