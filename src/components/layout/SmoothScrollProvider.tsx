import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Height of the fixed navbar, used so anchored sections are not hidden beneath it. */
export const NAV_OFFSET = 72;

type ScrollTarget = string | number | HTMLElement;

interface SmoothScrollContextType {
  lenis: Lenis | null;
  scrollTo: (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    // Native scrolling is already smooth on touch devices and is required for reduced motion.
    if (prefersReducedMotion || isTouch) {
      return () => window.removeEventListener('load', refresh);
    }

    const instance = new Lenis({ duration: 1.1, easing: easeOutExpo, smoothWheel: true });
    lenisRef.current = instance;
    setLenis(instance);

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback<SmoothScrollContextType['scrollTo']>((target, options) => {
    const offset = options?.offset ?? (typeof target === 'number' ? 0 : -NAV_OFFSET);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        immediate: options?.immediate ?? false,
        duration: 1.2,
        easing: easeOutExpo,
      });
      return;
    }

    let top: number | null = null;
    if (typeof target === 'number') {
      top = target;
    } else {
      const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      if (el) top = el.getBoundingClientRect().top + window.scrollY + offset;
    }
    if (top !== null) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: reduce || options?.immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
};
