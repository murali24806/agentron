import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation, Radar } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

const MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Vignan%27s+Institute+of+Information+Technology+Duvvada+Visakhapatnam";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Vignan%27s%20Institute%20of%20Information%20Technology%2C%20Duvvada%2C%20Visakhapatnam&t=&z=16&ie=UTF8&iwloc=&output=embed";

interface WaypointItem {
  id: string;
  label: string;
  distance: string;
  hint: string;
  accent: string;
  mapX: number;
  mapY: number;
}

const WAYPOINTS: WaypointItem[] = [
  {
    id: 'hq',
    label: 'VIIT Campus (Avengers HQ)',
    distance: 'TARGET DROP',
    hint: "Vignan's Institute of Information Technology • Main Hackathon Arena",
    accent: '#38BDF8',
    mapX: 280,
    mapY: 180,
  },
  {
    id: 'station',
    label: 'Duvvada Railway Station',
    distance: '~2.5 km • 8 min',
    hint: 'Nearest rail hub — autos & shuttles directly toward VSEZ / VIIT gate.',
    accent: '#FACC15',
    mapX: 96,
    mapY: 122,
  },
  {
    id: 'vsez',
    label: 'VSEZ Main Corridor',
    distance: 'Adjacent • 2 min',
    hint: 'Immediate industrial landmark right beside the campus entry road.',
    accent: '#4ADE80',
    mapX: 392,
    mapY: 238,
  },
  {
    id: 'highway',
    label: 'NH-16 / Gajuwaka Route',
    distance: '~4.5 km • 12 min',
    hint: 'Direct city bus & cab corridor connecting Visakhapatnam city and airport.',
    accent: '#F43F5E',
    mapX: 462,
    mapY: 96,
  },
];

export const LocationMap: React.FC = () => {
  const [viewMode, setViewMode] = useState<'radar' | 'map'>('radar');
  const [activeWaypointId, setActiveWaypointId] = useState<string>('hq');

  const activeWaypoint =
    WAYPOINTS.find((w) => w.id === activeWaypointId) ?? WAYPOINTS[0];

  return (
    <section
      id="location"
      className="section-shell"
      aria-label="Campus Location Map"
      style={{ paddingBottom: '5rem' }}
    >
      <style>{`
        @keyframes starkMapRadarSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes starkMapPulse {
          0% { transform: scale(0.75); opacity: 0.9; }
          100% { transform: scale(2.25); opacity: 0; }
        }
        .stark-radar-sweep {
          transform-origin: 0px 0px;
          animation: starkMapRadarSpin 7s linear infinite;
          will-change: transform;
        }
        .stark-hq-ping {
          transform-origin: 0px 0px;
          animation: starkMapPulse 2.4s ease-out infinite;
          will-change: transform, opacity;
        }
        .stark-map-topbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.65rem;
          padding: 0.78rem 1.2rem;
          background: linear-gradient(90deg, rgba(15, 29, 62, 0.96) 0%, rgba(28, 16, 36, 0.94) 100%);
          border-bottom: 1px solid rgba(56, 189, 248, 0.28);
        }
        @media (max-width: 520px) {
          .stark-map-topbar {
            justify-content: center;
            padding: 0.72rem 0.85rem;
          }
        }
      `}</style>

      <div className="container">
        <MarvelSectionHeader
          eyebrow="S.H.I.E.L.D. HQ COORDINATES"
          titlePrimary="LOCATE"
          titleAccent="THE COMPOUND"
          subtitle={`Set coordinates to ${EVENT_CONFIG.institutionTitle} — Duvvada, Visakhapatnam.`}
        />

        <motion.div
          data-chibi-clear="true"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            maxWidth: '940px',
            margin: '0 auto',
            borderRadius: '22px',
            background:
              'linear-gradient(155deg, rgba(11, 22, 48, 0.96) 0%, rgba(7, 13, 28, 0.98) 100%)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
            boxShadow:
              '0 18px 44px rgba(6, 12, 28, 0.6), 0 0 28px rgba(56, 189, 248, 0.16)',
            overflow: 'hidden',
          }}
        >
          {/* Top Avengers Header & Stark Radar / Map View Switch */}
          <div className="stark-map-topbar">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
              <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  strokeDasharray="130 28"
                />
                <path
                  d="M34 10 L17 52 H25 L30 39 H39 L37 46 L46 36 L38 29 V10 Z M32 23 L36 33 H28 Z"
                  fill="#F8FAFC"
                />
              </svg>
              <span
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#F8FAFC',
                }}
              >
                SECTOR 17.71°N • 83.16°E
              </span>
            </div>

            {/* Switch Button: Stark Radar (default) | Map View */}
            <div
              style={{
                display: 'inline-flex',
                padding: '3px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                gap: '3px',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setViewMode('radar');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.34rem 0.85rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: viewMode === 'radar' ? '#0284C7' : 'transparent',
                  color: viewMode === 'radar' ? '#FFFFFF' : '#CBD5E1',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
              >
                <Radar size={13} />
                <span>Stark Radar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setViewMode('map');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.34rem 0.85rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: viewMode === 'map' ? '#0284C7' : 'transparent',
                  color: viewMode === 'map' ? '#FFFFFF' : '#CBD5E1',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
              >
                <MapPin size={13} />
                <span>Map View</span>
              </button>
            </div>
          </div>

          {/* Viewport: Marvel Stark Radar First OR Interactive Map View */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              background: '#081228',
              overflow: 'hidden',
            }}
          >
            {viewMode === 'map' ? (
              <div style={{ position: 'relative', width: '100%', height: 'clamp(280px, 52vw, 455px)' }}>
                <iframe
                  title="Vignan's Institute of Information Technology Campus Map"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    border: 0,
                    width: '100%',
                    height: '100%',
                    display: 'block',
                  }}
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.14) 0%, rgba(8, 15, 34, 0.96) 72%)',
                }}
              >
                <svg
                  viewBox="0 0 560 360"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '440px',
                    display: 'block',
                  }}
                >
                  <defs>
                    <radialGradient id="starkSweepCone" cx="0%" cy="0%" r="100%">
                      <stop offset="0%" stopColor="rgba(56, 189, 248, 0.28)" />
                      <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
                    </radialGradient>
                    <pattern id="starkMapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="rgba(56, 189, 248, 0.09)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>

                  <rect width="560" height="360" fill="url(#starkMapGrid)" />

                  {/* Stylized Road Arteries around VIIT Duvvada */}
                  <path
                    d="M 20 82 Q 180 120 280 180 T 540 285"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth="3.2"
                    strokeDasharray="8 6"
                  />
                  <path
                    d="M 38 292 Q 190 225 280 180 T 518 72"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.28)"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M 280 20 L 280 340 M 30 180 L 530 180"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.14)"
                    strokeWidth="1"
                  />

                  {[64, 120, 178].map((r) => (
                    <circle
                      key={r}
                      cx="280"
                      cy="180"
                      r={r}
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.2)"
                      strokeWidth="1.2"
                      strokeDasharray={r === 120 ? '6 6' : undefined}
                    />
                  ))}

                  <g transform="translate(280, 180)">
                    <g className="stark-radar-sweep">
                      <path
                        d="M 0 0 L 0 -168 A 168 168 0 0 1 140 -88 Z"
                        fill="url(#starkSweepCone)"
                      />
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="-168"
                        stroke="#38BDF8"
                        strokeWidth="1.6"
                        strokeOpacity="0.65"
                      />
                    </g>
                  </g>

                  {WAYPOINTS.filter((w) => w.id !== 'hq').map((wp) => {
                    const isSelected = wp.id === activeWaypointId;
                    return (
                      <line
                        key={`route-${wp.id}`}
                        x1={wp.mapX}
                        y1={wp.mapY}
                        x2={280}
                        y2={180}
                        stroke={isSelected ? wp.accent : 'rgba(148, 163, 184, 0.3)'}
                        strokeWidth={isSelected ? '2.6' : '1.4'}
                        strokeDasharray={isSelected ? 'none' : '5 5'}
                      />
                    );
                  })}

                  <g transform="translate(280, 180)">
                    <circle
                      cx="0"
                      cy="0"
                      r="22"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      className="stark-hq-ping"
                    />
                  </g>

                  {WAYPOINTS.map((wp) => {
                    const isSelected = wp.id === activeWaypointId;
                    const isHq = wp.id === 'hq';
                    return (
                      <g
                        key={wp.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          soundEngine.playUiClick();
                          setActiveWaypointId(wp.id);
                        }}
                      >
                        {isHq ? (
                          <>
                            <circle
                              cx={wp.mapX}
                              cy={wp.mapY}
                              r="18"
                              fill="#08132B"
                              stroke={isSelected ? '#FFFFFF' : '#38BDF8'}
                              strokeWidth="2.4"
                            />
                            <path
                              d="M281 168 L272 190 H276.5 L278.8 184 H284 L283 187.5 L288 182 L283.5 178.5 V168 Z M280.2 174.5 L282.5 180.5 H277.8 Z"
                              fill="#38BDF8"
                            />
                          </>
                        ) : (
                          <>
                            <circle
                              cx={wp.mapX}
                              cy={wp.mapY}
                              r={isSelected ? '11' : '8'}
                              fill="#08132B"
                              stroke={wp.accent}
                              strokeWidth={isSelected ? '2.6' : '1.8'}
                            />
                            <circle cx={wp.mapX} cy={wp.mapY} r="3.5" fill={wp.accent} />
                          </>
                        )}

                        <rect
                          x={wp.mapX - 58}
                          y={wp.mapY + (isHq ? 24 : 15)}
                          width="116"
                          height="18"
                          rx="9"
                          fill="rgba(7, 13, 28, 0.9)"
                          stroke={isSelected ? wp.accent : 'rgba(255, 255, 255, 0.16)'}
                          strokeWidth="1"
                        />
                        <text
                          x={wp.mapX}
                          y={wp.mapY + (isHq ? 36 : 27)}
                          textAnchor="middle"
                          fontFamily="'JetBrains Mono', monospace"
                          fontSize="8.5"
                          fontWeight="700"
                          fill={isSelected ? wp.accent : '#E2E8F0'}
                        >
                          {isHq ? 'VIIT • AVENGERS HQ' : wp.label.split(' ')[0].toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Docked Active Waypoint Hint Strip (Never Covers Radar Pins on Mobile) */}
                <div
                  style={{
                    padding: '0.72rem 1.15rem',
                    background: 'rgba(8, 15, 34, 0.94)',
                    borderTop: `1px solid ${activeWaypoint.accent}44`,
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: 'clamp(0.58rem, 1.5vw, 0.66rem)',
                      fontWeight: 800,
                      letterSpacing: '0.09em',
                      color: activeWaypoint.accent,
                    }}
                  >
                    {activeWaypoint.label.toUpperCase()} • {activeWaypoint.distance}
                  </span>
                  <p
                    style={{
                      margin: '3px 0 0',
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: 'clamp(0.75rem, 1.6vw, 0.82rem)',
                      color: '#E2E8F0',
                      lineHeight: 1.42,
                    }}
                  >
                    {activeWaypoint.hint}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Strip: Centered Age of Ultron Location Button */}
          <div
            style={{
              padding: '1rem 1.35rem',
              background: 'rgba(8, 15, 34, 0.96)',
              borderTop: '1px solid rgba(56, 189, 248, 0.24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <a
              href={MAPS_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playUiClick()}
              onMouseEnter={() => soundEngine.playUiHover()}
              style={{
                height: '44px',
                padding: '0 1.45rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
                color: '#FFFFFF',
                fontFamily: "'Orbitron', sans-serif",
                fontSize: '0.76rem',
                fontWeight: 800,
                letterSpacing: '0.07em',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 8px 22px rgba(239, 68, 68, 0.35)',
                whiteSpace: 'nowrap',
              }}
            >
              <Navigation size={15} />
              <span>DEPLOY QUINJET ROUTE</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
