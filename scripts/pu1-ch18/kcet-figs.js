/* The three table figures for Ch18 diagram questions (NCERT has no figure for these topics): the Study Mode tables
   "Neural vs Endocrine", "Divisions of the Human Neural System" and "Events in Impulse Conduction" with one cell hidden under a red ?.
   Adds them to kcet-figs.json. node scripts/pu1-ch18/kcet-figs.js  (needs Playwright) */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'diagram-q-assets'), JP = path.join(__dirname, 'kcet-figs.json');
const S = require('./study.js');
const Q = '<span class="q">?</span>';
/* [question start, topic, [row, col] to hide, caption] */
const FIGS = [
  ['In this table comparing neural and endocrine coordination, the speed of neural coordination marked ?', 'coord', [2, 1], 'BAIO table · Neural vs endocrine coordination (NCERT facts)'],
  ['In this table of the divisions of the human neural system, the fibres marked ?', 'human', [2, 0], 'BAIO table · Divisions of the human neural system (NCERT facts)'],
  ['In this table of events in impulse conduction, the result marked ?', 'conduction', [4, 2], 'BAIO table · Events in impulse conduction (NCERT Fig. 18.2)']
];
function table(t, hide){
  return `<table><tr>${t.headers.map(h => `<th>${h}</th>`).join('')}</tr>${t.rows.map((r, i) => `<tr>${r.map((c, j) => `<td>${hide[0] === i && hide[1] === j ? Q : c}</td>`).join('')}</tr>`).join('')}</table>`; }
const CSS = `body{margin:0;background:#fff;font-family:Inter,sans-serif}#box{display:inline-block;padding:22px;max-width:1060px}
table{border-collapse:collapse;font-size:21px;color:#1c2a24}th{background:#0d7f70;color:#fff;padding:12px 16px;text-align:left}
td{border:1px solid #cfe0d8;padding:10px 16px;vertical-align:top}tr:nth-child(odd) td{background:#f3faf6}
.q{display:inline-flex;width:40px;height:40px;border:4px solid #d0342c;border-radius:50%;align-items:center;justify-content:center;color:#d0342c;font:800 28px Inter;background:#fff}
h3{margin:0 0 12px;font:800 24px Inter;color:#0d5a50}`;
(async () => { const b = await chromium.launch(); const meta = {};
  const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
  await p.route(/^https?:\/\/(?!fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
  for (const [key, topic, hide, cap] of FIGS) {
    const t = S.study[topic].table;
    await p.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div id="box"><h3>${t.title}</h3>${table(t, hide)}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    const el = await p.$('#box'); const buf = await el.screenshot({ type: 'jpeg', quality: 88 });
    const name = 'pu1-ch18-baio-' + crypto.createHash('md5').update(key).digest('hex').slice(0, 6) + '.jpg'; fs.writeFileSync(path.join(OUT, name), buf);
    const bb = await el.boundingBox(); meta[key] = { img: 'diagram-q-assets/' + name, imgCap: cap, imgW: Math.round(bb.width * 2), imgH: Math.round(bb.height * 2) };
  }
  const old = fs.existsSync(JP) ? JSON.parse(fs.readFileSync(JP, 'utf8')) : {}; Object.assign(old, meta); fs.writeFileSync(JP, JSON.stringify(old, null, 1));
  console.log(Object.keys(meta).length, 'table figures'); await b.close(); })();
