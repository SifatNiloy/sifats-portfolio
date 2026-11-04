import React, { useState, useEffect } from 'react';
import { SmoothScrollProvider, useSmoothScroll } from './components/layout/SmoothScrollProvider';
import { LeftProgressNav } from './components/layout/LeftProgressNav';
import { CursorAndQuickViewDock } from './components/layout/CursorAndQuickViewDock';
import { RoleLensSwitcher } from './components/layout/RoleLensSwitcher';
import { CompanionMascot } from './components/mascot/CompanionMascot';
import { CustomSketchCursor } from './components/cursor/CustomSketchCursor';
import { RecruiterQuickViewModal } from './components/modals/RecruiterQuickViewModal';

import { HeroScene } from './components/scenes/HeroScene';
import { AboutScene } from './components/scenes/AboutScene';
import { MetaphorScene } from './components/scenes/MetaphorScene';
import { JourneyScene } from './components/scenes/JourneyScene';
import { SkillsScene } from './components/scenes/SkillsScene';
import { ProjectsScene } from './components/scenes/ProjectsScene';
import { CreativeScene } from './components/scenes/CreativeScene';
import { FooterScene } from './components/scenes/FooterScene';

import { RoleLens, SectionId, SECTIONS } from './types';

const PortfolioMain: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<RoleLens>('fullstack');
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Sync role lens with URL query parameter ?focus=
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const focusParam = params.get('focus') as RoleLens | null;
    if (focusParam && ['backend', 'ai', 'fullstack', 'mobile'].includes(focusParam)) {
      setCurrentRole(focusParam);
    } else {
      setCurrentRole('fullstack');
    }
  }, []);

  const handleRoleChange = (role: RoleLens) => {
    setCurrentRole(role);
    const url = new URL(window.location.href);
    if (role === 'fullstack') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', role);
    }
    window.history.replaceState({}, '', url.toString());
  };

  // Track global scroll progress and active section with requestAnimationFrame throttling (60fps locked)
  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(Math.max(window.scrollY / totalScroll, 0), 1);
        setScrollProgress(progress);
      }

      // Check section bounding rects to determine active section
      const sectionElements = SECTIONS.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      }));

      const scrollMid = window.scrollY + window.innerHeight * 0.4;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el) {
          const top = item.el.offsetTop;
          if (scrollMid >= top) {
            setActiveSection((prev) => (prev !== item.id ? item.id : prev));
            break;
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#fbfaf6] text-[#1e293b] select-auto">
      {/* Custom Particle Magnet Sketch Cursor */}
      <CustomSketchCursor enabled={cursorEnabled} />

      {/* Persistent Left Section Navigation Bar */}
      <LeftProgressNav activeSection={activeSection} scrollProgress={scrollProgress} />

      {/* Top-Right Role Lens Switcher */}
      <RoleLensSwitcher currentRole={currentRole} onRoleChange={handleRoleChange} />

      {/* Bottom-Left Controls Dock */}
      <CursorAndQuickViewDock
        cursorEnabled={cursorEnabled}
        onToggleCursor={() => setCursorEnabled((prev) => !prev)}
        onOpenQuickView={() => setIsQuickViewOpen(true)}
        scrollProgress={scrollProgress}
      />

      {/* Floating Animated Mascot: Sparky the Architect Pen */}
      <CompanionMascot activeSection={activeSection} scrollProgress={scrollProgress} />

      {/* Recruiter Quick View Modal */}
      <RecruiterQuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        initialRole={currentRole}
      />

      {/* SCENE 1: HERO — Particle Awakening */}
      <HeroScene currentRole={currentRole} onRoleChange={handleRoleChange} />

      {/* SCENE 2: ABOUT ME — Portrait & 3D Unfolding Paper */}
      <AboutScene />

      {/* SCENE 3: ARCHITECTURAL METAPHOR — 4-Stage 3D Living Drawing */}
      <MetaphorScene />

      {/* SCENE 4: MY JOURNEY — 3D Perspective Git Graph Silhouette */}
      <JourneyScene />

      {/* SCENE 5: MY SKILLS — 3D Hatched Skill Cloud */}
      <SkillsScene />

      {/* SCENE 6: MY PROJECTS — 3D Isometric World Walk */}
      <ProjectsScene />

      {/* SCENE 7: BEYOND CODE — Creative Hub */}
      <CreativeScene />

      {/* SCENE 8: INTERACTIVE PAINT FOOTER & CONTACT HUB */}
      <FooterScene onOpenQuickView={() => setIsQuickViewOpen(true)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <SmoothScrollProvider>
      <PortfolioMain />
    </SmoothScrollProvider>
  );
};

export default App;

