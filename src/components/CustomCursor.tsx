import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const auraRef = useRef<HTMLDivElement>(null);
  const hammerRef = useRef<HTMLDivElement>(null);
  const hammerTiltRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = -120;
    let targetY = -120;
    let hammerX = -120;
    let hammerY = -120;
    let auraX = -120;
    let auraY = -120;
    let lastMoveX = -120;
    let tiltDeg = 0;
    let raf = 0;
    let isVisible = false;
    let isHovering = false;

    const setHoverClasses = (active: boolean) => {
      auraRef.current?.classList.toggle('is-hovering', active);
      hammerRef.current?.classList.toggle('is-hovering', active);
    };

    const setClickClasses = (active: boolean) => {
      auraRef.current?.classList.toggle('is-clicking', active);
      hammerRef.current?.classList.toggle('is-clicking', active);
    };

    const onMove = (e: MouseEvent) => {
      const firstShow = !isVisible;
      targetX = e.clientX;
      targetY = e.clientY;

      if (firstShow) {
        isVisible = true;
        hammerX = targetX;
        hammerY = targetY;
        auraX = targetX;
        auraY = targetY;
        lastMoveX = targetX;
        if (hammerRef.current) hammerRef.current.style.opacity = '1';
        if (auraRef.current) auraRef.current.style.opacity = '1';
      }

      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest('a, button, input, select, textarea, [role="button"], [data-interactive="true"]')
      );
      if (interactive !== isHovering) {
        isHovering = interactive;
        setHoverClasses(interactive);
      }
    };

    const onDown = () => setClickClasses(true);
    const onUp = () => setClickClasses(false);
    const onLeave = () => {
      isVisible = false;
      if (hammerRef.current) hammerRef.current.style.opacity = '0';
      if (auraRef.current) auraRef.current.style.opacity = '0';
    };

    const tick = () => {
      if (isVisible) {
        // High-response silky glide so Mjolnir tracks smoothly without heavy CPU layout
        hammerX += (targetX - hammerX) * 0.58;
        hammerY += (targetY - hammerY) * 0.58;

        auraX += (targetX - auraX) * 0.24;
        auraY += (targetY - auraY) * 0.24;

        const vx = hammerX - lastMoveX;
        lastMoveX = hammerX;
        const targetTilt = Math.max(-16, Math.min(16, vx * 0.7));
        tiltDeg += (targetTilt - tiltDeg) * 0.22;

        if (hammerRef.current) {
          hammerRef.current.style.transform = `translate3d(${(hammerX - 6).toFixed(2)}px, ${(hammerY - 6).toFixed(2)}px, 0)`;
        }
        if (hammerTiltRef.current) {
          hammerTiltRef.current.style.transform = `rotate(${tiltDeg.toFixed(2)}deg)`;
        }
        if (auraRef.current) {
          auraRef.current.style.transform = `translate3d(${auraX.toFixed(2)}px, ${auraY.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={auraRef}
        className="agentron-cursor-ring"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
      <div
        ref={hammerRef}
        className="mjolnir-cursor"
        style={{ opacity: 0 }}
        aria-hidden="true"
      >
        <div ref={hammerTiltRef} className="mjolnir-cursor-tilt">
          <div className="mjolnir-cursor-inner">
            <svg
              width="32"
              height="32"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="mjolnirSoftShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0284C7" stopOpacity="0.34" />
                  <stop offset="65%" stopColor="#0F172A" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="uruMetalTop" x1="4" y1="4" x2="26" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="45%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="uruSideFace" x1="6" y1="10" x2="22" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#CBD5E1" />
                  <stop offset="55%" stopColor="#64748B" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
                <linearGradient id="mjolnirGrip" x1="18" y1="18" x2="33" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#92400E" />
                  <stop offset="50%" stopColor="#5C2D12" />
                  <stop offset="100%" stopColor="#3B1A08" />
                </linearGradient>
              </defs>

              {/* Pre-baked soft lightning halo inside SVG (zero expensive CSS filter blur) */}
              <circle cx="15" cy="14" r="14" fill="url(#mjolnirSoftShadow)" />

              {/* Leather-wrapped Handle */}
              <path
                d="M17.5 17.5L29.5 29.5"
                stroke="url(#mjolnirGrip)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              {/* Handle grip ridges */}
              <path
                d="M20.5 20.5L22.2 18.8M23.5 23.5L25.2 21.8M26.5 26.5L28.2 24.8"
                stroke="#1E293B"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Pommel Cap + Leather Strap */}
              <circle cx="30" cy="30" r="2.2" fill="#CBD5E1" stroke="#334155" strokeWidth="0.9" />
              <path
                d="M31.6 31.2C33.4 31.8 33.8 33.8 32.3 34.4C30.8 34.9 30.2 33.2 31.0 31.8"
                stroke="#78350F"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Mjolnir Hammer Head */}
              <g transform="rotate(-45 14 14)">
                <rect
                  x="4"
                  y="6.5"
                  width="20"
                  height="13.5"
                  rx="2.4"
                  fill="url(#uruSideFace)"
                  stroke="#0F172A"
                  strokeWidth="1"
                />
                <rect
                  x="5.8"
                  y="8"
                  width="16.4"
                  height="10.4"
                  rx="1.4"
                  fill="url(#uruMetalTop)"
                  stroke="#334155"
                  strokeOpacity="0.55"
                  strokeWidth="0.7"
                />
                <rect x="11.5" y="19.5" width="5" height="2" rx="0.8" fill="#94A3B8" />
                <path
                  d="M9 13.2H19M14 10V16.4M10.5 11.2L14 13.2L17.5 11.2"
                  stroke="#0284C7"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Spark accent shown via CSS class on hover */}
              <path
                className="mjolnir-hover-sparks"
                d="M4 9L7 7L6 10.5M20 4L22.5 6.5L19.5 7.5"
                stroke="#0284C7"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};
