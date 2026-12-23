import React, { useMemo, useState } from 'react';
import { Pin } from 'lucide-react';
import type { StoreAnnouncement } from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';

interface TeamAnnouncementsPageProps {
  announcements: StoreAnnouncement[];
}

const FILTER_OPTIONS = ['All', 'Theme', 'Check-In', 'Evaluation', 'Submission', 'Admin Dispatch'] as const;

const FILTER_LABELS: Record<(typeof FILTER_OPTIONS)[number], string> = {
  All: 'All',
  Theme: 'Theme',
  'Check-In': 'Check-in',
  Evaluation: 'Evaluation',
  Submission: 'Submission',
  'Admin Dispatch': 'Organisers',
};

export const TeamAnnouncementsPage: React.FC<TeamAnnouncementsPageProps> = ({ announcements }) => {
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]>('All');

  const visibleAnnouncements = useMemo(() => {
    const published = announcements.filter((a) => a.published !== false);
    const filtered = filter === 'All' ? published : published.filter((a) => a.category === filter);
    return [...filtered].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [announcements, filter]);

  return (
    <div className="tp-page">
      <style>{`
        .ta-item { padding: 20px 24px; display: flex; flex-direction: column; gap: 6px; }
        .ta-item + .ta-item { border-top: 1px solid var(--tp-line); }
        .ta-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
        @media (max-width: 640px) { .ta-item { padding: 16px; } }
      `}</style>

      <div className="tp-page-head">
        <div>
          <h1 className="tp-title">Announcements</h1>
          <p className="tp-sub">Everything the organisers post. Pinned posts stay on top.</p>
        </div>
        <div className="tp-seg" role="group" aria-label="Filter by category">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={filter === opt}
              onClick={() => {
                soundEngine.playUiClick();
                setFilter(opt);
              }}
            >
              {FILTER_LABELS[opt]}
            </button>
          ))}
        </div>
      </div>

      <div className="tp-card tp-rise">
        {visibleAnnouncements.length === 0 ? (
          <div className="tp-empty">Nothing in this category yet.</div>
        ) : (
          visibleAnnouncements.map((item) => (
            <article key={item.id} className="ta-item">
              <div className="ta-top">
                <span className="tp-label">{FILTER_LABELS[item.category] ?? item.category}</span>
                {item.pinned && (
                  <span className="tp-pill is-accent">
                    <Pin size={12} />
                    Pinned
                  </span>
                )}
                <span className="tp-meta" style={{ marginLeft: 'auto' }}>
                  {item.publishedAt}
                </span>
              </div>
              <h2 className="tp-h2">{item.title}</h2>
              <p className="tp-muted" style={{ maxWidth: '44rem' }}>
                {item.summary}
              </p>
              {item.meta && (
                <p className="tp-meta" style={{ marginTop: 4 }}>
                  {item.meta}
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
};
