import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Shield, Users, X, Zap } from 'lucide-react';
import { LAB_ASSIGNMENTS, TEAM_LAB_ASSIGNMENTS, type LabAssignment } from '../data/labs';
import { soundEngine } from '../utils/soundEngine';

const TILE_ACCENTS = ['#E23636', '#1D4ED8', '#FFDD00', '#0B1733', '#E23636', '#1D4ED8'];
const compact = (s: string) => s.toLowerCase().replace(/[\s_-]+/g, '');

export const LabsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedLab, setSelectedLab] = useState<LabAssignment | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const compactQuery = compact(query);

  const matches = useMemo(() => {
    if (!normalizedQuery) return LAB_ASSIGNMENTS;
    return TEAM_LAB_ASSIGNMENTS.filter((item) => {
      const hay = [item.labName, item.teamLead, item.teamName, item.slotId, item.sectorCode].join(' ').toLowerCase();
      if (hay.includes(normalizedQuery)) return true;
      return compactQuery.length > 0 && compact(hay).includes(compactQuery);
    });
  }, [normalizedQuery, compactQuery]);

  const activeResult =
    selectedLab ?? (normalizedQuery && matches.length > 0 ? matches[0] : null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playUiClick();
    if (matches.length > 0 && query.trim()) {
      setSelectedLab(matches[0]);
    }
  };

  return (
    <section
      id="labs-view"
      className="section-shell"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.6rem, 3vw, 2.4rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 6rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Marvel Comic Speed Lines (subtle background motion) */}
      <div className="lm-bg-fx" aria-hidden="true">
        <span className="lm-streak lm-streak-1" />
        <span className="lm-streak lm-streak-2" />
        <span className="lm-streak lm-streak-3" />
      </div>

      <div
        className="container"
        style={{ position: 'relative', zIndex: 2, maxWidth: '800px' }}
      >
        {/* Stacked Stamp Title Lockup with Marvel Slam Entrance */}
        <header className="lm-header">
          <h1 className="lm-stacked-title" aria-label="FIND YOUR LAB">
            <motion.span
              className="lm-stacked-top"
              initial={{ opacity: 0, y: -22, rotate: -9, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 20, delay: 0.05 }}
            >
              FIND YOUR
            </motion.span>
            <motion.span
              className="lm-stacked-bottom"
              initial={{ opacity: 0, scale: 1.28, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.16 }}
            >
              LAB
            </motion.span>
          </h1>
          <motion.p
            className="lm-subtitle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.28 }}
          >
            Enter your team ID (e.g. AG-001), team name, or lab name to check your assignment.
          </motion.p>
        </header>

        {/* Animated Comic Paper Search Bar */}
        <motion.form
          onSubmit={handleSearchSubmit}
          className="lm-search-sheet"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.26 }}
        >
          <div className="lm-input-box">
            <Search size={18} strokeWidth={2.6} className="lm-search-icon" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedLab(null);
              }}
              placeholder="AG-001, team name, or lab..."
              aria-label="Search by team ID, team name, or lab name"
              className="lm-input"
            />
            {query && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.12, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  soundEngine.playUiClick();
                  setQuery('');
                  setSelectedLab(null);
                }}
                aria-label="Clear search"
                className="lm-clear"
              >
                <X size={14} strokeWidth={2.8} />
              </motion.button>
            )}
          </div>
          <motion.button
            type="submit"
            whileHover={{ y: -2, x: -1, scale: 1.02 }}
            whileTap={{ y: 1, x: 1, scale: 0.97 }}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="lm-search-btn"
          >
            <Zap size={16} strokeWidth={2.8} aria-hidden="true" />
            <span>SEARCH</span>
          </motion.button>
        </motion.form>

        {/* Cream Halftone Result Dossier (NO Block or Floor) */}
        <AnimatePresence mode="wait">
          {activeResult && (
            <motion.div
              key={activeResult.id}
              initial={{ opacity: 0, y: 18, scale: 0.94, rotate: -1 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="lm-result"
            >
              <div className="lm-marvel-stripe" aria-hidden="true">
                <span style={{ background: '#FFDD00' }} />
                <span style={{ background: '#1D4ED8' }} />
                <span style={{ background: '#E23636' }} />
              </div>

              <div className="lm-result-body">
                <div className="lm-result-top">
                  <span className="lm-result-stamp">
                    <Shield size={13} strokeWidth={2.6} />
                    <span>
                      {activeResult.slotId.startsWith('AG-') ? `LAB ASSIGNED · ${activeResult.slotId}` : 'LAB ASSIGNED'}
                    </span>
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90, scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedLab(null)}
                    aria-label="Close result"
                    className="lm-result-close"
                  >
                    <X size={14} strokeWidth={2.8} />
                  </motion.button>
                </div>

                <h2 className="lm-result-name">{activeResult.labName}</h2>

                <div className="lm-result-row">
                  <motion.div
                    className="lm-result-field"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 }}
                  >
                    <span className="lm-field-label">
                      <Shield size={11} strokeWidth={2.8} />
                      TEAM LEAD
                    </span>
                    <span className="lm-field-value">{activeResult.teamLead}</span>
                  </motion.div>
                  <motion.div
                    className="lm-result-field"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 }}
                  >
                    <span className="lm-field-label">
                      <Users size={11} strokeWidth={2.8} />
                      TEAM NAME
                    </span>
                    <span className="lm-field-value">{activeResult.teamName}</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unified Animated Marvel Comic Paper LABS Sheet */}
        <motion.div
          className="lm-sheet"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.34 }}
        >
          {/* Trailing Marvel Color Bar across the top edge */}
          <div className="lm-marvel-stripe" aria-hidden="true">
            <span style={{ background: '#FFDD00' }} />
            <span style={{ background: '#1D4ED8' }} />
            <span style={{ background: '#E23636' }} />
          </div>

          <div className="lm-sheet-inner">
            <div className="lm-sheet-head">
              <span className="lm-sheet-stamp">
                <span className="lm-pulse-dot" aria-hidden="true" />
                <span>LABS</span>
              </span>
              <motion.div
                className="lm-peeking-wrap"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.48 }}
              >
                <img
                  src="/assets/avengers-peeking-labs.png"
                  alt="Spider-Man, Iron Man, Captain America, Hulk, and Thor peeking over the line"
                  className="lm-peeking-heroes"
                />
              </motion.div>
            </div>

            {matches.length === 0 ? (
              <motion.div
                className="lm-empty"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="lm-empty-title">NO MATCHING LAB FOUND</div>
                <p className="lm-empty-sub">
                  Try a different lab name, team lead, or clear your search.
                </p>
              </motion.div>
            ) : (
              <div className="lm-grid">
                {matches.map((lab, idx) => {
                  const isSelected = activeResult?.id === lab.id;
                  const accent = TILE_ACCENTS[idx % TILE_ACCENTS.length];
                  return (
                    <motion.button
                      key={lab.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 8 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 22,
                        delay: 0.38 + idx * 0.06,
                      }}
                      whileHover={{
                        x: -3,
                        y: -3,
                        scale: 1.02,
                        transition: { type: 'spring', stiffness: 420, damping: 18 },
                      }}
                      whileTap={{ scale: 0.97, x: 1, y: 1 }}
                      onClick={() => {
                        soundEngine.playUiClick();
                        if (!normalizedQuery) {
                          setQuery(lab.labName);
                          setSelectedLab(null);
                        } else {
                          setSelectedLab(lab);
                        }
                      }}
                      onMouseEnter={() => soundEngine.playUiHover()}
                      className="lm-lab-btn"
                      data-active={isSelected}
                      style={{
                        borderLeftColor: isSelected ? '#05070B' : accent,
                      }}
                    >
                      <span className="lm-tile-sheen" aria-hidden="true" />
                      <span className="lm-lab-name">
                        {normalizedQuery ? `${lab.slotId} · ${lab.teamName}` : lab.labName.replace(/\s+Lab$/i, '')}
                      </span>
                      {normalizedQuery && (
                        <span className="lm-field-label" style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
                          {lab.labName.replace(/\s+Lab$/i, '')}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        .lm-bg-fx {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }
        .lm-streak {
          position: absolute;
          height: 3px;
          width: 240px;
          background: linear-gradient(90deg, transparent, rgba(255, 221, 0, 0.55), transparent);
          transform: rotate(-18deg);
          opacity: 0;
          animation: lmStreak 5.5s linear infinite;
        }
        .lm-streak-1 {
          top: 18%;
          left: -260px;
          animation-delay: 0s;
        }
        .lm-streak-2 {
          top: 52%;
          left: -260px;
          background: linear-gradient(90deg, transparent, rgba(226, 54, 54, 0.55), transparent);
          animation-delay: 1.9s;
          animation-duration: 6.2s;
        }
        .lm-streak-3 {
          top: 78%;
          left: -260px;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
          animation-delay: 3.4s;
          animation-duration: 5.8s;
        }
        @keyframes lmStreak {
          0% {
            transform: translateX(0) rotate(-18deg);
            opacity: 0;
          }
          15% {
            opacity: 0.9;
          }
          80% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(calc(100vw + 520px)) rotate(-18deg);
            opacity: 0;
          }
        }
        .lm-header {
          text-align: center;
          margin-bottom: 1.65rem;
        }
        .lm-stacked-title {
          margin: 0 auto 0.65rem;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          line-height: 1;
        }
        .lm-stacked-top {
          background: #E23636;
          color: #FFFFFF;
          font-family: 'Bangers', 'Russo One', sans-serif;
          font-size: clamp(1.1rem, 2.2vw, 1.4rem);
          letter-spacing: 0.16em;
          padding: 0.24rem 1.15rem;
          border: 2.5px solid #05070B;
          box-shadow: 3px 3px 0 #05070B;
          transform: skewX(-8deg);
          margin-bottom: -6px;
          position: relative;
          z-index: 2;
        }
        .lm-stacked-bottom {
          font-family: 'Bangers', 'Russo One', sans-serif;
          font-size: clamp(3.6rem, 8.2vw, 5.2rem);
          letter-spacing: 0.06em;
          line-height: 0.94;
          color: #FFFFFF;
          -webkit-text-stroke: 2.5px #05070B;
          text-shadow: 5px 5px 0 #FFDD00, 8px 8px 0 #05070B;
          transform: skewX(-6deg);
          position: relative;
          z-index: 1;
        }
        .lm-subtitle {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: clamp(0.9rem, 1.5vw, 1.02rem);
          font-weight: 600;
          color: #F8FAFC;
          margin: 0 auto;
          text-shadow: 0 2px 8px rgba(5, 7, 11, 0.5);
        }
        .lm-search-sheet {
          display: flex;
          align-items: stretch;
          gap: 0.65rem;
          background: #FFFFFF;
          border: 3px solid #05070B;
          box-shadow: 6px 6px 0 #05070B;
          padding: 0.7rem;
          margin-bottom: 1.4rem;
          position: relative;
          transition: box-shadow 0.18s ease;
        }
        .lm-search-sheet:focus-within {
          box-shadow: 7px 7px 0 #E23636, 10px 10px 0 #05070B;
        }
        .lm-input-box {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          border: 2.5px solid #05070B;
          background: #F8FAFC;
          padding: 0.6rem 0.85rem;
          transition: background 0.15s ease, box-shadow 0.15s ease;
        }
        .lm-input-box:focus-within {
          background: #FFFFFF;
          box-shadow: inset 0 0 0 2px #1D4ED8;
        }
        .lm-search-icon {
          color: #05070B;
          flex-shrink: 0;
        }
        .lm-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #05070B;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.96rem;
          font-weight: 700;
        }
        .lm-input::placeholder {
          color: #64748B;
          font-weight: 600;
        }
        .lm-clear {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: none;
          background: #05070B;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        .lm-search-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.42rem;
          padding: 0 1.55rem;
          background: #E23636;
          color: #FFFFFF;
          border: 2.5px solid #05070B;
          box-shadow: 3px 3px 0 #05070B;
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: 1.45rem;
          letter-spacing: 0.08em;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.14s ease, box-shadow 0.14s ease;
        }
        .lm-search-btn::after {
          content: '';
          position: absolute;
          top: -20%;
          left: -60%;
          width: 45%;
          height: 140%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transform: skewX(-20deg);
          transition: left 0.45s ease;
        }
        .lm-search-btn:hover {
          background: #EF4444;
          box-shadow: 5px 5px 0 #05070B;
        }
        .lm-search-btn:hover::after {
          left: 130%;
        }
        .lm-marvel-stripe {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          height: 7px;
          width: 100%;
          border-bottom: 2.5px solid #05070B;
        }
        .lm-result {
          background-color: #FFFBEB;
          background-image: radial-gradient(rgba(5, 7, 11, 0.1) 1.2px, transparent 1.2px);
          background-size: 9px 9px;
          border: 3px solid #05070B;
          box-shadow: 7px 7px 0 #05070B;
          margin-bottom: 1.4rem;
          overflow: hidden;
        }
        .lm-result-body {
          padding: 1.1rem 1.3rem 1.25rem;
        }
        .lm-result-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.45rem;
        }
        .lm-result-stamp {
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          background: #E23636;
          color: #FFFFFF;
          border: 2px solid #05070B;
          box-shadow: 2px 2px 0 #05070B;
          padding: 0.18rem 0.72rem;
          font-family: 'Bebas Neue', 'Orbitron', sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          transform: skewX(-6deg);
        }
        .lm-result-close {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 2px solid #05070B;
          color: #05070B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .lm-result-name {
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: clamp(1.9rem, 3.8vw, 2.55rem);
          letter-spacing: 0.04em;
          color: #05070B;
          line-height: 1;
          margin: 0.18rem 0 0.9rem;
        }
        .lm-result-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
        }
        .lm-result-field {
          background: #FFFFFF;
          border: 2.5px solid #05070B;
          box-shadow: 3px 3px 0 #05070B;
          padding: 0.65rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.22rem;
        }
        .lm-field-label {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #E23636;
        }
        .lm-field-value {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.95rem;
          font-weight: 800;
          color: #05070B;
        }
        .lm-sheet {
          background-color: #FFFFFF;
          background-image: radial-gradient(rgba(11, 23, 51, 0.08) 1.2px, transparent 1.2px);
          background-size: 10px 10px;
          border: 3px solid #05070B;
          box-shadow: 8px 8px 0 #05070B;
          overflow: hidden;
        }
        .lm-sheet-inner {
          padding: 1.2rem 1.35rem 1.4rem;
        }
        .lm-sheet-head {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.25rem;
          padding-bottom: 0.55rem;
          border-bottom: 2.5px solid #05070B;
        }
        .lm-peeking-wrap {
          width: clamp(190px, 46vw, 320px);
          position: relative;
          z-index: 3;
          margin-bottom: calc(-0.55rem - 2px);
          pointer-events: none;
          user-select: none;
        }
        .lm-peeking-heroes {
          width: 100%;
          height: auto;
          display: block;
          transform: translateY(9%);
        }
        .lm-sheet-stamp {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: #0B1733;
          color: #FFDD00;
          border: 2px solid #05070B;
          box-shadow: 3px 3px 0 #E23636;
          padding: 0.24rem 0.9rem;
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: 1.25rem;
          letter-spacing: 0.12em;
          transform: skewX(-6deg);
          line-height: 1;
        }
        .lm-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #FFDD00;
          box-shadow: 0 0 8px #FFDD00;
          animation: lmPulse 1.5s ease-in-out infinite;
        }
        @keyframes lmPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.38);
            opacity: 0.55;
          }
        }
        .lm-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.9rem;
        }
        .lm-lab-btn {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 1.15rem 1.05rem 1.15rem 1.25rem;
          background: #FFFFFF;
          border: 2.5px solid #05070B;
          border-left: 8px solid #E23636;
          box-shadow: 4px 4px 0 #05070B;
          text-align: left;
          cursor: pointer;
          transition: background 0.16s ease, box-shadow 0.16s ease;
        }
        .lm-tile-sheen {
          position: absolute;
          top: -30%;
          left: -70%;
          width: 45%;
          height: 160%;
          background: linear-gradient(90deg, transparent, rgba(255, 221, 0, 0.34), transparent);
          transform: skewX(-22deg);
          transition: left 0.45s ease;
          pointer-events: none;
        }
        .lm-lab-btn:hover .lm-tile-sheen {
          left: 130%;
        }
        .lm-lab-btn:hover {
          background: #FFFBEB;
          box-shadow: 7px 7px 0 #05070B;
        }
        .lm-lab-btn[data-active="true"] {
          background: #FFDD00;
          border-left-color: #05070B;
          box-shadow: 7px 7px 0 #05070B;
        }
        .lm-lab-name {
          position: relative;
          z-index: 1;
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: clamp(1.48rem, 2.3vw, 1.78rem);
          letter-spacing: 0.045em;
          color: #05070B;
          line-height: 1;
        }
        .lm-empty {
          text-align: center;
          padding: 1.75rem 1rem;
        }
        .lm-empty-title {
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: 1.5rem;
          letter-spacing: 0.06em;
          color: #E23636;
          margin-bottom: 0.25rem;
        }
        .lm-empty-sub {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #334155;
          margin: 0;
        }
        @media (max-width: 620px) {
          .lm-search-sheet {
            flex-direction: column;
          }
          .lm-search-btn {
            padding: 0.65rem 1rem;
          }
          .lm-sheet-inner {
            padding: 1rem 0.95rem 1.2rem;
          }
          .lm-peeking-wrap {
            width: clamp(148px, 48vw, 220px);
          }
          .lm-sheet-stamp {
            font-size: 1.05rem;
            padding: 0.2rem 0.7rem;
          }
          .lm-lab-btn {
            padding: 0.95rem 0.95rem 0.95rem 1.05rem;
          }
          .lm-grid,
          .lm-result-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
