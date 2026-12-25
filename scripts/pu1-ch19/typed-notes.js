/* Narendra Sir's Typed Notes (A4 PDF) for Ch19, built from the Study Mode content in study.js with the NCERT
   Class XI figures -> pu1-ch19-assets/pdf-typed_notes.pdf and manifest.tnPages.
   Run from the repo root (needs Playwright): node scripts/pu1-ch19/typed-notes.js */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), A = path.join(ROOT, 'pu1-ch19-assets');
const S = require('./study.js');
/* NCERT figure after a topic's sections: [figure number, caption] */
const FIG = { endo: [['1', 'Location of endocrine glands in the human body']], hypo: [['2', 'Diagrammatic representation of pituitary and its relationship with hypothalamus']],
  thyroid: [['3', 'Diagrammatic view of the position of thyroid and parathyroid (a) ventral side (b) dorsal side']], adrenal: [['4', 'Diagrammatic representation of (a) adrenal gland above kidney (b) section showing two parts of adrenal gland']],
  mechanism: [['5a', 'Diagrammatic representation of the mechanism of hormone action: (a) protein hormone'], ['5b', '(b) steroid hormone']] };
const img = n => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(A, 'ncert-fig-19-' + n + '.jpg')).toString('base64');
const topic = (t, i) => { const s = S.study[t.id], f = FIG[t.id];
  return `<section class="topic"><div class="head"><h2><span>${i + 1}</span>${t.name}</h2>
  <div class="recap"><b>Quick recap</b><ul>${s.recap.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
  ${s.sections.map(x => `<h3>${x.h}</h3><p>${x.body}</p>`).join('')}
  ${f ? f.map(g => `<figure><img src="${img(g[0])}"><figcaption>NCERT Class XI Fig. 19.${g[0].replace(/[ab]$/, ' ($&)')} · ${g[1]}</figcaption></figure>`).join('') : ''}
  ${s.table ? `<div class="tb"><h3>${s.table.title}</h3><table><thead><tr>${s.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
  ${s.keyList ? `<div class="key"><b>${s.keyList.title}</b><ul>${s.keyList.items.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}</section>`; };
const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:16mm 14mm 18mm}
*{box-sizing:border-box}body{font:400 10.6pt/1.55 Inter,sans-serif;color:#1b2333;margin:0}
.cover{height:250mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:linear-gradient(150deg,#5a1236,#a8325e 60%,#d9603b);color:#fff;border-radius:6mm;page-break-after:always;padding:20mm}
.cover .k{font:800 11pt Inter;letter-spacing:3px;color:#ffd86b}.cover h1{font:900 34pt/1.1 Inter;margin:8mm 0 4mm}.cover p{font:500 12pt/1.6 Inter;opacity:.92;margin:0}
.cover img{width:120mm;margin-top:10mm;border-radius:4mm;background:#fff;padding:3mm}
.topic{break-before:auto}.topic+.topic{margin-top:9mm}.head{break-inside:avoid}h2{font:900 18pt/1.2 Inter;color:#2b2f8f;border-bottom:3px solid #6c48d6;padding-bottom:2mm;margin:0 0 4mm;display:flex;gap:3mm;align-items:center}
h2 span{display:inline-flex;width:10mm;height:10mm;border-radius:50%;background:#6c48d6;color:#fff;font:800 13pt Inter;align-items:center;justify-content:center;flex:none}
h3{break-after:avoid;font:800 12pt Inter;color:#0d6e5c;margin:5mm 0 1.5mm}p{margin:0 0 2mm;text-align:justify}b{color:#b3261e}
.recap,.key{border-radius:3mm;padding:3mm 5mm;margin:2mm 0 3mm;break-inside:avoid}.recap{background:#eef0ff;border-left:4px solid #3b3fb0}.key{background:#fff6e0;border-left:4px solid #e0a000}
.recap>b,.key>b{color:#2b2f8f;font-weight:800}ul{margin:1.5mm 0 0;padding-left:5mm}li{margin:.8mm 0}
h3+p{break-before:avoid}.tb h3{break-after:avoid}tr{break-inside:avoid}thead{display:table-header-group}tbody tr:nth-child(-n+2),tbody tr:nth-last-child(2){break-after:avoid}figure{margin:4mm 0;text-align:center;break-inside:avoid}figure img{max-width:100%;max-height:96mm}figcaption{font:600 9pt Inter;color:#5b6578;margin-top:1.5mm}
table{border-collapse:collapse;width:100%;font-size:9.6pt;margin:1mm 0 3mm}th{background:#2b2f8f;color:#fff;text-align:left;padding:2mm 3mm}td{border:1px solid #d5d9ee;padding:1.8mm 3mm;vertical-align:top}tr:nth-child(even) td{background:#f6f7ff}
</style></head><body>
<div class="cover"><div class="k">PU-I BIOLOGY · CHAPTER 19 · TYPED NOTES</div><h1>Chemical Coordination<br>and Integration</h1>
<p>Narendra Sir · Biology Educator<br>Founder &amp; CEO, BAIO Learning System</p><img src="${img(1)}"></div>
${S.topics.map(topic).join('\n')}
</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.route(/^https?:\/\/(?!fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const out = path.join(A, 'pdf-typed_notes.pdf');
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font:8px Inter,sans-serif;color:#6b7280;padding:0 14mm;display:flex;justify-content:space-between"><span>Narendra Sir · BAIO Learning System · PU-I Ch 19 Typed Notes</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>' });
  await b.close();
  const n = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  const mf = path.join(A, 'manifest.json'), M = JSON.parse(fs.readFileSync(mf, 'utf8')); M.tnPages = n; fs.writeFileSync(mf, JSON.stringify(M, null, 1));
  console.log('typed notes', n, 'pages', (fs.statSync(out).size / 1024).toFixed(0) + ' KB'); })();
