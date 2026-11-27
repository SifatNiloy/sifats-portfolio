import React, { useCallback, useState } from 'react';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { Navbar } from './components/layout/Navbar';
import { RecruiterQuickViewModal } from './components/modals/RecruiterQuickViewModal';
import { HeroScene } from './components/scenes/HeroScene';
import { AboutScene } from './components/scenes/AboutScene';
import { ApproachScene } from './components/scenes/ApproachScene';
import { ExperienceScene } from './components/scenes/ExperienceScene';
import { SkillsScene } from './components/scenes/SkillsScene';
import { ProjectsScene } from './components/scenes/ProjectsScene';
import { CreativeScene } from './components/scenes/CreativeScene';
import { FooterScene } from './components/scenes/FooterScene';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { DEFAULT_ROLE, isRoleLens, RoleLens } from './types';

/** Reads the `?focus=` lens so recruiters can be sent a role-specific link, e.g. `?focus=backend`. */
const getInitialRole = (): RoleLens => {
  const param = new URLSearchParams(window.location.search).get('focus');
  return isRoleLens(param) ? param : DEFAULT_ROLE;
};

const PortfolioMain: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<RoleLens>(getInitialRole);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useRevealOnScroll();

  const handleRoleChange = useCallback((role: RoleLens) => {
    setCurrentRole(role);
    const url = new URL(window.location.href);
    if (role === DEFAULT_ROLE) url.searchParams.delete('focus');
    else url.searchParams.set('focus', role);
    window.history.replaceState(null, '', url.toString());
  }, []);

  const openQuickView = useCallback(() => setIsQuickViewOpen(true), []);
  const closeQuickView = useCallback(() => setIsQuickViewOpen(false), []);

  return (
    <div className="relative min-h-screen w-full bg-paper-light text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar onOpenQuickView={openQuickView} />

      <main id="main">
        <HeroScene currentRole={currentRole} onRoleChange={handleRoleChange} onOpenQuickView={openQuickView} />
        <AboutScene />
        <ApproachScene />
        <ExperienceScene />
        <SkillsScene />
        <ProjectsScene />
        <CreativeScene />
      </main>

      <FooterScene onOpenQuickView={openQuickView} />

      {/* Must stay a direct child of this wrapper: print CSS shows only the dialog. */}
      <RecruiterQuickViewModal isOpen={isQuickViewOpen} onClose={closeQuickView} initialRole={currentRole} />
    </div>
  );
};

export const App: React.FC = () => (
  <SmoothScrollProvider>
    <PortfolioMain />
  </SmoothScrollProvider>
);

export default App;
