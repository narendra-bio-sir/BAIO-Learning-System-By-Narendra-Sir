/* PU-I chapter kit: rendered assets, all made from the chapter's own content (study.js, more.js, chapter.js).
   node scripts/pu1-bio-kit/assets.js 14 [cover|cn|hw|tn|dg|mm|qc|all]
     cover  pu1-chNN-assets/cover-thumb.jpg (1920x1080, the first/last slide of the decks)
     cn     Colour Notes pages  pu1-chNN-assets/colour-notes/page-NN.jpg  (manifest.cnPages)
     hw     Handwritten Notes   pu1-chNN-assets/pdf-handwritten_notes.pdf (manifest.hwPages)
     tn     Typed Notes with NCERT figures  pu1-chNN-assets/pdf-typed_notes.pdf (manifest.tnPages)
     dg     Important Diagrams  pu1-chNN-assets/pdf-diagrams.pdf
     mm     One-page mind map   pu1-chNN-assets/mindmap.jpg
     qc     Chapter Quick Card  important-cards/pu1-chNN.jpg
   The PDFs are published from the BAIO-Media repo (never committed here). Needs Playwright and Pillow. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const K = require('./load.js')(process.argv[2]);
const { S, M, C, n: N } = K, CSS = require('./css.json');
const what = process.argv[3] || 'all';
const A = K.AP, man = () => { try { return JSON.parse(fs.readFileSync(path.join(A, 'manifest.json'), 'utf8')); } catch (e) { return {}; } };
const setMan = o => { const m = man(); Object.assign(m, o); fs.writeFileSync(path.join(A, 'manifest.json'), JSON.stringify(m, null, 1)); };
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Kalam:wght@400;700&family=Patrick+Hand&family=Poppins:ital,wght@0,700;0,800;0,900;1,800&display=swap" rel="stylesheet">';
const figNo = f => N + '.' + f.replace(/^(\d+)([a-z])$/, '$1 ($2)');
const toPdf = (out, files) => execFileSync(process.env.PY || 'python3', ['-c', 'import sys;from PIL import Image;ims=[Image.open(f).convert("RGB") for f in sys.argv[2:]];ims[0].save(sys.argv[1],save_all=True,append_images=ims[1:],resolution=150)', out, ...files]);
const split2 = t => { const w = t.replace(/&amp;/g, '&').split(' '); const k = Math.ceil(w.length / 2); return [w.slice(0, k).join(' '), w.slice(k).join(' ')].map(x => x.replace(/&/g, '&amp;')); };
const tbl = t => `<table><tr>${t.headers.map(h => `<th>${h}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X = require('./text.js');

(async () => {
  const srv = require('./serve.js')(); const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', e => console.log('PAGE ERROR', e.message));
  await p.goto(srv.url + 'scripts/pu1-bio-kit/load.js');   /* same origin as the images */
  const IMG = f => srv.url + K.A + '/ncert-fig-' + N + '-' + f + '.jpg';
  async function shot(html, w, h, file, q){
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => { window.FIT = undefined; });   /* setContent keeps window globals from the last page */
    await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    await p.waitForFunction(() => [...document.images].every(im => im.complete)); await p.waitForTimeout(120);
    const r = await p.evaluate(() => window.FIT ? window.FIT() : false);
    if (file) await p.screenshot({ path: file, type: 'jpeg', quality: q || 86 });
    return r;
  }
  const run = k => what === 'all' || what === k;

  /* ---------- deck cover (first and last slide) ---------- */
  if (run('cover')){
    const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS.cv.replace('url(cover-person.jpg)', 'url(' + srv.url + 'scripts/pu1-bio-kit/cover-person.jpg)')}</style></head><body>
<div class="ph"></div><div class="logo">BAIO<i>${C.icon}</i><small>Learning System</small></div><div class="brush">PU1 Biology</div><div class="tag">Chapter <b>${N}</b></div>
<div class="big">${C.big[0]}<em>${C.big[1]}</em></div><div class="chips">${C.coverChips.map(c => `<div class="chip">${c}</div>`).join('')}</div>
<div class="card"><img src="${IMG(C.coverFig)}"></div></body></html>`;
    await shot(html, 1920, 1080, path.join(A, 'cover-thumb.jpg'), 88); console.log('cover-thumb.jpg');
  }

  /* ---------- Colour Notes: one page per topic ---------- */
  if (run('cn')){
    const out = path.join(A, 'colour-notes'); fs.mkdirSync(out, { recursive: true });
    const COL = ['#1f8a4c', '#1f6fb0', '#d9761e', '#6c48d6', '#d63c3c', '#0d7f70'];
    const pages = S.topics.map((t, i) => { const d = S.study[t.id], figs = (C.cnFigs || {})[t.id] || (C.topicFigs || {})[t.id] || [];   /* cnFigs: optional colour-notes override (max two figures a page) */
      const [t1, t2] = split2(t.name);
      const secs = [[COL[0], 'Quick recap', `<ul>${d.recap.map(x => `<li>${x}</li>`).join('')}</ul>`, 'full']];
      if (figs.length > 1) secs[0][2] = secs[0][2];
      figs.forEach((f, k) => secs.push([COL[(k + 1) % 6], 'NCERT Fig. ' + figNo(f), `<img src="${IMG(f)}">`, figs.length === 1 ? 'full' : '']));
      secs.push([COL[2], d.table.title, tbl(d.table), 'full']);
      d.sections.slice(0, figs.length ? 0 : 2).forEach((s, k) => secs.push([COL[(k + 3) % 6], s.h, `<p>${X.displaySentences(s.body).slice(0, 2).join(' ')}</p>`, '']));
      if (!figs.length)   /* topic with an NCERT figure: leave the key list out (the recap covers it) so the figure stays large */
        secs.push([COL[4], d.keyList.title, `<div class="note"><ul>${d.keyList.items.map(x => `<li>${x}</li>`).join('')}</ul></div>`, 'full']);
      return { t1, t2, tag: `Topic ${i + 1} of ${S.topics.length}`, secs }; });
    for (const [i, pg] of pages.entries()){
      const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS.cn}
.sb p{margin:0}.note ul{margin:0}.note li{margin:3px 0 3px 20px}</style></head><body><div class="hero"><div class="logo">BAIO<small>Learning System</small></div>
<div class="who">Narendra Sir <span>Biology Educator, Founder/CEO</span></div><div class="cls">Class 11<br>BIOLOGY<small>NCERT BASED<br>SHORT NOTES</small></div>
<div class="h1">${pg.t1}<em>${pg.t2}</em></div><div class="tag">Chapter ${N} · ${C.title} · ${pg.tag}</div></div>
<div class="wrap">${pg.secs.map((s, k) => `<div class="sec ${s[3] || ''}" style="--c:${s[0]}"><div class="sh"><b>${k + 1}</b>${s[1]}</div><div class="sb">${s[2]}</div></div>`).join('')}</div>
<div class="ft"><div class="row"><span>📖 NCERT BASED</span><span>🎯 NEET FOCUSED</span><span>🧠 EASY REVISION</span><span>📝 CONCEPT CLARITY</span></div><div class="sig">Narendra Sir – Biology Educator, Founder/CEO<span>· BAIO Learning System</span></div></div><div class="pg">${i + 1} / ${pages.length}</div>
<script>window.OVER = () => document.querySelector('.wrap').getBoundingClientRect().bottom > 1448 - 124;
window.FIT = () => { let ih = 460, sh = 230, fs = 18.5; const st = document.documentElement.style;
  const h1 = document.querySelector('.h1'); for (let f = 50; h1.offsetHeight > 104 && f > 30; ){ f -= 2; h1.style.fontSize = f + 'px'; }   /* long topic names: keep the title on two lines */
  for (let k = 0; k < 60 && OVER(); k++){ ih *= .93; sh *= .93; if (k > 6) fs *= .975; st.setProperty('--ih', ih + 'px'); st.setProperty('--sh', sh + 'px'); st.setProperty('--fs', fs + 'px'); } return OVER(); };</script></body></html>`;
      const over = await shot(html, 1100, 1448, path.join(out, 'page-' + String(i + 1).padStart(2, '0') + '.jpg'));
      console.log('colour page', i + 1, over ? 'OVERFLOW' : 'ok');
    }
    setMan({ cnPages: pages.length });
  }

  /* ---------- Handwritten Notes: cover + two pages per topic ---------- */
  if (run('hw')){
    const st = '<span class="star">★</span>', im = f => `<div class="pic"><img src="${IMG(f)}"></div>`;
    const PG = [`<div class="cover"><h1>${C.big[0]}<br>${C.big[1]}</h1><p>PU-I Biology · Chapter ${N}<br>Handwritten notes by <b>Narendra Sir</b><br>Biology Educator · Founder/CEO, BAIO Learning System</p>${im(C.coverFig)}</div>`];
    S.topics.forEach((t, i) => { const d = S.study[t.id], figs = (C.topicFigs || {})[t.id] || [];
      const head = `<h1>${i + 1}. ${t.name}</h1>`;
      const pA = head + `<ul>${d.recap.map((x, k) => `<li>${k % 2 ? '' : st + ' '}${x}</li>`).join('')}</ul>` +
        (figs.length ? figs.map(im).join('') : d.sections.map(s => `<h2><u>${s.h}</u></h2><p>${X.displaySentences(s.body)[0]}</p>`).join(''));
      const pB = `<h1>${i + 1}b. ${t.name}</h1><h2><u>${d.table.title}</u></h2>${tbl(d.table)}<div class="box"><p>${st} <b>${d.keyList.title}</b></p><ul>${d.keyList.items.map(x => `<li>${x}</li>`).join('')}</ul></div>` +
        (figs.length ? d.sections.slice(0, 2).map(s => `<h2><u>${s.h}</u></h2><p>${X.displaySentences(s.body)[0]}</p>`).join('') : '');
      PG.push(pA, pB); });
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-hw-')), files = [];
    for (const [i, body] of PG.entries()){
      const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS.hw}
p,li{font-size:var(--hf,35px);line-height:calc(var(--hf,35px) * 1.54)}td,th{font-size:calc(var(--hf,35px) * .88);line-height:1.3}</style></head><body><div class="pg" id="pg">${body}</div><div class="foot"><span>Narendra Sir · Biology Educator · BAIO Learning System</span><span>${i + 1} / ${PG.length}</span></div>
<script>window.FIT = () => { let ph = 900, hf = 35; const r = document.documentElement.style, pg = document.getElementById('pg'); r.setProperty('--ph', ph + 'px');
  for (let k = 0; k < 60 && pg.scrollHeight > pg.clientHeight; k++){ if (ph > 380) ph *= .92; else hf *= .96; r.setProperty('--ph', ph + 'px'); r.setProperty('--hf', hf + 'px'); } return pg.scrollHeight > pg.clientHeight; };</script></body></html>`;
      const f = path.join(tmp, 'p' + String(i + 1).padStart(2, '0') + '.jpg');
      const over = await shot(html, 1240, 1754, f, 82); files.push(f); if (over) console.log('handwritten page', i + 1, 'OVERFLOW');
    }
    toPdf(path.join(A, 'pdf-handwritten_notes.pdf'), files); setMan({ hwPages: PG.length }); console.log('handwritten notes', PG.length, 'pages');
  }

  /* ---------- Typed Notes (A4, NCERT figures) ---------- */
  if (run('tn')){
    const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(A, 'ncert-fig-' + N + '-' + f + '.jpg')).toString('base64');
    const topic = (t, i) => { const s = S.study[t.id], f = (C.topicFigs || {})[t.id] || [];
      return `<section class="topic"><div class="head"><h2><span>${i + 1}</span>${t.name}</h2>
  <div class="recap"><b>Quick recap</b><ul>${s.recap.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
  ${s.sections.map(x => `<h3>${x.h}</h3><ul class="pts">${X.displaySentences(x.body).map(y => `<li>${y}</li>`).join('')}</ul>`).join('')}
  ${f.map(g => `<figure><img src="${img(g)}"><figcaption>NCERT Class XI Fig. ${figNo(g)} · ${C.figs[g]}</figcaption></figure>`).join('')}
  <div class="tb"><h3>${s.table.title}</h3><table><thead><tr>${s.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="key"><b>${s.keyList.title}</b><ul>${s.keyList.items.map(x => `<li>${x}</li>`).join('')}</ul></div></section>`; };
    const g = C.grad || ['#5a1236', '#a8325e', '#d9603b'];
    const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
@page{size:A4;margin:16mm 14mm 18mm}
*{box-sizing:border-box}body{font:400 10.6pt/1.55 Inter,sans-serif;color:#1b2333;margin:0}
.cover{height:250mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:linear-gradient(150deg,${g[0]},${g[1]} 60%,${g[2]});color:#fff;border-radius:6mm;page-break-after:always;padding:20mm}
.cover .k{font:800 11pt Inter;letter-spacing:3px;color:#ffd86b}.cover h1{font:900 34pt/1.1 Inter;margin:8mm 0 4mm}.cover p{font:500 12pt/1.6 Inter;opacity:.92;margin:0}
.cover img{width:120mm;margin-top:10mm;border-radius:4mm;background:#fff;padding:3mm}
.topic{break-before:auto}.topic+.topic{margin-top:9mm}.head{break-inside:avoid}h2{font:900 18pt/1.2 Inter;color:#2b2f8f;border-bottom:3px solid #6c48d6;padding-bottom:2mm;margin:0 0 4mm;display:flex;gap:3mm;align-items:center}
h2 span{display:inline-flex;width:10mm;height:10mm;border-radius:50%;background:#6c48d6;color:#fff;font:800 13pt Inter;align-items:center;justify-content:center;flex:none}
h3{break-after:avoid;font:800 12pt Inter;color:#0d6e5c;margin:5mm 0 1.5mm}p{margin:0 0 2mm;text-align:justify}b{color:#b3261e}
.recap,.key{border-radius:3mm;padding:3mm 5mm;margin:2mm 0 3mm;break-inside:avoid}.recap{background:#eef0ff;border-left:4px solid #3b3fb0}.key{background:#fff6e0;border-left:4px solid #e0a000}
.recap>b,.key>b{color:#2b2f8f;font-weight:800}ul{margin:1.5mm 0 0;padding-left:5mm}li{margin:.8mm 0}.pts{margin:1mm 0 2.5mm}.pts li{margin:1.3mm 0}.pts li::marker{color:#2b2f8f}
h3+p{break-before:avoid}.tb h3{break-after:avoid}tr{break-inside:avoid}thead{display:table-header-group}tbody tr:nth-child(-n+2),tbody tr:nth-last-child(2){break-after:avoid}figure{margin:4mm 0;text-align:center;break-inside:avoid}figure img{max-width:100%;max-height:96mm}figcaption{font:600 9pt Inter;color:#5b6578;margin-top:1.5mm}
table{border-collapse:collapse;width:100%;font-size:9.6pt;margin:1mm 0 3mm}th{background:#2b2f8f;color:#fff;text-align:left;padding:2mm 3mm}td{border:1px solid #d5d9ee;padding:1.8mm 3mm;vertical-align:top}tr:nth-child(even) td{background:#f6f7ff}
</style></head><body>
<div class="cover"><div class="k">PU-I BIOLOGY · CHAPTER ${N} · TYPED NOTES</div><h1>${C.big[0]}<br>${C.big[1]}</h1>
<p>Narendra Sir · Biology Educator<br>Founder &amp; CEO, BAIO Learning System</p><img src="${img(C.coverFig)}"></div>
${S.topics.map(topic).join('\n')}
</body></html>`;
    const q = await b.newPage();
    await q.route(/^https?:\/\/(?!fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    await q.setContent(html, { waitUntil: 'networkidle' }); await q.evaluate(() => document.fonts.ready);
    const out = path.join(A, 'pdf-typed_notes.pdf');
    await q.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px Inter,sans-serif;color:#6b7280;padding:0 14mm;display:flex;justify-content:space-between"><span>Narendra Sir · BAIO Learning System · PU-I Ch ${N} Typed Notes</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
    await q.close();
    const pages = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    setMan({ tnPages: pages }); console.log('typed notes', pages, 'pages', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
  }

  /* ---------- Important Diagrams PDF ---------- */
  if (run('dg')){
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-dg-')), files = [];
    const SEC = Object.fromEntries(M.diagramSections.map(s => [s.key, s.title]));
    for (const [i, d] of M.diagrams.entries()){
      const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1240px;height:1754px;font-family:Inter,sans-serif;background:#fffdf6;color:#14213d;position:relative}
.top{background:linear-gradient(120deg,#0b3d2e,#1b7a4f);color:#fff;padding:40px 60px 34px}.k{font:800 22px Inter;letter-spacing:3px;color:#f2d24b}
h1{font:900 54px/1.12 Inter;margin-top:12px}.b{margin-top:16px;display:flex;gap:14px}.b span{background:#fff;color:#0b3d2e;font:800 22px Inter;padding:6px 16px;border-radius:30px}
.fig{margin:36px 60px 0;height:1020px;background:#fff;border:3px solid #e3d9c2;border-radius:24px;display:flex;align-items:center;justify-content:center;padding:24px}
.fig img{max-width:100%;max-height:100%}.lab{margin:28px 60px 0;font:500 27px/1.5 Inter}.lab b{color:#0d7f70}
.ft{position:absolute;left:0;right:0;bottom:0;background:#0d1a33;color:#fff;padding:20px 60px;display:flex;justify-content:space-between;font:700 20px Inter}</style></head><body>
<div class="top"><div class="k">PU-I BIOLOGY · CHAPTER ${N} · IMPORTANT DIAGRAMS · ${SEC[d.key] || ''}</div><h1>${i + 1}. ${d.fig}</h1><div class="b"><span>${d.marks}</span><span>${d.prLabel}</span><span>📗 NCERT Class XI ${d.ncert}</span></div></div>
<div class="fig"><img src="${srv.url + K.A}/${d.src}"></div>
<div class="lab"><b>Labels to mark:</b> ${d.labels}</div>
<div class="ft"><span>Narendra Sir · Biology Educator · BAIO Learning System</span><span>${i + 1} / ${M.diagrams.length}</span></div></body></html>`;
      const f = path.join(tmp, 'd' + String(i + 1).padStart(2, '0') + '.jpg'); await shot(html, 1240, 1754, f, 84); files.push(f);
    }
    toPdf(path.join(A, 'pdf-diagrams.pdf'), files); console.log(files.length, 'diagram pages');
  }

  /* ---------- One-page mind map (from the tree) ---------- */
  if (run('mm')){
    const POS = [[60, 178, 405], [851, 178, 405], [1642, 178, 405], [60, 690, 325], [1642, 690, 325], [60, 1105, 385], [851, 1105, 385], [1642, 1105, 385]];
    const cards = M.tree.slice(0, 8).map((k, i) => { const t = S.topics[i]; const [x, y, h] = POS[i];
      return `<div class="card c${(i % 5) + 1}" style="left:${x}px;top:${y}px;height:${h}px"><div class="hd"><b>${i + 1}</b>${(C.icons || {})[t.id] || ''} ${t.name}</div><div class="bd">${k.groups.map(g => `<h5>${g.name}</h5><p>${g.detail}</p>`).join('')}</div></div>`; }).join('\n');
    const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS.mm}
.card .bd p{font-size:var(--mf,21.5px)}.card .hd{font-size:30px}</style></head><body>
<div class="kick">PU-I BIOLOGY · CHAPTER ${N} · ONE-PAGE MIND MAP</div><h1>${C.title} — <em>at a glance</em></h1>
<div class="by">Narendra Sir<span>Biology Educator · Founder/CEO, BAIO</span></div><svg width="2400" height="1560" id="lines"></svg>
${cards}
<div class="hub"><div class="i">${C.icon}</div><div class="t">${C.short || C.title}</div><div class="s">${S.topics.length} topics · NEET / KCET</div></div>
<div class="ft l">BAIO Learning System · PU-I Ch ${N} (NCERT Class XI)</div><div class="ft r">BAIO Learning System <span style="color:#6b7280;font-weight:500">· Narendra Sir</span></div>
<script>const hub=[1200,835], L=document.getElementById('lines');
const ends=[[409,583,'#6fb3a9'],[1200,583,'#c3a35a'],[1991,583,'#a493e6'],[758,845,'#d58a6c'],[1642,845,'#7aa7d2'],[409,1105,'#6fb3a9'],[1200,1105,'#c3a35a'],[1991,1105,'#a493e6']];
L.innerHTML=ends.map(([x,y,c])=>'<path d="M'+hub[0]+','+hub[1]+' Q'+(hub[0]+x)/2+','+(y<hub[1]?hub[1]-60:hub[1]+60)+' '+x+','+y+'" stroke="'+c+'" stroke-width="6" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="9" fill="'+c+'"/>').join('');
window.FIT = () => { let f = 21.5; const over = () => [...document.querySelectorAll('.card')].some(c => c.scrollHeight > c.clientHeight + 2);
  for (let k = 0; k < 30 && over(); k++){ f *= .96; document.documentElement.style.setProperty('--mf', f + 'px'); } return over(); };</script></body></html>`;
    const over = await shot(html, 2400, 1560, path.join(A, 'mindmap.jpg'), 86); console.log('mindmap.jpg', over ? 'OVERFLOW' : 'ok');
  }

  /* ---------- Chapter Quick Card ---------- */
  if (run('qc')){
    const col = ['#ef3e6e', '#f0832f', '#f1b81f', '#2fae6b', '#1f9bd6', '#7a4be0'];
    const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS.qc}
.r .t{position:static;width:auto;color:inherit;font:inherit;overflow:hidden;min-width:0}.r{white-space:nowrap}sub,sup{font-size:.62em;line-height:0}</style></head><body>
<div class="top"><div class="ic">${C.icon}</div><div class="k">✨ BAIO · CHAPTER QUICK CARD</div><div class="pill">I PUC BIOLOGY · CHAPTER ${N}</div><div class="t">${C.title}</div></div>
<div class="box b1" style="top:262px"><div class="h">📝 BOARD IMPORTANT<span>Karnataka PUC</span></div>
${C.qcard.board.map((x, i) => `<div class="r"><span class="n" style="background:${col[i]}">${i + 1}</span><span class="t">${x}</span></div>`).join('\n')}</div>
<div class="box b2" style="top:768px"><div class="h">🎯 NEET HIGH-YIELD<span>most asked · NEET 2013–26</span></div>
${C.qcard.neet.map((x, i) => `<div class="r"><span class="n" style="background:${col[i]}">${i + 1}</span><span class="t">${x}</span></div>`).join('\n')}</div>
<div class="ft"><div class="bb">B</div><div class="w">Narendra Sir<span>Biology Educator · Founder &amp; CEO, BAIO Learning System</span></div><div class="x"><b>📲 Full notes &amp; MCQs</b>in the BAIO app</div></div>
<script>window.FIT = () => [...document.querySelectorAll('.box')].some(bx => bx.getBoundingClientRect().bottom > (bx.classList.contains('b1') ? 755 : 1250));</script></body></html>`;
    const dir = path.join(K.ROOT, 'important-cards'); fs.mkdirSync(dir, { recursive: true });
    const over = await shot(html, 1080, 1350, path.join(dir, K.id + '.jpg'), 88); console.log('quick card', over ? 'OVERFLOW' : 'ok');
  }
  await b.close(); srv.close();
})();
