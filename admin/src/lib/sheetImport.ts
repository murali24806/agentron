import * as XLSX from 'xlsx';
import { AVATARS, type TeamDoc, type TeamMember } from './types';
import { isEmail, parseCsv } from './util';

export type SheetMode = 'grouped' | 'flat';

export interface SheetMapping {
  mode: SheetMode;
  teamCode: number;
  teamName: number;
  /** In 'grouped' mode this is the shared Team Members column (first row = Team Lead). */
  leadName: number;
  leadEmail: number;
  room: number;
  desk: number;
  members: number[];
}

export interface TeamUpdateItem {
  teamCode: string;
  teamName: string;
  leadName: string;
  leadEmail: string;
  room: string;
  desk: string;
  memberCount: number;
  patch: Partial<TeamDoc>;
}

export interface ImportPlan {
  create: TeamDoc[];
  update: TeamUpdateItem[];
  skipped: { row: number; reason: string }[];
}

function cellText(v: unknown): string {
  return v == null ? '' : String(v).trim();
}

/**
 * Parses CSV or Excel (.xlsx / .xls) into a 2D trimmed string grid, expanding merged cells
 * so grouped rows (e.g. Team No / Team Name merged across 4 member rows) keep their values.
 */
export function parseSpreadsheetBytes(filename: string, bytes: ArrayBuffer): string[][] {
  if (/\.csv$/i.test(filename)) {
    const text = new TextDecoder('utf-8').decode(bytes);
    return parseCsv(text).map((r) => r.map((c) => c.trim()));
  }
  const wb = XLSX.read(bytes, { type: 'array' });
  const sheetName = wb.SheetNames[0];
  if (!sheetName) return [];
  const ws = wb.Sheets[sheetName];
  const raw = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1, defval: '', raw: false });
  const grid = raw.map((r) => (Array.isArray(r) ? r.map(cellText) : []));

  for (const merge of ws['!merges'] ?? []) {
    const topVal = grid[merge.s.r]?.[merge.s.c] ?? '';
    if (!topVal) continue;
    for (let r = merge.s.r; r <= merge.e.r; r++) {
      if (!grid[r]) continue;
      for (let c = merge.s.c; c <= merge.e.c; c++) {
        if (!grid[r][c]) grid[r][c] = topVal;
      }
    }
  }
  return grid.filter((r) => r.some((cell) => cell !== ''));
}

export async function parseSpreadsheetFile(file: File): Promise<string[][]> {
  return parseSpreadsheetBytes(file.name, await file.arrayBuffer());
}

function guess(headers: string[], ...words: string[]): number {
  return headers.findIndex((h) => {
    const lower = h.toLowerCase();
    return words.every((w) => lower.includes(w));
  });
}

export function autoDetectMapping(headers: string[], body: string[][]): SheetMapping {
  const teamCodeExact = headers.findIndex((h) => /^\s*team\s*(no\.?|code|number|id)\s*$/i.test(h));
  const teamCode = teamCodeExact >= 0 ? teamCodeExact : Math.max(guess(headers, 'team', 'code'), guess(headers, 'team', 'no'), guess(headers, 'team', 'id'));
  const teamName = guess(headers, 'team', 'name');
  const leadEmail = [
    guess(headers, 'lead', 'email'),
    guess(headers, 'leader', 'email'),
    guess(headers, 'lead', 'mail'),
    guess(headers, 'email'),
    guess(headers, 'mail'),
  ].find((i) => i >= 0) ?? -1;

  const explicitLeadName = Math.max(guess(headers, 'lead', 'name'), guess(headers, 'leader', 'name'));
  const teamMembersCol = [
    guess(headers, 'team', 'member'),
    guess(headers, 'member', 'name'),
    headers.findIndex((h) => /members?|participants?|students?/i.test(h)),
  ].find((i) => i >= 0 && i !== teamCode && i !== teamName && i !== leadEmail) ?? -1;

  const leadName = explicitLeadName >= 0 ? explicitLeadName : teamMembersCol;

  const memberCols = headers
    .map((h, i) => {
      if (i === teamCode || i === teamName || i === leadName || i === leadEmail) return -1;
      return /member|teammate/i.test(h) ? i : -1;
    })
    .filter((i) => i >= 0);

  const room = headers.findIndex((h) => /\b(room|lab|hall|venue)\b/i.test(h));
  const desk = headers.findIndex((h) => /\b(desk|seat|bench|table)\b/i.test(h));

  // Auto-detect grouped mode (1 row per member, e.g. Team No merged across 4 rows & single Team Members column).
  let mode: SheetMode = 'flat';
  if (explicitLeadName < 0 && teamMembersCol >= 0 && memberCols.length === 0) {
    const hasBlankEmailContinuation = body.some((r) => !(r[leadEmail] ?? '').trim() && Boolean((r[teamMembersCol] ?? '').trim()));
    let repeatedCode = false;
    if (teamCode >= 0) {
      const seenCodes = new Set<string>();
      for (const r of body) {
        const c = (r[teamCode] ?? '').trim().toUpperCase();
        if (!c) continue;
        if (seenCodes.has(c)) {
          repeatedCode = true;
          break;
        }
        seenCodes.add(c);
      }
    }
    if (hasBlankEmailContinuation || repeatedCode) mode = 'grouped';
  }

  return { mode, teamCode, teamName, leadName, leadEmail, room, desk, members: memberCols };
}

interface ParsedEntry {
  row: number;
  teamCode: string;
  teamName: string;
  leadEmail: string;
  room: string;
  desk: string;
  people: string[];
}

function collectEntries(body: string[][], map: SheetMapping): ParsedEntry[] {
  const cell = (r: string[], i: number) => (i >= 0 ? (r[i] ?? '').trim() : '');
  const normCode = (v: string) => v.toUpperCase().replace(/\s+/g, '');

  if (map.mode === 'flat') {
    return body.map((r, idx) => {
      const lead = cell(r, map.leadName);
      const others = map.members.map((c) => cell(r, c)).filter(Boolean).slice(0, 3);
      return {
        row: idx + 2,
        teamCode: normCode(cell(r, map.teamCode)),
        teamName: cell(r, map.teamName),
        leadEmail: cell(r, map.leadEmail).toLowerCase(),
        room: cell(r, map.room),
        desk: cell(r, map.desk),
        people: [lead, ...others].filter(Boolean).slice(0, 4),
      };
    });
  }

  // Grouped mode: multiple consecutive rows per team sharing Team No (or continuation rows with blank code & email).
  const entries: ParsedEntry[] = [];
  let cur: ParsedEntry | null = null;

  for (let idx = 0; idx < body.length; idx++) {
    const r = body[idx];
    const code = normCode(cell(r, map.teamCode));
    const name = cell(r, map.teamName);
    const person = cell(r, map.leadName);
    const email = cell(r, map.leadEmail).toLowerCase();
    const room = cell(r, map.room);
    const desk = cell(r, map.desk);

    if (!code && !name && !person && !email) continue;

    const startsNew =
      !cur ||
      (Boolean(code) && code !== cur.teamCode) ||
      (!code && Boolean(email) && Boolean(cur.leadEmail) && email !== cur.leadEmail);

    if (startsNew) {
      if (cur) entries.push(cur);
      cur = { row: idx + 2, teamCode: code, teamName: name, leadEmail: email, room, desk, people: [] };
    } else if (cur) {
      if (!cur.teamName && name) cur.teamName = name;
      if (!cur.leadEmail && email) cur.leadEmail = email;
      if (!cur.room && room) cur.room = room;
      if (!cur.desk && desk) cur.desk = desk;
    }

    if (cur && person && cur.people.length < 4) cur.people.push(person);
  }
  if (cur) entries.push(cur);
  return entries;
}

function buildMembers(people: string[], teamIndex: number, existing?: TeamMember[]): TeamMember[] {
  const offset = (teamIndex * 3) % AVATARS.length;
  return people.slice(0, 4).map((name, i) => {
    const prev = existing?.[i];
    return {
      id: prev?.id ?? `m${i + 1}`,
      name,
      role: i === 0 ? 'Team Lead' : 'Member',
      isLead: i === 0,
      avengerName: prev?.avengerName ?? AVATARS[(offset + i) % AVATARS.length].avengerName,
      avatarSrc: prev?.avatarSrc ?? AVATARS[(offset + i) % AVATARS.length].avatarSrc,
    };
  });
}

export function buildImportPlan(
  body: string[][],
  map: SheetMapping,
  existingTeams: TeamDoc[],
  opts: { prefix: string; start: number; updateExisting: boolean },
): ImportPlan | null {
  if (map.teamName < 0 || map.leadName < 0 || map.leadEmail < 0) return null;

  const existingByCode = new Map(existingTeams.map((t) => [t.teamCode.toUpperCase(), t]));
  const existingByEmail = new Map(existingTeams.map((t) => [t.leadEmail.toLowerCase(), t]));
  const usedCodes = new Set(existingByCode.keys());

  let next = opts.start;
  const nextCode = () => {
    const fmt = (n: number) => `${opts.prefix}${String(n).padStart(3, '0')}`;
    while (usedCodes.has(fmt(next))) next++;
    const code = fmt(next);
    usedCodes.add(code);
    return code;
  };

  const create: TeamDoc[] = [];
  const update: TeamUpdateItem[] = [];
  const skipped: { row: number; reason: string }[] = [];
  const seenEmails = new Set<string>();
  const seenCodes = new Set<string>();

  for (const entry of collectEntries(body, map)) {
    const leadName = entry.people[0] ?? '';
    if (!entry.teamName || !leadName) {
      skipped.push({ row: entry.row, reason: 'missing team or lead name' });
      continue;
    }
    if (!isEmail(entry.leadEmail)) {
      skipped.push({ row: entry.row, reason: `bad email “${entry.leadEmail}”` });
      continue;
    }
    if (seenEmails.has(entry.leadEmail)) {
      skipped.push({ row: entry.row, reason: `${entry.leadEmail} appears twice in the file` });
      continue;
    }
    if (entry.teamCode && seenCodes.has(entry.teamCode)) {
      skipped.push({ row: entry.row, reason: `team code ${entry.teamCode} appears twice in the file` });
      continue;
    }

    const matchByCode = entry.teamCode ? existingByCode.get(entry.teamCode) : undefined;
    const matchByEmail = existingByEmail.get(entry.leadEmail);
    const existing = matchByCode ?? matchByEmail;

    if (existing) {
      if (!opts.updateExisting) {
        const why = matchByCode ? `team code ${existing.teamCode} already exists` : `${entry.leadEmail} already has ${existing.teamCode}`;
        skipped.push({ row: entry.row, reason: why });
        continue;
      }
      if (matchByCode && matchByEmail && matchByCode.teamCode !== matchByEmail.teamCode) {
        skipped.push({ row: entry.row, reason: `${entry.leadEmail} already belongs to ${matchByEmail.teamCode}` });
        continue;
      }
      seenEmails.add(entry.leadEmail);
      seenCodes.add(existing.teamCode);

      const members = buildMembers(entry.people, 0, existing.members);
      const patch: Partial<TeamDoc> = {
        teamName: entry.teamName,
        leadName,
        leadEmail: entry.leadEmail,
        members,
      };
      if (map.room >= 0) patch.room = entry.room;
      if (map.desk >= 0) patch.desk = entry.desk;

      update.push({
        teamCode: existing.teamCode,
        teamName: entry.teamName,
        leadName,
        leadEmail: entry.leadEmail,
        room: map.room >= 0 ? entry.room : existing.room,
        desk: map.desk >= 0 ? entry.desk : existing.desk,
        memberCount: members.length,
        patch,
      });
      continue;
    }

    seenEmails.add(entry.leadEmail);
    const code = entry.teamCode || nextCode();
    seenCodes.add(code);
    usedCodes.add(code);

    create.push({
      teamCode: code,
      teamName: entry.teamName,
      leadName,
      leadEmail: entry.leadEmail,
      leadUid: null,
      trackId: null,
      room: entry.room,
      desk: entry.desk,
      checkInStatus: 'Pending',
      checkedInAt: null,
      disabled: false,
      members: buildMembers(entry.people, create.length),
      notes: '',
    });
  }

  return { create, update, skipped };
}

/** Builds a grouped .xlsx workbook (Team No, Team Name, Team Members, Email ID, Room, Desk) that can be re-imported cleanly. */
export function buildTeamsWorkbookBytes(teams: TeamDoc[]): Uint8Array {
  const sorted = [...teams].sort((a, b) => a.teamCode.localeCompare(b.teamCode));
  const rows: string[][] = [['Team No', 'Team Name', 'Team Members', 'Email ID (Team Lead)', 'Room', 'Desk']];
  const merges: XLSX.Range[] = [];

  for (const t of sorted) {
    const names = t.members.length > 0 ? t.members.map((m) => m.name) : [t.leadName];
    const startRow = rows.length;
    names.forEach((name, i) => {
      rows.push(
        i === 0
          ? [t.teamCode, t.teamName, name, t.leadEmail, t.room ?? '', t.desk ?? '']
          : ['', '', name, '', '', ''],
      );
    });
    const endRow = rows.length - 1;
    if (endRow > startRow) {
      for (const c of [0, 1, 3, 4, 5]) {
        merges.push({ s: { r: startRow, c }, e: { r: endRow, c } });
      }
    }
  }

  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!merges'] = merges;
  ws['!cols'] = [{ wch: 12 }, { wch: 34 }, { wch: 30 }, { wch: 34 }, { wch: 24 }, { wch: 10 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Team Members');
  return new Uint8Array(XLSX.write(wb, { type: 'array', bookType: 'xlsx' }));
}

export function downloadTeamsXlsx(teams: TeamDoc[], filename = 'agentron-teams-with-rooms.xlsx') {
  const bytes = buildTeamsWorkbookBytes(teams);
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
