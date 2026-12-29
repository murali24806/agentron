import { useMemo, useState } from 'react';
import { saveImportedTeams } from '../lib/data';
import { autoDetectMapping, buildImportPlan, parseSpreadsheetFile, type SheetMapping, type SheetMode } from '../lib/sheetImport';
import type { TeamDoc } from '../lib/types';
import { useAction } from './ui';

export function ImportTeamsCard({
  teams,
  onImported,
  onClose,
}: {
  teams: TeamDoc[];
  onImported?: () => void;
  onClose?: () => void;
}) {
  const { run, busy } = useAction();
  const [rows, setRows] = useState<string[][]>([]);
  const [fileName, setFileName] = useState('');
  const [map, setMap] = useState<SheetMapping>({
    mode: 'flat',
    teamCode: -1,
    teamName: -1,
    leadName: -1,
    leadEmail: -1,
    room: -1,
    desk: -1,
    members: [],
  });
  // Matches the sheet format (AG-001) or falls back to AG001 if no Team No column exists.
  const [prefix, setPrefix] = useState('AG');
  const [start, setStart] = useState(1);
  const [updateExisting, setUpdateExisting] = useState(true);

  const headers = rows[0] ?? [];
  const body = rows.slice(1);

  const onFile = async (file: File) => {
    const parsed = await parseSpreadsheetFile(file);
    setFileName(file.name);
    setRows(parsed);
    setMap(autoDetectMapping(parsed[0] ?? [], parsed.slice(1)));
  };

  const plan = useMemo(
    () => buildImportPlan(body, map, teams, { prefix, start, updateExisting }),
    [body, map, teams, prefix, start, updateExisting],
  );

  const totalWrites = (plan?.create.length ?? 0) + (plan?.update.length ?? 0);

  const previewRows = useMemo(() => {
    if (!plan) return [];
    const created = plan.create.map((t) => ({
      teamCode: t.teamCode,
      teamName: t.teamName,
      leadName: t.leadName,
      leadEmail: t.leadEmail,
      room: t.room,
      desk: t.desk,
      memberCount: t.members.length,
      kind: 'New' as const,
    }));
    const updated = plan.update.map((u) => ({
      teamCode: u.teamCode,
      teamName: u.teamName,
      leadName: u.leadName,
      leadEmail: u.leadEmail,
      room: u.room,
      desk: u.desk,
      memberCount: u.memberCount,
      kind: 'Update' as const,
    }));
    return [...created, ...updated];
  }, [plan]);

  const colSelect = (value: number, onChange: (v: number) => void, label: string, optional?: boolean) => (
    <label className="field">
      <span>{label}</span>
      <select className="input" value={value} onChange={(e) => onChange(Number(e.target.value))}>
        <option value={-1}>{optional ? 'None / skip' : 'Choose a column'}</option>
        {headers.map((h, i) => (
          <option key={i} value={i}>{h || `Column ${i + 1}`}</option>
        ))}
      </select>
    </label>
  );

  return (
    <section className="card">
      <div className="spread" style={{ marginBottom: 8 }}>
        <h2 style={{ margin: 0 }}>Import teams from Excel or CSV</h2>
        {onClose && (
          <button className="btn sm ghost" type="button" onClick={onClose}>
            Close
          </button>
        )}
      </div>
      <p className="muted" style={{ marginTop: 0 }}>
        Upload your <strong>.xlsx</strong>, <strong>.xls</strong>, or <strong>.csv</strong> team sheet directly. Supports
        both multi-row grouped sheets (like <em>Team No · Team Name · Team Members · Email ID</em>) and one-row-per-team
        sheets, with optional <strong>Room</strong> and <strong>Desk</strong> columns. Imported leads automatically get
        Google sign-in access.
      </p>
      <div className="row">
        <input
          type="file"
          accept=".xlsx,.xls,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
        {fileName && <span className="muted mono">{fileName}</span>}
      </div>

      {headers.length > 0 && (
        <>
          <div className="grid g3" style={{ marginTop: 14 }}>
            <label className="field">
              <span>Sheet layout</span>
              <select className="input" value={map.mode} onChange={(e) => setMap((m) => ({ ...m, mode: e.target.value as SheetMode }))}>
                <option value="grouped">Multiple rows per team (Team Members column)</option>
                <option value="flat">One row per team</option>
              </select>
            </label>
            {colSelect(map.teamCode, (v) => setMap((m) => ({ ...m, teamCode: v })), 'Team ID / No column', true)}
            {colSelect(map.teamName, (v) => setMap((m) => ({ ...m, teamName: v })), 'Team name column')}
            {colSelect(
              map.leadName,
              (v) => setMap((m) => ({ ...m, leadName: v })),
              map.mode === 'grouped' ? 'Team Members column (1st = Lead)' : 'Lead name column',
            )}
            {colSelect(map.leadEmail, (v) => setMap((m) => ({ ...m, leadEmail: v })), 'Lead email column')}
            {colSelect(map.room, (v) => setMap((m) => ({ ...m, room: v })), 'Room column (optional)', true)}
          </div>

          <div className="grid g3" style={{ marginTop: 12 }}>
            {colSelect(map.desk, (v) => setMap((m) => ({ ...m, desk: v })), 'Desk column (optional)', true)}
            <label className="field">
              <span>Auto-code prefix (if no Team ID)</span>
              <input className="input" value={prefix} onChange={(e) => setPrefix(e.target.value.toUpperCase())} />
            </label>
            <label className="field">
              <span>First auto-number</span>
              <input className="input" type="number" value={start} onChange={(e) => setStart(Number(e.target.value) || 1)} />
            </label>
          </div>

          {map.mode === 'flat' && (
            <div className="field" style={{ marginTop: 12 }}>
              <span>Other member name columns (up to 3 used)</span>
              <div className="row">
                {headers.map((h, i) => (
                  <label key={i} className="pill" style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={map.members.includes(i)}
                      onChange={(e) =>
                        setMap((m) => ({
                          ...m,
                          members: e.target.checked ? [...m.members, i].sort((a, b) => a - b) : m.members.filter((x) => x !== i),
                        }))
                      }
                    />
                    {h || `Column ${i + 1}`}
                  </label>
                ))}
              </div>
            </div>
          )}

          <label className="row" style={{ marginTop: 12, cursor: 'pointer' }}>
            <input type="checkbox" checked={updateExisting} onChange={(e) => setUpdateExisting(e.target.checked)} />
            <span>Update existing teams if Team ID or Email matches (keeps check-ins, tracks & notes)</span>
          </label>

          {plan && (
            <>
              <div className="notice" style={{ marginTop: 14 }}>
                <strong>{plan.create.length}</strong> new, <strong>{plan.update.length}</strong> to update,{' '}
                <strong>{plan.skipped.length}</strong> skipped.
                {plan.skipped.length > 0 && (
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                    {plan.skipped.slice(0, 8).map((s) => (
                      <li key={s.row}>Row {s.row}: {s.reason}</li>
                    ))}
                    {plan.skipped.length > 8 && <li>…and {plan.skipped.length - 8} more</li>}
                  </ul>
                )}
              </div>
              {previewRows.length > 0 && (
                <div className="table-wrap" style={{ marginTop: 12 }}>
                  <table>
                    <thead>
                      <tr><th>Action</th><th>Code</th><th>Team</th><th>Lead</th><th>Room · Desk</th><th>Members</th></tr>
                    </thead>
                    <tbody>
                      {previewRows.slice(0, 8).map((t) => (
                        <tr key={t.teamCode}>
                          <td><span className={`pill ${t.kind === 'New' ? 'ok' : 'info'}`}>{t.kind}</span></td>
                          <td className="mono">{t.teamCode}</td>
                          <td>{t.teamName}</td>
                          <td>{t.leadName}<div className="muted mono">{t.leadEmail}</div></td>
                          <td>{[t.room, t.desk].filter(Boolean).join(' · ') || <span className="muted">—</span>}</td>
                          <td>{t.memberCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {previewRows.length > 8 && <p className="muted">…and {previewRows.length - 8} more.</p>}
                </div>
              )}
              <button
                className="btn primary"
                type="button"
                style={{ marginTop: 12 }}
                disabled={busy || totalWrites === 0}
                onClick={async () => {
                  const label = plan.update.length
                    ? `Saved ${plan.create.length} new and ${plan.update.length} updated teams`
                    : `Imported ${plan.create.length} teams`;
                  if (await run(() => saveImportedTeams(plan.create, plan.update.map((u) => ({ teamCode: u.teamCode, patch: u.patch }))), label)) {
                    setRows([]);
                    setFileName('');
                    onImported?.();
                  }
                }}
              >
                {plan.update.length
                  ? `Save ${totalWrites} teams (${plan.create.length} new, ${plan.update.length} update)`
                  : `Import ${plan.create.length} teams`}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
