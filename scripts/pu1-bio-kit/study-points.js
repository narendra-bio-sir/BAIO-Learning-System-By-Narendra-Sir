/* Study Mode bullet points: turns each Study section paragraph (<p>${sec.body}</p>) into a bullet list,
   one point per sentence, using the kit's shared sentence splitter (text.js displaySentences).
   Idempotent. Used by the kit builder (build.js) and runnable on any chapter page that renders
   sections this way:  node scripts/pu1-bio-kit/study-points.js pu1-ch9.html ch3/index.html ... */
const fs = require('fs');
const OLD = '<h4>${sec.h}</h4><p>${sec.body}</p></div>`;';
const NEW = '<h4>${sec.h}</h4><ul class="sec-pts">${secPoints(sec.body).map(x=>`<li>${x}</li>`).join(\'\')}</ul></div>`;';
const CSS_AT = '.section p{font-size:13.5px;line-height:1.65;color:var(--ink);margin:0;}';
const CSS = '\n.sec-pts{margin:0;padding-left:20px;font-size:13.5px;line-height:1.6;color:var(--ink);}\n'
  + '.sec-pts li{margin:0 0 6px;padding-left:2px;}.sec-pts li:last-child{margin-bottom:0;}\n'
  + '.sec-pts li::marker{color:var(--teal);}';
/* Ch4 layout: sections already hold <ul> lists in English, but the KN/HI translations are plain text */
const OLD_B = '<div class="section-body">${sec.body}</div></div>`;';
const NEW_B = '<div class="section-body">${/^\\s*<(ul|ol)\\b/i.test(sec.body) ? sec.body : `<ul>${secPoints(sec.body).map(x=>`<li>${x}</li>`).join(\'\')}</ul>`}</div></div>`;';
function apply(s){
  if (s.includes('function secPoints(')) return s;
  const FN0 = require('./text.js').displaySentences.toString().replace(/^function displaySentences/, 'function secPoints') + '\n';
  if (s.includes(OLD_B) && s.includes('function renderStudy(){')) return s.replace(OLD_B, NEW_B).replace('function renderStudy(){', FN0 + 'function renderStudy(){');
  if (!s.includes(OLD) || !s.includes('function renderStudy(){') || !s.includes(CSS_AT)) throw new Error('study section template not found');
  const FN = require('./text.js').displaySentences.toString().replace(/^function displaySentences/, 'function secPoints') + '\n';
  return s.replace(OLD, NEW).replace('function renderStudy(){', FN + 'function renderStudy(){').replace(CSS_AT, CSS_AT + CSS);
}
module.exports = { apply };
if (require.main === module) for (const f of process.argv.slice(2)){
  const s = fs.readFileSync(f, 'utf8'), t = apply(s);
  if (t !== s){ fs.writeFileSync(f, t); console.log('points  ', f); } else console.log('already ', f);
}
