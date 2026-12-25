import React, { useMemo, useState } from 'react';
import { CheckCircle2, Send, ShieldAlert } from 'lucide-react';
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

interface TeamQueryPageProps {
  team: TeamRecord;
  queries: TeamQueryRecord[];
}

const STATUS_TONE: Record<QueryStatus, string> = {
  Open: 'is-accent',
  'In Progress': '',
  Resolved: 'is-positive',
};

export const TeamQueryPage: React.FC<TeamQueryPageProps> = ({ team, queries }) => {
  const [category, setCategory] = useState<QueryCategory>('Technical');
  const [customTopic, setCustomTopic] = useState('');
  const [priority, setPriority] = useState<QueryPriority>('Normal');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const teamQueries = useMemo(
    () => queries.filter((q) => q.teamCode === team.teamCode),
    [queries, team.teamCode]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    soundEngine.playUiClick();
    const trimmedMessage = message.trim();
    const trimmedTopic = customTopic.trim();
    const payload =
      category === 'Others' && trimmedTopic && trimmedMessage
        ? `[${trimmedTopic}] ${trimmedMessage}`.slice(0, 500)
        : message;
    setSending(true);
    const res = await createTeamQuery(team.teamCode, category, priority, payload);
    setSending(false);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    setMessage('');
    setCustomTopic('');
    setPriority('Normal');
    setFeedback({
      type: 'ok',
      text: res.queued ? 'Saved on this device. It will reach the organisers as soon as you are back online.' : 'Sent to the coordinators. Replies show up on the right.',
    });
  };

  return (
    <div className="tp-page">
      <style>{`
        .tq-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 24px; align-items: start; }
        .tq-item { padding: 18px 24px; display: flex; flex-direction: column; gap: 8px; }
        .tq-item + .tq-item { border-top: 1px solid var(--tp-line); }
        .tq-reply { padding: 10px 12px; }
        @media (max-width: 900px) { .tq-grid { grid-template-columns: 1fr; } }
        @media (max-width: 640px) { .tq-item { padding: 16px; } }
      `}</style>

      <div>
        <h1 className="tp-title">Raise a query</h1>
        <p className="tp-sub">
          Tech trouble, Wi-Fi or power, a mentor, or a rules question. It goes straight to the coordinators' desk.
        </p>
      </div>

      <div className="tq-grid">
        <section className="tp-card tp-pad tp-rise" aria-labelledby="tq-new">
          <h2 id="tq-new" className="tp-h2" style={{ marginBottom: 16 }}>
            New query
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {feedback && (
              <div
                role={feedback.type === 'err' ? 'alert' : 'status'}
                className={`tp-notice ${feedback.type === 'ok' ? 'is-positive' : 'is-negative'}`}
              >
                {feedback.type === 'ok' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="tp-field">
              <label htmlFor="query-category">Category</label>
              <select
                id="query-category"
                className="tp-input"
                value={category}
                onChange={(e) => {
                  const next = e.target.value as QueryCategory;
                  setCategory(next);
                  if (next !== 'Others') setCustomTopic('');
                }}
              >
                {QUERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {category === 'Others' && (
              <div className="tp-field">
                <div className="tp-field-row">
                  <label htmlFor="query-custom-topic">Specify topic (optional)</label>
                  <span className="tp-meta">{customTopic.trim().length}/60</span>
                </div>
                <input
                  id="query-custom-topic"
                  type="text"
                  className="tp-input"
                  maxLength={60}
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="e.g. Hardware extension, Swags, Certificates"
                />
              </div>
            )}

            <div className="tp-field">
              <span className="tp-field-label" id="query-priority-label">
                Priority
              </span>
              <div className="tp-seg" role="group" aria-labelledby="query-priority-label" style={{ alignSelf: 'flex-start' }}>
                {QUERY_PRIORITIES.map((prio) => (
                  <button
                    key={prio}
                    type="button"
                    aria-pressed={priority === prio}
                    onClick={() => {
                      soundEngine.playUiClick();
                      setPriority(prio);
                    }}
                  >
                    {prio}
                  </button>
                ))}
              </div>
            </div>

            <div className="tp-field">
              <div className="tp-field-row">
                <label htmlFor="query-message">Message</label>
                <span className="tp-meta">{message.trim().length}/500</span>
              </div>
              <textarea
                id="query-message"
                className="tp-input"
                rows={5}
                maxLength={500}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder={`What do you need? We'll find you at ${team.desk}.`}
              />
            </div>

            <div>
              <button type="submit" className="tp-btn is-primary" disabled={sending}>
                <Send size={14} />
                <span>{sending ? 'Sending…' : 'Send query'}</span>
              </button>
            </div>
          </form>
        </section>

        <section className="tp-section" aria-labelledby="tq-history">
          <h2 id="tq-history" className="tp-h2">
            Your queries <span className="tp-meta">{teamQueries.length}</span>
          </h2>
          <div className="tp-card">
            {teamQueries.length === 0 ? (
              <div className="tp-empty">No queries yet.</div>
            ) : (
              teamQueries.map((q) => (
                <article key={q.id} className="tq-item">
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 12px' }}>
                    <span className="tp-label">{q.category}</span>
                    {q.priority !== 'Normal' && (
                      <span className={`tp-pill ${q.priority === 'Urgent' ? 'is-negative' : ''}`}>{q.priority}</span>
                    )}
                    <span className="tp-meta" style={{ marginLeft: 'auto' }}>
                      {q.createdAt}
                    </span>
                    <span className={`tp-pill ${STATUS_TONE[q.status]}`}>{q.status}</span>
                  </div>
                  <p className="tp-value" style={{ fontWeight: 400 }}>
                    {q.message}
                  </p>
                  <div className="tp-inset tq-reply">
                    <div className="tp-label" style={{ marginBottom: 2 }}>
                      Coordinator reply
                    </div>
                    <p className="tp-muted" style={{ color: q.adminReply ? 'var(--tp-text)' : undefined }}>
                      {q.adminReply ?? 'No reply yet.'}
                    </p>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
