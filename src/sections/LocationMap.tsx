import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Crosshair, ExternalLink, MapPin, Navigation, Sun, Moon, TrainFront, Building2, Route } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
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
    distance: '~2.5 km • 8 min',
    hint: 'Nearest railway station. Autos run straight to the VIIT gate.',
    icon: TrainFront,
    accent: '#FACC15',
    origin: 'Duvvada Railway Station, Visakhapatnam',
  },
  {
    id: 'highway',
    label: 'NH-16 / Gajuwaka',
    distance: '~4.5 km • 12 min',
    hint: 'City buses and cabs from Visakhapatnam city and the airport use this road.',
    icon: Route,
    accent: '#F43F5E',
    origin: 'Gajuwaka, Visakhapatnam',
  },
  {
    id: 'vsez',
    label: 'VSEZ',
    distance: 'Next to campus',
    hint: 'The campus entry road runs beside the VSEZ industrial zone. Use it as your landmark.',
    icon: Building2,
    accent: '#4ADE80',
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
    <section id="location" className="section-shell" aria-label="Venue location" style={{ paddingBottom: '5rem' }}>
      <style>{`
        .venue-card {
          max-width: 1040px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(290px, 1fr);
          border-radius: 22px;
          overflow: hidden;
          background: linear-gradient(155deg, rgba(11, 22, 48, 0.96) 0%, rgba(7, 13, 28, 0.98) 100%);
          border: 1.5px solid rgba(56, 189, 248, 0.4);
          box-shadow: 0 18px 44px rgba(6, 12, 28, 0.6);
        }
        .venue-map {
          position: relative;
          min-height: 440px;
          background: #0B1834;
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
        /* ---- Avengers radar HUD over the live map ---- */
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
          transition: opacity 0.5s ease;
        }
        .venue-map[data-engaged="true"] .venue-radar-rings { opacity: 0.45; }
        .venue-map[data-engaged="true"] .venue-radar-sweep { opacity: 0.35; }
        .venue-radar-rings, .venue-radar-sweep { transition: opacity 0.5s ease; }
        .venue-radar-spin {
          transform-origin: 0 0;
          animation: venueRadarSpin 6s linear infinite;
        }
        .venue-radar-ping {
          transform-origin: 0 0;
          animation: venueRadarPing 2.2s ease-out infinite;
        }
        .venue-radar-cover {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 0.6rem;
          padding-bottom: 1.6rem;
          background:
            radial-gradient(circle at 50% 50%, rgba(8, 18, 40, 0.15) 0%, rgba(6, 12, 28, 0.55) 55%, rgba(4, 9, 22, 0.85) 100%);
          border: none;
          cursor: pointer;
          transition: opacity 0.45s ease, visibility 0.45s;
        }
        .venue-map[data-engaged="true"] .venue-radar-cover {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .venue-radar-engage {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
          background: #EF4444;
          color: #FFFFFF;
          font: 400 0.82rem 'Russo One', 'Orbitron', sans-serif;
          letter-spacing: 0.1em;
          box-shadow: 0 8px 22px rgba(239, 68, 68, 0.35);
        }
        .venue-radar-cover:hover .venue-radar-engage { background: #DC2626; }
        .venue-radar-hint {
          font: 700 0.64rem 'JetBrains Mono', monospace;
          letter-spacing: 0.14em;
          color: #BAE6FD;
        }
        .venue-hud-label {
          position: absolute;
          z-index: 3;
          pointer-events: none;
          font: 800 0.64rem 'JetBrains Mono', monospace;
          letter-spacing: 0.14em;
          color: #7DD3FC;
          text-shadow: 0 0 8px rgba(8, 15, 34, 0.9);
        }
        @media (prefers-reduced-motion: reduce) {
          .venue-radar-spin, .venue-radar-ping { animation: none; }
        }

        .venue-map-toggle {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 4;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(8, 15, 34, 0.88);
          color: #E2E8F0;
          font: 700 0.72rem 'Plus Jakarta Sans', system-ui, sans-serif;
          cursor: pointer;
          backdrop-filter: blur(8px);
        }
        .venue-info {
          padding: 1.6rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          border-left: 1px solid rgba(56, 189, 248, 0.22);
        }
        .venue-eyebrow {
          font: 800 0.68rem 'JetBrains Mono', monospace;
          letter-spacing: 0.14em;
          color: #7DD3FC;
          margin-bottom: 0.4rem;
        }
        .venue-name {
          font: 800 1.2rem/1.25 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #F8FAFC;
        }
        .venue-address {
          margin-top: 0.35rem;
          font: 500 0.88rem/1.5 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #CBD5E1;
        }
        .venue-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .venue-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          height: 42px;
          padding: 0 1rem;
          border-radius: 12px;
          font: 700 0.82rem 'Plus Jakarta Sans', system-ui, sans-serif;
          white-space: nowrap;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .venue-btn--primary {
          flex: 1 1 100%;
          background: #EF4444;
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #FFFFFF;
          box-shadow: 0 8px 20px rgba(239, 68, 68, 0.3);
        }
        .venue-btn--primary:hover { background: #DC2626; }
        .venue-btn--ghost {
          flex: 1 1 0;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #E2E8F0;
        }
        .venue-btn--ghost:hover { border-color: rgba(125, 211, 252, 0.6); }
        .venue-landmarks { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.55rem; }
        .venue-landmark {
          display: grid;
          grid-template-columns: 34px 1fr auto;
          align-items: center;
          gap: 0.7rem;
          padding: 0.65rem 0.7rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .venue-landmark-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .venue-landmark-title {
          font: 700 0.84rem 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #F8FAFC;
        }
        .venue-landmark-meta {
          font: 700 0.66rem 'JetBrains Mono', monospace;
          letter-spacing: 0.04em;
          margin-top: 1px;
        }
        .venue-landmark-hint {
          font: 500 0.76rem/1.4 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #94A3B8;
          margin-top: 2px;
        }
        .venue-route-link {
          font: 700 0.72rem 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #7DD3FC;
          padding: 0.3rem 0.55rem;
          border-radius: 8px;
          border: 1px solid rgba(125, 211, 252, 0.35);
          white-space: nowrap;
        }
        .venue-route-link:hover { background: rgba(125, 211, 252, 0.12); }

        @media (max-width: 820px) {
          .venue-card { grid-template-columns: 1fr; }
          .venue-map { min-height: 300px; }
          .venue-info { border-left: none; border-top: 1px solid rgba(56, 189, 248, 0.22); padding: 1.3rem 1.1rem; }
        }
      `}</style>

      <div className="container">
        <MarvelSectionHeader
          eyebrow="VENUE"
          titlePrimary="FIND"
          titleAccent="THE VENUE"
          subtitle={`${EVENT_CONFIG.institutionTitle}, Duvvada, Visakhapatnam`}
        />

        <motion.div
          data-chibi-clear="true"
          className="venue-card"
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

            {/* Radar HUD. The embed centres on the venue, so the radar centre is VIIT. */}
            <svg className="venue-radar" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="venueSweep" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
                  <stop offset="100%" stopColor="rgba(56, 189, 248, 0.38)" />
                </linearGradient>
              </defs>

              <g className="venue-radar-rings" fill="none" stroke="#38BDF8">
                {[60, 120, 180, 240].map((r, i) => (
                  <circle
                    key={r}
                    cx="300"
                    cy="200"
                    r={r}
                    strokeOpacity={0.55 - i * 0.1}
                    strokeWidth="1.2"
                    strokeDasharray={i % 2 ? '6 6' : undefined}
                  />
                ))}
                <path d="M300 0 V400 M0 200 H600" strokeOpacity="0.3" strokeWidth="1" />
                {/* Bearing ticks on the outer ring */}
                {Array.from({ length: 36 }, (_, i) => {
                  const a = (i * Math.PI) / 18;
                  const r1 = 180;
                  const r2 = i % 3 === 0 ? 192 : 186;
                  return (
                    <line
                      key={i}
                      x1={300 + r1 * Math.cos(a)}
                      y1={200 + r1 * Math.sin(a)}
                      x2={300 + r2 * Math.cos(a)}
                      y2={200 + r2 * Math.sin(a)}
                      strokeOpacity="0.6"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </g>

              <g className="venue-radar-sweep" transform="translate(300 200)">
                <g className="venue-radar-spin">
                  <path d="M0 0 L240 0 A240 240 0 0 0 169.7 -169.7 Z" fill="url(#venueSweep)" />
                  <line x1="0" y1="0" x2="240" y2="0" stroke="#7DD3FC" strokeWidth="1.8" strokeOpacity="0.85" />
                </g>
              </g>

              {/* Target lock on the venue */}
              <g transform="translate(300 200)">
                <circle className="venue-radar-ping" r="14" fill="none" stroke="#EF4444" strokeWidth="2" />
                <circle r="5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
                <path
                  d="M-22 -12 V-22 H-12 M12 -22 H22 V-12 M22 12 V22 H12 M-12 22 H-22 V12"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="2"
                />
              </g>

              {/* HUD corner brackets */}
              <g fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeOpacity="0.8">
                <path d="M14 44 V14 H44" />
                <path d="M556 14 H586 V44" />
                <path d="M586 356 V386 H556" />
                <path d="M44 386 H14 V356" />
              </g>
            </svg>

            <span className="venue-hud-label" style={{ top: 16, left: 18 }}>
              S.H.I.E.L.D. TRACKING // VIIT
            </span>
            <span className="venue-hud-label" style={{ top: 34, left: 18, color: '#FACC15' }}>
              17.71°N • 83.16°E
            </span>

            <button
              type="button"
              className="venue-radar-cover"
              onClick={() => {
                soundEngine.playReactorActivation();
                setEngaged(true);
              }}
              aria-label="Unlock the interactive map"
            >
              <span className="venue-radar-engage">
                <Crosshair size={15} />
                ENGAGE MAP
              </span>
              <span className="venue-radar-hint">TARGET LOCKED • VIIT DUVVADA</span>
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
              {darkMap ? <Sun size={13} /> : <Moon size={13} />}
              {darkMap ? 'Light map' : 'Dark map'}
            </button>
          </div>

          <div className="venue-info">
            <div>
              <div className="venue-eyebrow">{EVENT_CONFIG.eventStartDisplay}</div>
              <div className="venue-name">{EVENT_CONFIG.institutionTitle}</div>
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
                <Navigation size={16} />
                Get directions
              </a>
              <a
                className="venue-btn venue-btn--ghost"
                href={MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playUiClick()}
              >
                <ExternalLink size={14} />
                Google Maps
              </a>
              <button type="button" className="venue-btn venue-btn--ghost" onClick={copyAddress}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>

            <div>
              <div className="venue-eyebrow">GETTING THERE</div>
              <ul className="venue-landmarks">
                {LANDMARKS.map((lm) => {
                  const Icon = lm.icon;
                  return (
                    <li key={lm.id} className="venue-landmark">
                      <span
                        className="venue-landmark-icon"
                        style={{ background: `${lm.accent}1f`, color: lm.accent }}
                        aria-hidden="true"
                      >
                        <Icon size={17} />
                      </span>
                      <div>
                        <div className="venue-landmark-title">{lm.label}</div>
                        <div className="venue-landmark-meta" style={{ color: lm.accent }}>
                          {lm.distance}
                        </div>
                        <div className="venue-landmark-hint">{lm.hint}</div>
                      </div>
                      {lm.origin ? (
                        <a
                          className="venue-route-link"
                          href={`https://www.google.com/maps/dir/?api=1&origin=${enc(lm.origin)}&destination=${enc(VENUE_QUERY)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Route from ${lm.label} to the venue`}
                        >
                          Route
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
