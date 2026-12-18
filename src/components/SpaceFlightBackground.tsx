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

interface SunsetCloud {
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

const SKYLINE_BUILDINGS = [
  { x: 0.04, w: 0.045, h: 0.22 },
  { x: 0.095, w: 0.038, h: 0.16 },
  { x: 0.145, w: 0.042, h: 0.26 },
  { x: 0.2, w: 0.032, h: 0.19 },
  { x: 0.25, w: 0.04, h: 0.29 },
  { x: 0.305, w: 0.036, h: 0.18 },
  { x: 0.355, w: 0.044, h: 0.24 },
  // Avengers Tower centered at ~0.48
  { x: 0.56, w: 0.04, h: 0.27 },
  { x: 0.615, w: 0.035, h: 0.19 },
  { x: 0.665, w: 0.048, h: 0.25 },
  { x: 0.728, w: 0.036, h: 0.17 },
  { x: 0.78, w: 0.044, h: 0.23 },
  { x: 0.84, w: 0.038, h: 0.2 },
  { x: 0.895, w: 0.045, h: 0.26 },
] as const;

function createTwilightStars(): TwilightStar[] {
  const stars: TwilightStar[] = [];
  for (let i = 0; i < 72; i++) {
    stars.push({
      x: Math.random(),
      y: Math.random() * 0.58,
      size: i % 4 === 0 ? 2.1 : 1.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.6,
    });
  }
  return stars;
}

function createSunsetClouds(): SunsetCloud[] {
  return [
    { x: 0.1, yFactor: 0.67, wFactor: 0.26, hFactor: 0.045, speed: 0.008, alpha: 0.16 },
    { x: 0.44, yFactor: 0.62, wFactor: 0.32, hFactor: 0.052, speed: 0.011, alpha: 0.14 },
    { x: 0.78, yFactor: 0.69, wFactor: 0.28, hFactor: 0.044, speed: 0.009, alpha: 0.18 },
    { x: 0.28, yFactor: 0.76, wFactor: 0.34, hFactor: 0.05, speed: 0.014, alpha: 0.18 },
    { x: 0.66, yFactor: 0.78, wFactor: 0.3, hFactor: 0.048, speed: 0.012, alpha: 0.2 },
  ];
}

function createSkyCrafts(): SkyCraft[] {
  return [
    { x: 0.12, yFactor: 0.74, speed: 0.075, dir: 1, trailLen: 75 },
    { x: 0.84, yFactor: 0.71, speed: 0.062, dir: -1, trailLen: 68 },
    { x: 0.35, yFactor: 0.81, speed: 0.088, dir: 1, trailLen: 82 },
  ];
}

function drawStaticSunsetSkyline(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // 1. Deep Royal Steel-Navy -> Violet Twilight -> Warm Crimson-Amber Sunset Horizon
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#0C1E3E');
  skyGrad.addColorStop(0.28, '#172E5C');
  skyGrad.addColorStop(0.54, '#2B3568');
  skyGrad.addColorStop(0.74, '#6B3B5E');
  skyGrad.addColorStop(0.89, '#C05A46');
  skyGrad.addColorStop(1, '#F3A052');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Warm Sunset Horizon Sun-Glow Centered Behind Avengers Tower
  const sunX = w * 0.485;
  const sunY = h * 0.92;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, Math.max(w, h) * 0.46);
  sunGlow.addColorStop(0, 'rgba(255, 224, 150, 0.72)');
  sunGlow.addColorStop(0.28, 'rgba(245, 138, 66, 0.42)');
  sunGlow.addColorStop(0.62, 'rgba(185, 68, 72, 0.16)');
  sunGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  // 3. Distant City Skyline Silhouettes + Subtle Warm Lit Window Strips
  const skylineUnitH = Math.max(150, Math.min(310, h * 0.36));
  for (let i = 0; i < SKYLINE_BUILDINGS.length; i++) {
    const b = SKYLINE_BUILDINGS[i];
    const bx = b.x * w;
    const bw = Math.max(20, b.w * w);
    const bh = b.h * skylineUnitH * 2.2;
    const by = h - bh;

    const bGrad = ctx.createLinearGradient(0, by, 0, h);
    bGrad.addColorStop(0, 'rgba(38, 42, 74, 0.88)');
    bGrad.addColorStop(1, 'rgba(18, 22, 42, 0.96)');
    ctx.fillStyle = bGrad;
    ctx.fillRect(bx, by, bw, bh);

    // Warm sunset rim highlight on building top
    ctx.fillStyle = 'rgba(253, 186, 116, 0.25)';
    ctx.fillRect(bx, by, bw, 2);

    // Subtle tiny lit window dots
    ctx.fillStyle = 'rgba(253, 224, 138, 0.26)';
    for (let wy = by + 12; wy < h - 18; wy += 14) {
      for (let wx = bx + 5; wx < bx + bw - 6; wx += 8) {
        if ((Math.floor(wx + wy) + i) % 3 !== 0) {
          ctx.fillRect(wx, wy, 2.5, 4);
        }
      }
    }
  }

  // 4. Slanted Avengers Tower Centerpiece with Upper Landing Deck
  const towerX = w * 0.485;
  const towerW = Math.max(46, Math.min(82, w * 0.056));
  const towerH = Math.max(175, Math.min(320, h * 0.38));

  const towerGrad = ctx.createLinearGradient(towerX, h - towerH, towerX, h);
  towerGrad.addColorStop(0, '#36446E');
  towerGrad.addColorStop(0.5, '#252E52');
  towerGrad.addColorStop(1, '#12182D');
  ctx.fillStyle = towerGrad;

  ctx.beginPath();
  ctx.moveTo(towerX - towerW * 0.56, h);
  ctx.lineTo(towerX - towerW * 0.44, h - towerH * 0.76);
  ctx.lineTo(towerX + towerW * 0.92, h - towerH * 0.76);
  ctx.lineTo(towerX + towerW * 0.68, h - towerH * 0.62);
  ctx.lineTo(towerX + towerW * 0.42, h - towerH * 0.62);
  ctx.lineTo(towerX + towerW * 0.5, h);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(towerX - towerW * 0.42, h - towerH * 0.76);
  ctx.lineTo(towerX - towerW * 0.18, h - towerH);
  ctx.lineTo(towerX + towerW * 0.22, h - towerH * 0.91);
  ctx.lineTo(towerX + towerW * 0.34, h - towerH * 0.76);
  ctx.closePath();
  ctx.fill();

  // Warm rim accent along landing pad overhang
  ctx.strokeStyle = 'rgba(253, 210, 140, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(towerX - towerW * 0.42, h - towerH * 0.76);
  ctx.lineTo(towerX + towerW * 0.92, h - towerH * 0.76);
  ctx.stroke();

  // Soft horizon atmospheric haze blending tower bases
  const hazeGrad = ctx.createLinearGradient(0, h * 0.78, 0, h);
  hazeGrad.addColorStop(0, 'rgba(243, 160, 82, 0)');
  hazeGrad.addColorStop(1, 'rgba(251, 146, 60, 0.22)');
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, h * 0.78, w, h * 0.22);
}

/**
 * Full-screen animated Iron Man Horizon twilight sunset skyline backdrop (zero center circles)
 * with 5 banked chibi cartoon characters and flight trails.
 */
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
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
    };

    const stars = createTwilightStars();
    const clouds = createSunsetClouds();
    const crafts = createSkyCrafts();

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

    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');

    const rebuildStaticBackdrop = (w: number, h: number, dpr: number) => {
      staticCanvas.width = Math.floor(w * dpr);
      staticCanvas.height = Math.floor(h * dpr);
      if (!staticCtx) return;
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStaticSunsetSkyline(staticCtx, w, h);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = window.innerWidth;
      state.height = window.innerHeight;
      canvas.width = Math.floor(state.width * dpr);
      canvas.height = Math.floor(state.height * dpr);
      canvas.style.width = `${state.width}px`;
      canvas.style.height = `${state.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildStaticBackdrop(state.width, state.height, dpr);
    };

    const onMouseMove = (e: MouseEvent) => {
      state.targetMouseX = (e.clientX / Math.max(1, state.width) - 0.5) * 2;
      state.targetMouseY = (e.clientY / Math.max(1, state.height) - 0.5) * 2;
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) state.lastTs = 0;
    };

    resize();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (ts: number) => {
      if (cancelled) return;
      if (!state.lastTs) state.lastTs = ts;
      const dt = Math.min(0.033, (ts - state.lastTs) / 1000);
      state.lastTs = ts;
      state.time += dt;

      state.mouseX += (state.targetMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.06;

      const w = state.width;
      const h = state.height;
      const t = state.time;

      // 1. Stamp cached twilight-sunset skyline (zero circles in the sky)
      ctx.drawImage(staticCanvas, 0, 0, w, h);

      // 2. Subtle twinkling upper-twilight stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.22 + 0.55 * ((Math.sin(t * s.speed + s.phase) + 1) * 0.5);
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
        ctx.fillRect(
          s.x * w + state.mouseX * 4,
          s.y * h + state.mouseY * 3,
          s.size,
          s.size
        );
      }

      // 3. Soft sunlit twilight cloud ribbons drifting gently over the skyline
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.x += c.speed * dt;
        if (c.x > 1.25) c.x = -0.25;

        const cx = c.x * w + state.mouseX * 12;
        const cy = c.yFactor * h;
        const rx = c.wFactor * w;
        const ry = c.hFactor * h;

        const cGrad = ctx.createRadialGradient(cx, cy, ry * 0.2, cx, cy, rx * 0.6);
        cGrad.addColorStop(0, `rgba(254, 215, 170, ${c.alpha})`);
        cGrad.addColorStop(0.55, `rgba(244, 114, 94, ${(c.alpha * 0.55).toFixed(3)})`);
        cGrad.addColorStop(1, 'rgba(244, 114, 94, 0)');
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Distant Avengers Tower glowing beacon pulse (soft pinpoint dot)
      const towerH = Math.max(175, Math.min(320, h * 0.38));
      const beaconX = w * 0.485 + 2;
      const beaconY = h - towerH * 0.86;
      const pulse = 0.6 + 0.4 * Math.sin(t * 2.8);
      const beaconGlow = ctx.createRadialGradient(beaconX, beaconY, 1, beaconX, beaconY, 20);
      beaconGlow.addColorStop(0, `rgba(186, 230, 253, ${(0.95 * pulse).toFixed(3)})`);
      beaconGlow.addColorStop(0.4, `rgba(56, 189, 248, ${(0.4 * pulse).toFixed(3)})`);
      beaconGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = beaconGlow;
      ctx.beginPath();
      ctx.arc(beaconX, beaconY, 20, 0, Math.PI * 2);
      ctx.fill();

      // 5. Tiny futuristic city sky-crafts streaking smoothly across the sunset horizon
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
        trailGrad.addColorStop(1, 'rgba(254, 215, 170, 0.72)');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tailX, cy);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        ctx.fillStyle = '#FFF7ED';
        ctx.fillRect(cx - 2.5, cy - 1.5, 5, 3);
      }

      // 6. Smooth flight, dynamic banking tilt & golden-sky contrails for the 5 chibi heroes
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

        f.trail.push({ x: cx, y: cy });
        if (f.trail.length > 9) f.trail.shift();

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

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(bankAngle);
        ctx.drawImage(f.img, -charW * 0.5, -charH * 0.5, charW, charH);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', onMouseMove);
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
    </div>
  );
};

export default SpaceFlightBackground;
