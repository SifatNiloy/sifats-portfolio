import React, { useEffect, useRef, useState } from 'react';

interface CustomSketchCursorProps {
  enabled: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export const CustomSketchCursor: React.FC<CustomSketchCursorProps> = ({ enabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    // Check for touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.targetX = e.clientX;
      mousePos.current.targetY = e.clientY;

      // Check if target or parent is clickable
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!(
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('clickable')
        );
        setIsHoveringClickable(isClickable);
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Canvas particle trail loop
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#2563eb', '#3b82f6', '#f59e0b', '#10b981', '#1e293b'];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth cursor lerp
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.28;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.28;

      const { x, y } = mousePos.current;

      // Emit particle on move
      if (Math.abs(mousePos.current.targetX - x) > 1 || Math.abs(mousePos.current.targetY - y) > 1) {
        if (particles.length < 50 && Math.random() > 0.4) {
          particles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            life: 1,
            maxLife: 20 + Math.random() * 15,
            size: 2 + Math.random() * 2.5,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1 / p.maxLife;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life * 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw custom pencil nib cursor
      if (x > 0 && y > 0) {
        ctx.globalAlpha = 1;

        // Outer ring / crosshair when hovering
        const ringRadius = isHoveringClickable ? (isMouseDown ? 18 : 22) : 12;
        ctx.strokeStyle = isHoveringClickable ? '#2563eb' : '#1e293b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshairs when hovering interactive item
        if (isHoveringClickable) {
          ctx.strokeStyle = '#2563eb';
          ctx.beginPath();
          ctx.moveTo(x - ringRadius - 4, y);
          ctx.lineTo(x - ringRadius + 2, y);
          ctx.moveTo(x + ringRadius - 2, y);
          ctx.lineTo(x + ringRadius + 4, y);
          ctx.moveTo(x, y - ringRadius - 4);
          ctx.lineTo(x, y - ringRadius + 2);
          ctx.moveTo(x, y + ringRadius - 2);
          ctx.lineTo(x, y + ringRadius + 4);
          ctx.stroke();
        }

        // Center drafting point
        ctx.fillStyle = isHoveringClickable ? '#2563eb' : '#1e293b';
        ctx.beginPath();
        ctx.arc(x, y, isMouseDown ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [enabled, isHoveringClickable, isMouseDown]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100] transition-opacity duration-200"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
};

