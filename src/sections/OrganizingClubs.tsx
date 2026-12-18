import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/eventConfig';
import { ChromeTitleText } from '../components/MarvelSectionHeader';
import { soundEngine } from '../utils/soundEngine';

interface StoneMeta {
  stone: string;
  shortLabel: string;
  glow: string;
  heroRef: string;
}

const STONE_META: Record<string, StoneMeta> = {
  algozenith: {
    stone: 'SPACE STONE',
    shortLabel: 'AlgoZenith',
    glow: '#38BDF8',
    heroRef: 'Tesseract Sector',
  },
  igniters: {
    stone: 'MIND STONE',
    shortLabel: 'Igniters',
    glow: '#FFC400',
    heroRef: 'Stark Scepter',
  },
  hackerrank: {
    stone: 'TIME STONE',
    shortLabel: 'HackerRank',
    glow: '#10B981',
    heroRef: 'Eye of Agamotto',
  },
  'ieee-cis': {
    stone: 'POWER STONE',
    shortLabel: 'IEEE CIS',
    glow: '#A855F7',
    heroRef: 'Morag Orb',
  },
  gdg: {
    stone: 'REALITY STONE',
    shortLabel: 'GDG VIIT',
    glow: '#EF4444',
    heroRef: 'Aether Core',
  },
  gfg: {
    stone: 'GAMMA MATRIX',
    shortLabel: 'GFG VIIT',
    glow: '#22C55E',
    heroRef: 'Vibranium Vault',
  },
  acm: {
    stone: 'SOUL STONE',
    shortLabel: 'ACM VIIT',
    glow: '#F97316',
    heroRef: 'Vormir Forge',
  },
};

export const OrganizingClubs: React.FC = () => {
  const clubs = EVENT_CONFIG.organizingClubs;
  const [activeIndex, setActiveIndex] = useState(0);

  const topRow = clubs.slice(0, 4);
  const bottomRow = clubs.slice(4, 7);

  const renderClubCircle = (club: (typeof clubs)[number], index: number) => {
    const isActive = index === activeIndex;
    const meta = STONE_META[club.id];
    const color = meta?.glow ?? club.accent;

    return (
      <motion.button
        key={club.id}
        type="button"
        aria-label={`${club.name} - ${meta?.stone ?? 'Alliance Club'}`}
        aria-pressed={isActive}
        className="alliance-line-item"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 0.38,
          delay: index * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseEnter={() => {
          setActiveIndex(index);
          soundEngine.playUiHover();
        }}
        onClick={() => {
          setActiveIndex(index);
          soundEngine.playUiClick();
        }}
      >
        <span
          className="alliance-circle-frame"
          style={{
            background: isActive
              ? `linear-gradient(135deg, ${color}, #FFFFFF 45%, ${color})`
              : `linear-gradient(135deg, ${color}BB, rgba(30,41,59,0.9), ${color}88)`,
            boxShadow: isActive
              ? `0 0 24px ${color}AA, 0 10px 22px rgba(0, 0, 0, 0.65)`
              : `0 0 12px ${color}40, 0 6px 14px rgba(0, 0, 0, 0.55)`,
            transform: isActive ? 'translateY(-4px) scale(1.06)' : 'translateY(0) scale(1)',
          }}
        >
          <img
            src={club.logoSrc}
            alt={club.name}
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '9999px',
              objectFit: 'cover',
              display: 'block',
              backgroundColor: club.frameBg,
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '4px',
              borderRadius: '9999px',
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.24) 0%, transparent 40%, rgba(0,0,0,0.16) 100%)',
              pointerEvents: 'none',
            }}
          />
        </span>

        <span
          className="alliance-circle-label"
          style={{
            color: isActive ? color : '#E2E8F0',
            borderColor: isActive ? color : 'rgba(255, 255, 255, 0.14)',
          }}
        >
          {meta?.shortLabel ?? club.name}
        </span>
      </motion.button>
    );
  };

  return (
    <section
      id="organizing-clubs"
      aria-label="The Avengers Alliance - Organizing Clubs"
      style={{
        padding: '4.5rem 0 5.5rem',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      <style>{`
        .alliance-rows-wrap {
          --logo-size: clamp(66px, 16.5vw, 134px);
          --row-gap: clamp(10px, 2.8vw, 38px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(1.35rem, 3.2vw, 2.4rem);
          margin: 0 auto;
          max-width: 780px;
        }
        .alliance-row {
          display: flex;
          align-items: flex-start;
          justify-content: center;
          gap: var(--row-gap);
          width: 100%;
        }
        .alliance-line-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.55rem;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          width: calc(var(--logo-size) + 8px);
          flex: 0 0 auto;
        }
        .alliance-circle-frame {
          position: relative;
          display: block;
          width: var(--logo-size);
          height: var(--logo-size);
          border-radius: 9999px;
          padding: 4px;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, background 0.25s ease;
        }
        .alliance-circle-label {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(0.46rem, 1.4vw, 0.68rem);
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 9999px;
          background: rgba(6, 10, 20, 0.88);
          border: 1px solid rgba(255, 255, 255, 0.14);
          white-space: nowrap;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        @media (max-width: 400px) {
          .alliance-circle-label {
            padding: 2px 5px;
            letter-spacing: 0.03em;
          }
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <ChromeTitleText
            primary="THE AVENGERS"
            accent="ALLIANCE"
            as="h2"
            skew
            style={{
              fontSize: 'clamp(1.75rem, 5.2vw, 3.2rem)',
              marginBottom: '0.85rem',
            }}
          />

          <div
            style={{
              maxWidth: '410px',
              margin: '0 auto 0.9rem',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: "'Orbitron', sans-serif",
                fontSize: '0.68rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: '#4ADE80',
                marginBottom: '0.35rem',
              }}
            >
              <span>INFINITY STONES ALIGNED</span>
              <span style={{ color: '#F8FAFC' }}>7 / 7</span>
            </div>
            <div
              style={{
                height: '8px',
                borderRadius: '999px',
                background: 'rgba(12, 24, 52, 0.88)',
                border: '1px solid rgba(74, 222, 128, 0.48)',
                padding: '1px',
                boxShadow: '0 0 14px rgba(74, 222, 128, 0.25)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '999px',
                  background:
                    'linear-gradient(90deg, #38BDF8 0%, #FFC400 22%, #10B981 45%, #A855F7 68%, #EF4444 86%, #F97316 100%)',
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'inline-block',
              padding: '0.45rem 1.05rem',
              borderRadius: '999px',
              background: 'rgba(12, 24, 52, 0.84)',
              border: '1px solid rgba(125, 211, 252, 0.26)',
              boxShadow: '0 6px 18px rgba(6, 12, 28, 0.32)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 'clamp(0.68rem, 2vw, 0.8rem)',
              fontWeight: 700,
              letterSpacing: '0.07em',
              color: '#F8FAFC',
            }}
          >
            THERE ARE <span style={{ color: '#F87171' }}>0 ULTRON BOTS</span> AMONG THESE 7 STONES.
          </div>
        </motion.div>

        {/* 4 Top + 3 Bottom Circular Logos Arranged in Two Clean Lines */}
        <div className="alliance-rows-wrap">
          <div className="alliance-row">
            {topRow.map((club, idx) => renderClubCircle(club, idx))}
          </div>
          <div className="alliance-row">
            {bottomRow.map((club, idx) => renderClubCircle(club, idx + 4))}
          </div>
        </div>
      </div>
    </section>
  );
};
