import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import { EVENT_CONFIG, type SponsorItem } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

const NANITE_SPARKS = [
  { id: 'l1', side: 'left', x: '14%', delay: '0.45s', dur: '2.4s', size: 4 },
  { id: 'l2', side: 'left', x: '22%', delay: '0.85s', dur: '2.7s', size: 5 },
  { id: 'l3', side: 'left', x: '18.5%', delay: '1.25s', dur: '2.3s', size: 3.5 },
  { id: 'r1', side: 'right', x: '78%', delay: '0.55s', dur: '2.5s', size: 4 },
  { id: 'r2', side: 'right', x: '85%', delay: '0.95s', dur: '2.8s', size: 5 },
  { id: 'r3', side: 'right', x: '81.5%', delay: '1.35s', dur: '2.4s', size: 3.5 },
];

interface HandSponsorOrbProps {
  sponsor: SponsorItem;
  isSelected: boolean;
  shouldPlay: boolean;
  onSelect: () => void;
}

/** GPU-composited containment orb fading in above Ultron's palm once his hands rise. */
const HandSponsorOrb: React.FC<HandSponsorOrbProps> = ({
  sponsor,
  isSelected,
  shouldPlay,
  onSelect,
}) => {
  const isLeft = sponsor.hand === 'left';
  const posX = isLeft ? '18.8%' : '81.2%';
  const accent = sponsor.accent;

  return (
    <motion.button
      type="button"
      onClick={() => {
        soundEngine.playUiClick();
        onSelect();
      }}
      onMouseEnter={() => soundEngine.playUiHover()}
      aria-label={`${sponsor.tier}: ${sponsor.name}`}
      initial={{ opacity: 0, scale: 0.45 }}
      animate={shouldPlay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.45 }}
      transition={{
        delay: 1.05,
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      style={{
        position: 'absolute',
        left: posX,
        top: '27%',
        marginLeft: 'calc(clamp(86px, 14.5vw, 152px) / -2)',
        marginTop: 'calc(clamp(86px, 14.5vw, 152px) / -2)',
        width: 'clamp(86px, 14.5vw, 152px)',
        height: 'clamp(86px, 14.5vw, 152px)',
        borderRadius: '50%',
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        zIndex: 12,
        willChange: 'transform, opacity',
      }}
    >
      <div
        className={isLeft ? 'ultron-orb-float-a' : 'ultron-orb-float-b'}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          willChange: 'transform',
        }}
      >
        {/* Soft Multi-Stop Gradient Halo (Zero runtime CSS blur filter) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-24%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}50 0%, rgba(239, 68, 68, 0.2) 45%, transparent 70%)`,
            opacity: isSelected ? 0.95 : 0.65,
            transition: 'opacity 0.25s ease',
            pointerEvents: 'none',
          }}
        />

        {/* Counter-Rotating Outer Segmented Reticle (GPU CSS animation) */}
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className={isLeft ? 'ultron-spin-cw' : 'ultron-spin-ccw'}
          style={{
            position: 'absolute',
            inset: '-7%',
            width: '114%',
            height: '114%',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke={accent}
            strokeOpacity={0.8}
            strokeWidth="1.6"
            strokeDasharray="24 10 8 10"
          />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.32}
            strokeWidth="0.9"
            strokeDasharray="6 14"
          />
        </svg>

        {/* Secondary Inner Fast-Spinning Ring (GPU CSS animation) */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className={isLeft ? 'ultron-spin-fast-ccw' : 'ultron-spin-fast-cw'}
          style={{
            position: 'absolute',
            inset: '2%',
            width: '96%',
            height: '96%',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#EF4444"
            strokeOpacity={0.62}
            strokeWidth="1.3"
            strokeDasharray="12 18"
          />
        </svg>

        {/* Containment Core holding Sponsor Logo */}
        <div
          style={{
            position: 'relative',
            width: '82%',
            height: '82%',
            borderRadius: '50%',
            background: sponsor.logoSrc
              ? '#FFFFFF'
              : 'radial-gradient(circle at 35% 30%, rgba(28, 36, 54, 0.95) 0%, rgba(7, 10, 18, 0.97) 72%, rgba(239, 68, 68, 0.25) 100%)',
            border: `2px solid ${isSelected ? '#FFFFFF' : accent}`,
            boxShadow: `0 0 22px ${accent}66, inset 0 0 12px ${accent}33`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: sponsor.logoSrc ? 0 : '12%',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={shouldPlay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
            transition={{
              delay: 1.2,
              duration: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              willChange: 'transform, opacity',
            }}
          >
            {sponsor.logoSrc ? (
              <img
                src={sponsor.logoSrc}
                alt={sponsor.name}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.2rem',
                  textAlign: 'center',
                }}
              >
                <Sparkles size={18} style={{ color: accent }} />
                <span
                  className="font-display"
                  style={{
                    fontSize: 'clamp(0.55rem, 1.15vw, 0.88rem)',
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    color: '#FFFFFF',
                    lineHeight: 1.1,
                  }}
                >
                  {sponsor.name}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: 'clamp(0.36rem, 0.7vw, 0.56rem)',
                    letterSpacing: '0.1em',
                    color: accent,
                    textTransform: 'uppercase',
                  }}
                >
                  LOGO SLOT
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.button>
  );
};

export const Sponsors: React.FC = () => {
  const sponsors = EVENT_CONFIG.sponsors;
  const [selectedId, setSelectedId] = useState<string>(sponsors[0]?.id ?? '');
  const [replayCount, setReplayCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const enteredView = useInView(stageRef, { amount: 0.6 });
  const anyPartVisible = useInView(stageRef, { amount: 0.02 });

  useEffect(() => {
    if (enteredView) {
      setIsInView(true);
    } else if (!anyPartVisible) {
      setIsInView(false);
    }
  }, [enteredView, anyPartVisible]);

  const selectedSponsor =
    sponsors.find((item) => item.id === selectedId) ?? sponsors[0];

  const handleReplay = () => {
    soundEngine.playUiClick();
    setIsInView(true);
    setReplayCount((prev) => prev + 1);
  };

  return (
    <section
      id="sponsors"
      className="section-shell"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBottom: '4.5rem',
      }}
    >
      <style>{`
        @keyframes ultronIdleFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }
        @keyframes ultronOrbFloatA {
          0%, 100% { transform: translate3d(0, -5px, 0); }
          50% { transform: translate3d(0, 5px, 0); }
        }
        @keyframes ultronOrbFloatB {
          0%, 100% { transform: translate3d(0, 5px, 0); }
          50% { transform: translate3d(0, -5px, 0); }
        }
        @keyframes ultronSpinCw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ultronSpinCcw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes ultronCorePulse {
          0%, 100% { opacity: 0.38; transform: translate(-50%, -50%) scale(0.9); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.22); }
        }
        @keyframes ultronSparkRise {
          0% { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.6); }
          40% { opacity: 0.85; transform: translate3d(0, -14px, 0) scale(1.1); }
          100% { opacity: 0; transform: translate3d(0, -48px, 0) scale(0.4); }
        }
        .ultron-idle-float { animation: ultronIdleFloat 5.2s ease-in-out infinite; }
        .ultron-orb-float-a { animation: ultronOrbFloatA 3.6s ease-in-out infinite; }
        .ultron-orb-float-b { animation: ultronOrbFloatB 3.6s ease-in-out infinite; }
        .ultron-spin-cw { animation: ultronSpinCw 14s linear infinite; }
        .ultron-spin-ccw { animation: ultronSpinCcw 14s linear infinite; }
        .ultron-spin-fast-cw { animation: ultronSpinCw 9s linear infinite; }
        .ultron-spin-fast-ccw { animation: ultronSpinCcw 9s linear infinite; }
        .ultron-sigil-spin { animation: ultronSpinCw 38s linear infinite; }
        .ultron-core-pulse { animation: ultronCorePulse 2.1s ease-in-out infinite; }
        .ultron-stage-box {
          position: relative;
          width: 100%;
          max-width: 820px;
          margin: 0.25rem auto 0;
          aspect-ratio: 16 / 9;
          display: flex;
          align-items: center;
          justify-content: center;
          contain: layout style;
        }
        @media (max-width: 768px) {
          .ultron-stage-box {
            width: 124%;
            max-width: none;
            margin-left: -12%;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <MarvelSectionHeader
          eyebrow="ULTRON PRIME // OFFICIAL PATRONS"
          titlePrimary="OUR OFFICIAL"
          titleAccent="SPONSORS"
          subtitle="Watch Ultron raise both gauntlets to summon our patrons — click either emblem or replay the sequence."
        />

        {/* Replay Animation Control */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '-0.25rem',
            marginBottom: '0.5rem',
          }}
        >
          <button
            type="button"
            onClick={handleReplay}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.42rem 0.9rem',
              borderRadius: '999px',
              background: 'rgba(15, 33, 68, 0.78)',
              border: '1px solid rgba(251, 146, 60, 0.5)',
              color: '#FED7AA',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(6, 12, 28, 0.35)',
            }}
          >
            <RotateCcw size={13} />
            <span>Replay Summon</span>
          </button>
        </div>

        {/* Ultron Articulated Doom-Pose Stage */}
        <div
          ref={stageRef}
          key={replayCount}
          data-chibi-clear="true"
          className="ultron-stage-box"
        >
          {/* Ambient Crimson & Blue Cosmic Power Aura (Pure CSS gradient, zero blur filter) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: '72%',
              height: '86%',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(239, 68, 68, 0.24) 0%, rgba(56, 189, 248, 0.1) 42%, transparent 72%)',
              opacity: isInView ? 0.9 : 0,
              transition: 'opacity 0.35s ease',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* Doctor-Doom / Ultron Rotating Arcane Tech Sigil behind torso */}
          <svg
            viewBox="0 0 400 400"
            aria-hidden="true"
            className="ultron-sigil-spin"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 'min(48%, 420px)',
              height: 'auto',
              marginLeft: 'calc(min(48%, 420px) / -2)',
              marginTop: 'calc(min(48%, 420px) / -2)',
              opacity: isInView ? 0.36 : 0,
              transition: 'opacity 0.45s ease 0.25s',
              pointerEvents: 'none',
              zIndex: 2,
              willChange: 'transform',
            }}
          >
            <circle
              cx="200"
              cy="200"
              r="182"
              fill="none"
              stroke="#EF4444"
              strokeWidth="1.4"
              strokeDasharray="28 14 6 14"
            />
            <circle
              cx="200"
              cy="200"
              r="152"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.1"
              strokeDasharray="16 20"
            />
            <polygon
              points="200,26 350,286 50,286"
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </svg>

          {/* Rising Nanite Sparks (Pure GPU CSS keyframe animation) */}
          {isInView &&
            NANITE_SPARKS.map((spark) => (
              <span
                key={spark.id}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: spark.x,
                  top: '42%',
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  borderRadius: '50%',
                  background: spark.side === 'left' ? '#EF4444' : '#38BDF8',
                  boxShadow:
                    spark.side === 'left'
                      ? '0 0 8px #EF4444'
                      : '0 0 8px #38BDF8',
                  animation: `ultronSparkRise ${spark.dur} ease-out ${spark.delay} infinite`,
                  pointerEvents: 'none',
                  zIndex: 11,
                  willChange: 'transform, opacity',
                }}
              />
            ))}

          {/* Articulated Ultron Container: rests ready until reached -> raises both arms -> smooth GPU hover */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={anyPartVisible || isInView ? { opacity: 1, y: 0 } : { opacity: 0.92, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              zIndex: 6,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className={isInView ? 'ultron-idle-float' : undefined}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                willChange: 'transform',
              }}
            >
              {/* Articulated Left Forearm + Hand swinging UPWARD smoothly */}
              <motion.img
                src="/assets/ultron-left-forearm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: -62 }}
                animate={isInView ? { rotate: 0 } : { rotate: -62 }}
                transition={{
                  delay: 0.12,
                  duration: 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '28.1% 79.5%',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  zIndex: 5,
                  willChange: 'transform',
                }}
              />

              {/* Articulated Right Forearm + Hand swinging UPWARD smoothly */}
              <motion.img
                src="/assets/ultron-right-forearm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: 62 }}
                animate={isInView ? { rotate: 0 } : { rotate: 62 }}
                transition={{
                  delay: 0.12,
                  duration: 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '71.9% 79.5%',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  zIndex: 5,
                  willChange: 'transform',
                }}
              />

              {/* Ultron Head + Torso + Pauldrons + Biceps (pre-brightened & bottom-faded, zero runtime filter) */}
              <img
                src="/assets/ultron-body.png"
                alt="Ultron Prime raising both hands holding official sponsors"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  zIndex: 6,
                }}
              />

              {/* Pulsing Chest Core Surge Overlay (GPU CSS keyframe) */}
              <div
                aria-hidden="true"
                className={isInView ? 'ultron-core-pulse' : undefined}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '60.5%',
                  width: '10%',
                  aspectRatio: '1 / 1',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255, 190, 190, 0.85) 0%, rgba(239, 68, 68, 0.52) 42%, transparent 72%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                  zIndex: 7,
                  willChange: 'transform, opacity',
                }}
              />

              {/* Left & Right Hand Sponsor Containment Orbs (fade in AFTER hands rise) */}
              {sponsors.map((sponsor) => (
                <HandSponsorOrb
                  key={sponsor.id}
                  sponsor={sponsor}
                  isSelected={selectedId === sponsor.id}
                  shouldPlay={isInView}
                  onSelect={() => setSelectedId(sponsor.id)}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dual Hand Quick-Select Strip & Active Sponsor Readout */}
        <motion.div
          key={`cards-${replayCount}`}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 1.3, duration: 0.4, ease: 'easeOut' }}
          style={{
            position: 'relative',
            zIndex: 14,
            maxWidth: '580px',
            margin: '-0.85rem auto 0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
          }}
        >
          {sponsors.map((sponsor) => {
            const active = selectedId === sponsor.id;
            return (
              <button
                key={sponsor.id}
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setSelectedId(sponsor.id);
                }}
                onMouseEnter={() => soundEngine.playUiHover()}
                style={{
                  textAlign: 'left',
                  padding: '0.42rem 0.78rem',
                  borderRadius: '10px',
                  background: active ? '#111829' : '#080C17',
                  border: `1px solid ${active ? sponsor.accent : 'rgba(255, 255, 255, 0.16)'}`,
                  boxShadow: active ? `0 0 16px ${sponsor.accent}44` : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.22s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: sponsor.logoSrc ? '#FFFFFF' : '#0E1525',
                    border: `1.5px solid ${sponsor.accent}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: sponsor.accent,
                    overflow: 'hidden',
                  }}
                >
                  {sponsor.logoSrc ? (
                    <img
                      src={sponsor.logoSrc}
                      alt={sponsor.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '50%',
                      }}
                    />
                  ) : sponsor.websiteUrl ? (
                    <ExternalLink size={12} />
                  ) : (
                    <ShieldAlert size={12} />
                  )}
                </div>

                <div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: '0.78rem',
                      color: '#FFFFFF',
                      letterSpacing: '0.03em',
                      lineHeight: 1.15,
                    }}
                  >
                    {sponsor.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.62rem',
                      color: '#CBD5E1',
                      marginTop: '0.08rem',
                      lineHeight: 1.15,
                    }}
                  >
                    {sponsor.tagline}
                  </div>
                </div>
              </button>
            );
          })}
        </motion.div>

        {selectedSponsor?.websiteUrl && (
          <div style={{ textAlign: 'center', marginTop: '1.1rem' }}>
            <a
              href={selectedSponsor.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.6rem 1.25rem',
                borderRadius: '999px',
                background: selectedSponsor.accent,
                color: '#05070B',
                fontSize: '0.78rem',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              <span>Visit {selectedSponsor.name}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
