/* Narendra Sir's Typed Notes 2: a typed A4 PDF per Biology chapter (I PUC 1-19, II PUC 1-13), built from the
   NCERT-checked Running Notes data (scripts/running-notes/data/<id>.js), so it is a second, point-wise set
   next to each chapter's first Typed Notes.

     NODE_PATH=/opt/node22/lib/node_modules node scripts/free-notes/typed-notes-2.js [id ...]   (no id = all 32)

   Writes ../BAIO-Media/notes/typed-2/pu<k>-chNN-<slug>.pdf and index.json (page counts). The Free Notes sheet
   (scripts/free-notes/build-free-notes.js) lists each one as "Narendra Sir's Typed Notes 2".
   Block types and inline marks are the Running Notes ones (see scripts/running-notes/notes.html). */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DATA = path.join(ROOT, 'scripts', 'running-notes', 'data');
const OUT = path.join(ROOT, '..', 'BAIO-Media', 'notes', 'typed-2');
const IDS = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(DATA).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const slug = t => t.toLowerCase().replace(/<br>/g, ' ').replace(/&amp;|&/g, 'and').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fileOf = R => 'pu' + (R.cls === 'I PUC' ? 1 : 2) + '-ch' + String(R.chapter).padStart(2, '0') + '-' + slug(R.title) + '.pdf';
const md = t => String(t).replace(/<span class="neet">[^<]*<\/span>|★\s*NEET imp/g, '<span class="neet">NEET</span>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{(.+?)\}/g, '<em>$1</em>');
const NEET = '<span class="neet">NEET</span>';

function body(R) {
  let out = '', sec = 0, open = false, list = [], head = '';
  /* a heading never ends a page alone: it is kept with the first two points (or the first block) under it */
  const emit = (h) => { if (head) { out += '<div class="keep">' + head + h + '</div>'; head = ''; } else out += h; };
  const flush = () => {
    if (!list.length) return;
    if (head) { emit('<ul>' + list.slice(0, 2).join('') + '</ul>'); if (list.length > 2) out += '<ul>' + list.slice(2).join('') + '</ul>'; }
    else out += '<ul>' + list.join('') + '</ul>';
    list = [];
  };
  const neetPts = [];
  let curH = '';
  for (const b of R.blocks) {
    const t = b[0];
    if (t === 'title') continue;
    if (t === 'li' || t === 'li2') {
      list.push('<li class="' + t + '">' + md(b[1]) + (b[2] ? ' ' + NEET : '') + '</li>');
      if (b[2]) neetPts.push([curH, b[1]]);
      continue;
    }
    flush();
    if (t === 'h') {
      if (open) out += '</section>';
      sec++; curH = b[1]; open = true;
      out += '<section>'; head = '<h2><span>' + sec + '</span>' + md(b[1]) + (b[2] ? ' ' + NEET : '') + '</h2>';
    } else if (t === 'sub') head += '<h3>' + md(b[1]) + '</h3>';
    else if (t === 'center') emit('<div class="center">' + md(b[1]) + '</div>');
    else if (t === 'box') emit('<div class="box"><b>' + md(b[1]) + '</b><div>' + md(b[2]) + '</div></div>');
    else if (t === 'flow') emit('<div class="flow">' + b[1].map(x => '<div>' + md(x) + '</div>').join('<i>↓</i>') + '</div>');
    else if (t === 'table') {
      const w = b[3] || [];
      const tb = '<table' + (b[1].length >= 5 ? ' class="wide"' : '') + '><thead><tr>' + b[1].map((h, i) => '<th' + (w[i] ? ' style="width:' + w[i] + '%"' : '') + '>' + md(h) + '</th>').join('')
        + '</tr></thead><tbody>' + b[2].map(r => '<tr>' + r.map(c => '<td>' + md(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      if (b[2].length <= 10) emit(tb); else { if (head) { out += head; head = ''; } out += tb; }   // long tables may split; header row repeats
    } else throw new Error(R.id + ': unknown block ' + t);
  }
  flush(); if (head) out += head; if (open) out += '</section>';
  if (neetPts.length) {
    out += '<section class="last"><h2><span>★</span>Last-minute NEET points</h2><p class="lead">Every point marked NEET in these notes, in one place for the final revision.</p><ol>'
      + neetPts.map(([h, x]) => '<li>' + md(x) + '<small>' + md(h).replace(/<[^>]+>/g, '') + '</small></li>').join('') + '</ol></section>';
  }
  return { html: out, sections: sec, neet: neetPts.length };
}

const CSS = `@page{size:A4;margin:15mm 14mm 17mm}
*{box-sizing:border-box}body{margin:0;font:400 10.5pt/1.55 Inter,sans-serif;color:#18222b;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover{height:262mm;display:flex;flex-direction:column;justify-content:space-between;border-radius:6mm;padding:16mm 15mm;color:#fff;page-break-after:always;
 background:radial-gradient(120% 80% at 100% 0%,#1f8a70 0%,rgba(31,138,112,0) 60%),linear-gradient(160deg,#0b3d3a,#0f5f55 55%,#13806b)}
.cover .top{display:flex;justify-content:space-between;align-items:center;font:700 9.5pt Inter;letter-spacing:.14em;text-transform:uppercase;color:#bfe9dc}
.cover .logo{font:900 15pt Inter;letter-spacing:.02em;color:#fff}.cover .logo small{display:block;font:600 7.5pt Inter;letter-spacing:.24em;color:#bfe9dc}
.cover .k{display:inline-block;font:800 10pt Inter;letter-spacing:.12em;color:#0b3d3a;background:#ffd166;border-radius:99px;padding:2.2mm 5mm}
.cover h1{font:900 36pt/1.08 Inter;margin:7mm 0 5mm;letter-spacing:-.01em}
.cover .sub{font:500 12.5pt/1.55 Inter;color:#e2f5ef;max-width:150mm}
.cover .stats{display:flex;gap:4mm;margin-top:10mm}.cover .stats div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:4mm;padding:3.5mm 5mm;font:600 9pt Inter;color:#d5f1e8}
.cover .stats b{display:block;font:900 18pt Inter;color:#fff}
.cover .by{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(255,255,255,.25);padding-top:6mm;font:600 10pt/1.5 Inter;color:#d5f1e8}
.cover .by b{font:800 13pt Inter;color:#fff}.cover .key{font:600 8.5pt/1.7 Inter;text-align:right}
.cover .key mark{background:#fff27a;color:#18222b;padding:0 1.5mm;border-radius:1mm}.cover .key em{font-style:normal;color:#ffb4a8;font-weight:800}
.cover .key .neet{vertical-align:0}
section{margin:0 0 7mm}.keep{break-inside:avoid}
h2{break-after:avoid;display:flex;align-items:center;gap:3mm;font:800 15pt/1.25 Inter;color:#0b3d3a;margin:0 0 3mm;padding-bottom:2mm;border-bottom:2.5px solid #13806b;break-after:avoid}
h2>span{flex:none;display:inline-flex;align-items:center;justify-content:center;width:9mm;height:9mm;border-radius:2.5mm;background:#13806b;color:#fff;font:800 11pt Inter}
h3{font:800 11.5pt Inter;color:#b3261e;margin:4mm 0 1.5mm;break-after:avoid}
ul{margin:0 0 2.5mm;padding:0;list-style:none}
li.li,li.li2{position:relative;padding-left:6mm;margin:0 0 1.6mm;break-inside:avoid}
li.li::before{content:"";position:absolute;left:1mm;top:2.1mm;width:2.2mm;height:2.2mm;border-radius:50%;background:#13806b}
li.li2{padding-left:12mm}li.li2::before{content:"";position:absolute;left:7mm;top:2.1mm;width:1.8mm;height:1.8mm;border-radius:50%;border:1.5px solid #13806b}
mark{background:#fff3a0;color:inherit;padding:0 .8mm;border-radius:.8mm}
em{font-style:normal;color:#b3261e;font-weight:700}
.neet{display:inline-block;font:800 7pt/1 Inter;letter-spacing:.06em;color:#fff;background:#e8492f;border-radius:99px;padding:1mm 2.2mm;vertical-align:1px;white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:9.6pt;margin:1.5mm 0 3.5mm;break-inside:auto}
thead{display:table-header-group}tr{break-inside:avoid}
th{background:#0f5f55;color:#fff;text-align:left;font-weight:700;padding:1.8mm 2.6mm;vertical-align:bottom}
td{border:1px solid #cfe3dc;padding:1.6mm 2.6mm;vertical-align:top}tbody tr:nth-child(even) td{background:#f1f8f5}
table.wide{font-size:8.8pt}table.wide th,table.wide td{padding:1.4mm 1.8mm}
.flow{display:flex;flex-direction:column;align-items:center;margin:2mm 0 3.5mm;break-inside:avoid}
.flow div{border:1.5px solid #13806b;background:#f1f8f5;border-radius:2.5mm;padding:1.3mm 5mm;text-align:center;max-width:150mm}
.flow i{font-style:normal;color:#b3261e;font-weight:800;line-height:1.3}
.box{border-left:4px solid #e0a000;background:#fff7e0;border-radius:2.5mm;padding:2.5mm 4.5mm;margin:2mm 0 3.5mm;break-inside:avoid}
.box>b{display:block;color:#8a5a00;font-weight:800;margin-bottom:.8mm}
.center{text-align:center;background:#eef6ff;border:1px dashed #6b9bd1;border-radius:2.5mm;padding:2.5mm 4mm;margin:2mm 0 3.5mm;break-inside:avoid}
.last{break-before:page}.last .lead{color:#4b5a63;margin:0 0 3mm}
.last ol{margin:0;padding-left:7mm}.last ol li{margin:0 0 1.8mm;break-inside:avoid}.last ol li::marker{color:#e8492f;font-weight:800}
.last small{display:block;font:600 8pt Inter;color:#6b7a82}
sub,sup{line-height:0}`;

function page(R, b) {
  const cls = R.cls, k = cls === 'I PUC' ? 'XI' : 'XII';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="cover"><div class="top"><div class="logo">BAIO<small>LEARNING SYSTEM</small></div><div>${cls} Biology · Chapter ${R.chapter}</div></div>
<div><span class="k">NARENDRA SIR'S TYPED NOTES 2</span><h1>${R.title}</h1>
<div class="sub">Point-wise notes for the whole chapter, checked line by line against NCERT Class ${k} Biology. Made for quick board revision and NEET / KCET practice.</div>
<div class="stats"><div><b>${b.sections}</b>topics</div><div><b>${b.neet}</b>NEET points</div><div><b>Free</b>BAIO app</div></div></div>
<div class="by"><div><b>Narendra Sir</b><br>Biology Educator · Founder &amp; CEO, BAIO Learning System</div>
<div class="key"><mark>highlight</mark> = must learn &nbsp; <em>red</em> = key term<br><span class="neet">NEET</span> = asked or likely in NEET</div></div></div>
${b.html}
</body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch(), p = await br.newPage();
  await p.route(/^https?:/, r => r.abort());
  const IX = path.join(OUT, 'index.json'), ix = fs.existsSync(IX) ? JSON.parse(fs.readFileSync(IX, 'utf8')) : {};
  for (const id of IDS) {
    const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DATA, id + '.js'), 'utf8'), c); const R = c.window.RN;
    const b = body(R), file = fileOf(R), out = path.join(OUT, file);
    await p.setContent(page(R, b), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px Inter,sans-serif;color:#6b7a82;padding:0 14mm;display:flex;justify-content:space-between"><span>Narendra Sir · BAIO Learning System · ${R.cls} Biology Ch ${R.chapter} · Typed Notes 2</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
    const n = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    ix[id] = { file, pages: n };
    console.log(id, '→', file, n, 'pages,', b.sections, 'topics,', b.neet, 'NEET points,', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
  }
  const sorted = {}; Object.keys(ix).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })).forEach(k => { sorted[k] = ix[k]; });
  fs.writeFileSync(IX, JSON.stringify(sorted, null, 1) + '\n');
  await br.close();
})();
