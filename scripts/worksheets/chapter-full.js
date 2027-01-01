/* Full Chapter Worksheet for the chapter apps (Downloads tab, above the topic-wise worksheets).
   Questions: the whole-chapter sheet of worksheets/data/<puc>-<ch>.json (PU Question Bank, in the chapter's
   2026-27 blueprint ratio; see scripts/worksheets/build.py full_counts). Layout: the topic worksheets' A4 look.
   The sheet is paginated in a headless browser so no question is cut at a page end.
   Writes <chapter assets>/worksheet-full-chapter.html for all 32 chapters.
   Run: python3 scripts/worksheets/build.py && node scripts/worksheets/chapter-full.js [1-15 2-3 ...] */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = 'worksheet-full-chapter.html';
const assetsDir = (puc, ch) => puc === 1 ? (ch === 2 || ch === 3 ? `ch${ch}/assets` : `pu1-ch${ch}-assets`) : (ch === 9 ? 'ch9/assets' : `pu2-ch${ch}-assets`);
module.exports = { FILE, assetsDir };
if (require.main !== module) return;

const { chromium } = require(process.env.NODE_PATH ? path.join(process.env.NODE_PATH, 'playwright') : 'playwright');
const tpl = fs.readFileSync(path.join(ROOT, 'pu1-ch9-assets', 'worksheet-t1-chemical-composition.html'), 'utf8');
const head = tpl.slice(0, tpl.indexOf('<body>')).replace(/<title>[\s\S]*?<\/title>/, '');
const qr = (tpl.match(/<div class="ws-qr">[\s\S]*?<\/div>\s*<\/div>/) || [''])[0];
const footerTpl = (tpl.match(/<div class="ws-footer">[\s\S]*?<\/div>/) || [''])[0];
const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const EXTRA_CSS = `<style>
.fw-bp{border:1.5px solid #2b6f6a;border-radius:6px;background:#eef7f5;padding:5px 9px;margin:2px 0 8px;font-family:Arial,sans-serif;font-size:10.5px;line-height:1.45;color:#1d3b39}
.fw-bp b{color:#134e4a}.fw-bp table{border-collapse:collapse;margin-top:3px}.fw-bp td,.fw-bp th{border:1px solid #9cc7c1;padding:1px 7px;text-align:center;font-size:10px}
.fw-bp th{background:#d7ece8}
.fw-run{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #2b6f6a;padding-bottom:3px;margin-bottom:6px;font-family:Arial,sans-serif;font-size:10.5px;color:#1d3b39}
.fw-run b{font-size:11.5px}
.fw-bank{border:1px dashed #777;border-radius:4px;padding:3px 7px;margin:0 0 6px;font-size:11px}
.ws-diagram-box.sm{height:30mm}
.ws-sec-title .marks{white-space:nowrap}
</style>`;

const header = (d, s) => `
    <div class="ws-header">
      <div class="ws-header-top">
        <div class="ws-brand">
          <div class="name">Biology <span class="baio">All In One</span> (BAIO)</div>
          <div class="tagline">Learning System &middot; NEET / KCET Aligned</div>
          <div class="cred">Narendra Sir <span class="cred-sub">&ndash; Biology Educator, M.Sc, B.Ed, KSET</span></div>
          <div class="cred2">Founder &amp; CEO, Biology All In One (BAIO) Learning System</div>
        </div>
        ${qr}
      </div>
      <div class="ws-title-row">
        <span class="wlabel">Worksheet</span>
        <div class="ws-chapter">${d.puc === 1 ? 'I' : 'II'} PUC &middot; Chapter ${d.ch}: ${esc(d.title)}</div>
        <div class="ws-topic">Full Chapter &middot; ${s.marks} marks</div>
      </div>
      <div class="ws-fields">
        <div class="f wide">Name: <span class="ln"></span></div>
        <div class="f">Roll No: <span class="ln"></span></div>
        <div class="f">Section: <span class="ln"></span></div>
        <div class="f">Score: <span class="ln"></span> / ${s.marks}</div>
      </div>
    </div>`;
const runHead = d => `<div class="fw-run"><b>Chapter ${d.ch}: ${esc(d.title)}</b><span>Full Chapter Worksheet &middot; Narendra Sir</span></div>`;

function blocks(d, s){
  const q = d.bp.q, x = s.x, B = [];
  const lbl = ['1 mark', '2 marks', '3 marks', '5 marks'], mk = [1, 2, 3, 5];
  const cols = q.map((n, i) => [n, i]).filter(([n]) => n);
  B.push(`<div class="fw-bp"><b>Board blueprint 2026-27:</b> this chapter carries <b>${d.bp.marks} marks</b> in the annual exam (questions set, with choice).
    Every board question of the chapter is practised <b>${x} times</b> here, in the same ratio.
    <table><tr><th></th>${cols.map(([, i]) => `<th>${lbl[i]}</th>`).join('')}<th>Marks</th></tr>
    <tr><td>Board paper</td>${cols.map(([n]) => `<td>${n}</td>`).join('')}<td>${d.bp.marks}</td></tr>
    <tr><td>This worksheet</td>${cols.map(([, i]) => `<td>${s.parts.filter(p => p.m === mk[i]).reduce((a, p) => a + p.q.length, 0)}</td>`).join('')}<td>${s.marks}</td></tr></table></div>`);
  const L = ['a', 'b', 'c', 'd'], LINES = { 2: 3, 3: 5, 5: 8 };
  const NAME = { mcq: 'Multiple Choice Questions', fill: 'Fill in the Blanks', short2: '2 Mark Questions', short3: '3 Mark Questions', long5: '5 Mark Questions' };
  const TIP = { mcq: 'tick the correct option', fill: 'choose from the box', short2: 'answer in 2-3 points', short3: 'answer in 3-4 points', long5: 'points with a labelled diagram where needed' };
  let sec = 0, n = 0;
  const lines = k => `<div class="ws-answer-lines">${'<div class="rl"></div>'.repeat(k)}</div>`;
  s.parts.forEach(p => {
    const title = `<div class="ws-sec-title">Section ${'ABCDEF'[sec++]} &mdash; ${NAME[p.kind]} <span class="marks">(${p.q.length} &times; ${p.m} = ${p.q.length * p.m} marks &middot; ${p.kind === 'fill' && !d.bank.length ? 'write the answer' : TIP[p.kind]})</span></div>`
      + (p.kind === 'fill' && d.bank.length ? `<div class="fw-bank">( ${d.bank.map(esc).join(', ')} )</div>` : '');
    p.q.forEach((it, k) => {
      n++;
      const t = esc(it.t).replace(/_{2,}|…+/g, '<span class="ws-blank-line"></span>');
      let h;
      if (p.kind === 'mcq') h = `<div class="ws-q"><span class="num">${n}.</span> ${t}<div class="ws-opts">${it.o.map((o, j) => `<div>(${L[j]}) ${esc(o)}</div>`).join('')}</div></div>`;
      else if (p.kind === 'fill') h = `<div class="ws-fib-item">${n}. ${t}</div>`;
      else h = `<div class="ws-q"><span class="num">${n}.</span> ${t} <span class="marks">(${p.m} M)</span></div>` + (it.d ? `<div class="ws-diagram-box${p.m < 5 ? ' sm' : ''}"></div>${lines(p.m >= 5 ? 3 : 1)}` : lines(LINES[p.m]));
      B.push(k === 0 ? title + h : h);      // a section title never ends a page on its own
    });
  });
  if (s.dia && s.dia.length) s.dia.forEach((t, k) => { n++;
    B.push((k === 0 ? `<div class="ws-sec-title">Section ${'ABCDEF'[sec++]} &mdash; Draw &amp; Label <span class="marks">(practice)</span></div>` : '') + `<div class="ws-q"><span class="num">${n}.</span> ${esc(t)}</div><div class="ws-diagram-box"></div>`); });
  return B;
}

(async () => {
  const want = process.argv.slice(2);
  const files = fs.readdirSync(path.join(ROOT, 'worksheets', 'data')).filter(f => /^[12]-\d+\.json$/.test(f)).map(f => f.replace('.json', ''))
    .filter(c => !want.length || want.includes(c)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  const br = await chromium.launch(), pg = await br.newPage();
  for (const c of files){
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'worksheets', 'data', c + '.json'), 'utf8')), s = d.sheets.find(x => x.id === 'full');
    const dir = path.join(ROOT, assetsDir(d.puc, d.ch));
    if (!fs.existsSync(dir)){ console.log('skip (no assets folder)', c); continue; }
    const shell = head.replace('<head>', `<head>\n<title>Full Chapter Worksheet &ndash; ${d.puc === 1 ? 'I' : 'II'} PUC Ch${d.ch}: ${esc(d.title)} | BAIO</title>`).replace('</head>', EXTRA_CSS + '\n</head>')
      + '<body>\n  <div class="toolbar">\n    <button onclick="window.print()">&#128424;&#65039; Print / Save as PDF</button>\n  </div>\n<div id="out"></div>\n</body>\n</html>\n';
    await pg.setViewportSize({ width: 1000, height: 1400 });
    await pg.setContent(shell, { waitUntil: 'load' });
    await pg.emulateMedia({ media: 'screen' });
    const pagesHtml = await pg.evaluate(({ B, H1, HR, FT }) => {
      const out = document.getElementById('out'), pages = [];
      const mk = first => { const el = document.createElement('div'); el.className = 'ws-page'; el.innerHTML = (first ? H1 : HR) + '<div class="ws-body"></div>' + FT; out.appendChild(el); return el; };
      let page = mk(true), body = page.querySelector('.ws-body');
      const fits = () => { const f = page.querySelector('.ws-footer'); return body.getBoundingClientRect().bottom <= f.getBoundingClientRect().top + 0.5 && page.scrollHeight <= page.clientHeight + 0.5; };
      for (const b of B){
        const w = document.createElement('div'); w.className = 'fw-blk'; w.innerHTML = b; body.appendChild(w);
        body.style.flex = '0 0 auto';
        if (!fits() && body.children.length > 1){ body.removeChild(w); body.style.flex = ''; pages.push(page); page = mk(false); body = page.querySelector('.ws-body'); body.appendChild(w); body.style.flex = '0 0 auto'; }
      }
      pages.push(page);
      pages.forEach(p => p.querySelector('.ws-body').style.flex = '');
      const N = pages.length;
      pages.forEach((p, i) => { const e = p.querySelector('.pnum'); if (e) e.textContent = `Page ${i + 1} of ${N}`; });
      return pages.map(p => p.outerHTML);
    }, { B: blocks(d, s), H1: header(d, s), HR: runHead(d), FT: footerTpl });
    const html = shell.replace('<div id="out"></div>', pagesHtml.join('\n'));
    fs.writeFileSync(path.join(dir, FILE), html);
    console.log(c.padEnd(5), d.title.slice(0, 34).padEnd(34), s.marks + ' marks', pagesHtml.length + ' pages', '->', path.relative(ROOT, path.join(dir, FILE)));
  }
  await br.close();
})();
