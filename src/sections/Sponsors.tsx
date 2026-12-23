import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';
import { EVENT_CONFIG, type SponsorItem } from '../data/eventConfig';
import { MarvelSectionHeader } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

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
  const posX = isLeft ? '20.5%' : '79.5%';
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
      initial={{ opacity: 0, scale: 0.12, y: 92 }}
      animate={
        shouldPlay
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.12, y: 92 }
      }
      transition={
        shouldPlay
          ? {
              delay: 1.36,
              duration: 0.62,
              ease: [0.22, 1, 0.36, 1],
            }
          : { duration: 0, delay: 0 }
      }
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      style={{
        position: 'absolute',
        left: posX,
        top: '-1.5%',
        marginLeft: 'calc(clamp(80px, 12vw, 134px) / -2)',
        marginTop: 'calc(clamp(80px, 12vw, 134px) / -2)',
        width: 'clamp(80px, 12vw, 134px)',
        height: 'clamp(80px, 12vw, 134px)',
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
            initial={{ opacity: 0, scale: 0.68 }}
            animate={shouldPlay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.68 }}
            transition={
              shouldPlay
                ? {
                    delay: 1.56,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }
                : { duration: 0, delay: 0 }
            }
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
  const wasInViewRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const enteredView = useInView(stageRef, { amount: 0.35 });
  const anyPartVisible = useInView(stageRef, { amount: 0.02 });

  useEffect(() => {
    if (enteredView && !wasInViewRef.current) {
      wasInViewRef.current = true;
      setIsInView(true);
      setReplayCount((prev) => prev + 1);
    } else if (!anyPartVisible && wasInViewRef.current) {
      wasInViewRef.current = false;
      setIsInView(false);
    }
  }, [enteredView, anyPartVisible]);

  const selectedSponsor =
    sponsors.find((item) => item.id === selectedId) ?? sponsors[0];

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
        .ultron-optic-pulse, .ultron-core-pulse { opacity: 0.7; transform: translate(-50%, -50%); }
        .ultron-stage-box {
          position: relative;
          width: 100%;
          max-width: 820px;
          margin: 5.25rem auto 0;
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
            margin: 4.2rem 0 0 -12%;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <MarvelSectionHeader
          eyebrow="ULTRON PRIME // OFFICIAL PATRONS"
          titlePrimary="OUR OFFICIAL"
          titleAccent="SPONSORS"
          subtitle="Watch Ultron raise both gauntlets to summon our patrons — click either emblem."
        />

        {/* Ultron Articulated Doom-Pose Stage */}
        <div
          ref={stageRef}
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



          {/* Ultron Container: always visible, smoothly settles in -> raises arms -> idle hover */}
          <motion.div
            key={replayCount}
            initial={{ opacity: 1, y: 14, scale: 0.96 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 1, y: 14, scale: 0.96 }
            }
            transition={
              isInView
                ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0, delay: 0 }
            }
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              zIndex: 6,
              willChange: 'transform, opacity',
            }}
          >
            <div
                            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                willChange: 'transform',
              }}
            >
              {/* Articulated Left Forearm + Open Hand swinging UPWARD smoothly */}
              <motion.img
                src="/assets/ultron-doom-left-arm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: -58 }}
                animate={isInView ? { rotate: 0 } : { rotate: -58 }}
                transition={
                  isInView
                    ? {
                        delay: 0.18,
                        duration: 1.3,
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : { duration: 0, delay: 0 }
                }
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '29.61% 62.96%',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 0 14px rgba(239, 68, 68, 0.3))',
                  zIndex: 5,
                  willChange: 'transform',
                }}
              />

              {/* Articulated Right Forearm + Open Hand swinging UPWARD smoothly */}
              <motion.img
                src="/assets/ultron-doom-right-arm.png"
                alt=""
                aria-hidden="true"
                initial={{ rotate: 58 }}
                animate={isInView ? { rotate: 0 } : { rotate: 58 }}
                transition={
                  isInView
                    ? {
                        delay: 0.18,
                        duration: 1.3,
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : { duration: 0, delay: 0 }
                }
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '70.39% 62.96%',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 0 14px rgba(239, 68, 68, 0.3))',
                  zIndex: 5,
                  willChange: 'transform',
                }}
              />

              {/* Enhanced Ultron Head + Torso + Pauldrons + Biceps (clean BG removed, smooth bottom fade) */}
              <img
                src="/assets/ultron-doom-body.png"
                alt="Ultron Prime raising both open hands summoning official sponsors"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  filter:
                    'drop-shadow(0 0 18px rgba(239, 68, 68, 0.34)) drop-shadow(0 12px 28px rgba(0, 0, 0, 0.52))',
                  zIndex: 6,
                }}
              />

              {/* Pulsing Left & Right Optic Glow Overlays */}
              <div
                aria-hidden="true"
                className="ultron-optic-pulse"
                style={{
                  position: 'absolute',
                  left: '47.4%',
                  top: '17.6%',
                  width: '3.8%',
                  aspectRatio: '1.6 / 1',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255, 220, 220, 0.95) 0%, rgba(239, 68, 68, 0.7) 42%, transparent 72%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                  zIndex: 7,
                  willChange: 'transform, opacity',
                }}
              />
              <div
                aria-hidden="true"
                className="ultron-optic-pulse"
                style={{
                  position: 'absolute',
                  left: '52.6%',
                  top: '17.6%',
                  width: '3.8%',
                  aspectRatio: '1.6 / 1',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255, 220, 220, 0.95) 0%, rgba(239, 68, 68, 0.7) 42%, transparent 72%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                  zIndex: 7,
                  willChange: 'transform, opacity',
                }}
              />

              {/* Pulsing Chest/Torso Core Surge Overlay (GPU CSS keyframe) */}
              <div
                aria-hidden="true"
                className="ultron-core-pulse"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '62%',
                  width: '13%',
                  aspectRatio: '1 / 1.25',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255, 195, 195, 0.72) 0%, rgba(239, 68, 68, 0.48) 42%, transparent 72%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                  zIndex: 7,
                  willChange: 'transform, opacity',
                }}
              />


              {/* Subtle Vertical Energy Tether from each Open Palm into the Summoned Sponsor Orb */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={isInView ? { opacity: 0.68, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
                transition={
                  isInView
                    ? { delay: 1.28, duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0, delay: 0 }
                }
                style={{
                  position: 'absolute',
                  left: '20.5%',
                  top: '9%',
                  width: '3px',
                  height: '13%',
                  marginLeft: '-1.5px',
                  transformOrigin: 'bottom center',
                  background: 'linear-gradient(to top, rgba(239, 68, 68, 0.92), rgba(239, 68, 68, 0.12))',
                  boxShadow: '0 0 12px rgba(239, 68, 68, 0.8)',
                  borderRadius: '999px',
                  pointerEvents: 'none',
                  zIndex: 8,
                }}
              />
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={isInView ? { opacity: 0.68, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
                transition={
                  isInView
                    ? { delay: 1.28, duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0, delay: 0 }
                }
                style={{
                  position: 'absolute',
                  left: '79.5%',
                  top: '9%',
                  width: '3px',
                  height: '13%',
                  marginLeft: '-1.5px',
                  transformOrigin: 'bottom center',
                  background: 'linear-gradient(to top, rgba(56, 189, 248, 0.92), rgba(56, 189, 248, 0.12))',
                  boxShadow: '0 0 12px rgba(56, 189, 248, 0.8)',
                  borderRadius: '999px',
                  pointerEvents: 'none',
                  zIndex: 8,
                }}
              />

              {/* Left & Right Hand Sponsor Containment Orbs (fade in above gauntlets) */}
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
          transition={
            isInView
              ? { delay: 1.78, duration: 0.4, ease: 'easeOut' }
              : { duration: 0, delay: 0 }
          }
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
