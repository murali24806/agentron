import React, { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../data/eventConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

interface CountdownProps {
  variant?: 'default' | 'hologram';
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.eventStartIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
}

export const Countdown: React.FC<CountdownProps> = ({ variant = 'default' }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const blocks = [
    { label: 'DAYS', shortLabel: 'D', value: timeLeft.days, accent: '#EF4444' },
    { label: 'HRS', shortLabel: 'H', value: timeLeft.hours, accent: '#E2E8F0' },
    { label: 'MIN', shortLabel: 'M', value: timeLeft.minutes, accent: '#FACC15' },
    { label: 'SEC', shortLabel: 'S', value: timeLeft.seconds, accent: '#38BDF8' },
  ];

  if (variant === 'hologram') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(14, 46, 86, 0.78) 0%, rgba(4, 16, 36, 0.88) 70%, rgba(56, 189, 248, 0.25) 100%)',
          border: '1.5px solid rgba(186, 230, 253, 0.85)',
          boxShadow:
            '0 0 22px rgba(56, 189, 248, 0.75), inset 0 0 18px rgba(186, 230, 253, 0.38)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '14%',
          overflow: 'hidden',
        }}
      >
        {/* Inner Segmented Arc Ring */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '4%',
            width: '92%',
            height: '92%',
            pointerEvents: 'none',
          }}
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(125, 211, 252, 0.55)"
            strokeWidth="1.2"
            strokeDasharray="18 7 8 7"
          />
          <circle
            cx="50"
            cy="50"
            r="39"
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="0.7"
          />
        </svg>

        {/* Compact 2x2 Circular Countdown Grid */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.2rem 0.25rem',
            textAlign: 'center',
          }}
        >
          {blocks.map((block) => (
            <div
              key={block.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                lineHeight: 1,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(0.68rem, 2.2vw, 0.96rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textShadow: '0 0 10px rgba(125, 211, 252, 0.95)',
                }}
              >
                {String(block.value).padStart(2, '0')}
              </span>
              <span
                className="font-mono"
                style={{
                  marginTop: '1px',
                  fontSize: '0.42rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#7DD3FC',
                }}
              >
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      <div
        className="countdown-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.5rem',
        }}
      >
        {blocks.map((block) => (
          <div
            key={block.label}
            style={{
              position: 'relative',
              padding: '0.62rem 0.35rem 0.55rem',
              textAlign: 'center',
              background: 'linear-gradient(180deg, rgba(16, 13, 20, 0.96), rgba(7, 6, 10, 0.98))',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              clipPath:
                'polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px)',
              overflow: 'hidden',
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.12rem, 1.85vw, 1.48rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                color: '#FFFFFF',
                textShadow: `0 0 14px ${block.accent}66`,
              }}
            >
              {String(block.value).padStart(2, '0')}
            </div>
            <div
              className="font-mono"
              style={{
                marginTop: '0.22rem',
                fontSize: '0.55rem',
                letterSpacing: '0.12em',
                color: '#CBD5E1',
              }}
            >
              {block.label}
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '18%',
                right: '18%',
                bottom: 0,
                height: '2px',
                background: block.accent,
                boxShadow: `0 0 8px ${block.accent}`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
