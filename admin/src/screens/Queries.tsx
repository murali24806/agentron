import { useMemo, useState } from 'react';
import { replyToQuery } from '../lib/data';
import { QUERY_STATUSES, type QueryDoc, type QueryStatus } from '../lib/types';
import { formatStamp } from '../lib/util';
import { ErrorNote, Loading, useAction } from '../components/ui';

const PRIORITY_RANK = { Urgent: 0, High: 1, Normal: 2 } as const;
const PRIORITY_TONE = { Urgent: 'bad', High: 'warn', Normal: '' } as const;
const STATUS_TONE = { Open: 'bad', 'In Progress': 'warn', Resolved: 'ok' } as const;

export function Queries({ queries, loading, error }: { queries: QueryDoc[]; loading: boolean; error: string | null }) {
  const [show, setShow] = useState<'open' | 'resolved'>('open');
  const list = useMemo(() => {
    const base = queries.filter((q) => (show === 'open' ? q.status !== 'Resolved' : q.status === 'Resolved'));
    return show === 'open' ? [...base].sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) : base;
  }, [queries, show]);
  const openCount = queries.filter((q) => q.status !== 'Resolved').length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Queries</h1>
          <p className="sub">Help requests from team leads. Urgent ones float to the top. Replies show on the team's dashboard.</p>
        </div>
        <div className="row">
          <button type="button" className={`btn sm${show === 'open' ? ' primary' : ''}`} onClick={() => setShow('open')}>
            Open · {openCount}
          </button>
          <button type="button" className={`btn sm${show === 'resolved' ? ' primary' : ''}`} onClick={() => setShow('resolved')}>
            Resolved · {queries.length - openCount}
          </button>
        </div>
      </div>
      <ErrorNote error={error} />
      {loading ? (
        <Loading />
      ) : list.length === 0 ? (
        <div className="empty">{show === 'open' ? 'No open queries. Nice.' : 'Nothing resolved yet.'}</div>
      ) : (
        <div className="stack">
          {list.map((q) => (
            <QueryCard key={q.id} q={q} />
          ))}
        </div>
      )}
    </>
  );
}

function QueryCard({ q }: { q: QueryDoc }) {
  const [reply, setReply] = useState(q.adminReply ?? '');
  const { run, busy } = useAction();
  const save = (status: QueryStatus) => run(() => replyToQuery(q.id, reply.trim() || null, status), `Marked ${status.toLowerCase()}`);

  return (
    <section className="card">
      <div className="spread">
        <div className="row" style={{ gap: 6 }}>
          <span className={`pill ${STATUS_TONE[q.status]}`}>{q.status}</span>
          <span className={`pill ${PRIORITY_TONE[q.priority]}`}>{q.priority}</span>
          <span className="pill info">{q.category}</span>
        </div>
        <span className="muted mono">{formatStamp(q.createdAt)}</span>
      </div>
      <h3 style={{ marginTop: 10 }}>
        <span className="mono">{q.teamCode}</span> · {q.teamName} <span className="muted">({q.leadName})</span>
      </h3>
      <p style={{ margin: '6px 0 12px', whiteSpace: 'pre-wrap' }}>{q.message}</p>
      <label className="field">
        <span>Reply to the team</span>
        <textarea className="input" maxLength={600} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Optional for In progress; shown on their dashboard" />
      </label>
      <div className="row" style={{ marginTop: 10 }}>
        {QUERY_STATUSES.filter((s) => s !== 'Open').map((s) => (
          <button key={s} type="button" className={`btn sm${s === 'Resolved' ? ' primary' : ''}`} disabled={busy} onClick={() => save(s)}>
            {s === 'Resolved' ? 'Send & resolve' : 'Mark in progress'}
          </button>
        ))}
        {q.status !== 'Open' && (
          <button type="button" className="btn sm ghost" disabled={busy} onClick={() => save('Open')}>
            Reopen
          </button>
        )}
      </div>
    </section>
  );
}
