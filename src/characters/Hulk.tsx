import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playHulkEntrance } from '../animations/hulkAnimation';
import { soundEngine } from '../utils/soundEngine';

interface CharacterProps {
  compact?: boolean;
  triggerKey?: number;
  interactive?: boolean;
  className?: string;
}

export const Hulk: React.FC<CharacterProps> = ({
  compact = false,
  triggerKey = 0,
  interactive = true,
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<SVGGElement>(null);
  const smokeRef = useRef<SVGCircleElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const fistRef = useRef<SVGGElement>(null);
  const shockwaveRef = useRef<SVGEllipseElement>(null);
  const dustRef = useRef<SVGGElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      playHulkEntrance({
        container: rootRef.current,
        lightning: lightningRef.current as unknown as HTMLElement,
        smoke: smokeRef.current as unknown as HTMLElement,
        body: bodyRef.current as unknown as HTMLElement,
        fist: fistRef.current as unknown as HTMLElement,
        shockwave: shockwaveRef.current as unknown as HTMLElement,
        dust: dustRef.current as unknown as HTMLElement,
      });

      // Idle heavy breathing, gamma rim pulse & subtle ground shockwave shimmer
      gsap.to(bodyRef.current, {
        scaleY: 1.036,
        scaleX: 1.018,
        transformOrigin: 'center bottom',
        duration: 1.75,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(fistRef.current, {
        y: 3.5,
        duration: 1.75,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(smokeRef.current, {
        scale: 1.08,
        opacity: 0.9,
        transformOrigin: 'center center',
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.fromTo(
        shockwaveRef.current,
        { opacity: 0.28, scale: 0.72, transformOrigin: 'center center' },
        {
          opacity: 0,
          scale: 1.38,
          duration: 2.6,
          repeat: -1,
          ease: 'power2.out',
          delay: 1.8,
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [triggerKey]);

  const handleGammaSmash = () => {
    if (!interactive) return;
    soundEngine.playGreenShockwave();
    if (shockwaveRef.current && fistRef.current) {
      gsap.fromTo(
        fistRef.current,
        { y: -14 },
        { y: 10, duration: 0.16, yoyo: true, repeat: 1, ease: 'power4.in' }
      );
      gsap.fromTo(
        shockwaveRef.current,
        { opacity: 0.95, scale: 0.2, transformOrigin: 'center center' },
        { opacity: 0, scale: 2.35, duration: 0.65, ease: 'expo.out' }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className={`character-rig character-hulk ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        soundEngine.playUiHover();
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={handleGammaSmash}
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
          inset: '8% 10%',
          borderRadius: '50%',
          background: hovered
            ? 'radial-gradient(circle, rgba(57, 255, 20, 0.36) 0%, rgba(0, 230, 118, 0.14) 52%, transparent 76%)'
            : 'radial-gradient(circle, rgba(57, 255, 20, 0.2) 0%, transparent 72%)',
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
            ? 'drop-shadow(0 0 22px rgba(57, 255, 20, 0.6))'
            : 'drop-shadow(0 0 12px rgba(57, 255, 20, 0.3))',
          transition: 'filter 0.3s ease',
        }}
        aria-label="Hulk inspired Scale and Compute gamma titan unit"
      >
        <defs>
          <linearGradient id="hkSkin" x1="70" y1="40" x2="230" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="48%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id="hkArmor" x1="90" y1="180" x2="210" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <radialGradient id="hkSmoke" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#39FF14" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Green Plasma Smoke */}
        <circle ref={smokeRef} cx="150" cy="195" r="115" fill="url(#hkSmoke)" />

        {/* Green Lightning Cracks */}
        <g ref={lightningRef} opacity={hovered ? 1 : 0.65}>
          <path d="M44 48L78 95L62 108L98 156" stroke="#39FF14" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M254 42L218 92L236 104L204 150" stroke="#39FF14" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M150 20L142 54L160 66L148 92" stroke="#86EFAC" strokeWidth="1.8" />
        </g>

        {/* Ground Seismic Shockwave */}
        <ellipse
          ref={shockwaveRef}
          cx="150"
          cy="288"
          rx="92"
          ry="20"
          stroke="#39FF14"
          strokeWidth="3.5"
          opacity="0"
        />

        {/* Colossal Gamma Titan Body */}
        <g ref={bodyRef}>
          {/* Lower Battle Armor */}
          <path
            d="M104 205H196L208 286H92L104 205Z"
            fill="url(#hkArmor)"
            stroke="#39FF14"
            strokeWidth="1.2"
          />
          <path d="M126 210H174V242H126V210Z" fill="#1E293B" stroke="#4ADE80" strokeWidth="0.9" />

          {/* Massive Sculpted Torso & Traps */}
          <path
            d="M68 118L112 88H188L232 118L206 208H94L68 118Z"
            fill="url(#hkSkin)"
            stroke="#86EFAC"
            strokeWidth="1.4"
          />
          {/* Pectoral & Gamma Vein Lines */}
          <path d="M96 132C118 144 136 144 148 134" stroke="#065F46" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M204 132C182 144 164 144 152 134" stroke="#065F46" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M112 126L134 154L122 186" stroke="#39FF14" strokeWidth="1.4" opacity="0.7" />
          <path d="M188 126L166 154L178 186" stroke="#39FF14" strokeWidth="1.4" opacity="0.7" />

          {/* Left Massive Shoulder & Arm */}
          <path
            d="M52 128L82 104L96 142L72 204L44 192L52 128Z"
            fill="url(#hkSkin)"
            stroke="#4ADE80"
            strokeWidth="1.2"
          />
          <path d="M40 194L76 196L74 234L36 226Z" fill="#15803D" stroke="#39FF14" strokeWidth="1" />

          {/* Head */}
          <path
            d="M124 52L150 42L176 52L180 96L164 112H136L120 96L124 52Z"
            fill="url(#hkSkin)"
            stroke="#86EFAC"
            strokeWidth="1.2"
          />
          {/* Brow & Hair Crest */}
          <path d="M122 54L138 38L152 44L168 38L178 56L166 64H134L122 54Z" fill="#052E16" />
          {/* Glowing Eyes */}
          <polygon
            points="133,73 146,77 144,82 133,79"
            fill={hovered ? '#FFFFFF' : '#39FF14'}
          />
          <polygon
            points="167,73 154,77 156,82 167,79"
            fill={hovered ? '#FFFFFF' : '#39FF14'}
          />
          {/* Jawline */}
          <path d="M138 96H162" stroke="#064E3B" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Right Impact Fist */}
        <g ref={fistRef}>
          <path
            d="M214 112L252 132L258 188L222 194L204 148Z"
            fill="url(#hkSkin)"
            stroke="#4ADE80"
            strokeWidth="1.2"
          />
          <rect
            x="212"
            y="186"
            width="52"
            height="44"
            rx="8"
            fill="#16A34A"
            stroke="#39FF14"
            strokeWidth="1.8"
          />
          <line x1="224" y1="186" x2="224" y2="230" stroke="#064E3B" strokeWidth="2" />
          <line x1="238" y1="186" x2="238" y2="230" stroke="#064E3B" strokeWidth="2" />
          <line x1="252" y1="186" x2="252" y2="230" stroke="#064E3B" strokeWidth="2" />
        </g>

        {/* Outward Dust & Energy Shards */}
        <g ref={dustRef} opacity="0">
          <polygon points="78,284 88,274 96,286" fill="#39FF14" />
          <polygon points="212,282 224,270 230,286" fill="#39FF14" />
          <circle cx="114" cy="296" r="4" fill="#86EFAC" />
          <circle cx="192" cy="296" r="4" fill="#86EFAC" />
        </g>
      </svg>
    </div>
  );
};
