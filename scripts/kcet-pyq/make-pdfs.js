/* Year-wise KCET PYQ PDFs from the PYQ hub data (the same questions, chapter tags and answers as pyq.html).
   usage (repo root): KCET_PDF_OUT=../BAIO-Media/exam-corner/kcet-papers node scripts/kcet-pyq/make-pdfs.js
   writes <KCET_PDF_OUT>/kcet-<year>-<subject>.pdf  (Biology 2015–2026, Physics/Chemistry/Maths 2019–2026). The PDFs are
   served from the BAIO-Media repo, so point KCET_PDF_OUT at its exam-corner/kcet-papers folder. */
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.resolve(process.env.KCET_PDF_OUT || path.join(ROOT, 'exam-corner', 'kcet-papers'));

global.window = {};
require(path.join(ROOT, 'pyq/pyq-kcet.js'));
require(path.join(ROOT, 'pyq/pyq-kcet-papers.js'));
const Q = window.PYQ.map(q => Object.assign({s: 'bio', ex: 'KCET'}, q)).filter(q => q.ex === 'KCET');
const html = fs.readFileSync(path.join(ROOT, 'pyq.html'), 'utf8');
const CH = eval('(' + html.match(/const CH = (\{[\s\S]*?\n\});/)[1] + ')');
const SUB = {phy: ['physics', 'Physics'], che: ['chemistry', 'Chemistry'], mat: ['maths', 'Mathematics'], bio: ['biology', 'Biology']};
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const lab = (q, i) => q.ol ? (q.ol === '1234' ? '(' + (i + 1) + ')' : '(' + q.ol[i] + ')') : '(' + 'ABCD'[i] + ')';
const chTag = id => (id.startsWith('pu1-') ? 'I PUC' : id.startsWith('pu2-') ? 'II PUC' : 'Lab') + (/-ch(\d+)$/.test(id) ? ' Ch ' + id.match(/-ch(\d+)$/)[1] : '') + ' · ' + (CH[id] ? CH[id][0] : '');
const KI = 'pyq-assets/kcet/';

const CSS = `
@page{size:A4;margin:14mm 12mm 16mm}
*{box-sizing:border-box}
body{font:10.5pt/1.45 Inter,'Segoe UI',Arial,sans-serif;color:#1d2420;margin:0;width:186mm}
.hd{border:1.5px solid #13977F;border-radius:10px;padding:10px 14px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.hd .b{font-size:8.5pt;font-weight:800;letter-spacing:.08em;color:#13977F;text-transform:uppercase}
.hd h1{margin:2px 0 2px;font-size:19pt;color:#8a6a12}
.hd p{margin:0;font-size:8.8pt;color:#556}
.hd .yr{font:800 26pt Arial,sans-serif;color:#13977F}
.cols{column-count:2;column-gap:7mm;column-rule:1px solid #e3e3e3}
.q{break-inside:avoid;margin:0 0 9px;padding-bottom:7px;border-bottom:1px dashed #ddd}
.tg{font-size:7.6pt;font-weight:700;color:#13977F;margin-bottom:3px}
.tg b{color:#8a6a12;margin-right:4px}
.qt{font-weight:600}
.qt img,.sol img{display:block;max-width:100%;height:auto;margin:2px 0}
img.qf{max-height:55mm;margin:4px auto}
img.qf[src*="k2019-q36"]{max-height:none;width:100%}
ol.o{list-style:none;margin:4px 0 0;padding:0;font-weight:400}
ol.o li{margin:1px 0;padding-left:22px;text-indent:-22px}
table.ml{border-collapse:collapse;width:100%;margin:4px 0;font-size:9pt}
table.ml th,table.ml td{border:1px solid #bbb;padding:2px 4px;text-align:left;vertical-align:top}
table.ml.tt2 td{border-color:transparent}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.92em;line-height:1.2;margin:0 2px}
.fr>span{display:block;padding:0 2px;text-indent:0}
.fr>span:first-child{border-bottom:1px solid currentColor}
.rt{border-top:1px solid currentColor;padding:0 1px;margin-left:1px}
.vec{position:relative;display:inline-block}
.vec::after{content:'\\2192';position:absolute;left:0;right:0;top:-.72em;text-align:center;font-size:.72em;line-height:1}
.qt img.qm{display:inline-block;vertical-align:middle;margin:1px 0}
h2{font-size:13pt;color:#8a6a12;margin:0 0 6px;border-bottom:2px solid #D4AF37;padding-bottom:3px}
.key{display:grid;grid-template-columns:repeat(6,1fr);gap:3px 8px;font-size:9pt;margin-bottom:10px}
.key span{border:1px solid #e0e0e0;border-radius:4px;padding:2px 5px}
.key b{color:#13977F}
.sol{break-inside:avoid;margin:0 0 7px;padding-bottom:5px;border-bottom:1px dashed #ddd;font-size:9.4pt}
.sol .a{font-weight:800;color:#13977F}
.pb{break-before:page}
.page{height:266mm;display:flex;flex-direction:column;break-after:page;overflow:hidden}
.row{flex:1;display:flex;min-height:0}
.col{flex:1;min-width:0;overflow:hidden}
.col+.col{border-left:1px solid #e3e3e3;margin-left:3.5mm;padding-left:3.5mm}
.col:first-child{margin-right:0;padding-right:3.5mm}
.q.cont .tg{color:#999}
#qsrc{position:absolute;left:-9999px;width:89mm}
.note{font-size:8pt;color:#667;margin:6px 0 0}
`;

/* Lays the questions out page by page in two columns, in paper order. A question that does not fit the space left in a
   column is first tried with its picture shrunk (down to 75%), then (typed questions) split between the question and its
   options; only then does it move to the next column. This keeps tall figures from leaving half-empty columns. */
const PACK = `(${function () {
  const hd = document.getElementById('hd'), host = document.getElementById('host');
  const items = [...document.getElementById('qsrc').children];
  let cols, ci;
  const div = c => { const d = document.createElement('div'); d.className = c; return d; };
  const newPage = first => { const pg = div('page'); if (first) pg.appendChild(hd); const row = div('row'); cols = [div('col'), div('col')]; row.append(...cols); pg.append(row); host.append(pg); ci = 0; };
  const fits = c => !c.lastElementChild || c.lastElementChild.getBoundingClientRect().bottom <= c.getBoundingClientRect().bottom + 0.5;
  const shrink = (el, c) => {
    const img = el.querySelector('img:not(.qm)'); if (!img) return false;
    const over = el.getBoundingClientRect().bottom - c.getBoundingClientRect().bottom, r = img.getBoundingClientRect();
    const k = (r.height - over - 2) / r.height;
    if (k < 0.75) return false;
    img.style.width = (r.width * k) + 'px'; img.style.height = 'auto';
    if (fits(c)) return true;
    img.style.width = ''; img.style.height = ''; return false;
  };
  const split = (el, c) => {
    const ol = el.querySelector('ol.o'); if (!ol || el.classList.contains('cont')) return null;
    const rest = div('q cont'); const tg = el.querySelector('.tg').cloneNode(true); tg.lastChild.textContent = ' (contd.)';
    const qt = div('qt'); rest.append(tg, qt); qt.append(ol);
    if (fits(c) && el.querySelector('.qt').textContent.trim()) return rest;
    el.querySelector('.qt').append(ol); return null;
  };
  newPage(true);
  const place = el => {
    for (;;) {
      const c = cols[ci]; c.appendChild(el);
      if (fits(c) || shrink(el, c)) return;
      if (c.children.length > 1) { const rest = split(el, c); if (rest) { el.style.borderBottom = 'none'; return place(rest); } }
      if (c.children.length === 1) { const img = el.querySelector('img:not(.qm)'); if (img) img.style.maxHeight = (c.getBoundingClientRect().height - 60) + 'px'; return; }
      c.removeChild(el); ci++; if (ci > 1) newPage(false);
    }
  };
  items.forEach(place);
  document.getElementById('qsrc').remove();
  window.__packed = true;
}})();`;

const eager = h => String(h).replace(/ loading="lazy"/g, '');  // off-screen lazy images never load while packing

function paperHtml(list, y, s) {
  const fromPaper = list.some(q => q.qi || q.xi);  // typed from the solved paper (or its crop), with worked solutions
  const ans = q => q.a.length === 4 ? 'any (bonus)' : q.a.map(i => lab(q, i)).join(' & ');
  const qs = list.map(q => {
    let body = q.qi ? `<img src="${KI}${q.qi}.webp" width="${q.qw}" alt="">`
      : `${eager(q.q)}${q.img ? `<img class="qf" src="${esc(q.img)}" alt="">` : ''}<ol class="o">${q.o.map((o, i) => `<li><b>${lab(q, i)}</b> ${eager(o)}</li>`).join('')}</ol>`;
    const tg = `<div class="tg"><b>Q${q.n}</b>${esc(chTag(q.ch))}</div>`;
    return `<div class="q" data-n="${q.n}">${tg}<div class="qt">${body}</div></div>`;
  }).join('');
  const key = list.map(q => `<span><b>Q${q.n}</b> ${ans(q)}</span>`).join('');
  const sols = list.filter(q => q.x || q.xw).map(q => `<div class="sol"><span class="a">Q${q.n} · Answer ${ans(q)}</span>${q.x ? ' — ' + q.x : ''}${q.xw ? `<img src="${KI}${q.xi || q.qi}-s.webp" width="${q.xw}" alt="">` : ''}</div>`).join('');
  const src = fromPaper ? 'Typed from the solved KCET paper, with its answers and worked solutions.' : 'From the official KEA question paper; answers from KEA\'s answer key.';
  return `<!doctype html><html><head><meta charset="utf-8"><base href="file://${ROOT}/"><style>${CSS}</style></head><body>
  <div class="hd" id="hd"><div><div class="b">BAIO Learning System · KCET PYQs</div><h1>KCET ${y} · ${SUB[s][1]}</h1>
  <p>${list.length} questions in paper order, each tagged with its NCERT chapter. Answer key${sols ? ' and solutions' : ''} at the end.</p>
  <p class="note">${src} Questions on topics no longer in the NCERT syllabus and grace-mark questions are left out. Practise these online: BAIO app → NEET &amp; KCET PYQs.</p></div><div class="yr">${y}</div></div>
  <div id="qsrc">${qs}</div><div id="host"></div><script>${PACK}</script>
  <div class="pb"><h2>Answer key</h2><div class="key">${key}</div>
  ${sols ? `<h2>${fromPaper ? 'Worked solutions' : 'Explanations'}</h2><div class="cols">${sols}</div>` : ''}</div>
  </body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.emulateMedia({media: 'print'});
  const tmp = path.join(OUT, '.tmp.html');
  let n = 0;
  for (const s of ['phy', 'che', 'mat', 'bio']) {
    const years = [...new Set(Q.filter(q => q.s === s).map(q => q.y))].sort();
    for (const y of years) {
      const list = Q.filter(q => q.s === s && q.y === y).sort((a, b) => a.n - b.n);
      fs.writeFileSync(tmp, paperHtml(list, y, s));
      await p.goto('file://' + tmp, {waitUntil: 'load'});
      await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
      await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
      await p.waitForFunction(() => window.__packed === true, null, {timeout: 120000});
      const broken = await p.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')));
      if (broken.length) console.log('BROKEN', s, y, broken);
      const f = path.join(OUT, `kcet-${y}-${SUB[s][0]}.pdf`);
      await p.pdf({path: f, format: 'A4', printBackground: true, displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: `<div style="font:8px Arial;color:#888;width:100%;padding:0 12mm;display:flex;justify-content:space-between"><span>BAIO Learning System · KCET ${y} ${SUB[s][1]} PYQs</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
        margin: {top: '14mm', bottom: '16mm', left: '12mm', right: '12mm'}});
      console.log(path.basename(f), list.length, (fs.statSync(f).size / 1024).toFixed(0) + ' KB');
      n++;
    }
  }
  fs.unlinkSync(tmp);
  await b.close();
  console.log(n, 'PDFs');
})();
