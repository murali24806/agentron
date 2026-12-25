import { useState } from 'react';
import { saveAnnouncements } from '../lib/data';
import { ANNOUNCEMENT_CATEGORIES, type Announcement, type BoardDoc } from '../lib/types';
import { useAction } from '../components/ui';

const ACCENTS = ['#FACC15', '#38BDF8', '#22C55E', '#EF4444', '#A855F7'];

const STAMP = new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

function blank(): Announcement {
  return { id: '', tag: '', title: '', summary: '', meta: '', category: 'Admin Dispatch', publishedAt: '', published: true, pinned: false, accent: ACCENTS[0] };
}

export function Announcements({ board }: { board: BoardDoc | null }) {
  const { run, busy } = useAction();
  const [draft, setDraft] = useState<Announcement>(blank);
  const list = board?.announcements ?? [];

  if (!board) return <div className="empty">Create the live board in Setup first.</div>;

  const editing = Boolean(draft.id);
  const set = <K extends keyof Announcement>(k: K, v: Announcement[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const submit = async () => {
    if (!draft.title.trim() || !draft.summary.trim()) {
      return run(async () => Promise.reject(new Error('Title and message are required.')));
    }
    const clean: Announcement = {
      ...draft,
      tag: (draft.tag.trim() || draft.category).toUpperCase(),
      title: draft.title.trim(),
      summary: draft.summary.trim(),
      meta: draft.meta.trim().toUpperCase(),
    };
    const next = editing
      ? list.map((a) => (a.id === clean.id ? clean : a))
      : [{ ...clean, id: `ann-${Date.now().toString(36)}`, publishedAt: STAMP.format(new Date()).replace(',', ' ·') }, ...list];
    const ok = await run(() => saveAnnouncements(next), editing ? 'Announcement updated' : 'Announcement posted');
    if (ok) setDraft(blank());
  };

  const patch = (id: string, change: Partial<Announcement>, msg: string) =>
    run(() => saveAnnouncements(list.map((a) => (a.id === id ? { ...a, ...change } : a))), msg);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Announcements</h1>
          <p className="sub">Posts appear on every team's dashboard within seconds. Pinned posts stay on top.</p>
        </div>
      </div>
      <div className="split">
        <section className="card">
          <h2>Posted · {list.length}</h2>
          {list.length === 0 ? (
            <div className="empty">Nothing posted yet.</div>
          ) : (
            list.map((a) => (
              <div key={a.id} className="switch" style={{ alignItems: 'flex-start' }}>
                <div style={{ borderLeft: `4px solid ${a.accent}`, paddingLeft: 12 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span className="label">{a.tag}</span>
                    {a.pinned && <span className="pill info">Pinned</span>}
                    {!a.published && <span className="pill warn">Hidden</span>}
                  </div>
                  <h3 style={{ marginTop: 4 }}>{a.title}</h3>
                  <div className="muted" style={{ fontSize: 14 }}>{a.summary}</div>
                  <div className="mono muted" style={{ marginTop: 4 }}>{a.publishedAt} · {a.category}</div>
                </div>
                <div className="row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 6 }}>
                  <button className="btn sm" type="button" onClick={() => setDraft(a)}>Edit</button>
                  <button className="btn sm" type="button" disabled={busy} onClick={() => patch(a.id, { pinned: !a.pinned }, a.pinned ? 'Unpinned' : 'Pinned')}>
                    {a.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button className="btn sm" type="button" disabled={busy} onClick={() => patch(a.id, { published: !a.published }, a.published ? 'Hidden from teams' : 'Visible to teams')}>
                    {a.published ? 'Hide' : 'Show'}
                  </button>
                  <button
                    className="btn sm danger"
                    type="button"
                    disabled={busy}
                    onClick={() => window.confirm(`Delete “${a.title}”?`) && run(() => saveAnnouncements(list.filter((x) => x.id !== a.id)), 'Deleted')}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="card panel-sticky">
          <h2>{editing ? 'Edit post' : 'New post'}</h2>
          <div className="stack">
            <label className="field">
              <span>Title</span>
              <input className="input" maxLength={90} value={draft.title} onChange={(e) => set('title', e.target.value)} />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea className="input" maxLength={600} value={draft.summary} onChange={(e) => set('summary', e.target.value)} />
            </label>
            <div className="grid g2" style={{ gap: 10 }}>
              <label className="field">
                <span>Category</span>
                <select className="input" value={draft.category} onChange={(e) => set('category', e.target.value as Announcement['category'])}>
                  {ANNOUNCEMENT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c === 'Admin Dispatch' ? 'Organisers' : c}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Tag (optional)</span>
                <input className="input" maxLength={30} value={draft.tag} onChange={(e) => set('tag', e.target.value)} placeholder="e.g. WI-FI" />
              </label>
            </div>
            <label className="field">
              <span>Detail line (optional)</span>
              <input className="input" maxLength={80} value={draft.meta} onChange={(e) => set('meta', e.target.value)} placeholder="e.g. DEC 29 · 6:00 PM · LAB BLOCK" />
            </label>
            <div className="field">
              <span>Colour</span>
              <div className="row">
                {ACCENTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Colour ${c}`}
                    aria-pressed={draft.accent === c}
                    onClick={() => set('accent', c)}
                    style={{ width: 28, height: 28, borderRadius: 6, background: c, border: draft.accent === c ? '3px solid #fff' : '2px solid #000', cursor: 'pointer' }}
                  />
                ))}
              </div>
            </div>
            <label className="row" style={{ gap: 8 }}>
              <input type="checkbox" checked={Boolean(draft.pinned)} onChange={(e) => set('pinned', e.target.checked)} /> Pin to top
            </label>
            <div className="row">
              <button className="btn primary" type="button" disabled={busy} onClick={submit}>
                {editing ? 'Save changes' : 'Post to all teams'}
              </button>
              {editing && (
                <button className="btn ghost" type="button" onClick={() => setDraft(blank())}>Cancel</button>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
