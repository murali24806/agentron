import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Pin } from 'lucide-react';
import type { StoreAnnouncement } from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  pageHeadingStyle,
  pageSubtitleStyle,
  solidCardStyle,
} from './teamStyles';

interface TeamAnnouncementsPageProps {
  announcements: StoreAnnouncement[];
}

const FILTER_OPTIONS = ['All', 'Theme', 'Check-In', 'Evaluation', 'Submission', 'Admin Dispatch'] as const;

export const TeamAnnouncementsPage: React.FC<TeamAnnouncementsPageProps> = ({
  announcements,
}) => {
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]>('All');

  const visibleAnnouncements = useMemo(() => {
    const published = announcements.filter((a) => a.published !== false);
    const filtered =
      filter === 'All' ? published : published.filter((a) => a.category === filter);
    return [...filtered].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [announcements, filter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <style>{`
        .team-announcements-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.15rem;
        }
        .team-ann-card {
          transition: border-color 0.18s ease, transform 0.18s ease;
        }
        .team-ann-card:hover {
          border-color: #3B5EA6 !important;
          transform: translateY(-2px);
        }
        @media (max-width: 760px) {
          .team-announcements-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <h1 style={pageHeadingStyle}>Announcements</h1>
          <p style={pageSubtitleStyle}>
            Official briefings covering Theme, Check-In, Idea Evaluation, Final Submission, and live Admin Dispatches.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setFilter(opt);
                }}
                style={{
                  padding: '0.4rem 0.78rem',
                  borderRadius: '8px',
                  border: `1px solid ${active ? TEAM_ACCENT_YELLOW : TEAM_CARD_BORDER}`,
                  backgroundColor: active ? TEAM_ACCENT_YELLOW : TEAM_INNER_BG,
                  color: active ? '#09132B' : '#CBD5E1',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {visibleAnnouncements.length === 0 ? (
        <div style={{ ...solidCardStyle, padding: '2rem', textAlign: 'center', color: '#CBD5E1' }}>
          No announcements in this category yet.
        </div>
      ) : (
        <div className="team-announcements-grid">
          {visibleAnnouncements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="team-ann-card"
              style={solidCardStyle}
            >
              <div style={{ height: '4px', width: '100%', backgroundColor: item.accent }} />

              <div
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.24rem 0.62rem',
                      borderRadius: '6px',
                      backgroundColor: TEAM_INNER_BG,
                      border: `1px solid ${TEAM_CARD_BORDER}`,
                      color: item.accent,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                    }}
                  >
                    <Bell size={12} />
                    <span>{item.tag}</span>
                  </span>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    {item.pinned && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.22rem',
                          padding: '0.18rem 0.5rem',
                          borderRadius: '6px',
                          backgroundColor: '#2C220B',
                          border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                          color: TEAM_ACCENT_YELLOW,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.64rem',
                          fontWeight: 700,
                        }}
                      >
                        <Pin size={10} />
                        <span>PINNED</span>
                      </span>
                    )}
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.7rem',
                        color: '#94A3B8',
                      }}
                    >
                      {item.publishedAt}
                    </span>
                  </div>
                </div>

                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '1.12rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    textShadow: 'none',
                  }}
                >
                  {item.title}
                </h2>

                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.88rem',
                    color: '#CBD5E1',
                    lineHeight: 1.58,
                    textShadow: 'none',
                    flex: '1 1 auto',
                  }}
                >
                  {item.summary}
                </p>

                <div
                  style={{
                    paddingTop: '0.65rem',
                    borderTop: `1px solid ${TEAM_CARD_BORDER}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: item.accent,
                    }}
                  >
                    {item.meta}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: '#94A3B8',
                    }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
};
