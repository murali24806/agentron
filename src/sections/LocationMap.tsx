import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Crosshair, ExternalLink, MapPin, Navigation, Sun, Moon, TrainFront, Building2, Route } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';

const VENUE_QUERY = "Vignan's Institute of Information Technology, Duvvada, Visakhapatnam";
const enc = encodeURIComponent;

const MAPS_PLACE_URL = `https://www.google.com/maps/search/?api=1&query=${enc(VENUE_QUERY)}`;
// No origin: Google Maps starts from the visitor's own location.
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${enc(VENUE_QUERY)}`;
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${enc(VENUE_QUERY)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

interface Landmark {
  id: string;
  label: string;
  distance: string;
  hint: string;
  icon: typeof MapPin;
  accent: string;
  origin?: string;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'station',
    label: 'Duvvada Railway Station',
    distance: '~2.5 KM • 8 MIN',
    hint: 'Nearest railway station. Autos run straight to the VIIT gate.',
    icon: TrainFront,
    accent: 'var(--comic-yellow)',
    origin: 'Duvvada Railway Station, Visakhapatnam',
  },
  {
    id: 'highway',
    label: 'NH-16 / Gajuwaka',
    distance: '~4.5 KM • 12 MIN',
    hint: 'City buses and cabs from Visakhapatnam city and the airport use this road.',
    icon: Route,
    accent: '#FF8FA3',
    origin: 'Gajuwaka, Visakhapatnam',
  },
  {
    id: 'vsez',
    label: 'VSEZ',
    distance: 'NEXT TO CAMPUS',
    hint: 'The campus entry road runs beside the VSEZ industrial zone. Use it as your landmark.',
    icon: Building2,
    accent: '#86EFAC',
  },
];

export const LocationMap: React.FC = () => {
  const [darkMap, setDarkMap] = useState(true);
  const [copied, setCopied] = useState(false);
  const [engaged, setEngaged] = useState(false);

  const copyAddress = async () => {
    soundEngine.playUiClick();
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.venueAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable (e.g. insecure context): leave the button as is */
    }
  };

  return (
    <section id="location" className="section-shell" aria-labelledby="location-title" style={{ paddingBottom: '5rem' }}>
      <style>{`
        .venue-card {
          max-width: 1080px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr);
          background: var(--comic-ink);
          gap: 4px;
        }
        .venue-map {
          position: relative;
          min-height: 460px;
          background: #0B1834;
          overflow: hidden;
        }
        .venue-map iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
          transition: filter 0.3s ease;
        }
        .venue-map[data-dark="true"] iframe {
          filter: invert(0.92) hue-rotate(180deg) saturate(0.75) brightness(0.95) contrast(0.95);
        }

        /* ---- Avengers radar cover over the live map ---- */
        @keyframes venueRadarSpin { to { transform: rotate(360deg); } }
        @keyframes venueRadarPing {
          0% { transform: scale(0.6); opacity: 0.9; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        .venue-radar {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          width: 100%;
          height: 100%;
        }
        .venue-radar-rings, .venue-radar-sweep { transition: opacity 0.5s ease; }
        .venue-map[data-engaged="true"] .venue-radar-rings { opacity: 0.4; }
        .venue-map[data-engaged="true"] .venue-radar-sweep { opacity: 0; }
        .venue-radar-spin { transform-origin: 0 0; animation: venueRadarSpin 6s linear infinite; }
        .venue-radar-ping { transform-origin: 0 0; animation: venueRadarPing 2.2s ease-out infinite; }
        .venue-radar-cover {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 0.7rem;
          padding-bottom: 1.6rem;
          background:
            radial-gradient(rgba(255, 212, 0, 0.16) 1.4px, transparent 1.6px) 0 0 / 12px 12px,
            radial-gradient(circle at 50% 50%, rgba(8, 18, 40, 0.1) 0%, rgba(6, 12, 28, 0.55) 55%, rgba(4, 9, 22, 0.88) 100%);
          border: none;
          cursor: pointer;
          transition: opacity 0.45s ease, visibility 0.45s;
        }
        .venue-map[data-engaged="true"] .venue-radar-cover {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .venue-radar-cover:hover .comic-replay,
        .venue-radar-cover:focus-visible .comic-replay {
          transform: translate(-2px, -2px);
          box-shadow: 5px 5px 0 var(--comic-ink);
        }
        .venue-radar-cover:focus-visible { outline: 3px solid var(--comic-yellow); outline-offset: -6px; }
        .venue-radar-cover .comic-replay { font-size: 1.25rem; padding: 0.45rem 1.2rem; transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .venue-radar-hint {
          background: var(--comic-ink);
          color: var(--comic-yellow);
          font-size: 0.95rem;
        }

        /* Comic caption box, top left of the map */
        .venue-caption {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 3;
          pointer-events: none;
          padding: 0.35rem 0.7rem 0.4rem;
          background: var(--comic-yellow);
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          color: var(--comic-ink);
          line-height: 1.05;
        }
        .venue-caption strong { display: block; font-size: 1.15rem; font-weight: 400; }
        .venue-caption span {
          font: 800 0.66rem 'JetBrains Mono', monospace;
          letter-spacing: 0.08em;
        }

        .venue-map-toggle {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 4;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          min-height: 36px;
          padding: 0 0.75rem;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.76rem 'Plus Jakarta Sans', system-ui, sans-serif;
          cursor: pointer;
        }
        .venue-map-toggle:hover { background: var(--comic-yellow); }

        /* ---- Info side ---- */
        .venue-info {
          padding: 1.5rem 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          background-color: var(--comic-yellow);
          color: var(--comic-ink);
        }
        .venue-info p, .venue-info h3 { text-shadow: none; }
        .venue-when { background: var(--comic-ink); color: var(--comic-yellow); font-size: 1rem; }
        .venue-name {
          margin: 0.6rem 0 0;
          font: 800 1.2rem/1.25 'Plus Jakarta Sans', system-ui, sans-serif;
          color: var(--comic-ink);
        }
        .venue-address {
          margin: 0.3rem 0 0;
          font: 600 0.9rem/1.5 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #2A2A2A;
        }
        .venue-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .venue-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          min-height: 44px;
          padding: 0 0.9rem;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          font: 800 0.84rem 'Plus Jakarta Sans', system-ui, sans-serif;
          white-space: nowrap;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .venue-btn:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--comic-ink); }
        .venue-btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--comic-ink); }
        .venue-btn--primary {
          flex: 1 1 100%;
          min-height: 50px;
          background: var(--comic-red);
          color: #FFFFFF;
          font-family: var(--font-comic);
          font-weight: 400;
          font-size: 1.3rem;
          letter-spacing: 0.06em;
        }
        .venue-btn--ghost { flex: 1 1 0; background: #FFFFFF; color: var(--comic-ink); }

        .venue-getting { background: var(--comic-ink); color: #FFFFFF; font-size: 1rem; }
        .venue-landmarks { list-style: none; margin: 0.65rem 0 0; padding: 0; display: grid; gap: 0.6rem; }
        .venue-landmark {
          display: grid;
          grid-template-columns: 38px 1fr auto;
          align-items: center;
          gap: 0.7rem;
          padding: 0.65rem 0.7rem;
          background: #FFFFFF;
          border: 3px solid var(--comic-ink);
        }
        .venue-landmark-icon {
          width: 38px;
          height: 38px;
          border: 2.5px solid var(--comic-ink);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--comic-ink);
        }
        .venue-landmark-title { font: 800 0.88rem 'Plus Jakarta Sans', system-ui, sans-serif; }
        .venue-landmark-meta {
          display: inline-block;
          margin-top: 3px;
          padding: 0 6px;
          background: var(--comic-ink);
          color: #FFFFFF;
          font: 800 0.64rem 'JetBrains Mono', monospace;
          letter-spacing: 0.06em;
        }
        .venue-landmark-hint {
          margin: 4px 0 0;
          font: 500 0.78rem/1.4 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #3A3A3A;
        }
        .venue-route-link {
          display: inline-flex;
          align-items: center;
          min-height: 36px;
          padding: 0 0.6rem;
          border: 2.5px solid var(--comic-ink);
          background: var(--comic-yellow);
          color: var(--comic-ink);
          font-family: var(--font-comic);
          font-size: 0.98rem;
          letter-spacing: 0.05em;
          text-decoration: none;
          white-space: nowrap;
        }
        .venue-route-link:hover { background: var(--comic-ink); color: var(--comic-yellow); }

        @media (max-width: 820px) {
          .venue-card { grid-template-columns: 1fr; }
          .venue-map { min-height: 320px; }
          .venue-info { padding: 1.25rem 1rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .venue-radar-spin, .venue-radar-ping { animation: none; }
          .venue-btn, .venue-radar-cover .comic-replay { transition: none; }
          .venue-btn:hover, .venue-radar-cover:hover .comic-replay { transform: none; }
        }
      `}</style>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <h2
            id="location-title"
            className="font-comic"
            style={{
              margin: 0,
              fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
              lineHeight: 1,
              color: 'var(--comic-yellow)',
              textShadow: '3px 3px 0 var(--comic-ink)',
            }}
          >
            FIND THE VENUE
          </h2>
          <p
            style={{
              margin: '0.6rem auto 0',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '1rem',
              fontWeight: 600,
              color: '#E2E8F0',
            }}
          >
            {EVENT_CONFIG.institutionTitle}, Duvvada, Visakhapatnam
          </p>
        </div>

        <motion.div
          data-chibi-clear="true"
          className="venue-card comic-panel"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="venue-map" data-dark={darkMap} data-engaged={engaged}>
            <iframe
              title="Map showing Vignan's Institute of Information Technology, Duvvada"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              tabIndex={engaged ? 0 : -1}
            />

            {/* Radar. The embed centres on the venue, so the radar centre is VIIT. */}
            <svg className="venue-radar" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="venueSweep" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255, 212, 0, 0)" />
                  <stop offset="100%" stopColor="rgba(255, 212, 0, 0.34)" />
                </linearGradient>
              </defs>

              <g className="venue-radar-rings" fill="none" stroke="#FFD400">
                {[60, 120, 180, 240].map((r, i) => (
                  <circle
                    key={r}
                    cx="300"
                    cy="200"
                    r={r}
                    strokeOpacity={0.6 - i * 0.12}
                    strokeWidth="1.6"
                    strokeDasharray={i % 2 ? '8 7' : undefined}
                  />
                ))}
                <path d="M300 0 V400 M0 200 H600" strokeOpacity="0.25" strokeWidth="1.2" />
                {Array.from({ length: 36 }, (_, i) => {
                  const a = (i * Math.PI) / 18;
                  const r1 = 180;
                  const r2 = i % 3 === 0 ? 193 : 187;
                  return (
                    <line
                      key={i}
                      x1={300 + r1 * Math.cos(a)}
                      y1={200 + r1 * Math.sin(a)}
                      x2={300 + r2 * Math.cos(a)}
                      y2={200 + r2 * Math.sin(a)}
                      strokeOpacity="0.6"
                      strokeWidth="1.4"
                    />
                  );
                })}
              </g>

              <g className="venue-radar-sweep" transform="translate(300 200)">
                <g className="venue-radar-spin">
                  <path d="M0 0 L240 0 A240 240 0 0 0 169.7 -169.7 Z" fill="url(#venueSweep)" />
                  <line x1="0" y1="0" x2="240" y2="0" stroke="#FFD400" strokeWidth="2" strokeOpacity="0.9" />
                </g>
              </g>

              {/* Target lock on the venue */}
              <g transform="translate(300 200)">
                <circle className="venue-radar-ping" r="14" fill="none" stroke="#C1121F" strokeWidth="3" />
                <circle r="7" fill="#C1121F" stroke="#111111" strokeWidth="3" />
                <path
                  d="M-24 -12 V-24 H-12 M12 -24 H24 V-12 M24 12 V24 H12 M-12 24 H-24 V12"
                  fill="none"
                  stroke="#FFD400"
                  strokeWidth="3.5"
                />
              </g>
            </svg>

            <div className="venue-caption font-comic" aria-hidden="true">
              <strong>MEANWHILE, AT VIIT…</strong>
              <span>17.71°N • 83.16°E</span>
            </div>

            <button
              type="button"
              className="venue-radar-cover"
              onClick={() => {
                soundEngine.playReactorActivation();
                setEngaged(true);
              }}
              aria-label="Unlock the interactive map"
            >
              <span className="comic-replay">
                <Crosshair size={17} strokeWidth={3} />
                ENGAGE MAP
              </span>
              <span className="comic-sticker venue-radar-hint">TARGET LOCKED • VIIT DUVVADA</span>
            </button>

            <button
              type="button"
              className="venue-map-toggle"
              onClick={() => {
                soundEngine.playUiClick();
                setDarkMap((v) => !v);
              }}
              aria-pressed={darkMap}
            >
              {darkMap ? <Sun size={14} /> : <Moon size={14} />}
              {darkMap ? 'Light map' : 'Dark map'}
            </button>
          </div>

          <div className="venue-info comic-dots">
            <div>
              <span className="comic-sticker venue-when">{EVENT_CONFIG.eventStartDisplay}</span>
              <h3 className="venue-name">{EVENT_CONFIG.institutionTitle}</h3>
              <p className="venue-address">{EVENT_CONFIG.venueAddress}</p>
            </div>

            <div className="venue-actions">
              <a
                className="venue-btn venue-btn--primary"
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playUiClick()}
              >
                <Navigation size={18} strokeWidth={2.6} />
                GET DIRECTIONS
              </a>
              <a
                className="venue-btn venue-btn--ghost"
                href={MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playUiClick()}
              >
                <ExternalLink size={15} strokeWidth={2.6} />
                Google Maps
              </a>
              <button type="button" className="venue-btn venue-btn--ghost" onClick={copyAddress}>
                {copied ? <Check size={15} strokeWidth={2.6} /> : <Copy size={15} strokeWidth={2.6} />}
                {copied ? 'Copied!' : 'Copy address'}
              </button>
            </div>

            <div>
              <span className="comic-sticker venue-getting">GETTING THERE</span>
              <ul className="venue-landmarks">
                {LANDMARKS.map((lm) => {
                  const Icon = lm.icon;
                  return (
                    <li key={lm.id} className="venue-landmark">
                      <span className="venue-landmark-icon" style={{ background: lm.accent }} aria-hidden="true">
                        <Icon size={18} strokeWidth={2.4} />
                      </span>
                      <div>
                        <div className="venue-landmark-title">{lm.label}</div>
                        <span className="venue-landmark-meta">{lm.distance}</span>
                        <p className="venue-landmark-hint">{lm.hint}</p>
                      </div>
                      {lm.origin ? (
                        <a
                          className="venue-route-link"
                          href={`https://www.google.com/maps/dir/?api=1&origin=${enc(lm.origin)}&destination=${enc(VENUE_QUERY)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Route from ${lm.label} to the venue`}
                        >
                          ROUTE
                        </a>
                      ) : (
                        <span />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
