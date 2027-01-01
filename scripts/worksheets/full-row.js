/* Adds the "Full Chapter Worksheet" row to a chapter app's Downloads tab (above the topic-wise worksheets).
   The sheet itself is <assets>/worksheet-full-chapter.html, made by scripts/worksheets/chapter-full.js.
   Idempotent: re-running replaces the row (marked with fw markers) instead of adding another.
   Two page families:
     - DATA.pdfs + pdfRow() + renderDownloads()        (I PUC pages, ch3/index.html, ch9/index.html)
     - PDF_FILES + #dlTopicList + .dl-row[data-pdf]    (II PUC pages, ch2/index.html)
   Run: node scripts/worksheets/full-row.js            (all 32 chapters)
   The I PUC kit (scripts/pu1-bio-kit/build.js) calls apply() for the pages it builds. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const { FILE, assetsDir } = require('./chapter-full.js');

const PAGE = (puc, ch) => puc === 1 ? (ch === 2 || ch === 3 ? `ch${ch}/index.html` : `pu1-ch${ch}.html`) : (ch === 9 ? 'ch9/index.html' : `pu2-ch${ch}.html`);
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function info(puc, ch){
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'worksheets', 'data', `${puc}-${ch}.json`), 'utf8'));
  const s = d.sheets.find(x => x.id === 'full');
  const pageFile = PAGE(puc, ch), adir = assetsDir(puc, ch);
  const rel = path.relative(path.dirname(path.join(ROOT, pageFile)), path.join(ROOT, adir, FILE)).split(path.sep).join('/');
  let pages = 3;
  try { pages = (fs.readFileSync(path.join(ROOT, adir, FILE), 'utf8').match(/<div class="ws-page"/g) || []).length || 3; } catch (e) {}
  return { puc, ch, title: d.title, marks: s.marks, bpMarks: d.bp.marks, pages, rel, pageFile };
}

function apply(html, o){
  const v = 1;   // cache tag: bump when the sheets are rebuilt with new questions
  const desc = `Blueprint 2026-27 pattern · ${o.marks} marks · ${o.pages} pages`;
  const title = `Full Chapter Worksheet – ${o.title}`;
  // drop an earlier copy
  html = html.replace(/^.*\/\*fw\*\/\n/gm, '').replace(/[ \t]*<div id="dlFullChapter">[\s\S]*?<!--\/fw-->\n/g, '').replace(/"ws_full": \{[^}]*\}, /g, '');
  if (/function renderDownloads\(\)\{/.test(html) && /DATA\.pdfs/.test(html)){
    const start = html.indexOf('function renderDownloads(){');
    html = html.slice(0, start) + html.slice(start).replace('function renderDownloads(){',
      `function renderDownloads(){\n  DATA.pdfs.ws_full = ${JSON.stringify({ title, desc, section: 'worksheet', data: `${o.rel}?v=${v}` })}; /*fw*/`);
    const row = "  html += `<div class=\"dl-topic-block\"><div class=\"dl-section-title\">Full Chapter Worksheet</div>${pdfRow('ws_full')}</div>`; /*fw*/\n";
    const body = html.indexOf('function renderDownloads(){');
    const end = html.indexOf("document.getElementById('content').innerHTML", body);
    const ws = html.indexOf('  const worksheetRows', body);
    if (end < 0) throw new Error('renderDownloads: no innerHTML line');
    let at = ws > 0 && ws < end ? ws : html.lastIndexOf('\n', end) + 1;
    html = html.slice(0, at) + row + html.slice(at);
    return html;
  }
  if (/const PDF_FILES = \{/.test(html) && html.includes('<div id="dlTopicList"></div>')){
    html = html.replace('const PDF_FILES = {', `const PDF_FILES = {"ws_full": ${JSON.stringify({ label: `Full Chapter Worksheet - ${o.title}.html`, b64: `${o.rel}?v=${v}` })}, `);
    html = html.replace(/([ \t]*)<div id="dlTopicList"><\/div>/, (m, ind) => `${ind}<div id="dlFullChapter"><div class="dl-section-title">Full Chapter Worksheet</div><div class="dl-row" data-pdf="ws_full">
${ind}  <div class="dl-info"><div class="dl-title">${esc(title)}</div><div class="dl-sub">${esc(desc).replace(/·/g, '&middot;')}</div></div>
${ind}  <div class="dl-actions"><button class="btn secondary dl-view-btn">View</button><button class="btn dl-btn">Download</button></div>
${ind}</div></div><!--/fw-->
${m}`);
    return html;
  }
  throw new Error('unknown Downloads layout');
}
module.exports = { apply, info, PAGE };

if (require.main === module){
  const want = process.argv.slice(2);
  const list = [];
  for (let c = 1; c <= 19; c++) list.push([1, c]);
  for (let c = 1; c <= 13; c++) list.push([2, c]);
  list.filter(([p, c]) => !want.length || want.includes(`${p}-${c}`)).forEach(([p, c]) => {
    const o = info(p, c), f = path.join(ROOT, o.pageFile);
    const before = fs.readFileSync(f, 'utf8'), after = apply(before, o);
    if (after !== before) fs.writeFileSync(f, after);
    console.log(`${p}-${c}`.padEnd(5), o.pageFile.padEnd(16), after !== before ? 'updated' : 'unchanged', '->', o.rel, `(${o.marks} marks, ${o.pages} pages)`);
  });
}
