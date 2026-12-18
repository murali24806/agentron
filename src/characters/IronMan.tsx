import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playIronManEntrance } from '../animations/ironManAnimation';
import { soundEngine } from '../utils/soundEngine';

interface CharacterProps {
  compact?: boolean;
  triggerKey?: number;
  interactive?: boolean;
  className?: string;
}

export const IronMan: React.FC<CharacterProps> = ({
  compact = false,
  triggerKey = 0,
  interactive = true,
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<SVGGElement>(null);
  const reactorRef = useRef<SVGGElement>(null);
  const torsoRef = useRef<SVGGElement>(null);
  const shouldersRef = useRef<SVGGElement>(null);
  const helmetRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const repulsorRef = useRef<SVGGElement>(null);
  const blastRef = useRef<SVGCircleElement>(null);
  const embersRef = useRef<SVGGElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      playIronManEntrance({
        particles: particlesRef.current as unknown as HTMLElement,
        reactor: reactorRef.current as unknown as HTMLElement,
        torso: torsoRef.current as unknown as HTMLElement,
        shoulders: shouldersRef.current as unknown as HTMLElement,
        helmet: helmetRef.current as unknown as HTMLElement,
        eyes: eyesRef.current as unknown as HTMLElement,
        repulsor: repulsorRef.current as unknown as HTMLElement,
        blast: blastRef.current as unknown as HTMLElement,
      });

      // Idle hovering float, reactor & repulsor flare, and rising ember sparks
      gsap.to(reactorRef.current, {
        scale: 1.12,
        transformOrigin: 'center center',
        duration: 1.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.6,
      });
      gsap.to(repulsorRef.current, {
        scale: 1.18,
        opacity: 1,
        transformOrigin: 'center center',
        duration: 1.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.6,
      });
      gsap.to(torsoRef.current, {
        y: -6,
        rotation: 1.2,
        transformOrigin: 'center center',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.6,
      });
      if (embersRef.current) {
        const sparkEls = embersRef.current.querySelectorAll('circle');
        sparkEls.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 12, opacity: 0 },
            {
              y: -38 - idx * 4,
              opacity: 0.85,
              duration: 1.8 + idx * 0.28,
              repeat: -1,
              ease: 'power1.out',
              delay: 1.5 + idx * 0.25,
            }
          );
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [triggerKey]);

  const handleActivateRepulsor = () => {
    if (!interactive) return;
    soundEngine.playEnergyCharge();
    if (!blastRef.current || !repulsorRef.current) return;
    gsap.fromTo(
      repulsorRef.current,
      { scale: 1 },
      { scale: 1.5, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: 'center center' }
    );
    gsap.fromTo(
      blastRef.current,
      { opacity: 0.95, scale: 0.2, transformOrigin: 'center center' },
      { opacity: 0, scale: 2.8, duration: 0.5, ease: 'expo.out' }
    );
  };

  return (
    <div
      ref={rootRef}
      className={`character-rig character-ironman ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        soundEngine.playUiHover();
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={handleActivateRepulsor}
      style={{
        position: 'relative',
        width: '100%',
        height: compact ? '100%' : '360px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
      }}
    >
      {/* Dynamic aura backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: '8% 12%',
          borderRadius: '50%',
          background: hovered
            ? 'radial-gradient(circle, rgba(0, 229, 255, 0.36) 0%, rgba(255, 23, 68, 0.25) 45%, transparent 74%)'
            : 'radial-gradient(circle, rgba(0, 191, 255, 0.2) 0%, rgba(255, 23, 68, 0.16) 45%, transparent 72%)',
          filter: 'blur(20px)',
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
            ? 'drop-shadow(0 0 22px rgba(0, 229, 255, 0.55))'
            : 'drop-shadow(0 0 12px rgba(255, 23, 68, 0.35))',
          transition: 'filter 0.3s ease',
        }}
        aria-label="Iron Man inspired Tooling and APIs exosuit unit"
      >
        <defs>
          <linearGradient id="imCrimson" x1="80" y1="40" x2="220" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF2E54" />
            <stop offset="50%" stopColor="#B90D2E" />
            <stop offset="100%" stopColor="#580619" />
          </linearGradient>
          <linearGradient id="imGold" x1="100" y1="40" x2="200" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE57F" />
            <stop offset="50%" stopColor="#FFC400" />
            <stop offset="100%" stopColor="#9A6700" />
          </linearGradient>
          <radialGradient id="imArcGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbiting Holographic Blue Energy Rings on Hover */}
        <g
          style={{
            opacity: hovered ? 0.95 : 0.35,
            transition: 'opacity 0.35s ease',
            transformOrigin: '150px 158px',
          }}
          className="animate-orbit-slow"
        >
          <circle
            cx="150"
            cy="158"
            r="102"
            stroke="#00E5FF"
            strokeWidth="1.2"
            strokeDasharray="18 10 6 10"
          />
          <circle cx="150" cy="158" r="88" stroke="#00BFFF" strokeWidth="0.8" strokeDasharray="4 8" />
        </g>

        {/* Gathering Energy Particles */}
        <g ref={particlesRef}>
          {[
            [52, 74],
            [244, 88],
            [68, 224],
            [238, 210],
            [115, 40],
            [196, 46],
            [40, 148],
            [260, 152],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx % 2 === 0 ? 2.5 : 1.7}
              fill={idx % 3 === 0 ? '#FFC400' : '#00E5FF'}
              opacity="0.85"
            />
          ))}
        </g>

        {/* Torso & Core Armor */}
        <g ref={torsoRef}>
          {/* Lower Ab Armor */}
          <path
            d="M114 195L124 275L150 288L176 275L186 195H114Z"
            fill="url(#imCrimson)"
            stroke="#FF4D6D"
            strokeWidth="1.2"
          />
          <path d="M126 206H174L168 242H132L126 206Z" fill="url(#imGold)" opacity="0.92" />
          <path d="M132 248H168L162 270H138L132 248Z" fill="#7D0920" stroke="#FFC400" strokeWidth="0.8" />

          {/* Main Chest Cuirass */}
          <path
            d="M90 120L122 104H178L210 120L192 204H108L90 120Z"
            fill="url(#imCrimson)"
            stroke="#FF6B81"
            strokeWidth="1.5"
          />
          {/* Gold Collar & Chest Trim */}
          <path
            d="M116 105L150 124L184 105L195 114L150 138L105 114L116 105Z"
            fill="url(#imGold)"
          />
          <path d="M108 156L134 148V186L114 194L108 156Z" fill="#8C0A24" stroke="#FFC400" strokeWidth="0.9" />
          <path d="M192 156L166 148V186L186 194L192 156Z" fill="#8C0A24" stroke="#FFC400" strokeWidth="0.9" />

          {/* Left Arm */}
          <path d="M88 126L62 178L78 232L96 226L92 178L104 144Z" fill="url(#imCrimson)" stroke="#FFC400" strokeWidth="1" />
          <path d="M68 180L82 174L88 214L74 220Z" fill="url(#imGold)" />
        </g>

        {/* Shoulder Pauldrons & Outstretched Repulsor Arm */}
        <g ref={shouldersRef}>
          <path
            d="M66 116L94 102L108 122L82 142L64 134Z"
            fill="url(#imGold)"
            stroke="#FFF176"
            strokeWidth="1"
          />
          <path
            d="M234 116L206 102L192 122L218 142L236 134Z"
            fill="url(#imGold)"
            stroke="#FFF176"
            strokeWidth="1"
          />
          {/* Right Repulsor Arm Extended Forward */}
          <path
            d="M206 124L244 142L262 162L242 184L214 162L196 148Z"
            fill="url(#imCrimson)"
            stroke="#FFC400"
            strokeWidth="1.2"
          />
        </g>

        {/* Arc Reactor Core */}
        <g ref={reactorRef} style={{ transformOrigin: '150px 156px' }}>
          <circle cx="150" cy="156" r="24" fill="url(#imArcGlow)" opacity={hovered ? 1 : 0.85} />
          <polygon
            points="150,139 165,147 165,165 150,173 135,165 135,147"
            fill="#02182B"
            stroke="#00E5FF"
            strokeWidth="2"
          />
          <circle cx="150" cy="156" r="9.5" fill="#E0F7FA" stroke="#00BFFF" strokeWidth="2.5" />
          <circle cx="150" cy="156" r="4.5" fill="#FFFFFF" />
        </g>

        {/* Helmet Assembly */}
        <g ref={helmetRef}>
          <path
            d="M126 52L150 38L174 52L179 90L164 110H136L121 90L126 52Z"
            fill="url(#imCrimson)"
            stroke="#FFC400"
            strokeWidth="1.4"
          />
          {/* Gold Faceplate */}
          <path
            d="M132 58L150 48L168 58L166 94L150 106L134 94L132 58Z"
            fill="url(#imGold)"
            stroke="#FFF8E1"
            strokeWidth="0.8"
          />
          <path d="M136 92H164L158 102H142L136 92Z" fill="#7D0920" />
          <line x1="150" y1="48" x2="150" y2="68" stroke="#9A6700" strokeWidth="1.4" />
        </g>

        {/* Illuminated Visor Eyes */}
        <g ref={eyesRef}>
          <polygon points="134,72 146,75 144,80 134,77" fill="#E0F7FA" />
          <polygon points="166,72 154,75 156,80 166,77" fill="#E0F7FA" />
          <line x1="135" y1="75" x2="145" y2="77" stroke="#00E5FF" strokeWidth="2.5" />
          <line x1="165" y1="75" x2="155" y2="77" stroke="#00E5FF" strokeWidth="2.5" />
        </g>

        {/* Palm Repulsor & Blast */}
        <g ref={repulsorRef} style={{ transformOrigin: '254px 172px' }}>
          <circle cx="254" cy="172" r="14" fill="url(#imArcGlow)" />
          <circle cx="254" cy="172" r="7.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="254" cy="172" r="3" fill="#FFFFFF" />
        </g>
        <circle
          ref={blastRef}
          cx="254"
          cy="172"
          r="26"
          fill="none"
          stroke="#00E5FF"
          strokeWidth="3.5"
          opacity="0"
        />
        {/* Subtle Rising Ember Sparks */}
        <g ref={embersRef}>
          {[
            [74, 236, '#FFC400'],
            [110, 264, '#00E5FF'],
            [154, 272, '#FFC400'],
            [196, 254, '#00E5FF'],
            [236, 212, '#FFC400'],
          ].map(([cx, cy, fill], idx) => (
            <circle key={idx} cx={cx as number} cy={cy as number} r={1.8} fill={fill as string} opacity="0" />
          ))}
        </g>
      </svg>
    </div>
  );
};
