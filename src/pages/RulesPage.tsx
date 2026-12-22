import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Cpu,
  Gavel,
  Phone,
  ShieldAlert,
  Trophy,
  Upload,
  Users,
} from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';

interface PosterRule {
  num: string;
  title: string;
  icon: React.ReactNode;
  variant: 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6';
  span?: 'wide' | 'full' | 'normal';
  points: string[];
}

const POSTER_RULES: PosterRule[] = [
  {
    num: '01',
    title: 'THE CLOCK',
    icon: <Clock size={19} strokeWidth={2.4} />,
    variant: 'c1',
    span: 'wide',
    points: [
      '24-hour sprint. Check-in opens Dec 29, 2026 at 9:00 AM; hacking begins at 10:00 AM.',
      'Brainstorming & wireframes allowed beforehand — ZERO pre-written project code.',
      'Late prototype uploads after the deadline will be rejected.',
    ],
  },
  {
    num: '02',
    title: 'THE SQUAD',
    icon: <Users size={19} strokeWidth={2.4} />,
    variant: 'c2',
    span: 'normal',
    points: [
      '2 to 4 builders per squad — open to students from any college; cross-college teams are welcome.',
      'Hosted in-person at VIIT, Duvvada (no remote proxies).',
      'One squad per person — no swapping after registration locks.',
    ],
  },
  {
    num: '03',
    title: 'AGENTIC AI TRACK',
    icon: <Cpu size={19} strokeWidth={2.4} />,
    variant: 'c3',
    span: 'normal',
    points: [
      'Build for Age of Agentic AI: reasoning, planning, or tool-calling workflows.',
      'Open-source, LLM APIs & AI coding tools allowed — you must explain your code.',
      'Plagiarism or copied repos = instant disqualification.',
    ],
  },
  {
    num: '04',
    title: 'UPLOAD PROTOCOL',
    icon: <Upload size={19} strokeWidth={2.4} />,
    variant: 'c4',
    span: 'normal',
    points: [
      'Submit: Working Demo, Public GitHub Repo, and Pitch Deck (max 10 slides).',
      'Commit often throughout the 24 hours — no bulk end dumps.',
      'No changing core ideas after submissions close.',
    ],
  },
  {
    num: '05',
    title: 'JURY & DEMOS',
    icon: <Gavel size={19} strokeWidth={2.4} />,
    variant: 'c5',
    span: 'normal',
    points: [
      '5-minute live demo + 3-minute Q&A with the jury panel.',
      'Scored on Autonomy & Tech, Innovation, Impact, and Presentation.',
      'Keep a backup demo video ready; jury decisions are final.',
    ],
  },
  {
    num: '06',
    title: 'CODE OF CONDUCT',
    icon: <ShieldAlert size={19} strokeWidth={2.4} />,
    variant: 'c6',
    span: 'full',
    points: [
      'Respect everyone — harassment means immediate removal.',
      'Never attack, flood, or scan the campus network or other teams.',
      'Follow VIIT campus rules; organizers have final say on disputes.',
    ],
  },
];

export const RulesPage: React.FC = () => {
  const contacts = EVENT_CONFIG.contacts;

  return (
    <section
      id="rules-view"
      className="section-shell"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.6rem, 3vw, 2.4rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 6rem)',
        position: 'relative',
      }}
    >
      <div
        className="container"
        style={{ position: 'relative', zIndex: 2, maxWidth: '1040px' }}
      >
        {/* Centered RULES Title with Thor Portrait Badge beside it */}
        <header className="rb-header">
          <div className="rb-title-row">
            <motion.div
              className="rb-portrait-wrap"
              initial={{ opacity: 0, rotate: -14, scale: 0.78, x: -16 }}
              animate={{ opacity: 1, rotate: -4, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              whileHover={{ rotate: 2, scale: 1.06 }}
            >
              <div className="rb-portrait-card">
                <img
                  src="/assets/thor-chibi-body.png"
                  alt="Thor"
                  className="rb-portrait-img"
                />
              </div>
              <span className="rb-nameplate">THOR</span>
            </motion.div>

            <motion.h1
              className="rb-comic-title"
              initial={{ opacity: 0, y: -14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              RULES
            </motion.h1>
          </div>
          <motion.p
            className="rb-subtitle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            Every rule at a glance — open to students from any college ready to build for the Age of Agentic AI.
          </motion.p>
        </header>

        {/* Color-Blocked Poster Bento Grid */}
        <div className="rb-bento">
          {POSTER_RULES.map((card, idx) => (
            <motion.article
              key={card.num}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 22,
                delay: 0.08 + idx * 0.06,
              }}
              whileHover={{ y: -5, transition: { duration: 0.18 } }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className={`rb-card rb-${card.variant} ${
                card.span === 'wide'
                  ? 'rb-span-wide'
                  : card.span === 'full'
                  ? 'rb-span-full'
                  : ''
              }`}
            >
              <span className="rb-watermark" aria-hidden="true">
                {card.num}
              </span>

              <div className="rb-card-head">
                <span className="rb-icon-pill" aria-hidden="true">
                  {card.icon}
                </span>
                <span className="rb-num-tag">RULE {card.num}</span>
              </div>

              <h2 className="rb-card-title">{card.title}</h2>

              <ul
                className={`rb-list ${card.span === 'full' ? 'rb-list-3col' : ''}`}
              >
                {card.points.map((pt) => (
                  <li key={pt} className="rb-item">
                    <span className="rb-bullet" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Bottom Vault & HQ Support Poster Bar */}
        <motion.div
          className="rb-vault"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.45 }}
        >
          <div className="rb-vault-left">
            <span className="rb-vault-icon" aria-hidden="true">
              <Trophy size={22} strokeWidth={2.4} />
            </span>
            <div>
              <div className="rb-vault-title">THE VAULT &amp; HQ SUPPORT</div>
              <div className="rb-vault-sub">
                Cash prizes, official swags &amp; sponsor perks — squads must be present at the final demo to claim rewards.
              </div>
            </div>
          </div>

          <div className="rb-contacts">
            {contacts.map((person) => (
              <a
                key={person.id}
                href={person.telHref}
                onClick={() => soundEngine.playUiClick()}
                onMouseEnter={() => soundEngine.playUiHover()}
                className="rb-contact-pill"
              >
                <Phone size={13} strokeWidth={2.5} />
                <span>{person.name.replace(/^Mr\.\s*/i, '')}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .rb-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .rb-title-row {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 0.55rem;
          flex-wrap: wrap;
        }
        .rb-portrait-wrap {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          cursor: default;
        }
        .rb-portrait-card {
          width: 78px;
          height: 78px;
          background-color: #E23636;
          background-image: radial-gradient(rgba(5, 7, 11, 0.18) 1.2px, transparent 1.2px);
          background-size: 8px 8px;
          border: 3px solid #FFFFFF;
          outline: 3px solid #05070B;
          box-shadow: 5px 5px 0 #05070B;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
          padding-top: 4px;
        }
        .rb-portrait-img {
          width: 96%;
          height: 98%;
          object-fit: contain;
          object-position: center bottom;
          display: block;
          user-select: none;
          pointer-events: none;
        }
        .rb-nameplate {
          margin-top: -10px;
          background: #FFDD00;
          color: #05070B;
          border: 2.5px solid #05070B;
          box-shadow: 2px 2px 0 #05070B;
          padding: 0.1rem 0.6rem;
          font-family: 'Bangers', 'Orbitron', system-ui, sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          line-height: 1;
          position: relative;
          z-index: 2;
        }
        .rb-comic-title {
          font-family: 'Bangers', 'Russo One', system-ui, sans-serif;
          font-size: clamp(2.85rem, 5.5vw, 4.1rem);
          line-height: 0.95;
          letter-spacing: 0.055em;
          color: #FFDD00;
          text-shadow: 4px 4px 0 #05070B;
          transform: skewX(-6deg);
          margin: 0;
        }
        .rb-subtitle {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: clamp(0.9rem, 1.5vw, 1.02rem);
          font-weight: 600;
          color: #F8FAFC;
          max-width: 600px;
          margin: 0 auto;
          text-shadow: 0 2px 8px rgba(5, 7, 11, 0.48);
        }
        .rb-bento {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.05rem;
          margin-bottom: 1.35rem;
        }
        .rb-card {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          padding: 1.45rem 1.45rem 1.55rem;
          display: flex;
          flex-direction: column;
          box-shadow: 0 18px 36px rgba(5, 7, 11, 0.42);
          transition: box-shadow 0.2s ease;
        }
        .rb-card:hover {
          box-shadow: 0 24px 46px rgba(5, 7, 11, 0.56);
        }
        .rb-span-wide {
          grid-column: span 2;
        }
        .rb-span-full {
          grid-column: span 3;
        }
        .rb-watermark {
          position: absolute;
          right: 12px;
          top: -18px;
          font-family: 'Bangers', sans-serif;
          font-size: clamp(4.8rem, 7vw, 6.4rem);
          line-height: 1;
          opacity: 0.14;
          pointer-events: none;
          user-select: none;
        }
        .rb-card-head {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          margin-bottom: 0.8rem;
          position: relative;
          z-index: 1;
        }
        .rb-icon-pill {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(4px);
          flex-shrink: 0;
        }
        .rb-num-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          opacity: 0.86;
        }
        .rb-card-title {
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: clamp(1.8rem, 2.8vw, 2.25rem);
          letter-spacing: 0.055em;
          line-height: 1;
          margin: 0 0 0.85rem;
          position: relative;
          z-index: 1;
        }
        .rb-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.58rem;
          position: relative;
          z-index: 1;
        }
        .rb-list-3col {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.65rem 1.4rem;
        }
        .rb-item {
          display: flex;
          align-items: flex-start;
          gap: 0.58rem;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          line-height: 1.48;
        }
        .rb-bullet {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          margin-top: 0.48rem;
          flex-shrink: 0;
          background: currentColor;
          opacity: 0.72;
        }

        /* Marvel Color-Blocked Themes */
        .rb-c1 {
          background: linear-gradient(135deg, #B91C1C 0%, #880016 100%);
          color: #FFFFFF;
          border: 1.5px solid rgba(255, 255, 255, 0.16);
        }
        .rb-c2 {
          background: linear-gradient(145deg, #FFDD00 0%, #FACC15 100%);
          color: #05070B;
          border: 2px solid #05070B;
        }
        .rb-c2 .rb-icon-pill {
          background: rgba(5, 7, 11, 0.12);
        }
        .rb-c3 {
          background: linear-gradient(145deg, #1D4ED8 0%, #1E3A8A 100%);
          color: #FFFFFF;
          border: 1.5px solid rgba(255, 255, 255, 0.16);
        }
        .rb-c4 {
          background: linear-gradient(145deg, #0B1733 0%, #111F42 100%);
          color: #F8FAFC;
          border: 1.5px solid rgba(56, 189, 248, 0.28);
        }
        .rb-c4 .rb-icon-pill,
        .rb-c4 .rb-num-tag {
          color: #38BDF8;
        }
        .rb-c5 {
          background: linear-gradient(145deg, #0F172A 0%, #1E293B 100%);
          color: #F8FAFC;
          border: 1.5px solid rgba(255, 221, 0, 0.38);
        }
        .rb-c5 .rb-icon-pill,
        .rb-c5 .rb-num-tag {
          color: #FFDD00;
        }
        .rb-c6 {
          background: linear-gradient(125deg, #7F1D1D 0%, #991B1B 48%, #450A0A 100%);
          color: #FEF2F2;
          border: 1.5px solid rgba(255, 255, 255, 0.18);
        }

        /* Bottom Vault & HQ Support Banner */
        .rb-vault {
          background: rgba(11, 23, 51, 0.9);
          backdrop-filter: blur(12px);
          border: 1.5px solid rgba(255, 221, 0, 0.42);
          border-radius: 16px;
          padding: 1.25rem 1.45rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          flex-wrap: wrap;
          box-shadow: 0 18px 40px rgba(5, 7, 11, 0.45);
        }
        .rb-vault-left {
          display: flex;
          align-items: center;
          gap: 0.95rem;
          flex: 1 1 220px;
          min-width: 0;
        }
        .rb-vault-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #FFDD00;
          color: #05070B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .rb-vault-title {
          font-family: 'Bebas Neue', 'Russo One', sans-serif;
          font-size: 1.55rem;
          letter-spacing: 0.06em;
          color: #FFDD00;
          line-height: 1.05;
        }
        .rb-vault-sub {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          color: #CBD5E1;
          margin-top: 0.2rem;
        }
        .rb-contacts {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }
        .rb-contact-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.48rem 0.9rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #F8FAFC;
          text-decoration: none;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
        }
        .rb-contact-pill:hover {
          background: #FFDD00;
          border-color: #FFDD00;
          color: #05070B;
        }

        @media (max-width: 900px) {
          .rb-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .rb-span-wide,
          .rb-span-full {
            grid-column: span 2;
          }
        }
        @media (max-width: 620px) {
          .rb-title-row {
            gap: 0.7rem;
            flex-wrap: nowrap;
          }
          .rb-portrait-card {
            width: 64px;
            height: 64px;
          }
          .rb-nameplate {
            font-size: 0.76rem;
            padding: 0.08rem 0.5rem;
          }
          .rb-bento,
          .rb-list-3col {
            grid-template-columns: 1fr;
          }
          .rb-span-wide,
          .rb-span-full {
            grid-column: span 1;
          }
          .rb-card {
            padding: 1.25rem 1.15rem;
          }
          .rb-vault {
            padding: 1.1rem 1.1rem;
          }
        }
      `}</style>
    </section>
  );
};
