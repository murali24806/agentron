import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playVisionEntrance } from '../animations/visionAnimation';
import { soundEngine } from '../utils/soundEngine';

interface CharacterProps {
  compact?: boolean;
  triggerKey?: number;
  interactive?: boolean;
  className?: string;
}

export const Vision: React.FC<CharacterProps> = ({
  compact = false,
  triggerKey = 0,
  interactive = true,
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<SVGGElement>(null);
  const silhouetteRef = useRef<SVGGElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const mindGemRef = useRef<SVGGElement>(null);
  const mindBeamRef = useRef<SVGPathElement>(null);
  const wavesRef = useRef<SVGCircleElement>(null);
  const hudRef = useRef<SVGGElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      playVisionEntrance({
        rings: ringsRef.current as unknown as HTMLElement,
        silhouette: silhouetteRef.current as unknown as HTMLElement,
        body: bodyRef.current as unknown as HTMLElement,
        mindGem: mindGemRef.current as unknown as HTMLElement,
        waves: wavesRef.current as unknown as HTMLElement,
        hud: hudRef.current as unknown as HTMLElement,
      });

      // Idle zero-gravity levitation, Mind Stone beam glow & violet/gold aura shimmer
      gsap.to(bodyRef.current, {
        y: -12,
        rotation: -1.1,
        transformOrigin: 'center center',
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(mindGemRef.current, {
        scale: 1.24,
        transformOrigin: 'center center',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(mindBeamRef.current, {
        opacity: 0.42,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(ringsRef.current, {
        scale: 1.04,
        opacity: 0.92,
        transformOrigin: 'center center',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
    }, rootRef);

    return () => ctx.revert();
  }, [triggerKey]);

  const handleLogicPulse = () => {
    if (!interactive) return;
    soundEngine.playEnergyCharge();
    if (wavesRef.current) {
      gsap.fromTo(
        wavesRef.current,
        { opacity: 0.95, scale: 0.25, transformOrigin: 'center center' },
        { opacity: 0, scale: 2.3, duration: 0.75, ease: 'power2.out' }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className={`character-rig character-vision ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        soundEngine.playUiHover();
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={handleLogicPulse}
      style={{
        position: 'relative',
        width: '100%',
        height: compact ? '100%' : '360px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '8% 12%',
          borderRadius: '50%',
          background: hovered
            ? 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(255, 196, 0, 0.16) 52%, transparent 76%)'
            : 'radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, transparent 72%)',
          filter: 'blur(22px)',
          transition: 'all 0.35s ease',
          pointerEvents: 'none',
        }}
      />

      <svg
        viewBox="0 0 300 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
          maxHeight: compact ? '250px' : '360px',
          filter: hovered
            ? 'drop-shadow(0 0 22px rgba(168, 85, 247, 0.65))'
            : 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.35))',
          transition: 'filter 0.3s ease',
        }}
        aria-label="Vision inspired Planning and Logic holographic android"
      >
        <defs>
          <linearGradient id="vsBody" x1="90" y1="50" x2="210" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="50%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id="vsCrimson" x1="110" y1="45" x2="190" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
          <linearGradient id="vsGold" x1="90" y1="100" x2="210" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>

        {/* Rotating Holographic Rings */}
        <g ref={ringsRef} style={{ transformOrigin: '150px 160px' }}>
          <g className="animate-orbit-slow" style={{ transformOrigin: '150px 160px' }}>
            <circle cx="150" cy="160" r="110" stroke="#A855F7" strokeWidth="1.2" strokeDasharray="16 8" />
            <circle cx="150" cy="160" r="92" stroke="#FFC400" strokeWidth="0.9" strokeDasharray="4 10" />
          </g>
        </g>

        {/* Digital Particle Lattice Silhouette */}
        <g ref={silhouetteRef} opacity="0.5">
          <line x1="80" y1="80" x2="220" y2="80" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 5" />
          <line x1="65" y1="160" x2="235" y2="160" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 5" />
          <line x1="90" y1="240" x2="210" y2="240" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 5" />
        </g>

        {/* Expanding Logic Waves */}
        <circle
          ref={wavesRef}
          cx="150"
          cy="72"
          r="28"
          stroke="#FFC400"
          strokeWidth="2.5"
          opacity="0"
        />

        {/* Levitating Synth Android Body (Phase Shifts Slightly on Hover) */}
        <g
          ref={bodyRef}
          style={{
            opacity: hovered ? 0.86 : 1,
            transition: 'opacity 0.3s ease',
          }}
        >
          {/* Flowing Holographic Cape */}
          <path
            d="M104 114L62 284L118 264L150 286L182 264L238 284L196 114Z"
            fill="url(#vsGold)"
            opacity="0.32"
            stroke="#FFC400"
            strokeWidth="1"
          />

          {/* Synthetic Torso */}
          <path
            d="M106 112L150 102L194 112L180 218L150 238L120 218L106 112Z"
            fill="url(#vsBody)"
            stroke="#C084FC"
            strokeWidth="1.4"
          />
          {/* Geometric Chest Matrix */}
          <polygon
            points="150,122 174,148 150,188 126,148"
            fill="url(#vsGold)"
            opacity="0.9"
            stroke="#FEF08A"
            strokeWidth="1"
          />
          <polygon points="150,134 162,150 150,174 138,150" fill="#4C1D95" stroke="#C084FC" strokeWidth="1" />

          {/* Levitating Arms */}
          <path d="M104 118L72 164L84 218L102 212L94 168L114 138Z" fill="url(#vsCrimson)" stroke="#A855F7" strokeWidth="1" />
          <path d="M196 118L228 164L216 218L198 212L206 168L186 138Z" fill="url(#vsCrimson)" stroke="#A855F7" strokeWidth="1" />

          {/* Synth Head */}
          <path
            d="M128 50L150 38L172 50L174 92L150 108L126 92L128 50Z"
            fill="url(#vsCrimson)"
            stroke="#C084FC"
            strokeWidth="1.3"
          />
          <path d="M132 70L150 64L168 70" stroke="#A855F7" strokeWidth="1.2" />
          {/* Luminous Eyes */}
          <ellipse cx="140" cy="77" rx="5.5" ry="2.4" fill="#FDE047" />
          <ellipse cx="160" cy="77" rx="5.5" ry="2.4" fill="#FDE047" />

          {/* Forehead Mind Logic Node & Beam Glow */}
          <path
            ref={mindBeamRef}
            d="M150 58L130 6H170L150 58Z"
            fill="url(#vsGold)"
            opacity="0.16"
          />
          <g ref={mindGemRef} style={{ transformOrigin: '150px 58px' }}>
            <polygon points="150,48 157,58 150,68 143,58" fill="#FFC400" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="150" cy="58" r="10" fill="#FFC400" opacity="0.28" />
          </g>
        </g>

        {/* Holographic Planning Interface (Expands on Hover) */}
        <g
          ref={hudRef}
          style={{
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            transformOrigin: '150px 180px',
            transition: 'transform 0.35s ease',
          }}
        >
          <polygon
            points="222,148 258,148 268,166 258,184 222,184 212,166"
            fill="rgba(168, 85, 247, 0.16)"
            stroke="#C084FC"
            strokeWidth="1.2"
          />
          <circle cx="240" cy="166" r="7" stroke="#FFC400" strokeWidth="1.2" />
          <line x1="186" y1="166" x2="212" y2="166" stroke="#C084FC" strokeWidth="1" strokeDasharray="3 3" />

          <polygon
            points="42,148 78,148 88,166 78,184 42,184 32,166"
            fill="rgba(168, 85, 247, 0.16)"
            stroke="#C084FC"
            strokeWidth="1.2"
          />
          <line x1="48" y1="162" x2="72" y2="162" stroke="#FFC400" strokeWidth="1.4" />
          <line x1="48" y1="170" x2="66" y2="170" stroke="#C084FC" strokeWidth="1.2" />
          <line x1="88" y1="166" x2="112" y2="166" stroke="#C084FC" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
};
