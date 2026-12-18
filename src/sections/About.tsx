import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Calendar, Cpu, IndianRupee, MapPin, Shield, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { ChromeTitleText } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface MarvelStatModule {
  id: string;
  hero: string;
  code: string;
  title: string;
  subLabel: string;
  headline: string;
  description: string;
  accent: string;
  panelGrad: string;
  characterSrc: string;
  icon: typeof Calendar;
}

const MARVEL_MODULES: MarvelStatModule[] = [
  {
    id: 'dates',
    hero: 'IRON MAN',
    code: 'MK-85',
    title: '29–30 DEC',
    subLabel: 'EVENT DATES',
    headline: '24-HOUR LIVE SPRINT',
    description:
      'Step onto campus for 24 non-stop hours of coding, architecture reviews, and live final project demos.',
    accent: '#FACC15',
    panelGrad: 'linear-gradient(145deg, #7F1D1D 0%, #3F0A0A 100%)',
    characterSrc: '/assets/chibi-01-ironman.png',
    icon: Calendar,
  },
  {
    id: 'squad',
    hero: 'CAPTAIN AMERICA',
    code: 'SHIELD-01',
    title: '2–4',
    subLabel: 'SQUAD SIZE',
    headline: 'AVENGERS SQUAD ASSEMBLY',
    description:
      'Combine full-stack coders, AI engineers, and creative UI builders into a balanced strike team.',
    accent: '#38BDF8',
    panelGrad: 'linear-gradient(145deg, #1E3A8A 0%, #0C1A42 100%)',
    characterSrc: '/assets/chibi-02-cap.png',
    icon: Users,
  },
  {
    id: 'fee',
    hero: 'INCREDIBLE HULK',
    code: 'GAMMA-03',
    title: '₹1,000',
    subLabel: 'PER TEAM',
    headline: 'ALL-INCLUSIVE SQUAD PASS',
    description:
      'One team pass unlocks full venue entry, energized meals, midnight snacks, exclusive swags & certificates.',
    accent: '#4ADE80',
    panelGrad: 'linear-gradient(145deg, #14532D 0%, #062815 100%)',
    characterSrc: '/assets/chibi-08-hulk.png',
    icon: IndianRupee,
  },
  {
    id: 'theme',
    hero: 'ULTRON PRIME',
    code: 'AI-CORE',
    title: 'AGENTIC AI',
    subLabel: 'CORE TRACK',
    headline: 'AUTONOMOUS INTELLIGENCE',
    description:
      'Architect next-generation multi-agent systems that reason, invoke tools, collaborate, and act autonomously.',
    accent: '#FB7185',
    panelGrad: 'linear-gradient(145deg, #6B112B 0%, #2B0612 100%)',
    characterSrc: '/assets/chibi-09-ultron-prime.png',
    icon: Cpu,
  },
];

export const About: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(plateRef, { amount: 0.25 });

  useEffect(() => {
    if (!isInView) return;
    setActiveIdx(0);
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MARVEL_MODULES.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isInView]);

  const current = MARVEL_MODULES[activeIdx] ?? MARVEL_MODULES[0];

  return (
    <section id="about" className="section-shell" style={{ position: 'relative' }}>
      <style>{`
        .stark-plate-shell {
          max-width: 880px;
          margin-inline: auto;
          background: linear-gradient(145deg, #FFFFFF 0%, #E0F2FE 42%, #BAE6FD 76%, #7DD3FC 100%);
          clip-path: polygon(
            26px 0%,
            calc(100% - 26px) 0%,
            100% 26px,
            100% calc(100% - 26px),
            calc(100% - 26px) 100%,
            26px 100%,
            0% calc(100% - 26px),
            0% 26px
          );
          box-shadow: 0 22px 56px rgba(15, 23, 42, 0.18), 0 0 36px rgba(2, 132, 199, 0.22);
          position: relative;
        }
        .stark-slant-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
        }
        .stark-hero-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.1rem;
        }
        .stark-footer-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        @media (max-width: 780px) {
          .stark-slant-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 480px) {
          .stark-slant-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        {/* Section Heading */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '820px',
            marginInline: 'auto',
            marginBottom: '2.25rem',
          }}
        >
          <ChromeTitleText
            primary="Assemble in the"
            accent="Age of Agentron"
            style={{
              fontSize: 'clamp(2rem, 4.1vw, 3.35rem)',
              lineHeight: 1.12,
              letterSpacing: '0.06em',
              marginBottom: '0.75rem',
            }}
          />

          <p
            style={{
              display: 'inline-block',
              padding: '0.38rem 1.05rem',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.88)',
              border: '1px solid rgba(2, 132, 199, 0.28)',
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.92rem',
              fontWeight: 700,
              color: '#0F172A',
            }}
          >
            {EVENT_CONFIG.institutionTitle} • {EVENT_CONFIG.department}
          </p>
        </div>

        {/* Original Beveled Marvel Armor Plate Card */}
        <motion.div
          ref={plateRef}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.22 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="stark-plate-shell"
        >
          {/* Top Sky-White Chrome Accent Line */}
          <div
            aria-hidden="true"
            style={{
              height: '4px',
              width: '100%',
              background: 'linear-gradient(90deg, #0284C7 0%, #38BDF8 50%, #0284C7 100%)',
            }}
          />

          <div
            style={{
              padding: 'clamp(1.4rem, 3.4vw, 2.25rem)',
              display: 'grid',
              gap: '1.35rem',
            }}
          >
            {/* TOP: Active Avenger Reactor Lockup + Location + Hero Pill Tabs */}
            <div className="stark-hero-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* Hexagonal / Circular Stark Core Frame holding Active Hero */}
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${current.accent}24 0%, #050811 72%)`,
                    border: `2.5px solid ${current.accent}`,
                    boxShadow: `0 0 22px ${current.accent}44`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                >
                  <img
                    src={current.characterSrc}
                    alt={current.hero}
                    style={{ width: '48px', height: '54px', objectFit: 'contain' }}
                  />
                </div>

                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.2rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        padding: '0.18rem 0.55rem',
                        background: current.accent,
                        color: '#05070B',
                        clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)',
                      }}
                    >
                      {current.hero} // {current.code}
                    </span>

                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        color: '#0F172A',
                        letterSpacing: '0.08em',
                      }}
                    >
                      <MapPin size={12} color="#DC2626" />
                      VIIT • VIZAG
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Russo One', 'Bebas Neue', sans-serif",
                      fontSize: 'clamp(1.35rem, 2.7vw, 1.9rem)',
                      fontWeight: 400,
                      letterSpacing: '0.04em',
                      color: '#050914',
                      textShadow: 'none',
                      lineHeight: 1.15,
                    }}
                  >
                    {current.headline}
                  </h3>
                </div>
              </div>

              {/* Clean Angled Hero Index Switcher */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {MARVEL_MODULES.map((mod, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playUiClick();
                        setActiveIdx(idx);
                      }}
                      onMouseEnter={() => soundEngine.playUiHover()}
                      style={{
                        padding: '0.38rem 0.72rem',
                        clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                        background: selected ? '#050914' : 'rgba(15, 23, 42, 0.14)',
                        border: 'none',
                        color: selected ? mod.accent : '#0F172A',
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        cursor: 'pointer',
                        transition: 'background 0.2s ease, color 0.2s ease',
                      }}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MIDDLE: 4 Angled Marvel Parallelogram Panels */}
            <div className="stark-slant-grid">
              {MARVEL_MODULES.map((mod, idx) => {
                const Icon = mod.icon;
                const selected = idx === activeIdx;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playUiClick();
                      setActiveIdx(idx);
                    }}
                    onMouseEnter={() => soundEngine.playUiHover()}
                    style={{
                      position: 'relative',
                      textAlign: 'left',
                      padding: '1rem 1.05rem',
                      background: mod.panelGrad,
                      clipPath:
                        'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
                      border: 'none',
                      outline: selected ? `2px solid ${mod.accent}` : 'none',
                      boxShadow: selected ? `0 0 24px ${mod.accent}44` : 'none',
                      cursor: 'pointer',
                      transform: selected ? 'translateY(-4px)' : 'none',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >
                    {/* Top Highlight Strip inside Panel */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: '14px',
                        height: '3px',
                        background: selected ? mod.accent : 'rgba(255, 255, 255, 0.22)',
                      }}
                    />

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          color: mod.accent,
                        }}
                      >
                        {mod.subLabel}
                      </span>
                      <Icon size={15} color={mod.accent} strokeWidth={2.4} />
                    </div>

                    <div
                      style={{
                        fontFamily: "'Bebas Neue', 'Russo One', sans-serif",
                        fontSize: 'clamp(1.55rem, 2.3vw, 1.9rem)',
                        letterSpacing: '0.04em',
                        color: '#FFFFFF',
                        lineHeight: 1.05,
                        textShadow: '2px 2px 0 rgba(0, 0, 0, 0.65)',
                      }}
                    >
                      {mod.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* BOTTOM: Active Spec Narrative + Angled Avengers Action Wing */}
            <div
              className="stark-footer-row"
              style={{
                paddingTop: '1rem',
                borderTop: '1px solid rgba(15, 23, 42, 0.16)',
              }}
            >
              <p
                style={{
                  flex: '1 1 320px',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  color: '#0F172A',
                  textShadow: 'none',
                  lineHeight: 1.55,
                }}
              >
                {current.description}
              </p>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => soundEngine.playUiHover()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.78rem 1.5rem',
                  clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                  background: '#050914',
                  border: 'none',
                  fontFamily: "'Russo One', 'Plus Jakarta Sans', sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 400,
                  letterSpacing: '0.08em',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Shield size={16} strokeWidth={2.5} />
                <span>MEET SPONSORS</span>
                <ArrowRight size={16} strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
