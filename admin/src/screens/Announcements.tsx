import { useState } from 'react';
import { saveAnnouncements } from '../lib/data';
import { ANNOUNCEMENT_CATEGORIES, DEFAULT_HOME_ANNOUNCEMENTS, type Announcement, type BoardDoc } from '../lib/types';
import { useAction } from '../components/ui';

const ACCENTS = ['#FACC15', '#38BDF8', '#22C55E', '#EF4444', '#A855F7'];

const STAMP = new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

function blank(): Announcement {
  return {
    id: '',
    tag: '',
    title: '',
    summary: '',
    meta: '',
    category: 'Admin Dispatch',
    publishedAt: '',
    published: true,
    pinned: false,
    showOnHome: false,
    showRegister: false,
    accent: ACCENTS[0],
  };
}

export function Announcements({ board }: { board: BoardDoc | null }) {
  const { run, busy } = useAction();
  const [draft, setDraft] = useState<Announcement>(blank);
  const list = board?.announcements ?? [];

  if (!board) return <div className="empty">Create the live board in Setup first.</div>;

  const editing = Boolean(draft.id);
  const hasHomePosts = list.some((a) => a.showOnHome);
  const set = <K extends keyof Announcement>(k: K, v: Announcement[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const loadDefaults = () => {
    const existingIds = new Set(list.map((a) => a.id));
    const missing = DEFAULT_HOME_ANNOUNCEMENTS.filter((d) => !existingIds.has(d.id));
    const next = missing.length > 0 ? [...list, ...missing] : list;
    return run(() => saveAnnouncements(next), 'Home Page Thor dispatches loaded — click Edit on any post to customize');
  };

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
          <p className="sub">
            Posts appear on every team's dashboard within seconds. Enable <strong>Show on Home Page</strong> to update the
            Thor Announcements block on the public home page too.
          </p>
        </div>
        {!hasHomePosts && (
          <button className="btn primary" type="button" disabled={busy} onClick={loadDefaults}>
            Load default Home Page posts
          </button>
        )}
      </div>
      <div className="split">
        <section className="card">
          <h2>Posted · {list.length}</h2>
          {list.length === 0 ? (
            <div className="empty">Nothing posted yet. Click “Load default Home Page posts” above or write a new post on the right.</div>
          ) : (
            list.map((a) => (
              <div key={a.id} className="switch" style={{ alignItems: 'flex-start' }}>
                <div style={{ borderLeft: `4px solid ${a.accent}`, paddingLeft: 12 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span className="label">{a.tag}</span>
                    {a.showOnHome && <span className="pill ok">Home Page</span>}
                    {a.pinned && <span className="pill info">Pinned</span>}
                    {!a.published && <span className="pill warn">Hidden</span>}
                  </div>
                  <h3 style={{ marginTop: 4 }}>{a.title}</h3>
                  <div className="muted" style={{ fontSize: 14 }}>{a.summary}</div>
                  {a.meta && <div className="mono muted" style={{ marginTop: 4 }}>{a.meta}</div>}
                  <div className="mono muted" style={{ marginTop: 2 }}>{a.publishedAt} · {a.category}</div>
                </div>
                <div className="row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 6 }}>
                  <button className="btn sm" type="button" onClick={() => setDraft({ showOnHome: false, showRegister: false, ...a })}>Edit</button>
                  <button
                    className="btn sm"
                    type="button"
                    disabled={busy}
                    onClick={() => patch(a.id, { showOnHome: !a.showOnHome }, a.showOnHome ? 'Removed from Home Page' : 'Added to Home Page')}
                  >
                    {a.showOnHome ? 'Remove Home' : 'Add Home'}
                  </button>
                  <button className="btn sm" type="button" disabled={busy} onClick={() => patch(a.id, { pinned: !a.pinned }, a.pinned ? 'Unpinned' : 'Pinned')}>
                    {a.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button className="btn sm" type="button" disabled={busy} onClick={() => patch(a.id, { published: !a.published }, a.published ? 'Hidden' : 'Visible')}>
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
                <span>Tag (badge, e.g. LIVE DISPATCH // 01)</span>
                <input className="input" maxLength={40} value={draft.tag} onChange={(e) => set('tag', e.target.value)} placeholder="e.g. LIVE DISPATCH // 01" />
              </label>
            </div>
            <label className="field">
              <span>Detail / Yellow badge (optional)</span>
              <input className="input" maxLength={80} value={draft.meta} onChange={(e) => set('meta', e.target.value)} placeholder="e.g. ₹1,000 / TEAM • 2–4 MEMBERS" />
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
            <label className="row" style={{ gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" checked={Boolean(draft.pinned)} onChange={(e) => set('pinned', e.target.checked)} /> Pin to top (Team dashboard)
            </label>
            <label className="row" style={{ gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" checked={Boolean(draft.showOnHome)} onChange={(e) => set('showOnHome', e.target.checked)} /> Show on Home Page (Thor Announcements block)
            </label>
            {draft.showOnHome && (
              <label className="row" style={{ gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={Boolean(draft.showRegister)} onChange={(e) => set('showRegister', e.target.checked)} /> Show Register Now button on this block
              </label>
            )}
            <div className="row">
              <button className="btn primary" type="button" disabled={busy} onClick={submit}>
                {editing ? 'Save changes' : 'Post announcement'}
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
