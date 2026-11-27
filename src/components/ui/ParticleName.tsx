import React, { useEffect, useRef } from 'react';

/** A square piece of the lettering: its home cell, current position and velocity (device pixels). */
interface Shard {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

const FONT_FAMILY = "'Space Grotesk', system-ui, sans-serif";
const GRADIENT: [number, string][] = [
  [0, '#1d4ed8'],
  [0.34, '#4f46e5'],
  [0.68, '#0ea5e9'],
  [1, '#10b981'],
];

/**
 * The name as solid gradient lettering that breaks into pieces around the cursor and reassembles.
 * Behind it sits a thin offset outline (the "sketch"), revealed wherever pieces are pushed away.
 * Purely decorative: the real <h1> is screen-reader text.
 */
export const ParticleName: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Pre-rendered layers: the finished lettering and the outline behind it.
    const solid = document.createElement('canvas');
    const sketch = document.createElement('canvas');
    let shards: Shard[] = [];
    let cell = 5;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let settled = false;
    let disposed = false;
    const mouse = { x: -9999, y: -9999, active: false };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0) return;
      const cssWidth = Math.round(rect.width);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Everything below works in whole device pixels, so the pieces join without seams.
      const width = Math.round(cssWidth * dpr);
      const height = Math.round(rect.height * dpr);
      canvas.width = solid.width = sketch.width = width;
      canvas.height = solid.height = sketch.height = height;
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${Math.round(rect.height)}px`;

      const sctx = solid.getContext('2d', { willReadFrequently: true });
      const kctx = sketch.getContext('2d');
      if (!sctx || !kctx) return;

      const twoLines = cssWidth < 640;
      const lines = twoLines ? ['SIFAT', 'NILOY'] : ['SIFAT NILOY'];
      sctx.font = `700 100px ${FONT_FAMILY}`;
      const widest = Math.max(...lines.map((l) => sctx.measureText(l).width));
      const byWidth = (width * 0.95 * 100) / widest;
      const byHeight = twoLines ? height * 0.44 : height * 0.82;
      const fontSize = Math.floor(Math.min(byWidth, byHeight));
      const baselines = twoLines
        ? [height / 2 - fontSize * 0.5, height / 2 + fontSize * 0.52]
        : [height / 2 + fontSize * 0.04];

      const prepare = (c: CanvasRenderingContext2D) => {
        c.font = `700 ${fontSize}px ${FONT_FAMILY}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
      };

      prepare(sctx);
      const textWidth = (widest * fontSize) / 100;
      const left = (width - textWidth) / 2;
      const gradient = sctx.createLinearGradient(left, 0, left + textWidth, twoLines ? height : 0);
      GRADIENT.forEach(([stop, color]) => gradient.addColorStop(stop, color));
      sctx.fillStyle = gradient;
      lines.forEach((line, i) => sctx.fillText(line, width / 2, baselines[i]));

      // Soft light from above.
      const gloss = sctx.createLinearGradient(0, baselines[0] - fontSize / 2, 0, baselines[0] + fontSize / 4);
      gloss.addColorStop(0, 'rgba(255,255,255,0.22)');
      gloss.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.globalCompositeOperation = 'source-atop';
      sctx.fillStyle = gloss;
      sctx.fillRect(0, 0, width, height);
      sctx.globalCompositeOperation = 'source-over';

      prepare(kctx);
      const offset = Math.max(3 * dpr, fontSize * 0.04);
      kctx.lineWidth = 1.25 * dpr;
      kctx.strokeStyle = 'rgba(30, 41, 59, 0.28)';
      lines.forEach((line, i) => kctx.strokeText(line, width / 2 + offset, baselines[i] + offset));

      cell = Math.max(3, Math.round((twoLines ? 4 : 5) * dpr));
      const data = sctx.getImageData(0, 0, width, height).data;
      const hasInk = (x0: number, y0: number) => {
        for (let y = y0; y < Math.min(y0 + cell, height); y++) {
          for (let x = x0; x < Math.min(x0 + cell, width); x++) {
            if (data[(y * width + x) * 4 + 3] > 8) return true;
          }
        }
        return false;
      };

      shards = [];
      for (let oy = 0; oy < height; oy += cell) {
        for (let ox = 0; ox < width; ox += cell) {
          if (!hasInk(ox, oy)) continue;
          const angle = Math.random() * Math.PI * 2;
          const dist = reduceMotion ? 0 : (80 + Math.random() * 220) * dpr;
          shards.push({ x: ox + Math.cos(angle) * dist, y: oy + Math.sin(angle) * dist, ox, oy, vx: 0, vy: 0 });
        }
      }
      settled = false;
    };

    const draw = () => {
      frame = 0;
      if (disposed || !solid.width) return;
      const radius = 85 * dpr;
      const loose: Shard[] = [];
      let moving = false;

      for (let i = 0; i < shards.length; i++) {
        const p = shards[i];
        if (mouse.active) {
          const dx = p.x + cell / 2 - mouse.x;
          const dy = p.y + cell / 2 - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < radius * radius) {
            const d = Math.sqrt(d2) || 1;
            const force = ((radius - d) / radius) * 4.5 * dpr;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }
        p.vx = (p.vx + (p.ox - p.x) * 0.06) * 0.82;
        p.vy = (p.vy + (p.oy - p.y) * 0.06) * 0.82;
        p.x += p.vx;
        p.y += p.vy;

        // Snap into place once close and slow; until then the piece keeps the animation running.
        const close = Math.abs(p.x - p.ox) < 0.8 && Math.abs(p.y - p.oy) < 0.8;
        if (close && Math.abs(p.vx) < 0.15 && Math.abs(p.vy) < 0.15) {
          p.x = p.ox;
          p.y = p.oy;
          p.vx = p.vy = 0;
        } else {
          loose.push(p);
          moving = true;
        }
      }

      // 1. Finished lettering, with holes where pieces have left. 2. Outline behind. 3. Loose pieces.
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(solid, 0, 0);
      for (const p of loose) ctx.clearRect(p.ox, p.oy, cell, cell);
      ctx.globalCompositeOperation = 'destination-over';
      ctx.drawImage(sketch, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      for (const p of loose) {
        // Pieces shrink a little the further they fly.
        const away = Math.hypot(p.x - p.ox, p.y - p.oy) / dpr;
        const size = cell * (1 - Math.min(away / 150, 0.5));
        const inset = (cell - size) / 2;
        ctx.drawImage(solid, p.ox, p.oy, cell, cell, p.x + inset, p.y + inset, size, size);
      }

      // Stop the loop once everything is at rest; pointer movement restarts it.
      settled = !moving && !mouse.active;
      if (!settled && visible) frame = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (e.clientY - rect.top) * dpr;
      mouse.active = true;
      kick();
    };
    const onPointerLeave = () => {
      mouse.active = false;
      mouse.x = mouse.y = -9999;
      kick();
    };

    let lastWidth = 0;
    const resizeObserver = new ResizeObserver(() => {
      const w = Math.round(wrap.getBoundingClientRect().width);
      if (w === lastWidth) return; // ignore height-only changes (mobile URL bar)
      lastWidth = w;
      build();
      kick();
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !settled) kick();
    });

    let started = false;
    const start = () => {
      if (disposed || started) return;
      started = true;
      lastWidth = Math.round(wrap.getBoundingClientRect().width);
      build();
      kick();
      resizeObserver.observe(wrap);
      io.observe(wrap);
    };

    // Render the lettering only after the display font is available, or it falls back to another face.
    const fontReady = document.fonts?.load(`700 100px ${FONT_FAMILY}`) ?? Promise.resolve();
    Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(start, start);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative w-full max-w-5xl aspect-[16/10] sm:aspect-[6/1]" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};
