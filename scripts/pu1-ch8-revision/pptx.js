/* Builds the Ch8 revision-class PowerPoint: one full-slide picture per slide (pu1-ch8-assets/revision/slide-NN.jpg),
   speaker notes with the clock time and talking points (deck.json), and one section per class part.
   Run after render.js: NODE_PATH=/opt/node22/lib/node_modules node scripts/pu1-ch8-revision/pptx.js <output.pptx>
   The .pptx is published in the BAIO-Media repo (PPTX files are not kept in this repo). */
const path = require('path'), fs = require('fs'), pptxgen = require('pptxgenjs');
const DIR = path.join(__dirname, '..', '..', 'pu1-ch8-assets', 'revision');
const D = JSON.parse(fs.readFileSync(path.join(DIR, 'deck.json'), 'utf8'));
const out = process.argv[2] || path.join(__dirname, '..', '..', '..', 'BAIO-Media', 'pu1-ch8-assets', 'revision', 'pu1-ch8-revision-class.pptx');
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'PU-I Biology Chapter 8: Cell, The Unit of Life (1-hour revision class)';
pres.author = 'Narendra Sir · BAIO Learning System';
pres.subject = 'One-hour revision class, NCERT Class XI Biology Chapter 8';
const starts = {}; D.parts.forEach(p => { starts[p.slide] = 'Part ' + p.n + ': ' + p.title + ' (' + p.from + '–' + p.to + ')'; });
let sec = 'Opening'; pres.addSection({ title: sec });
D.slides.forEach((s, i) => {
  if (starts[i]){ sec = starts[i]; pres.addSection({ title: sec }); }
  if (i === D.slides.length - 1){ sec = 'Close'; pres.addSection({ title: sec }); }
  const sl = pres.addSlide({ sectionTitle: sec });
  sl.addImage({ path: path.join(DIR, 'slide-' + String(i + 1).padStart(2, '0') + '.jpg'), x: 0, y: 0, w: 10, h: 5.625, altText: s.t });
  sl.addNotes(s.notes);
});
pres.writeFile({ fileName: out }).then(f => console.log('wrote', f));
