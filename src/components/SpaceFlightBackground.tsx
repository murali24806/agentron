import React, { useEffect, useRef } from 'react';

interface CharacterSpriteConfig {
  scale: number;
  src: string;
}

interface StarPoint {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
}

interface FlyerSprite {
  img: HTMLImageElement;
  scale: number;
  loaded: boolean;
  freqX: number;
  freqY: number;
  phaseX: number;
  phaseY: number;
}

const CHARACTERS: readonly CharacterSpriteConfig[] = [
  { scale: 1.0, src: '/assets/chibi-01-ironman.png' },
  { scale: 1.0, src: '/assets/chibi-02-cap.png' },
  { scale: 1.1, src: '/assets/chibi-08-hulk.png' },
  { scale: 1.0, src: '/assets/chibi-09-ultron-prime.png' },
  { scale: 1.0, src: '/assets/chibi-14-spiderman.png' },
];

function createStarPoints(): StarPoint[] {
  const points: StarPoint[] = [];
  for (let i = 0; i < 140; i++) {
    const layer = (i % 3) + 1;
    points.push({
      x: Math.random(),
      y: Math.random(),
      size: layer === 1 ? 1.3 : layer === 2 ? 2.0 : 2.8,
      speed: layer === 1 ? 0.08 : layer === 2 ? 0.16 : 0.28,
      alpha: layer === 1 ? 0.45 : layer === 2 ? 0.7 : 0.95,
    });
  }
  return points;
}

/** Full-screen space starfield and orbiting chibi characters backdrop. */
export const SpaceFlightBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    const state = {
      time: 0,
      lastTs: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };

    const points = createStarPoints();

    const flyers: FlyerSprite[] = CHARACTERS.map((c, idx) => {
      const img = new Image();
      const flyer: FlyerSprite = {
        img,
        scale: c.scale,
        loaded: false,
        freqX: 0.16 + (idx % 5) * 0.028,
        freqY: 0.21 + ((idx * 2) % 5) * 0.026,
        phaseX: idx * 0.95,
        phaseY: idx * 1.48,
      };
      img.addEventListener('load', () => {
        if (!cancelled) flyer.loaded = true;
      });
      img.src = c.src;
      if (img.complete && img.naturalWidth > 0) {
        flyer.loaded = true;
      }
      return flyer;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = window.innerWidth;
      state.height = window.innerHeight;
      canvas.width = Math.floor(state.width * dpr);
      canvas.height = Math.floor(state.height * dpr);
      canvas.style.width = `${state.width}px`;
      canvas.style.height = `${state.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) state.lastTs = 0;
    };

    resize();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (ts: number) => {
      if (cancelled) return;
      if (!state.lastTs) state.lastTs = ts;
      const dt = Math.min(0.033, (ts - state.lastTs) / 1000);
      state.lastTs = ts;
      state.time += dt;

      const w = state.width;
      const h = state.height;
      const t = state.time;

      // Pure dark black background
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      // Points moving fast continuously to the left in an endless loop
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x -= p.speed * dt;
        if (p.x < 0) p.x += 1;

        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x * w, p.y * h, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Automatic smooth movement for all small characters
      const baseH = Math.min(68, Math.max(46, h * 0.08));
      for (let i = 0; i < flyers.length; i++) {
        const f = flyers[i];
        if (!f.loaded) continue;

        const charH = baseH * f.scale;
        const charW = (f.img.naturalWidth / Math.max(1, f.img.naturalHeight)) * charH;

        const nx = 0.5 + Math.sin(t * f.freqX + f.phaseX) * 0.39;
        const ny = 0.5 + Math.sin(t * f.freqY + f.phaseY) * 0.36;

        const x = nx * w - charW * 0.5;
        const y = ny * h - charH * 0.5;
        ctx.drawImage(f.img, x, y, charW, charH);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export default SpaceFlightBackground;
