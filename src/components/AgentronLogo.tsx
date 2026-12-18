import React from 'react';

interface AgentronLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const AgentronLogo: React.FC<AgentronLogoProps> = ({
  size = 'md',
  showWordmark = true,
}) => {
  const iconSize = size === 'sm' ? 32 : size === 'lg' ? 56 : 40;
  const fontSize = size === 'sm' ? '1.12rem' : size === 'lg' ? '2.25rem' : '1.35rem';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'lg' ? '0.65rem' : '0.5rem',
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0 0 14px rgba(239, 68, 68, 0.52))',
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="agRing" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id="agBlade" x1="16" y1="10" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="50%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="27" fill="#0B080D" />
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke="url(#agRing)"
          strokeWidth="2.8"
          strokeDasharray="106 16"
        />
        <circle cx="32" cy="32" r="18" stroke="#E2E8F0" strokeWidth="1" opacity="0.45" />
        <path
          d="M32 9L48 49H40L36.2 39.5H23.2L19.4 49H13L32 9Z"
          fill="url(#agBlade)"
          stroke="#F8FAFC"
          strokeWidth="1.2"
        />
        <path d="M25.4 34H34.4L31.9 23.2L25.4 34Z" fill="#0B080D" />
        <path
          d="M17 40.5L49 24.5"
          stroke="#F8FAFC"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className="font-display"
          style={{
            fontSize,
            fontWeight: 800,
            letterSpacing: '0.09em',
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span style={{ color: '#F8FAFC' }}>AGEN</span>
          <span
            style={{
              color: '#F87171',
              textShadow: '0 0 14px rgba(248, 113, 113, 0.45)',
            }}
          >
            TRON
          </span>
        </span>
      )}
    </span>
  );
};
