// Bench labels for Agentron 2026: one label per team, 8 per A4 sheet (2 x 4), ready to print and cut.
//
//   node tools/bench-labels/generate.mjs <teams.csv | teams.xlsx> [out-dir]
//
// Writes bench-labels.html and bench-labels.pdf (needs Google Chrome) to out-dir (default: tools/bench-labels/out).
//
// Columns are found by header name, case-insensitive. Only team name is required.
//   team code   exactly "team code", "team no", "team number" or "team id"   (missing: AG001, AG002 ... in sheet order)
//   team name   "team name"
//   lead        "lead", "leader"  (+ "name")
//   lab / room  "lab", "room", "venue"
//   desk        "desk", "bench", "table"
// Heroes follow the same order the admin import gives each squad, so the bench matches the team dashboard
// when the sheet is imported in the same order.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const input = process.argv[2];
const outDir = resolve(process.argv[3] ?? join(HERE, 'out'));
if (!input) {
  console.error('Usage: node tools/bench-labels/generate.mjs <teams.csv|teams.xlsx> [out-dir]');
  process.exit(1);
}

// ---------- read the sheet ----------

function parseCsv(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => String(v).trim() !== ''));
}

function readXlsx(path) {
  // Uses Python's openpyxl to read the first sheet; save the sheet as CSV UTF-8 if Python is not available.
  const script = [
    'import sys, json, openpyxl',
    'ws = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True).worksheets[0]',
    'print(json.dumps([["" if v is None else str(v) for v in r] for r in ws.iter_rows(values_only=True)]))',
  ].join('\n');
  const out = execFileSync('python', ['-c', script, path], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(out).filter((r) => r.some((v) => v.trim() !== ''));
}

const allRows = extname(input).toLowerCase() === '.xlsx' ? readXlsx(resolve(input)) : parseCsv(readFileSync(resolve(input), 'utf8'));
// The header row is the first one with a "team name" cell; anything above it (titles, #VALUE! junk) is skipped.
const headerAt = Math.max(0, allRows.findIndex((r) => r.some((v) => /team\s*name/i.test(String(v)))));
const rows = allRows.slice(headerAt);
const headers = (rows[0] ?? []).map((h) => String(h).trim().toLowerCase());
const col = (...options) => {
  for (const words of options) {
    const i = headers.findIndex((h) => words.every((w) => h.includes(w)));
    if (i >= 0) return i;
  }
  return -1;
};
const C = {
  code: headers.findIndex((h) => /^team\s*(code|no\.?|number|id)$/.test(h)),
  name: col(['team', 'name']),
  lead: col(['lead', 'name'], ['leader', 'name'], ['lead'], ['leader']),
  lab: col(['lab'], ['room'], ['venue']),
  desk: col(['desk'], ['bench'], ['table']),
};
if (C.name < 0) {
  console.error(`No "team name" column found. Headers: ${rows[0]?.join(' | ')}`);
  process.exit(1);
}

const cell = (r, i) => (i >= 0 ? String(r[i] ?? '').trim().replace(/\s+/g, ' ') : '');

// Sheets spell lab names loosely ("Denis Ritchie", "Ab03"); print them the way the site's Labs page does.
const LAB_NAMES = {
  markzuckerberg: 'Mark Zuckerberg Lab', markzukerberg: 'Mark Zuckerberg Lab',
  timbernerslee: 'Tim Berners-Lee Lab',
  edgarfcodd: 'Edgar F Codd Lab', edgarfcord: 'Edgar F Codd Lab',
  larrypage: 'Larry Page Lab', jamesgosling: 'James Gosling Lab',
  dennisritchie: 'Dennis Ritchie Lab', denisritchie: 'Dennis Ritchie Lab',
  ab03: 'AB_03 Lab', ab04: 'AB_04 Lab', ab02: 'AB_02 Lab', ab01: 'AB_01 Lab',
};
const labName = (v) => LAB_NAMES[v.toLowerCase().replace(/lab$/i, '').replace(/[^a-z0-9]/g, '')] ?? v;

// "THANDRA DILEEP KUMAR" and "srija" both become title case; initials like "S.Jhansi" keep their shape.
const personName = (v) => v.toLowerCase().replace(/(^|[\s.])([a-z])/g, (_, p, c) => p + c.toUpperCase());

const teams = rows.slice(1).map((r, i) => ({
  code: (cell(r, C.code) || `AG${String(i + 1).padStart(3, '0')}`).toUpperCase().replace(/\s+/g, ''),
  name: cell(r, C.name),
  lead: personName(cell(r, C.lead)),
  lab: labName(cell(r, C.lab)),
  desk: cell(r, C.desk),
})).filter((t) => t.name);

// ---------- art ----------

// Same order as AVATARS in admin/src/lib/types.ts.
const HEROES = [
  ['Iron Man', 'ironman'], ['Captain America', 'cap'], ['Thor', 'thor'], ['Hulk', 'hulk'],
  ['Black Widow', 'widow'], ['Hawkeye', 'hawkeye'], ['Spider-Man', 'spiderman'], ['Doctor Strange', 'strange'],
  ['Black Panther', 'blackpanther'], ['Captain Marvel', 'captainmarvel'], ['Scarlet Witch', 'wanda'],
  ['Star-Lord', 'starlord'], ['Groot', 'groot'], ['Nick Fury', 'fury'],
];
const dataUri = (file, type) => `data:${type};base64,${readFileSync(join(ROOT, 'public/assets', file)).toString('base64')}`;
const heroImg = Object.fromEntries(HEROES.map(([, f]) => [f, dataUri(`chibi/${f}.png`, 'image/png')]));
const skyline = dataUri('stark-sunset-skyline.jpg', 'image/jpeg');

const LINES = [
  'Assemble. Build. Ship.', 'Agents up. Coffee down.', 'Ship it before sunrise.', 'No bug survives the night.',
  'One prompt from greatness.', '24 hours. Zero excuses.', 'Our agents never sleep.', 'Debug like thunder.',
  'Smash the backlog.', 'Plan. Act. Reflect. Repeat.', 'Built tonight. Built right.', 'Tools out. Heroes on.',
  'The demo is the mission.', 'Mightiest builders in Vizag.',
];

// Personal lines per team, keyed by team code. A line is used only while the sheet still gives that
// code the same team name, so a reshuffled sheet falls back to the general lines instead of mislabelling.
const norm = (v) => String(v).toLowerCase().replace(/[^a-z0-9]/g, '');
const taglinesFile = join(HERE, 'taglines.json');
const TAGLINES = existsSync(taglinesFile) ? JSON.parse(readFileSync(taglinesFile, 'utf8')) : {};
const tagline = (t, i) => {
  const own = TAGLINES[t.code];
  return own && norm(own.team) === norm(t.name) ? own.line : LINES[i % LINES.length];
};

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function label(t, i) {
  const a = HEROES[(i * 3) % HEROES.length];
  const where = [t.lab, t.desk && `DESK ${t.desk}`].filter(Boolean).join(' · ') || 'VIIT DUVVADA';
  return `
  <article class="label">
    <div class="sky"></div>
    <div class="dots"></div>
    <div class="main">
      <div class="brand">AGENT<b>RON</b><span>2K26</span></div>
      <div class="code"><small>TEAM NO</small>${esc(t.code)}</div>
      <h2 class="name">${esc(t.name)}</h2>
      ${t.lead ? `<div class="lead"><span>LEAD</span>${esc(t.lead)}</div>` : ''}
    </div>
    <div class="heroes">
      <div class="bubble">${esc(tagline(t, i))}</div>
      <div class="stripe"></div>
      <img class="hero" src="${heroImg[a[1]]}" alt="${a[0]}">
    </div>
    <footer>
      <span>AGENTIC AI HACKATHON · DEC 29–30</span>
      <b>${esc(where.toUpperCase())}</b>
    </footer>
  </article>`;
}

const PER_SHEET = 8;
const pages = [];
for (let i = 0; i < teams.length; i += PER_SHEET) {
  pages.push(`<section class="sheet">${teams.slice(i, i + PER_SHEET).map((t, j) => label(t, i + j)).join('')}</section>`);
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Agentron bench labels (${teams.length} teams)</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Exo+2:wght@600;700;800&family=JetBrains+Mono:wght@700&family=Russo+One&display=block" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html, body { margin: 0; background: #d9dde5; }
  .sheet {
    width: 210mm; height: 297mm; padding: 0 4.5mm; align-content: center; margin: 0 auto; background: #fff;
    display: grid; grid-template-columns: repeat(2, 99mm); grid-template-rows: repeat(4, 55.69mm);
    column-gap: 3mm; row-gap: 8mm; page-break-after: always; break-after: page;
  }
  @media screen { .sheet { margin: 10mm auto; box-shadow: 0 2mm 8mm rgba(0,0,0,.25); } }

  .label {
    position: relative; overflow: hidden; border-radius: 3mm;
    background: #0d1a36; border: 0.9mm solid #000; box-shadow: inset 0 0 0 0.6mm #1f3a6b;
    display: grid; grid-template-columns: minmax(0, 1fr) 35mm; grid-template-rows: minmax(0, 1fr) 7mm;
    font-family: 'Exo 2', sans-serif; color: #fff;
  }
  .sky { position: absolute; inset: 0; background: url(${skyline}) center 78% / cover; opacity: .28; }
  .dots { position: absolute; inset: 0 0 0 45%;
    background: radial-gradient(circle, rgba(250,204,21,.22) 0.42mm, transparent 0.48mm) 0 0 / 2.1mm 2.1mm;
    -webkit-mask: linear-gradient(90deg, transparent, #000 60%); mask: linear-gradient(90deg, transparent, #000 60%); }

  .main { position: relative; padding: 3.2mm 2mm 2.4mm 4.5mm; display: flex; flex-direction: column; min-width: 0; overflow: hidden; }
  .main > * { flex-shrink: 0; }
  .brand { font-family: 'Russo One', sans-serif; font-size: 10pt; letter-spacing: .06em; line-height: 1; }
  .brand b { color: #facc15; font-weight: 400; }
  .brand span { margin-left: 2mm; font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #7dd3fc; letter-spacing: .14em; }
  .code {
    align-self: flex-start; margin-top: 2.4mm; padding: 0.7mm 3mm 0.8mm; transform: skewX(-8deg);
    background: #facc15; color: #000; border: 0.7mm solid #000; box-shadow: 1.2mm 1.2mm 0 #000;
    font-family: 'Russo One', sans-serif; font-size: 21pt; line-height: 1; letter-spacing: .02em;
  }
  .code small { display: block; font-family: 'JetBrains Mono', monospace; font-size: 6pt; letter-spacing: .16em; margin-bottom: .4mm; }
  .name {
    margin: 3mm 0 0; font-family: 'Russo One', sans-serif; font-weight: 400; text-transform: uppercase;
    font-size: 17pt; line-height: 1.05; letter-spacing: .01em; color: #fff; text-shadow: 0.7mm 0.7mm 0 #000;
    overflow-wrap: anywhere;
  }
  .lead { margin-top: auto; padding-top: 1mm; font-size: 10.5pt; font-weight: 700; color: #e2e8f0; white-space: nowrap; overflow: hidden; }
  .lead span { font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; letter-spacing: .14em; color: #000; background: #22c55e;
    border: 0.5mm solid #000; padding: 0.3mm 1.5mm; margin-right: 2mm; vertical-align: 0.5mm; }

  .heroes { position: relative; }
  .stripe { position: absolute; left: 1mm; right: -2mm; bottom: 3mm; height: 9mm; background: #facc15;
    border: 0.7mm solid #000; transform: skewY(-10deg); }
  .heroes img { position: absolute; bottom: 1.5mm; height: 31mm; max-width: 33mm; object-fit: contain; width: auto; filter: drop-shadow(0.8mm 0.8mm 0 #000); }
  .heroes .hero { left: 50%; transform: translateX(-50%); z-index: 2; }
  .bubble {
    position: absolute; top: 2.6mm; right: 2.6mm; left: -11mm; z-index: 3; padding: 1.2mm 2mm;
    background: #fff; color: #0b1220; border: 0.6mm solid #000; border-radius: 3mm;
    font-family: 'Bangers', cursive; font-size: 9pt; letter-spacing: .04em; line-height: 1.08; text-align: center; text-wrap: balance;
  }
  .bubble::after { content: ''; position: absolute; bottom: -2mm; left: 40%; width: 2.8mm; height: 2.8mm; background: #fff;
    border-right: 0.6mm solid #000; border-bottom: 0.6mm solid #000; transform: rotate(45deg); }

  footer {
    grid-column: 1 / -1; position: relative; z-index: 4; background: #000; display: flex; align-items: center;
    justify-content: space-between; gap: 3mm; padding: 0 4.5mm; font-family: 'JetBrains Mono', monospace; font-size: 6.4pt; letter-spacing: .05em;
  }
  footer span { color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  footer b { color: #facc15; font-weight: 700; white-space: nowrap; }
</style></head>
<body>
${pages.join('\n')}
<script>
  // Shrink long team names until the name and lead fit the panel, and taglines until they fit two lines.
  document.fonts.ready.then(() => {
    for (const main of document.querySelectorAll('.main')) {
      const el = main.querySelector('.name');
      let size = 17;
      while ((main.scrollHeight > main.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) && size > 8) {
        size -= 0.5; el.style.fontSize = size + 'pt';
      }
    }
    for (const el of document.querySelectorAll('.lead')) {
      let size = 10.5;
      while (el.scrollWidth > el.clientWidth + 1 && size > 6.5) { size -= 0.25; el.style.fontSize = size + 'pt'; }
    }
    for (const el of document.querySelectorAll('footer span')) {
      let size = 6.4;
      while (el.scrollWidth > el.clientWidth + 1 && size > 5) { size -= 0.2; el.style.fontSize = size + 'pt'; }
    }
    for (const el of document.querySelectorAll('.bubble')) {
      let size = 9;
      const lines = () => { const cs = getComputedStyle(el); return (el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / parseFloat(cs.lineHeight); };
      const tooBig = () => el.scrollWidth > el.clientWidth + 1 || lines() > 2.2;
      while (tooBig() && size > 6) { size -= 0.25; el.style.fontSize = size + 'pt'; }
    }
    window.__ready = true;
  });
</script>
</body></html>`;

mkdirSync(outDir, { recursive: true });
const htmlPath = join(outDir, 'bench-labels.html');
writeFileSync(htmlPath, html);
console.log(`${teams.length} labels on ${pages.length} sheet(s) -> ${htmlPath}`);
const generic = teams.filter((t) => { const own = TAGLINES[t.code]; return !(own && norm(own.team) === norm(t.name)); });
console.log(`Personal lines: ${teams.length - generic.length}/${teams.length}` + (generic.length ? ` (general line for ${generic.map((t) => t.code).join(', ')}; add them to taglines.json)` : ''));
console.log(`Columns used: ${Object.entries(C).map(([k, v]) => `${k}=${v >= 0 ? rows[0][v] : '(none)'}`).join(', ')}`);

// ---------- PDF through headless Chrome ----------

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!CHROME) {
  console.log('Chrome not found: open the HTML file and print it (A4, margins none, background graphics on).');
  process.exit(0);
}

const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(outDir, '.chrome')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let targets;
  for (let i = 0; i < 60 && !targets; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); }
  }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); });
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  await send('Page.navigate', { url: 'file:///' + htmlPath.replace(/\\/g, '/') });
  for (let i = 0; i < 80; i++) {
    const r = await send('Runtime.evaluate', { expression: 'window.__ready === true', returnByValue: true });
    if (r.result?.result?.value) break;
    await sleep(250);
  }
  const pdf = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
  const pdfPath = join(outDir, 'bench-labels.pdf');
  writeFileSync(pdfPath, Buffer.from(pdf.result.data, 'base64'));
  console.log(`PDF -> ${pdfPath}`);
  ws.close();
} finally {
  chrome.kill();
}
