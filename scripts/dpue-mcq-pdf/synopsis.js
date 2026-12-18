// DPUE CET chapter synopses as BAIO-branded PDFs: one per chapter plus one with all chapters.
// Text comes from dpue-mcq/synopsis-pu2.js / synopsis-pu1.js (typed from the DPUE material).
// Writes to $OUT, default ../BAIO-Media/exam-corner/dpue-cet-mcq (publish them in the BAIO-Media repo; PDFs are gitignored here).
// Run: node scripts/dpue-mcq-pdf/synopsis.js          (II PUC: dpue-cet-mcq-synopsis-*.pdf)
//      CLS=pu1 node scripts/dpue-mcq-pdf/synopsis.js  (I PUC: exam-corner/dpue-cet-mcq-pu1/dpue-cet-mcq-pu1-synopsis-*.pdf)
// Prints the page count of each PDF (copy them into the spg/sAllPg values in dpue-cet-mcq.html).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const PU1 = process.env.CLS === 'pu1';
const CLASS = PU1 ? 'I PUC' : 'II PUC', FP = (PU1 ? 'dpue-cet-mcq-pu1' : 'dpue-cet-mcq') + '-synopsis';
const OUT = process.env.OUT || path.join(ROOT, '..', 'BAIO-Media', 'exam-corner', PU1 ? 'dpue-cet-mcq-pu1' : 'dpue-cet-mcq');
const ctx = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'dpue-mcq', PU1 ? 'synopsis-pu1.js' : 'synopsis-pu2.js'), 'utf8'), ctx);
const D = ctx.window[PU1 ? 'DPUE_SYN1' : 'DPUE_SYN'], CHS = Object.keys(D).map(Number).sort((a, b) => a - b);
const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const LOGO = b64('icon-192.png', 'image/png'), APPQR = b64('qr-code.png', 'image/png');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const css = `
@page{size:A4}
*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:10.4pt;line-height:1.42;color:#111;margin:0}
.wm{position:fixed;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:50}
.wm div{transform:rotate(-38deg);text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;color:rgba(14,107,79,.07);white-space:nowrap;line-height:1.05}
.wm b{display:block;font-size:92pt;letter-spacing:10px}.wm span{display:block;font-size:34pt;letter-spacing:5px}
.brand{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:9px;background:linear-gradient(120deg,#0B6F5E,#0F8F7A 60%,#14B8A6);color:#fff;margin-bottom:7px}
.brand img{width:38px;height:38px;border-radius:9px;flex:none;border:2px solid rgba(255,255,255,.7)}
.brand .bt{flex:1;min-width:0;font-family:'DejaVu Sans',Arial,sans-serif}
.brand .bt b{display:block;font-size:13.5pt;letter-spacing:.3px}.brand .bt small{display:block;font-size:8.6pt;opacity:.92}
.brand .tg{font:800 9pt 'DejaVu Sans',Arial,sans-serif;background:#FFD23F;color:#3A2600;border-radius:99px;padding:4px 10px;white-space:nowrap}
.hd{text-align:center;border-bottom:2px solid #111;padding-bottom:5px;margin-bottom:8px}
.hd .t0{font-size:9.2pt;letter-spacing:.3px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:14pt;margin-top:2px}
.hd .t2{font-weight:700;font-size:11pt;margin-top:1px}
.ch{break-before:page}
.syn{position:relative;z-index:1}
.syn h3{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12pt;color:#0B6F5E;margin:11px 0 4px;border-bottom:1.5px solid #0B6F5E;padding-bottom:2px;break-after:avoid}
.syn h4{font-family:'DejaVu Sans',Arial,sans-serif;font-size:10.6pt;color:#14423A;margin:8px 0 3px;break-after:avoid}
.syn p{margin:3px 0 4px;text-align:justify}
.syn ul{margin:2px 0 5px 0;padding-left:17px}.syn ul ul{margin:1px 0 2px;list-style:circle}
.syn li{margin:1.5px 0;text-align:justify}
.syn .eq{text-align:center;margin:6px 0;font-size:10.6pt}
.syn table{border-collapse:collapse;width:100%;font-size:9.3pt;margin:5px 0 7px;page-break-inside:auto}
.syn td,.syn th{border:1px solid #777;padding:3px 6px;vertical-align:top;text-align:left}
.syn th{background:#E8F3EF;font-family:'DejaVu Sans',Arial,sans-serif;font-size:9pt}
.syn tr{page-break-inside:avoid}
.src{font-size:8.6pt;color:#444;margin-top:8px}
.toc{width:100%;border-collapse:collapse}.toc td,.toc th{font-size:10pt;border:1px solid #777;padding:3px 6px;text-align:left}.toc th{background:#E8F3EF}
.promo{margin-top:10px;display:flex;gap:12px;align-items:center;border:2px solid #0F8F7A;border-radius:10px;padding:9px 12px;page-break-inside:avoid;font-family:'DejaVu Sans',Arial,sans-serif}
.promo img{width:74px;height:74px;flex:none}
.promo b{font-size:12pt;color:#0B6F5E;display:block}
.promo p{margin:2px 0 0;font-size:8.6pt;line-height:1.38}
`;
const brand = (tag) => `<div class="brand"><img src="${LOGO}"><div class="bt"><b>BAIO Learning System</b><small>Biology by Narendra Sir · DPUE CET synopsis · free in the BAIO app</small></div><span class="tg">${tag}</span></div>`;
const head = (c) => `<div class="hd"><div class="t0">DPUE Karnataka · 2026-27 Biology CET material · ${CLASS}</div><div class="t1">Chapter ${c}: ${esc(D[c].t)}</div><div class="t2">Synopsis · quick revision notes</div></div>`;
const promo = `<div class="promo"><img src="${APPQR}"><div><b>Then practise the DPUE CET MCQs in the BAIO app</b><p>Every MCQ of this chapter with an instant answer check, your score and a retry of the ones you got wrong. The MCQs are also a free PDF, with figures and the answer key. Free in the BAIO app: Free Tools → DPUE CET MCQs.</p></div></div>`;
const src = `<p class="src">Typed from the synopsis pages of the DPUE Karnataka 2026-27 ${CLASS} Biology CET material, for revision. Formulas and tables are typed as printed.</p>`;
const chapter = (c, first) => `<div class="${first ? '' : 'ch'}">${brand('SYNOPSIS · CH ' + c)}${head(c)}<div class="syn">${D[c].h}</div>${first ? src + promo : ''}</div>`;
const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wm"><div><b>BAIO</b><span>NARENDRA SIR</span></div></div>${body}</body></html>`;
const pad = (c) => (c < 10 ? '0' : '') + c;

(async () => {
  const {chromium} = require('playwright');
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch();
  const jobs = CHS.map(c => ({file: `${FP}-ch${pad(c)}.pdf`, html: doc(chapter(c, true)), label: `Chapter ${c}: ${D[c].t}`}));
  const toc = `${brand('SYNOPSIS · ALL CHAPTERS')}<div class="hd"><div class="t0">DPUE Karnataka · 2026-27 Biology CET material · ${CLASS}</div><div class="t1">DPUE CET synopsis · All chapters</div><div class="t2">Quick revision notes for ${CHS.length} chapters</div></div>
<table class="toc"><tr><th>Ch</th><th>Chapter</th></tr>${CHS.map(c => `<tr><td>${c}</td><td>${esc(D[c].t)}</td></tr>`).join('')}</table>${src}${promo}`;
  jobs.push({file: `${FP}-all-chapters.pdf`, html: doc(toc + CHS.map(c => chapter(c, false)).join('')), label: 'All chapters'});
  const pages = {};
  for (const j of jobs) {
    const p = await b.newPage();
    await p.setContent(j.html, {waitUntil: 'load'});
    const file = path.join(OUT, j.file);
    await p.pdf({path: file, format: 'A4', printBackground: true, margin: {top: '10mm', bottom: '13mm', left: '13mm', right: '13mm'},
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px Arial,sans-serif;color:#0B6F5E;padding:0 13mm;display:flex;justify-content:space-between"><span><b>BAIO Learning System · Narendra Sir</b> · DPUE CET synopsis · ${CLASS} · ${esc(j.label)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`});
    await p.close();
    const n = (fs.readFileSync(file, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    pages[j.file.replace(/^.*-(ch\d\d|all-chapters)\.pdf$/, '$1')] = n;
    console.log('wrote', j.file, n + ' pages', Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
  await b.close();
  console.log(JSON.stringify(pages));
})();
