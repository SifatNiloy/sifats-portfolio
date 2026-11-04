import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA, RoleLens } from '../../data/portfolioData';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

interface HeroSceneProps {
  currentRole: RoleLens;
  onRoleChange?: (role: RoleLens) => void;
}

interface TextParticle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ currentRole, onRoleChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: -1000, y: -1000, isHovering: false });
  const { scrollTo } = useSmoothScroll();
  const [particlesLoaded, setParticlesLoaded] = useState(false);

  // Active title based on role lens
  const activeTitle = PORTFOLIO_DATA.personal.primaryTitles[currentRole];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: TextParticle[] = [];

    const initParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.parentElement?.clientWidth || window.innerWidth;
      const height = Math.min(Math.max(window.innerHeight * 0.42, 240), 400);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Create an offscreen canvas to sample text pixels
      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      offscreen.width = width;
      offscreen.height = height;

      // Render text on offscreen
      offCtx.fillStyle = '#1e293b';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';

      // Adaptive font size based on container width
      const fontSize = Math.min(width / 7.2, 96);
      offCtx.font = `900 ${fontSize}px 'Space Grotesk', 'Architects Daughter', sans-serif`;
      offCtx.fillText('SIFAT NILOY', width / 2, height / 2);

      const imgData = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 600 ? 5 : 4; // Particle density
      const newParticles: TextParticle[] = [];

      const colors = ['#1e293b', '#2563eb', '#1d4ed8', '#3b82f6', '#0f172a'];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = imgData[index + 3];

          if (alpha > 128) {
            // Random initial dispersed position
            const angle = Math.random() * Math.PI * 2;
            const dist = 100 + Math.random() * 250;
            const originX = x;
            const originY = y;

            newParticles.push({
              x: originX + Math.cos(angle) * dist,
              y: originY + Math.sin(angle) * dist,
              originX,
              originY,
              vx: 0,
              vy: 0,
              size: Math.random() > 0.85 ? 2.5 : 1.8,
              color: colors[Math.floor(Math.random() * colors.length)],
              alpha: 0.85 + Math.random() * 0.15,
            });
          }
        }
      }

      particles = newParticles;
      setParticlesLoaded(true);
    };

    initParticles();

    // Mouse tracking over canvas
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current.x = e.clientX - rect.left;
      mousePos.current.y = e.clientY - rect.top;
      mousePos.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mousePos.current.isHovering = false;
      mousePos.current.x = -1000;
      mousePos.current.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', initParticles);

    // Particle simulation loop
    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      const mouse = mousePos.current;
      const repelRadius = 85;
      const repelForce = 5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse repulsion
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repelRadius && mouse.isHovering) {
          const angle = Math.atan2(dy, dx);
          const force = ((repelRadius - dist) / repelRadius) * repelForce;
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        // Spring return to origin
        const homeDx = p.originX - p.x;
        const homeDy = p.originY - p.y;
        p.vx += homeDx * 0.055;
        p.vy += homeDy * 0.055;

        // Friction damping
        p.vx *= 0.82;
        p.vy *= 0.82;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', initParticles);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative z-20 min-h-screen w-full flex flex-col justify-between items-center bg-[#fbfaf6] pt-24 pb-16 px-4 md:px-8 overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      {/* 3 Animated Floating Pastel Color Blobs */}
      <div
        className="absolute top-12 left-10 w-80 h-80 rounded-full bg-[#6ee7b7]/30 blur-3xl pointer-events-none animate-pulse"
        style={{ animationDuration: '7s' }}
      />
      <div
        className="absolute bottom-20 left-16 w-96 h-96 rounded-full bg-[#7dd3fc]/25 blur-3xl pointer-events-none animate-pulse"
        style={{ animationDuration: '9s' }}
      />
      <div
        className="absolute bottom-16 right-10 w-96 h-96 rounded-full bg-[#fda4af]/25 blur-3xl pointer-events-none animate-pulse"
        style={{ animationDuration: '8s' }}
      />

      {/* Top Header Badge */}
      <div className="z-10 flex flex-col items-center text-center mt-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur-sm border border-[#1e293b]/20 rounded-full shadow-sm text-xs font-mono text-[#475569]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>DHAKA, BANGLADESH · MSc DATA SCIENCE (UIU)</span>
        </div>
      </div>

      {/* Main Center Area: Interactive Particle Canvas */}
      <div className="z-10 w-full max-w-5xl flex flex-col items-center justify-center my-auto">
        <div className="relative w-full flex justify-center items-center">
          <canvas
            ref={canvasRef}
            className="cursor-crosshair select-none touch-none"
            aria-label="Interactive particle display of Sifat Niloy"
          />
        </div>

        {/* Dynamic Role Title */}
        <div className="text-center mt-6 space-y-3">
          <h2 className="text-xl md:text-3xl font-mono font-bold tracking-[0.25em] text-[#1e293b] uppercase">
            {activeTitle}
          </h2>

          {/* Sub-Pillars with Hand-drawn Highlighter Loop */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-mono text-[#334155] pt-2">
            <button
              type="button"
              onClick={() => onRoleChange?.('fullstack')}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                currentRole === 'fullstack'
                  ? 'bg-[#fef08a] font-bold border border-[#1e293b] shadow-[1px_1px_0px_#1e293b]'
                  : 'hover:bg-[#f4efe6] text-[#475569]'
              }`}
            >
              FULL-STACK
            </button>
            <span className="text-[#94a3b8]">•</span>
            <button
              type="button"
              onClick={() => onRoleChange?.('backend')}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                currentRole === 'backend'
                  ? 'bg-[#fef08a] font-bold border border-[#1e293b] shadow-[1px_1px_0px_#1e293b]'
                  : 'hover:bg-[#f4efe6] text-[#475569]'
              }`}
            >
              BACKEND ENGINEER
            </button>
            <span className="text-[#94a3b8]">•</span>
            <button
              type="button"
              onClick={() => onRoleChange?.('ai')}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                currentRole === 'ai'
                  ? 'bg-[#fef08a] font-bold border border-[#1e293b] shadow-[1px_1px_0px_#1e293b]'
                  : 'hover:bg-[#f4efe6] text-[#475569]'
              }`}
            >
              AI & LLMs
            </button>
            <span className="text-[#94a3b8]">•</span>
            <button
              type="button"
              onClick={() => onRoleChange?.('mobile')}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                currentRole === 'mobile'
                  ? 'bg-[#fef08a] font-bold border border-[#1e293b] shadow-[1px_1px_0px_#1e293b]'
                  : 'hover:bg-[#f4efe6] text-[#475569]'
              }`}
            >
              MOBILE APP DEVELOPER
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt & Smooth Scroll Down Trigger */}
      <div className="z-10 flex flex-col items-center gap-2 mt-4">
        <button
          onClick={() => scrollTo('#about')}
          className="group flex flex-col items-center gap-1.5 text-xs font-mono text-[#64748b] hover:text-[#1e293b] transition-colors"
        >
          <span className="font-handwriting text-lg text-[#2563eb]">Explore my work</span>
          <div className="w-8 h-8 rounded-full border border-[#1e293b]/30 flex items-center justify-center bg-white shadow-sm group-hover:translate-y-1 transition-transform">
            <ArrowDown className="w-4 h-4 text-[#1e293b]" />
          </div>
        </button>
      </div>

      {/* Torn Paper Edge Bottom Transition with Jagged SVG Edge */}
      <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="relative block w-full h-10 text-[#fbfaf6] fill-current drop-shadow-[0_-2px_2px_rgba(0,0,0,0.03)]"
        >
          <path d="M0,0 L25,12 L50,4 L80,16 L115,3 L150,18 L190,5 L230,17 L270,4 L310,19 L355,5 L400,16 L440,3 L485,20 L530,6 L570,18 L615,5 L660,17 L705,4 L750,21 L795,7 L840,19 L880,4 L925,18 L965,5 L1010,20 L1055,6 L1100,17 L1145,5 L1180,18 L1200,8 L1200,40 L0,40 Z" />
        </svg>
      </div>
    </section>
  );
};

