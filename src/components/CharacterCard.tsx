import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SquadAgent } from '../data/squad';
import { IronMan } from '../characters/IronMan';
import { Hulk } from '../characters/Hulk';
import { Vision } from '../characters/Vision';
import { Ultron } from '../characters/Ultron';
import { soundEngine } from '../utils/soundEngine';

interface CharacterCardProps {
  agent: SquadAgent;
  index?: number;
  triggerKey?: number;
  isSelected?: boolean;
  onSelect: (agent: SquadAgent) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  agent,
  index = 0,
  triggerKey = 0,
  isSelected = false,
  onSelect,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);
  const [scrollShift, setScrollShift] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const factor = (index % 2 === 0 ? -1 : 1) * 0.025;
      const offset = Math.max(-10, Math.min(10, window.scrollY * factor));
      setScrollShift(offset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 12 });
  };

  const renderRig = () => {
    switch (agent.id) {
      case 'ironman':
        return <IronMan compact interactive={false} triggerKey={triggerKey} />;
      case 'hulk':
        return <Hulk compact interactive={false} triggerKey={triggerKey} />;
      case 'vision':
        return <Vision compact interactive={false} triggerKey={triggerKey} />;
      case 'ultron':
        return <Ultron compact interactive={false} triggerKey={triggerKey} />;
    }
  };

  return (
    <motion.button
      type="button"
      data-interactive="true"
      onClick={() => {
        soundEngine.playUiClick();
        onSelect(agent);
      }}
      onMouseEnter={() => {
        setHovered(true);
        soundEngine.playUiHover();
      }}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      onMouseMove={handleMouseMove}
      whileTap={{ scale: 0.98 }}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '310px',
        padding: '0.85rem 0.65rem 0.95rem',
        background: 'rgba(10, 8, 13, 0.86)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${hovered || isSelected ? agent.primaryColor : `${agent.primaryColor}58`}`,
        boxShadow:
          hovered || isSelected
            ? `0 0 28px ${agent.primaryColor}55, inset 0 0 22px ${agent.primaryColor}22`
            : `0 12px 30px rgba(0, 0, 0, 0.72), inset 0 0 14px ${agent.primaryColor}12`,
        clipPath:
          'polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
        transformStyle: 'preserve-3d',
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          (hovered ? -6 : 0) + scrollShift
        }px)`,
        transition: 'transform 0.18s ease-out, border-color 0.25s ease, box-shadow 0.25s ease',
        overflow: 'hidden',
      }}
      aria-label={`Inspect ${agent.name} — ${agent.role}`}
    >
      {/* Background Aura Layer (inverse parallax depth) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '10%',
          background: `radial-gradient(circle at 50% 45%, ${agent.primaryColor}24 0%, transparent 72%)`,
          transform: `translate3d(${-tilt.ry * 0.65}px, ${tilt.rx * 0.65}px, 0)`,
          transition: 'transform 0.2s ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Top Unit Code Telemetry (mid parallax layer) */}
      <div
        className="font-mono"
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.62rem',
          letterSpacing: '0.12em',
          color: agent.primaryColor,
          opacity: 0.92,
          transform: `translate3d(${tilt.ry * 0.4}px, ${-tilt.rx * 0.4}px, 10px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <span>{agent.code}</span>
        <span>{isSelected ? 'ACTIVE' : hovered ? 'INSPECT' : 'ONLINE'}</span>
      </div>

      {/* Animated Character Rig (foreground parallax depth) */}
      <div
        style={{
          width: '100%',
          height: '196px',
          position: 'relative',
          transform: `translate3d(${tilt.ry * 1.15}px, ${-tilt.rx * 1.15}px, 24px)`,
          transition: 'transform 0.18s ease-out',
        }}
      >
        {renderRig()}
      </div>

      {/* Bottom Unit Emblem + Name + Role */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '0.35rem',
          transform: `translate3d(${tilt.ry * 0.5}px, ${-tilt.rx * 0.5}px, 14px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div
          style={{
            width: '32px',
            height: '3px',
            margin: '0 auto 0.45rem',
            background: agent.primaryColor,
            boxShadow: `0 0 10px ${agent.primaryColor}`,
          }}
        />
        <div
          className="font-display"
          style={{
            fontSize: '0.94rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
          }}
        >
          {agent.name}
        </div>
        <div
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            color: agent.secondaryColor,
            marginTop: '0.18rem',
            letterSpacing: '0.06em',
          }}
        >
          {agent.role}
        </div>
      </div>
    </motion.button>
  );
};
