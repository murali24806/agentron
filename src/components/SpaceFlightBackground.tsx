import React, { useEffect, useRef } from 'react';

interface CharacterSpriteConfig {
  scale: number;
  src: string;
}

interface TwilightStar {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
}

interface SunsetMist {
  x: number;
  yFactor: number;
  wFactor: number;
  hFactor: number;
  speed: number;
  alpha: number;
}

interface SkyCraft {
  x: number;
  yFactor: number;
  speed: number;
  dir: 1 | -1;
  trailLen: number;
}

interface FlyerSprite {
  img: HTMLImageElement;
  scale: number;
  loaded: boolean;
  freqX: number;
  freqY: number;
  phaseX: number;
  phaseY: number;
  trail: Array<{ x: number; y: number }>;
}

const CHARACTERS: readonly CharacterSpriteConfig[] = [
  { scale: 1.0, src: '/assets/chibi-01-ironman.png' },
  { scale: 1.0, src: '/assets/chibi-02-cap.png' },
  { scale: 1.1, src: '/assets/chibi-08-hulk.png' },
  { scale: 1.0, src: '/assets/chibi-09-ultron-prime.png' },
  { scale: 1.0, src: '/assets/chibi-14-spiderman.png' },
];

function createTwilightStars(): TwilightStar[] {
  const stars: TwilightStar[] = [];
  for (let i = 0; i < 64; i++) {
    stars.push({
      x: Math.random(),
      y: Math.random() * 0.52,
      size: i % 4 === 0 ? 2.0 : 1.25,
      phase: Math.random() * Math.PI * 2,
      speed: 0.9 + Math.random() * 1.5,
    });
  }
  return stars;
}

function createSunsetMist(): SunsetMist[] {
  return [
    { x: 0.14, yFactor: 0.64, wFactor: 0.28, hFactor: 0.04, speed: 0.008, alpha: 0.12 },
    { x: 0.55, yFactor: 0.6, wFactor: 0.34, hFactor: 0.045, speed: 0.011, alpha: 0.11 },
    { x: 0.85, yFactor: 0.68, wFactor: 0.26, hFactor: 0.038, speed: 0.009, alpha: 0.13 },
  ];
}

function createSkyCrafts(): SkyCraft[] {
  return [
    { x: 0.18, yFactor: 0.72, speed: 0.068, dir: 1, trailLen: 70 },
    { x: 0.78, yFactor: 0.69, speed: 0.056, dir: -1, trailLen: 64 },
  ];
}

export interface SpaceFlightBackgroundProps {
  hideFlyers?: boolean;
  darkOverlay?: boolean;
}

/**
 * Renders the exact illustrated Avengers Tower twilight sunset cityscape backdrop
 * layered with subtle live atmospheric animations and the 5 orbiting chibi heroes.
 */
export const SpaceFlightBackground: React.FC<SpaceFlightBackgroundProps> = ({
  hideFlyers = false,
  darkOverlay = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hideFlyersRef = useRef(hideFlyers);
  hideFlyersRef.current = hideFlyers;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    let clearRects: DOMRect[] = [];

    const refreshClearRects = () => {
      const nodes = document.querySelectorAll('[data-chibi-clear="true"]');
      const next: DOMRect[] = [];
      nodes.forEach((node) => {
        next.push(node.getBoundingClientRect());
      });
      clearRects = next;
    };

    const getClearAlpha = (cx: number, cy: number, halfW: number, halfH: number): number => {
      let minAlpha = 1;
      const pad = 28;
      const fadeBand = 42;
      for (let r = 0; r < clearRects.length; r++) {
        const rect = clearRects[r];
        if (rect.width === 0 || rect.height === 0) continue;
        const left = rect.left - pad - halfW;
        const right = rect.right + pad + halfW;
        const top = rect.top - pad - halfH;
        const bottom = rect.bottom + pad + halfH;

        const dx = cx < left ? left - cx : cx > right ? cx - right : 0;
        const dy = cy < top ? top - cy : cy > bottom ? cy - bottom : 0;
        const dist = Math.hypot(dx, dy);
        if (dist === 0) return 0;
        if (dist < fadeBand) {
          const frac = dist / fadeBand;
          if (frac < minAlpha) minAlpha = frac;
        }
      }
      return minAlpha;
    };
    const state = {
      time: 0,
      lastTs: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
    };

    const stars = createTwilightStars();
    const mists = createSunsetMist();
    const crafts = createSkyCrafts();

    // Exact illustrated Avengers Tower & twilight city skyline artwork
    const bgImg = new Image();
    let bgLoaded = false;
    bgImg.addEventListener('load', () => {
      if (!cancelled) bgLoaded = true;
    });
    bgImg.src = '/assets/stark-sunset-skyline.jpg';
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      bgLoaded = true;
    }

    const flyers: FlyerSprite[] = CHARACTERS.map((c, idx) => {
      const img = new Image();
      const flyer: FlyerSprite = {
        img,
        scale: c.scale,
        loaded: false,
        freqX: 0.17 + (idx % 5) * 0.03,
        freqY: 0.22 + ((idx * 2) % 5) * 0.028,
        phaseX: idx * 0.95,
        phaseY: idx * 1.48,
        trail: [],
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

    const onMouseMove = (e: MouseEvent) => {
      state.targetMouseX = (e.clientX / Math.max(1, state.width) - 0.5) * 2;
      state.targetMouseY = (e.clientY / Math.max(1, state.height) - 0.5) * 2;
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) state.lastTs = 0;
    };

    const onResize = () => {
      resize();
      refreshClearRects();
    };

    resize();
    refreshClearRects();
    const initialSettledTimer = window.setTimeout(refreshClearRects, 1450);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', refreshClearRects, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;

    const render = (ts: number) => {
      if (cancelled) return;
      if (!state.lastTs) state.lastTs = ts;
      const dt = Math.min(0.033, (ts - state.lastTs) / 1000);
      state.lastTs = ts;
      state.time += dt;

      state.mouseX += (state.targetMouseX - state.mouseX) * 0.05;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.05;

      const w = state.width;
      const h = state.height;
      const t = state.time;

      // 1. Draw the exact illustrated twilight sunset cityscape scaled to cover viewport
      if (bgLoaded) {
        const bleed = 18;
        const targetW = w + bleed * 2;
        const targetH = h + bleed * 2;
        const imgRatio = bgImg.naturalWidth / Math.max(1, bgImg.naturalHeight);
        const viewRatio = targetW / Math.max(1, targetH);

        let drawW = targetW;
        let drawH = targetH;
        if (imgRatio > viewRatio) {
          drawH = targetH;
          drawW = drawH * imgRatio;
        } else {
          drawW = targetW;
          drawH = drawW / imgRatio;
        }

        // Anchor bottom horizon cleanly while keeping subtle pointer parallax
        const drawX = (w - drawW) * 0.5 - state.mouseX * 10;
        const drawY = h - drawH + bleed * 0.4 - state.mouseY * 6;
        ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);
      } else {
        const fallbackGrad = ctx.createLinearGradient(0, 0, 0, h);
        fallbackGrad.addColorStop(0, '#0C1E3E');
        fallbackGrad.addColorStop(0.65, '#3E2F5B');
        fallbackGrad.addColorStop(1, '#D8754A');
        ctx.fillStyle = fallbackGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Twinkling upper-sky twilight stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.18 + 0.48 * ((Math.sin(t * s.speed + s.phase) + 1) * 0.5);
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
        ctx.fillRect(
          s.x * w + state.mouseX * 4,
          s.y * h + state.mouseY * 3,
          s.size,
          s.size
        );
      }

      // 3. Soft drifting sunset cloud mist
      for (let i = 0; i < mists.length; i++) {
        const m = mists[i];
        m.x += m.speed * dt;
        if (m.x > 1.25) m.x = -0.25;

        const cx = m.x * w + state.mouseX * 12;
        const cy = m.yFactor * h;
        const rx = m.wFactor * w;
        const ry = m.hFactor * h;

        const mGrad = ctx.createRadialGradient(cx, cy, ry * 0.2, cx, cy, rx * 0.6);
        mGrad.addColorStop(0, `rgba(254, 215, 170, ${m.alpha})`);
        mGrad.addColorStop(0.55, `rgba(244, 114, 94, ${(m.alpha * 0.55).toFixed(3)})`);
        mGrad.addColorStop(1, 'rgba(244, 114, 94, 0)');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Tiny distant animated sky-crafts streaking across the horizon
      ctx.lineCap = 'round';
      for (let i = 0; i < crafts.length; i++) {
        const cr = crafts[i];
        cr.x += cr.speed * cr.dir * dt;
        if (cr.dir === 1 && cr.x > 1.15) cr.x = -0.12;
        if (cr.dir === -1 && cr.x < -0.15) cr.x = 1.12;

        const cx = cr.x * w;
        const cy = cr.yFactor * h;
        const tailX = cx - cr.dir * cr.trailLen;

        const trailGrad = ctx.createLinearGradient(tailX, cy, cx, cy);
        trailGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        trailGrad.addColorStop(1, 'rgba(254, 215, 170, 0.7)');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tailX, cy);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        ctx.fillStyle = '#FFF7ED';
        ctx.fillRect(cx - 2, cy - 1.2, 4, 2.4);
      }

      // 5. Smooth flight, dynamic banking tilt & trails (disabled cleanly inside Team / Login panels)
      if (!hideFlyersRef.current) {
        const baseH = Math.min(68, Math.max(46, h * 0.08));
        for (let i = 0; i < flyers.length; i++) {
          const f = flyers[i];
          if (!f.loaded) continue;

          const charH = baseH * f.scale;
          const charW = (f.img.naturalWidth / Math.max(1, f.img.naturalHeight)) * charH;

          const nx = 0.5 + Math.sin(t * f.freqX + f.phaseX) * 0.39;
          const ny = 0.5 + Math.sin(t * f.freqY + f.phaseY) * 0.36;

          const vx = Math.cos(t * f.freqX + f.phaseX) * f.freqX;
          const bankAngle = Math.max(-0.22, Math.min(0.22, vx * 0.95));

          const cx = nx * w + state.mouseX * 10;
          const cy = ny * h + state.mouseY * 8;

          const spriteAlpha = getClearAlpha(cx, cy, charW * 0.5, charH * 0.5);

          f.trail.push({ x: cx, y: cy });
          if (f.trail.length > 9) f.trail.shift();

          if (spriteAlpha <= 0.02) continue;

          ctx.save();
          ctx.globalAlpha = spriteAlpha;

          if (f.trail.length > 2) {
            for (let j = 1; j < f.trail.length; j++) {
              const p0 = f.trail[j - 1];
              const p1 = f.trail[j];
              const frac = j / f.trail.length;
              ctx.strokeStyle = `rgba(253, 224, 170, ${(frac * 0.22).toFixed(3)})`;
              ctx.lineWidth = frac * 5.5;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.stroke();
            }
          }

          ctx.translate(cx, cy);
          ctx.rotate(bankAngle);
          ctx.drawImage(f.img, -charW * 0.5, -charH * 0.5, charW, charH);
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(initialSettledTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', refreshClearRects);
      window.removeEventListener('resize', onResize);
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
        background: '#0F2544',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
      {darkOverlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#050C1C',
            opacity: 0.84,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};

export default SpaceFlightBackground;
