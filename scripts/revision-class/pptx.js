/* Builds a revision-class PowerPoint: one full-slide picture per slide, speaker notes with the clock time and talking points (deck.json),
   and one section per class part. Run after render.js:
   NODE_PATH=<folder with pptxgenjs>:/opt/node22/lib/node_modules node scripts/revision-class/pptx.js <id> [output.pptx]
   The .pptx goes to the BAIO-Media repo (PPTX files are not kept in this repo). */
const path = require('path'), fs = require('fs'), pptxgen = require('pptxgenjs');
const id = process.argv[2], { META: M } = require('./decks/' + id + '.js');
const DIR = path.join(__dirname, '..', '..', M.chap + '-assets', 'revision', id);
const D = JSON.parse(fs.readFileSync(path.join(DIR, 'deck.json'), 'utf8'));
const out = process.argv[3] || path.join(__dirname, '..', '..', '..', 'BAIO-Media', M.chap + '-assets', 'revision', id + '.pptx');
fs.mkdirSync(path.dirname(out), { recursive: true });
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'PU-I Biology Chapter ' + M.n + ': ' + M.name + ' · ' + (M.part ? M.part + ' · ' : '') + '1-hour revision class';
pres.author = 'Narendra Sir · BAIO Learning System';
pres.subject = 'One-hour revision class, NCERT Class XI Biology Chapter ' + M.n;
const starts = {}; D.parts.forEach(p => { starts[p.slide] = 'Part ' + p.n + ': ' + p.title + ' (' + p.from + '–' + p.to + ')'; });
let sec = 'Opening'; pres.addSection({ title: sec });
D.slides.forEach((s, i) => {
  if (starts[i]){ sec = starts[i]; pres.addSection({ title: sec }); }
  if (i === D.slides.length - 1){ sec = 'Close'; pres.addSection({ title: sec }); }
  const sl = pres.addSlide({ sectionTitle: sec });
  sl.addImage({ path: path.join(DIR, 'slide-' + String(i + 1).padStart(2, '0') + '.jpg'), x: 0, y: 0, w: 10, h: 5.625, altText: s.t });
  sl.addNotes(s.notes);
});
/* drop the ZIP's folder entries: some cloud drives refuse to open a .pptx that has them */
pres.writeFile({ fileName: out }).then(f => { try { require('child_process').execFileSync('zip', ['-dq', f, '*/']); } catch (e) {} console.log('wrote', f); });
