import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playUltronEntrance } from '../animations/ultronAnimation';
import { soundEngine } from '../utils/soundEngine';

interface CharacterProps {
  compact?: boolean;
  triggerKey?: number;
  interactive?: boolean;
  className?: string;
}

export const Ultron: React.FC<CharacterProps> = ({
  compact = false,
  triggerKey = 0,
  interactive = true,
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const laserRef = useRef<SVGLineElement>(null);
  const chassisRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const pulseRef = useRef<SVGCircleElement>(null);
  const glitchRef = useRef<SVGRectElement>(null);
  const chestCoreRef = useRef<SVGPolygonElement>(null);
  const sparksRef = useRef<SVGGElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      playUltronEntrance({
        laser: laserRef.current as unknown as HTMLElement,
        chassis: chassisRef.current as unknown as HTMLElement,
        head: headRef.current as unknown as HTMLElement,
        eyes: eyesRef.current as unknown as HTMLElement,
        pulse: pulseRef.current as unknown as HTMLElement,
        glitchLayer: glitchRef.current as unknown as HTMLElement,
      });

      // Menacing robotic hover tilt, eye/chest core pulses & subtle red cyber-sparks
      gsap.to(chassisRef.current, {
        y: -5,
        rotation: 1.0,
        transformOrigin: 'center center',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      gsap.to(headRef.current, {
        rotation: 2.4,
        y: -5,
        transformOrigin: 'center bottom',
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'steps(6)',
        delay: 1.5,
      });
      gsap.to([eyesRef.current, chestCoreRef.current], {
        opacity: 0.65,
        scale: 1.06,
        transformOrigin: 'center center',
        duration: 1.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
      if (sparksRef.current) {
        const sparks = sparksRef.current.querySelectorAll('circle');
        sparks.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 10, opacity: 0 },
            {
              y: -34 - idx * 3,
              opacity: 0.78,
              duration: 1.9 + idx * 0.25,
              repeat: -1,
              ease: 'power1.out',
              delay: 1.6 + idx * 0.22,
            }
          );
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [triggerKey]);

  const handleEmpPulse = () => {
    if (!interactive) return;
    soundEngine.playRoboticAwakening();
    if (pulseRef.current) {
      gsap.fromTo(
        pulseRef.current,
        { opacity: 0.95, scale: 0.25, transformOrigin: 'center center' },
        { opacity: 0, scale: 2.4, duration: 0.65, ease: 'expo.out' }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className={`character-rig character-ultron ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        soundEngine.playUiHover();
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={handleEmpPulse}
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
            ? 'radial-gradient(circle, rgba(255, 23, 68, 0.36) 0%, rgba(148, 163, 184, 0.14) 52%, transparent 76%)'
            : 'radial-gradient(circle, rgba(255, 23, 68, 0.18) 0%, transparent 72%)',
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
            ? 'drop-shadow(0 0 22px rgba(255, 23, 68, 0.6))'
            : 'drop-shadow(0 0 12px rgba(255, 23, 68, 0.28))',
          transition: 'filter 0.3s ease',
        }}
        aria-label="Ultron inspired Smart Automation autonomous robotics unit"
      >
        <defs>
          <linearGradient id="ulTitanium" x1="80" y1="40" x2="220" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="42%" stopColor="#94A3B8" />
            <stop offset="80%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="ulDarkAlloy" x1="100" y1="100" x2="200" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        {/* Red Scanning Laser */}
        <line
          ref={laserRef}
          x1="34"
          y1="150"
          x2="266"
          y2="150"
          stroke="#FF1744"
          strokeWidth={hovered ? '3' : '1.8'}
          opacity={hovered ? 0.9 : 0.35}
        />

        {/* Expanding Red Energy Pulse */}
        <circle
          ref={pulseRef}
          cx="150"
          cy="152"
          r="40"
          stroke="#FF1744"
          strokeWidth="3"
          opacity="0"
        />

        {/* Titanium Chassis */}
        <g ref={chassisRef}>
          {/* Spine & Lower Hydraulics */}
          <path d="M116 198H184L174 282H126L116 198Z" fill="url(#ulDarkAlloy)" stroke="#64748B" strokeWidth="1.2" />
          <line x1="136" y1="206" x2="136" y2="274" stroke="#94A3B8" strokeWidth="2" />
          <line x1="164" y1="206" x2="164" y2="274" stroke="#94A3B8" strokeWidth="2" />

          {/* Armored Chest Chassis */}
          <path
            d="M84 118L124 102H176L216 118L192 204H108L84 118Z"
            fill="url(#ulTitanium)"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />
          {/* Crimson Inner Core Slits */}
          <polygon points="150,136 168,154 150,176 132,154" fill="#0F172A" stroke="#FF1744" strokeWidth="1.8" />
          <polygon ref={chestCoreRef} points="150,144 160,155 150,167 140,155" fill="#FF1744" opacity={hovered ? 1 : 0.85} />
          <path d="M98 134L126 146" stroke="#FF1744" strokeWidth="2.2" />
          <path d="M202 134L174 146" stroke="#FF1744" strokeWidth="2.2" />

          {/* Articulated Robotic Shoulders & Arms */}
          <path d="M62 122L92 106L104 140L84 226L56 218L62 122Z" fill="url(#ulTitanium)" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M238 122L208 106L196 140L216 226L244 218L238 122Z" fill="url(#ulTitanium)" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="78" cy="140" r="7" fill="#0F172A" stroke="#FF1744" strokeWidth="1.5" />
          <circle cx="222" cy="140" r="7" fill="#0F172A" stroke="#FF1744" strokeWidth="1.5" />
        </g>

        {/* Robotic Cranial Unit */}
        <g ref={headRef}>
          <path
            d="M122 48L150 36L178 48L182 94L164 112H136L118 94L122 48Z"
            fill="url(#ulTitanium)"
            stroke="#E2E8F0"
            strokeWidth="1.4"
          />
          {/* Cheek Fins */}
          <polygon points="118,64 128,60 128,92 114,84" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
          <polygon points="182,64 172,60 172,92 186,84" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
          {/* Grim Ventilator Mouth Grid */}
          <path d="M138 92H162L158 104H142L138 92Z" fill="#020617" stroke="#FF1744" strokeWidth="1.2" />
          <line x1="145" y1="93" x2="145" y2="103" stroke="#FF1744" strokeWidth="1.2" />
          <line x1="150" y1="93" x2="150" y2="103" stroke="#FF1744" strokeWidth="1.2" />
          <line x1="155" y1="93" x2="155" y2="103" stroke="#FF1744" strokeWidth="1.2" />

          {/* Glowing Crimson Optics */}
          <g ref={eyesRef}>
            <polygon points="130,68 147,75 144,82 130,76" fill={hovered ? '#FFFFFF' : '#FF1744'} stroke="#FF1744" strokeWidth="1" />
            <polygon points="170,68 153,75 156,82 170,76" fill={hovered ? '#FFFFFF' : '#FF1744'} stroke="#FF1744" strokeWidth="1" />
          </g>
        </g>

        {/* Red Holographic Targeting Frame on Hover */}
        {hovered && (
          <g>
            <rect
              x="26"
              y="26"
              width="248"
              height="288"
              stroke="#FF1744"
              strokeWidth="1"
              strokeDasharray="10 180"
              opacity="0.7"
            />
            <text
              x="36"
              y="44"
              fill="#FF1744"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              TARGET LOCK // AUTONOMOUS
            </text>
          </g>
        )}

        {/* Digital Glitch Overlay */}
        <rect
          ref={glitchRef}
          x="70"
          y="85"
          width="160"
          height="14"
          fill="#FF1744"
          opacity="0"
        />
        {/* Subtle Crimson Cyber-Sparks */}
        <g ref={sparksRef}>
          {[
            [64, 224],
            [114, 274],
            [184, 276],
            [236, 222],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={1.7} fill="#FF1744" opacity="0" />
          ))}
        </g>
      </svg>
    </div>
  );
};
