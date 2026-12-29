import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import * as XLSX from 'xlsx';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);
const dir = mkdtempSync(join(tmpdir(), 'agentron-sheet-test-'));
const outfile = join(dir, 'sheetImport.mjs');
await build({
  entryPoints: [new URL('../src/lib/sheetImport.ts', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  alias: { xlsx: require.resolve('xlsx') },
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  outfile,
});

const { parseSpreadsheetBytes, autoDetectMapping, buildImportPlan, buildTeamsWorkbookBytes } = await import(pathToFileURL(outfile).href);

test.after(() => rmSync(dir, { recursive: true, force: true }));

function makeGroupedWorkbook(withRoom = false) {
  const header = withRoom
    ? ['Team No', 'Team Name', 'Team Members', 'Email ID (Team Lead)', 'Room', 'Desk']
    : ['Team No', 'Team Name', 'Team Members', 'Email ID (Team Lead)'];

  const rows = [
    header,
    ['AG-001', 'AI ALPHA SQUAD', 'THANDRA DILEEP KUMAR', 'dileepkumart06@gmail.com', ...(withRoom ? ['AB_03', 'D01'] : [])],
    ['', '', 'VABBINA AVINASH', ''],
    ['', '', 'SENAPATHI REVANTH', ''],
    ['', '', 'SIDDABATTULA SAI TEJA', ''],
    ['AG-036', 'QUANTUM QUARKS', 'Mani Chandhana Adari', 'manichandhanaadari@gmail.com', ...(withRoom ? ['AB_04', 'D12'] : [])],
    ['', '', 'Shaik Suhana', ''],
    ['', '', 'Malla Bhavishya', ''],
    ['', '', '', ''],
    ['AG-081', 'Quadcore', 'Hanshitha Priya', '26L31A54S1@gmail.com', ...(withRoom ? ['Lab 1', 'A03'] : [])],
    ['', '', 'Charan', ''],
  ];

  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!merges'] = [
    { s: { r: 1, c: 0 }, e: { r: 4, c: 0 } },
    { s: { r: 1, c: 1 }, e: { r: 4, c: 1 } },
    { s: { r: 5, c: 0 }, e: { r: 8, c: 0 } },
    { s: { r: 5, c: 1 }, e: { r: 8, c: 1 } },
    { s: { r: 9, c: 0 }, e: { r: 10, c: 0 } },
    { s: { r: 9, c: 1 }, e: { r: 10, c: 1 } },
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Team Members');
  const out = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
  return out;
}

describe('sheetImport', () => {
  test('parses merged multi-row Team Members Excel sheet cleanly', () => {
    const grid = parseSpreadsheetBytes('teams.xlsx', makeGroupedWorkbook(false));
    const headers = grid[0];
    const body = grid.slice(1);
    const map = autoDetectMapping(headers, body);

    assert.equal(map.mode, 'grouped');
    assert.deepEqual([map.teamCode, map.teamName, map.leadName, map.leadEmail, map.room, map.desk], [0, 1, 2, 3, -1, -1]);

    const plan = buildImportPlan(body, map, [], { prefix: 'AG', start: 1, updateExisting: true });
    assert.ok(plan);
    assert.equal(plan.skipped.length, 0);
    assert.equal(plan.update.length, 0);
    assert.equal(plan.create.length, 3);

    assert.equal(plan.create[0].teamCode, 'AG-001');
    assert.equal(plan.create[0].teamName, 'AI ALPHA SQUAD');
    assert.equal(plan.create[0].leadName, 'THANDRA DILEEP KUMAR');
    assert.equal(plan.create[0].leadEmail, 'dileepkumart06@gmail.com');
    assert.equal(plan.create[0].members.length, 4);

    assert.equal(plan.create[1].teamCode, 'AG-036');
    assert.equal(plan.create[1].members.length, 3);

    assert.equal(plan.create[2].teamCode, 'AG-081');
    assert.equal(plan.create[2].leadEmail, '26l31a54s1@gmail.com');
    assert.equal(plan.create[2].members.length, 2);
  });

  test('updates existing teams with Room & Desk when re-uploaded', () => {
    const grid = parseSpreadsheetBytes('teams.xlsx', makeGroupedWorkbook(true));
    const headers = grid[0];
    const body = grid.slice(1);
    const map = autoDetectMapping(headers, body);

    assert.equal(map.room, 4);
    assert.equal(map.desk, 5);

    const existing = [
      {
        teamCode: 'AG-001',
        teamName: 'AI ALPHA SQUAD',
        leadName: 'THANDRA DILEEP KUMAR',
        leadEmail: 'dileepkumart06@gmail.com',
        leadUid: null,
        trackId: 'citizen-governance',
        room: '',
        desk: '',
        checkInStatus: 'Checked In',
        checkedInAt: null,
        disabled: false,
        members: [
          { id: 'm1', name: 'THANDRA DILEEP KUMAR', role: 'Team Lead', isLead: true, avengerName: 'Thor', avatarSrc: '/assets/chibi/thor.png' },
        ],
      },
    ];

    const plan = buildImportPlan(body, map, existing, { prefix: 'AG', start: 1, updateExisting: true });
    assert.ok(plan);
    assert.equal(plan.update.length, 1);
    assert.equal(plan.create.length, 2);
    assert.equal(plan.update[0].teamCode, 'AG-001');
    assert.equal(plan.update[0].patch.room, 'AB_03');
    assert.equal(plan.update[0].patch.desk, 'D01');
    assert.equal(plan.update[0].patch.members?.[0].avengerName, 'Thor');
  });

  test('supports one-row-per-team CSV with Room and Desk', () => {
    const csv = new TextEncoder().encode(
      'Team Code,Team Name,Lead Name,Lead Email,Member 1 Name,Member 2 Name,Room,Desk\n' +
        'AG-101,Stark Squad,Tony,tony@example.com,Pepper,Rhodey,AB_03,A01\n',
    ).buffer;
    const grid = parseSpreadsheetBytes('teams.csv', csv);
    const map = autoDetectMapping(grid[0], grid.slice(1));
    assert.equal(map.mode, 'flat');
    const plan = buildImportPlan(grid.slice(1), map, [], { prefix: 'AG', start: 1, updateExisting: true });
    assert.ok(plan);
    assert.equal(plan.create.length, 1);
    assert.equal(plan.create[0].room, 'AB_03');
    assert.equal(plan.create[0].desk, 'A01');
    assert.equal(plan.create[0].members.length, 3);
  });

  test('exports grouped .xlsx workbook that re-imports cleanly', () => {
    const sample = [
      {
        teamCode: 'AG-001',
        teamName: 'AI ALPHA SQUAD',
        leadName: 'Dileep',
        leadEmail: 'dileep@example.com',
        leadUid: null,
        trackId: null,
        room: 'Dennis Ritchie Lab',
        desk: 'D01',
        checkInStatus: 'Pending',
        checkedInAt: null,
        disabled: false,
        members: [
          { id: 'm1', name: 'Dileep', role: 'Team Lead', isLead: true, avengerName: 'Thor', avatarSrc: '/a.png' },
          { id: 'm2', name: 'Avinash', role: 'Member', isLead: false, avengerName: 'Hulk', avatarSrc: '/b.png' },
        ],
      },
    ];
    const bytes = buildTeamsWorkbookBytes(sample);
    const grid = parseSpreadsheetBytes('export.xlsx', bytes.buffer);
    const map = autoDetectMapping(grid[0], grid.slice(1));
    assert.equal(map.mode, 'grouped');
    const plan = buildImportPlan(grid.slice(1), map, [], { prefix: 'AG', start: 1, updateExisting: true });
    assert.equal(plan.create.length, 1);
    assert.equal(plan.create[0].room, 'Dennis Ritchie Lab');
    assert.equal(plan.create[0].desk, 'D01');
    assert.equal(plan.create[0].members.length, 2);
  });
});
