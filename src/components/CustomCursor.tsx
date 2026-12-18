import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const auraRef = useRef<HTMLDivElement>(null);
  const hammerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let auraX = -100;
    let auraY = -100;
    let raf = 0;
    let lastVisible = false;
    let lastHovering = false;

    const onMove = (e: MouseEvent) => {
      if (!lastVisible) {
        lastVisible = true;
        setVisible(true);
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (hammerRef.current) {
        hammerRef.current.style.left = `${targetX}px`;
        hammerRef.current.style.top = `${targetY}px`;
      }
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest('a, button, input, select, textarea, [role="button"], [data-interactive="true"]')
      );
      if (interactive !== lastHovering) {
        lastHovering = interactive;
        setHovering(interactive);
      }
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => {
      lastVisible = false;
      setVisible(false);
    };

    const tick = () => {
      auraX += (targetX - auraX) * 0.22;
      auraY += (targetY - auraY) * 0.22;
      if (auraRef.current) {
        auraRef.current.style.left = `${auraX}px`;
        auraRef.current.style.top = `${auraY}px`;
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

  if (!enabled || !visible) return null;

  return (
    <>
      <div
        ref={auraRef}
        className={`agentron-cursor-ring ${hovering ? 'is-hovering' : ''} ${clicking ? 'is-clicking' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={hammerRef}
        className={`mjolnir-cursor ${hovering ? 'is-hovering' : ''} ${clicking ? 'is-clicking' : ''}`}
        aria-hidden="true"
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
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

          {/* Subtle lightning glow behind Mjolnir head */}
          <circle
            cx="13"
            cy="12"
            r="9"
            fill="#38BDF8"
            fillOpacity={hovering ? '0.32' : '0.16'}
          />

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

          {/* Mjolnir Hammer Head (chamfered Uru block aligned so top-left corner sits at hotspot) */}
          <g transform="rotate(-45 14 14)">
            {/* Back bevel */}
            <rect
              x="4"
              y="6.5"
              width="20"
              height="13.5"
              rx="2.4"
              fill="url(#uruSideFace)"
              stroke="#E2E8F0"
              strokeWidth="0.9"
            />
            {/* Bright top metallic plane */}
            <rect
              x="5.8"
              y="8"
              width="16.4"
              height="10.4"
              rx="1.4"
              fill="url(#uruMetalTop)"
              stroke="#334155"
              strokeOpacity="0.5"
              strokeWidth="0.7"
            />
            {/* Center socket collar */}
            <rect x="11.5" y="19.5" width="5" height="2" rx="0.8" fill="#94A3B8" />
            {/* Glowing Asgardian Rune Detail */}
            <path
              d="M9 13.2H19M14 10V16.4M10.5 11.2L14 13.2L17.5 11.2"
              stroke="#38BDF8"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Small electric spark accent on hover */}
          {hovering && (
            <path
              d="M4 9L7 7L6 10.5M20 4L22.5 6.5L19.5 7.5"
              stroke="#7DD3FC"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </div>
    </>
  );
};
