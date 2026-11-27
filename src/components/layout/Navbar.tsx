import React, { useEffect, useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { SECTIONS, SectionId } from '../../types';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  onOpenQuickView: () => void;
}

const NAV_ITEMS = SECTIONS.filter((s) => s.inNav);

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuickView }) => {
  const { scrollTo, lenis } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  // Scroll progress + active section. Progress is written straight to the DOM so
  // scrolling never re-renders React; state only changes when the section changes.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;

      setScrolled(window.scrollY > 24);

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = 'hero';
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= probe) current = section.id;
      }
      // At the very bottom the contact section may be too short to reach the probe line.
      if (max > 0 && window.scrollY >= max - 4) current = 'contact';
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, lenis]);

  const go = (id: SectionId) => {
    setMenuOpen(false);
    // Wait a frame so the scroll lock is released before scrolling.
    requestAnimationFrame(() => scrollTo(`#${id}`));
  };

  const openResume = () => {
    setMenuOpen(false);
    onOpenQuickView();
  };

  // Only "light up" a nav item for sections that are in the nav.
  const highlighted = NAV_ITEMS.some((n) => n.id === activeSection) ? activeSection : null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? 'bg-paper-light/90 backdrop-blur-md border-b border-ink/10 shadow-[0_1px_0_rgba(30,41,59,0.04)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            go('hero');
          }}
          className="group flex items-center gap-2.5 rounded-md"
          aria-label="Sifat Niloy, back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-sm font-sketch font-bold text-white shadow-soft transition-transform group-hover:-translate-y-0.5">
            <span>
              S<span className="text-sky-300">N</span>
            </span>
          </span>
          <span className="hidden sm:block md:hidden lg:block font-sketch font-bold tracking-tight text-ink whitespace-nowrap">
            Sifat Niloy
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = highlighted === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.id);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-ink-light hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-blueprint transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openResume}
            className="hidden sm:inline-flex btn btn-primary !py-2 !px-4 text-sm"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-ink/15 bg-white text-ink"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Reading progress */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden" aria-hidden="true">
        <div ref={progressRef} className="h-full origin-left bg-blueprint" style={{ transform: 'scaleX(0)' }} />
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden bg-paper-light transition-[max-height,opacity,visibility] duration-300 ${
          menuOpen ? 'visible max-h-[28rem] opacity-100 border-t border-ink/10' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-5 py-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium ${
                  highlighted === item.id ? 'bg-highlighter-yellow/60 text-ink' : 'text-ink-faded'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-3">
            <button type="button" onClick={openResume} className="btn btn-primary w-full justify-center">
              <FileText className="h-4 w-4" aria-hidden="true" />
              View resume
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};
