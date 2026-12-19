import React, { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../data/eventConfig';

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function computeTimeLeft(): TimeLeft {
  const diff = new Date(EVENT_CONFIG.eventStartIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    isLive: false,
  };
}

/** Time left until kick-off (EVENT_CONFIG.eventStartIso), refreshed every `intervalMs`. */
export function useTimeLeft(intervalMs = 1000): TimeLeft {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);
  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return timeLeft;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Comic-panel countdown: four ink boxes under a "KICK-OFF IN" sticker. */
export const Countdown: React.FC = () => {
  const t = useTimeLeft();
  const cells = [
    { label: 'DAYS', value: t.days },
    { label: 'HRS', value: t.hours },
    { label: 'MIN', value: t.minutes },
    { label: 'SEC', value: t.seconds },
  ];

  return (
    <div className="comic-countdown" role="timer" aria-label={t.isLive ? 'Agentron is live' : `Kick-off in ${t.days} days, ${t.hours} hours, ${t.minutes} minutes`}>
      <style>{`
        .comic-countdown {
          position: relative;
          background-color: var(--comic-yellow);
          border: 4px solid var(--comic-ink);
          box-shadow: 6px 6px 0 var(--comic-ink);
          padding: 1.5rem 0.9rem 0.85rem;
          transform: rotate(-1deg);
        }
        .comic-countdown-tag {
          position: absolute;
          top: -18px;
          left: 14px;
          transform: rotate(-3deg);
          font-size: 1.15rem;
          background: var(--comic-red);
          color: #FFFFFF;
        }
        .comic-countdown-cells {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.55rem;
        }
        .comic-countdown-cell {
          background: #FFFFFF;
          border: 3px solid var(--comic-ink);
          text-align: center;
          padding: 0.35rem 0.2rem 0.3rem;
        }
        .comic-countdown-value {
          display: block;
          font-family: var(--font-comic);
          font-size: clamp(2rem, 3.4vw, 2.7rem);
          line-height: 1;
          letter-spacing: 0.04em;
          color: var(--comic-ink);
          font-variant-numeric: tabular-nums;
        }
        .comic-countdown-label {
          display: block;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #333333;
        }
        .comic-countdown-foot {
          margin-top: 0.55rem;
          text-align: center;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--comic-ink);
        }
        @media (prefers-reduced-motion: reduce) {
          .comic-countdown, .comic-countdown-tag { transform: none; }
        }
      `}</style>

      <span className="comic-sticker comic-countdown-tag">{t.isLive ? "WE'RE LIVE!" : 'KICK-OFF IN'}</span>

      {t.isLive ? (
        <div className="font-comic" style={{ fontSize: '2.6rem', textAlign: 'center', color: 'var(--comic-ink)' }}>
          HACKING IN PROGRESS
        </div>
      ) : (
        <div className="comic-countdown-cells" aria-hidden="true">
          {cells.map((c) => (
            <div key={c.label} className="comic-countdown-cell">
              <span className="comic-countdown-value">{pad2(c.value)}</span>
              <span className="comic-countdown-label">{c.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="comic-countdown-foot">
        {EVENT_CONFIG.eventDatesBadge} · STARTS {EVENT_CONFIG.eventStartDisplay}
      </div>
    </div>
  );
};
