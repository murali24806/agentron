import { useEffect, useState } from 'react';
import { releaseProblems, saveDraftProblems, useDraftProblems, withdrawProblems } from '../lib/data';
import { DIFFICULTIES, type BoardDoc, type ProblemStatement, type TeamDoc } from '../lib/types';
import { ErrorNote, Loading, useAction } from '../components/ui';

const ACCENTS = ['#38BDF8', '#EF4444', '#22C55E', '#FACC15', '#A855F7'];
const DEFAULT_DELIVERABLES = ['Prototype', 'GitHub Repo', 'PPT', '3-Minute Demo'];

function blank(n: number): ProblemStatement {
  const code = `PS-${String(n).padStart(2, '0')}`;
  return { id: code, code, title: '', description: '', difficulty: 'Intermediate', deliverables: DEFAULT_DELIVERABLES, accent: ACCENTS[(n - 1) % ACCENTS.length] };
}

export function Problems({ board, teams }: { board: BoardDoc | null; teams: TeamDoc[] }) {
  const drafts = useDraftProblems();
  const { run, busy } = useAction();
  const [items, setItems] = useState<ProblemStatement[]>([]);
  useEffect(() => setItems(drafts.data), [drafts.data]);

  if (!board) return <div className="empty">Create the live board in Setup first.</div>;

  const dirty = JSON.stringify(items) !== JSON.stringify(drafts.data);
  const releasedSame = board.problemsReleased && JSON.stringify(board.problemStatements) === JSON.stringify(drafts.data);
  const picks = (id: string) => teams.filter((t) => t.selectedProblemId === id && !t.disabled).length;
  const update = (i: number, change: Partial<ProblemStatement>) => setItems((list) => list.map((p, j) => (j === i ? { ...p, ...change } : p)));

  const validate = (list: ProblemStatement[]) => {
    const ids = new Set<string>();
    for (const p of list) {
      if (!p.code.trim() || !p.title.trim() || !p.description.trim()) return 'Every statement needs a code, title and description.';
      if (ids.has(p.id)) return `Two statements share the code ${p.code}.`;
      ids.add(p.id);
    }
    return null;
  };

  const save = () => {
    const clean = items.map((p) => ({ ...p, code: p.code.trim().toUpperCase(), id: p.code.trim().toUpperCase(), title: p.title.trim(), description: p.description.trim() }));
    const err = validate(clean);
    if (err) return run(async () => Promise.reject(new Error(err)));
    return run(() => saveDraftProblems(clean), 'Drafts saved (teams cannot see them yet)');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Problem statements</h1>
          <p className="sub">
            Drafts are visible to organisers only. Release copies them to every team's dashboard and opens selection (unless
            the selection lock is on).
          </p>
        </div>
        <div className="row">
          {board.problemsReleased ? <span className="pill ok">Released · {board.problemStatements.length}</span> : <span className="pill warn">Not released</span>}
        </div>
      </div>

      <ErrorNote error={drafts.error} />
      {drafts.loading ? (
        <Loading />
      ) : (
        <>
          <div className="stack">
            {items.map((p, i) => (
              <section className="card" key={i} style={{ borderLeft: `8px solid ${p.accent}` }}>
                <div className="spread" style={{ marginBottom: 10 }}>
                  <div className="row">
                    <input className="input mono" style={{ width: 110 }} aria-label="Code" value={p.code} onChange={(e) => update(i, { code: e.target.value })} />
                    <select className="input" style={{ width: 'auto' }} aria-label="Difficulty" value={p.difficulty} onChange={(e) => update(i, { difficulty: e.target.value as ProblemStatement['difficulty'] })}>
                      {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
                    </select>
                    {board.problemsReleased && <span className="pill info">{picks(p.id)} team{picks(p.id) === 1 ? '' : 's'} picked</span>}
                  </div>
                  <div className="row">
                    {ACCENTS.map((c) => (
                      <button key={c} type="button" aria-label={`Colour ${c}`} onClick={() => update(i, { accent: c })} style={{ width: 20, height: 20, borderRadius: 4, background: c, border: p.accent === c ? '2px solid #fff' : '2px solid #000', cursor: 'pointer' }} />
                    ))}
                    <button className="btn sm danger" type="button" onClick={() => window.confirm(`Remove ${p.code || 'this statement'}?`) && setItems((l) => l.filter((_, j) => j !== i))}>
                      Remove
                    </button>
                  </div>
                </div>
                <label className="field">
                  <span>Title</span>
                  <input className="input" maxLength={80} value={p.title} onChange={(e) => update(i, { title: e.target.value })} />
                </label>
                <label className="field" style={{ marginTop: 10 }}>
                  <span>Description</span>
                  <textarea className="input" maxLength={700} value={p.description} onChange={(e) => update(i, { description: e.target.value })} />
                </label>
                <label className="field" style={{ marginTop: 10 }}>
                  <span>Deliverables (comma separated)</span>
                  <input className="input" value={p.deliverables.join(', ')} onChange={(e) => update(i, { deliverables: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                </label>
              </section>
            ))}
            {items.length === 0 && <div className="empty">No statements yet. Add the first one below.</div>}
          </div>

          <div className="row" style={{ marginTop: 18 }}>
            <button className="btn" type="button" onClick={() => setItems((l) => [...l, blank(l.length + 1)])}>Add statement</button>
            <button className="btn primary" type="button" disabled={!dirty || busy} onClick={save}>Save drafts</button>
            <span style={{ flex: 1 }} />
            {board.problemsReleased && (
              <button
                className="btn danger"
                type="button"
                disabled={busy}
                onClick={() => window.confirm('Hide every problem statement from teams? Their current picks are kept.') && run(() => withdrawProblems(), 'Withdrawn from teams')}
              >
                Withdraw
              </button>
            )}
            <button
              className="btn primary"
              type="button"
              disabled={busy || dirty || drafts.data.length === 0 || releasedSame}
              title={dirty ? 'Save drafts first' : undefined}
              onClick={() =>
                window.confirm(`${board.problemsReleased ? 'Update' : 'Release'} ${drafts.data.length} statements to every team now?`) &&
                run(() => releaseProblems(drafts.data), 'Released to teams')
              }
            >
              {board.problemsReleased ? (releasedSame ? 'Teams see the latest' : 'Push changes to teams') : 'Release to teams'}
            </button>
          </div>
        </>
      )}
    </>
  );
}
