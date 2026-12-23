import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  MessageSquare,
  MessageSquarePlus,
  Send,
  ShieldAlert,
} from 'lucide-react';
import {
  QUERY_CATEGORIES,
  QUERY_PRIORITIES,
  createTeamQuery,
  type QueryCategory,
  type QueryPriority,
  type QueryStatus,
  type TeamQueryRecord,
  type TeamRecord,
} from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_BLUE,
  TEAM_ACCENT_GREEN,
  TEAM_ACCENT_RED,
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
  pageHeadingStyle,
  pageSubtitleStyle,
  solidCardStyle,
  solidInnerBoxStyle,
  solidInputStyle,
} from './teamStyles';

interface TeamQueryPageProps {
  team: TeamRecord;
  queries: TeamQueryRecord[];
}

const PRIORITY_COLORS: Record<QueryPriority, { bg: string; border: string; text: string }> = {
  Normal: { bg: '#0B253A', border: TEAM_ACCENT_BLUE, text: '#BAE6FD' },
  High: { bg: '#2C220B', border: TEAM_ACCENT_YELLOW, text: '#FDE047' },
  Urgent: { bg: '#2B1018', border: TEAM_ACCENT_RED, text: '#FCA5A5' },
};

const STATUS_COLORS: Record<QueryStatus, { bg: string; border: string; text: string }> = {
  Open: { bg: '#2C220B', border: TEAM_ACCENT_YELLOW, text: '#FDE047' },
  'In Progress': { bg: '#0B253A', border: TEAM_ACCENT_BLUE, text: '#BAE6FD' },
  Resolved: { bg: '#0C2D22', border: TEAM_ACCENT_GREEN, text: '#86EFAC' },
};

export const TeamQueryPage: React.FC<TeamQueryPageProps> = ({ team, queries }) => {
  const [category, setCategory] = useState<QueryCategory>('Technical');
  const [priority, setPriority] = useState<QueryPriority>('Normal');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const teamQueries = useMemo(
    () => queries.filter((q) => q.teamCode === team.teamCode),
    [queries, team.teamCode]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playUiClick();
    const res = createTeamQuery(team.teamCode, category, priority, message);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    setMessage('');
    setPriority('Normal');
    setFeedback({
      type: 'ok',
      text: 'Query dispatched to coordinators. Track updates and replies in your history.',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <style>{`
        .team-query-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 1.35rem;
          align-items: start;
        }
        .team-query-input:focus {
          border-color: ${TEAM_ACCENT_YELLOW} !important;
        }
        .team-history-card {
          transition: border-color 0.18s ease;
        }
        .team-history-card:hover {
          border-color: #3B5EA6 !important;
        }
        @media (max-width: 900px) {
          .team-query-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div>
        <h1 style={pageHeadingStyle}>Raise Query</h1>
        <p style={pageSubtitleStyle}>
          Need technical support, Wi-Fi/power assistance, a mentor check-in, or rules clarification? Send a request directly to the hackathon command desk.
        </p>
      </div>

      <div className="team-query-grid">
        {/* Left: Raise Query Form Card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          style={solidCardStyle}
        >
          <div style={{ height: '4px', width: '100%', backgroundColor: TEAM_ACCENT_YELLOW }} />

          <div style={{ padding: '1.35rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                marginBottom: '1.1rem',
              }}
            >
              <MessageSquarePlus size={19} color={TEAM_ACCENT_YELLOW} />
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textShadow: 'none',
                }}
              >
                New Support Ticket
              </h2>
            </div>

            {feedback && (
              <div
                role={feedback.type === 'err' ? 'alert' : 'status'}
                style={{
                  marginBottom: '1rem',
                  padding: '0.72rem 0.9rem',
                  borderRadius: '9px',
                  backgroundColor: feedback.type === 'ok' ? '#0C2D22' : '#2B1018',
                  border: `1px solid ${
                    feedback.type === 'ok' ? TEAM_ACCENT_GREEN : TEAM_ACCENT_RED
                  }`,
                  color: feedback.type === 'ok' ? '#BBF7D0' : '#FECACA',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.48rem',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                {feedback.type === 'ok' ? (
                  <CheckCircle2 size={15} color={TEAM_ACCENT_GREEN} />
                ) : (
                  <ShieldAlert size={15} color={TEAM_ACCENT_RED} />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              {/* Category Select */}
              <div>
                <label
                  htmlFor="query-category"
                  style={{
                    display: 'block',
                    marginBottom: '0.4rem',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#E2E8F0',
                  }}
                >
                  Category
                </label>
                <select
                  id="query-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as QueryCategory)}
                  className="team-query-input"
                  style={solidInputStyle}
                >
                  {QUERY_CATEGORIES.map((cat) => (
                    <option
                      key={cat}
                      value={cat}
                      style={{ backgroundColor: TEAM_INNER_BG, color: '#FFFFFF' }}
                    >
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Priority Selector */}
              <div>
                <span
                  style={{
                    display: 'block',
                    marginBottom: '0.42rem',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#E2E8F0',
                  }}
                >
                  Priority
                </span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  {QUERY_PRIORITIES.map((prio) => {
                    const selected = priority === prio;
                    const theme = PRIORITY_COLORS[prio];
                    return (
                      <button
                        key={prio}
                        type="button"
                        onClick={() => {
                          soundEngine.playUiClick();
                          setPriority(prio);
                        }}
                        style={{
                          padding: '0.55rem 0.65rem',
                          borderRadius: '8px',
                          border: `1px solid ${selected ? theme.border : TEAM_CARD_BORDER}`,
                          backgroundColor: selected ? theme.bg : TEAM_INNER_BG,
                          color: selected ? theme.text : '#94A3B8',
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                        }}
                      >
                        {prio}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.4rem',
                  }}
                >
                  <label
                    htmlFor="query-message"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#E2E8F0',
                    }}
                  >
                    Message
                  </label>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.72rem',
                      color: '#94A3B8',
                    }}
                  >
                    {message.trim().length}/500
                  </span>
                </div>
                <textarea
                  id="query-message"
                  rows={5}
                  maxLength={500}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder={`Describe your issue (Team ${team.teamCode}, ${team.desk})...`}
                  className="team-query-input"
                  style={{
                    ...solidInputStyle,
                    resize: 'vertical',
                    minHeight: '120px',
                  }}
                />
              </div>

              <button
                type="submit"
                onMouseEnter={() => soundEngine.playUiHover()}
                style={{
                  height: '45px',
                  width: '100%',
                  borderRadius: '9px',
                  border: `1px solid ${TEAM_ACCENT_YELLOW}`,
                  backgroundColor: TEAM_ACCENT_YELLOW,
                  color: '#09132B',
                  fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.48rem',
                  cursor: 'pointer',
                }}
              >
                <Send size={15} />
                <span>Submit Query</span>
              </button>
            </form>
          </div>
        </motion.section>

        {/* Right: Query History & Admin Replies */}
        <section aria-label="Query History" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '1.05rem',
                fontWeight: 800,
                color: '#FFFFFF',
                textShadow: 'none',
              }}
            >
              Query History ({teamQueries.length})
            </h2>
          </div>

          {teamQueries.length === 0 ? (
            <div style={{ ...solidCardStyle, padding: '2rem', textAlign: 'center', color: '#CBD5E1' }}>
              No queries submitted by {team.teamCode} yet.
            </div>
          ) : (
            teamQueries.map((q, idx) => {
              const prioTheme = PRIORITY_COLORS[q.priority];
              const statTheme = STATUS_COLORS[q.status];
              return (
                <motion.article
                  key={q.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="team-history-card"
                  style={solidCardStyle}
                >
                  <div
                    style={{
                      height: '4px',
                      width: '100%',
                      backgroundColor: statTheme.border,
                    }}
                  />
                  <div
                    style={{
                      padding: '1.15rem 1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.8rem',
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
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        <span
                          style={{
                            padding: '0.2rem 0.58rem',
                            borderRadius: '6px',
                            backgroundColor: TEAM_INNER_BG,
                            border: `1px solid ${TEAM_CARD_BORDER}`,
                            color: TEAM_ACCENT_BLUE,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.7rem',
                            fontWeight: 700,
                          }}
                        >
                          {q.category}
                        </span>
                        <span
                          style={{
                            padding: '0.2rem 0.58rem',
                            borderRadius: '6px',
                            backgroundColor: prioTheme.bg,
                            border: `1px solid ${prioTheme.border}`,
                            color: prioTheme.text,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.7rem',
                            fontWeight: 700,
                          }}
                        >
                          {q.priority}
                        </span>
                      </div>

                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.68rem',
                            color: '#94A3B8',
                          }}
                        >
                          <Clock size={11} />
                          <span>{q.createdAt}</span>
                        </span>
                        <span
                          style={{
                            padding: '0.2rem 0.6rem',
                            borderRadius: '6px',
                            backgroundColor: statTheme.bg,
                            border: `1px solid ${statTheme.border}`,
                            color: statTheme.text,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.7rem',
                            fontWeight: 800,
                          }}
                        >
                          {q.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#F8FAFC',
                        lineHeight: 1.5,
                        textShadow: 'none',
                      }}
                    >
                      {q.message}
                    </p>

                    <div
                      style={{
                        ...solidInnerBoxStyle,
                        padding: '0.78rem 0.92rem',
                        borderLeft: `4px solid ${
                          q.adminReply ? TEAM_ACCENT_GREEN : TEAM_CARD_BORDER
                        }`,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: q.adminReply ? '#86EFAC' : '#94A3B8',
                          marginBottom: '0.3rem',
                        }}
                      >
                        <MessageSquare size={12} />
                        <span>ADMIN REPLY</span>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                          fontSize: '0.84rem',
                          color: q.adminReply ? '#E2E8F0' : '#94A3B8',
                          lineHeight: 1.48,
                          textShadow: 'none',
                        }}
                      >
                        {q.adminReply ?? 'Awaiting coordinator response.'}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
};
