/* Wires the kit chapters (PU-I Ch1, Ch7, Ch14-17) into the hub pages: Home chapter lists, PYQ, planner, careers report,
   Chapter Quick Cards, Mind Maps, Handwritten Notes, Board Important, NEET Tricks, Short Notes & Tricks,
   Flash Cards, NEET facts, NCERT library, the key generator and the "Jump to Chapter" lists.
   Each new entry is cloned from the Ch18 one (or generated from the chapter's own kit data), so formats follow the page.
   Idempotent: a file that already names the chapter is skipped. Never prints key values.
   Run from the repo root:  node scripts/pu1-bio-kit/wire.js [1 7 14 15 16 17]
   Then: python3 scripts/build-store-data.py, node scripts/board-important/build.js pu1-ch14 ...,
   the premium preview builder and python3 scripts/build-offline-manifest.py. */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..'); process.chdir(ROOT);
const CHS = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [1, 7, 14, 15, 16, 17];
/* the existing chapter each new one is inserted before, so lists stay in chapter order */
const NEXT = { 1: 2, 7: 8 };

const rd = f => fs.readFileSync(f, 'utf8');
function edit(file, fn, marker){
  const s = rd(file); if (s.includes(marker)) { console.log('skip ', file); return; }
  const t = fn(s); if (t === s) throw new Error('no change: ' + file + ' (' + marker + ')');
  fs.writeFileSync(file, t); console.log('wired', file);
}
/* insert text before the first match of re (the Ch18 entry), so chapters stay in order */
function before(s, re, text){ const m = s.match(re); if (!m) throw new Error('not found: ' + re); return s.slice(0, m.index) + text + s.slice(m.index); }
const esc = x => String(x).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const SUP = { '+': '⁺', '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const plain = h => String(h).replace(/&minus;/g, '-').replace(/<sup>([^<]*)<\/sup>/g, (m, x) => x.split('').map(c => SUP[c] || c).join(''))
  .replace(/<sub>([^<]*)<\/sub>/g, (m, x) => x.split('').map(c => SUB[c] || c).join('')).replace(/<[^>]+>/g, '')
  .replace(/&ndash;/g, '–').replace(/&mdash;/g, '—').replace(/&amp;/g, '&').replace(/&rarr;/g, '→').replace(/\s+/g, ' ').trim();

/* number facts per chapter, taken from the chapter's own NCERT-based study notes */
const NUMBERS = {
  1: [['Known and described species', '1.7-1.8 million'], ['Taxonomic categories in the hierarchy', '7 obligate (kingdom to species)'],
      ['Words in a scientific name', '2 (genus + specific epithet)'], ['Binomial nomenclature given by', 'Carolus Linnaeus'],
      ['Codes for naming', 'ICBN (plants), ICZN (animals)'], ['Mango', 'Mangifera indica (Anacardiaceae, Sapindales, Dicotyledonae, Angiospermae, Plantae)'],
      ['Wheat', 'Triticum aestivum (Poaceae, Poales, Monocotyledonae)'], ['Man', 'Homo sapiens (Hominidae, Primata, Mammalia, Chordata, Animalia)'],
      ['Housefly', 'Musca domestica (Muscidae, Diptera, Insecta, Arthropoda)'], ['Cat and tiger / dog', 'Felidae / Canidae, both in order Carnivora']],
  7: [['Basic tissue types', '4 (epithelial, connective, muscular, neural)'], ['Indian bullfrog', 'Rana tigrina'], ['Digits on fore limb / hind limb', '4 / 5 (webbed)'],
      ['Chambers in the frog heart', '3 (two atria, one ventricle)'], ['Cranial nerves', '10 pairs'], ['Vasa efferentia', '10-12'],
      ['Eggs laid at a time', '2500-3000'], ['Brain divisions', '3 (fore-, mid- and hindbrain)'], ['Respiration', 'cutaneous in water, pulmonary on land']],
  14: [['Normal breathing rate', '12-16 times per minute'], ['Tidal volume (TV)', 'about 500 mL'], ['Air breathed per minute', '6000-8000 mL'],
       ['IRV / ERV / RV', '2500-3000 / 1000-1100 / 1100-1200 mL'], ['Trachea divides at', '5th thoracic vertebra'], ['Layers of the diffusion membrane', '3'],
       ['CO₂ solubility vs O₂', '20-25 times more'], ['O₂ carried', '97% by RBCs (oxyhaemoglobin), 3% in plasma'],
       ['CO₂ carried', '20-25% carbamino-Hb, 70% bicarbonate, 7% plasma'], ['O₂ molecules per haemoglobin', 'up to 4'], ['Gas given by 100 mL blood', '5 mL O₂ to tissues, 4 mL CO₂ to alveoli']],
  15: [['Plasma / formed elements', '≈55% / ≈45% of blood'], ['Plasma water / proteins', '90-92% / 6-8%'], ['RBC count', '5-5.5 million per mm³'],
       ['Haemoglobin', '12-16 g per 100 mL blood'], ['Life span of RBC', '120 days'], ['WBC count', '6000-8000 per mm³'], ['Platelets', '1,50,000-3,50,000 per mm³'],
       ['Neutrophils / basophils', '60-65% / 0.5-1% of WBCs'], ['Rh positive humans', 'about 80%'], ['SAN rate', '70-75 action potentials per minute'],
       ['Cardiac cycle', '72 per minute, 0.8 s each'], ['Stroke volume / cardiac output', '≈70 mL / ≈5 litres per minute'], ['Normal BP / hypertension', '120/80 / 140/90 or more']],
  16: [['Kidney size', '10-12 cm × 5-7 cm × 2-3 cm'], ['Kidney weight', '120-170 g'], ['Nephrons per kidney', 'nearly one million'],
       ['Blood filtered by kidneys', '1100-1200 mL per minute (1/5 of cardiac output)'], ['GFR', '125 mL/min = 180 litres per day'], ['Filtrate reabsorbed', 'nearly 99%'],
       ['PCT reabsorbs', '70-80% of electrolytes and water'], ['Medullary gradient', '300 → 1200 mOsmol per litre'], ['Urine per day', '1-1.5 litres, pH 6.0'],
       ['Urea excreted per day', '25-30 g'], ['CO₂ removed by lungs', 'about 200 mL per minute']],
  17: [['Muscle share of body weight', '40-50%'], ['Bones in the human skeleton', '206'], ['Axial skeleton', '80 bones'], ['Skull', '22 bones (8 cranial + 14 facial)'],
       ['Ear ossicles in each middle ear', '3 (malleus, incus, stapes)'], ['Vertebrae', '26 (cervical 7, thoracic 12, lumbar 5, sacral 1, coccygeal 1)'],
       ['Ribs', '12 pairs (true 7, false 3, floating 2)'], ['Bones in each limb', '30'], ['Carpals / tarsals', '8 / 7'], ['Phalanges in each limb', '14'], ['Types of muscles', '3 (skeletal, visceral, cardiac)']]
};
const INTRO = {
  1: 'What makes something living, the 1.7-1.8 million known species, binomial nomenclature and its rules, taxonomy vs systematics, the seven taxonomic categories and the Table 1.1 examples NEET picks from.',
  7: 'Organ and organ system, the frog Rana tigrina: aestivation and hibernation, limbs and digits, digestive, respiratory, circulatory, excretory, nervous and reproductive systems with the numbers NEET checks.',
  14: 'Respiratory organs across animals, the human airway, the mechanism of breathing, the four volumes and four capacities, gas exchange by partial pressure, O₂ and CO₂ transport and the disorders: the facts NEET checks again and again.',
  15: 'Plasma and formed elements with their counts, ABO and Rh groups, clotting, open vs closed and single vs double circulation, the heart, the cardiac cycle, ECG and the disorders: the numbers and pairs NEET loves.',
  16: 'Ammonotelic, ureotelic and uricotelic animals, excretory organs, the kidney and nephron, filtration and reabsorption numbers, the counter current mechanism and the ADH, renin-angiotensin and ANF controls.',
  17: 'Types of movement and muscles, the sarcomere bands, actin and myosin, the sliding filament steps, red vs white fibres, bone counts of the skeleton, the joints and the disorders: the traps NEET sets every year.'
};

function load(n){
  const d = p => path.join(ROOT, 'scripts', 'pu1-ch' + n, p);
  for (const p of ['study.js', 'concepts.js', 'questions.js', 'neet.js', 'chapter.js']) delete require.cache[require.resolve(d(p))];
  const S = require(d('study.js')), C = require(d('chapter.js'));
  return { S, C, K: require(d('concepts.js')), Q: require(d('questions.js')), id: 'pu1-ch' + n, n };
}
const clone18 = (x, n) => x.split('pu1-ch18').join('pu1-ch' + n).split('pu1ch18').join('pu1ch' + n).split('CH18').join('CH' + n);
const KEYLINE = /\n\s*'pu1-ch18':\['pu1ch18_premium_unlock','[^']+'\],/;
const keyLine = (s, n, nx) => { const m = s.match(KEYLINE); if (!m) throw new Error('key line');
  return nx && nx !== 18 ? before(s, new RegExp(`'pu1-ch${nx}':\\[`), clone18(m[0], n).trim() + ' ') : before(s, KEYLINE, clone18(m[0], n)); };

/* ---------- generated content ---------- */
function tricksFile(L){
  const { S, C, K, n, id } = L;
  const topics = S.topics.map(t => { const d = S.study[t.id], k = K[t.id];
    return `    {\n      t: '${esc(t.name)}',\n      notes: [\n${d.recap.map(r => `        '${esc(r)}'`).join(',\n')}\n      ],\n      tricks: [\n`
      + `        ['${esc(d.keyList.title.replace(/^Remember:\s*/, ''))}', '${esc(d.keyList.items.join(' · '))}'],\n        ['Picture it', '${esc(k.analogy)}']\n      ],\n`
      + `      traps: [${k.misconceptions.map(m => `'${esc(m.right)}'`).join(', ')}]\n    }`; });
  return `/* Short Notes & Tricks — I PUC Biology, Chapter ${n}: ${C.title} (NCERT). Generated from scripts/pu1-ch${n} by scripts/pu1-bio-kit/wire.js. */
window.TRICKS = window.TRICKS || {};
window.TRICKS['${id}'] = {
  title: '${esc(C.title)}', cls: 'I PUC', ch: ${n}, page: '${id}.html',
  topics: [
${topics.join(',\n')}
  ],
  numbers: [
${NUMBERS[n].map(r => `    ['${esc(r[0])}', '${esc(r[1])}']`).join(',\n')}
  ],
  last: [
${S.topics.map(t => `    '${esc(plain(t.name + ': ' + S.study[t.id].keyList.items.join('; ')))}.'`).join(',\n')}
  ]
};
`;
}
function ntEntry(L){
  const { S, C, K, Q, n, id } = L;
  const tables = S.topics.map(t => S.study[t.id].table).filter(t => t.rows.length <= 8).slice(0, 6);
  const tbl = t => '<div class="tb"><table><tr>' + t.headers.map(h => '<th>' + h + '</th>').join('') + '</tr>' + t.rows.map(r => '<tr>' + r.map((c, i) => '<td>' + (i ? c : '<b>' + c + '</b>') + '</td>').join('') + '</tr>').join('') + '</table></div>';
  const traps = S.topics.slice(0, 6).map(t => K[t.id].misconceptions[0].right);
  const POS = [1, 2, 0, 3, 2, 0, 3, 1, 2], used = new Set(), quiz = [];
  for (let i = 0; quiz.length < 9 && i < 40; i++){
    const t = S.topics[i % 8].id, want = i < 8 ? 'Hard' : 'Medium';
    const q = Q.mcq[t].find(x => x[0] === want && !used.has(x[1])); if (!q) continue; used.add(q[1]);
    const a = POS[quiz.length], o = q[2].slice(1); o.splice(a, 0, q[2][0]);
    const ex = /^NCERT/.test(q[3]) ? '' : ' ' + q[3];
    quiz.push(`    {q:'${esc(plain(q[1]))}', o:[${o.map(x => `'${esc(plain(x))}'`).join(',')}], a:${a}, x:'${esc(plain('Answer: ' + q[2][0] + '.' + ex))}'}`);
  }
  return `'${id}': {
  title:'${esc(C.title)}', ch:'I PUC · Chapter ${n}', icon:'${C.icon}', color:'${C.color}', href:'${id}.html',
  intro:'${esc(INTRO[n])}',
  tricks:[
${tables.map(t => `    {t:'${esc(plain(t.title))}', h:'${esc(tbl(t))}'}`).join(',\n')}
  ],
  traps:[${traps.map(x => `'${esc(x)}'`).join(',')}],
  quiz:[
${quiz.join(',\n')}
  ]
}`;
}
function fcEntry(L){
  const { S, C, n, id } = L;
  const cards = S.topics.map(t => { const tb = S.study[t.id].table;
    const p = tb.rows.slice(0, 4).map(r => `['${esc(plain(r[0]))}','${esc(plain(r.slice(1).join(' · ')))}']`);
    return ` {t:'${esc(t.name)}', p:[${p.join(',')}], f:{k:'emoji', e:'${(C.icons || {})[t.id] || C.icon}'}}`; });
  return `\nFC['${id}'] = { title:'${esc(C.title)}', ch:'I PUC · Ch ${n} · ${esc(C.title)}', color:'${C.color}', page:'${id}.html', cards:[\n${cards.join(',\n')}]};\n`;
}

/* ---------- wiring ---------- */
for (const n of CHS){
  const L = load(n), { C, id } = L, T = C.title, ic = C.icon, mk = `'${id}'`, nx = NEXT[n] || 18;
  const keyAt = s => keyLine(s, n, nx);

  /* Home and chapter lists */
  edit('index.html', s => before(s.replace("'pu1ch18_premium_unlock'", `'pu1ch${n}_premium_unlock','pu1ch18_premium_unlock'`), new RegExp(`\\['pu1-ch${nx}','[^']*','[^']*'\\]`), `['${id}','${id}.html','${esc(T)}'],`), `['${id}','${id}.html'`);
  for (const f of ['baio-chapters.js', 'dashboard.html'])
    edit(f, s => s.replace(new RegExp(`(href: '${id}\\.html'[^\\n]*?progressKey: )'pu1ch${n}_[a-z]+_progress_v1'([^\\n]*?puc: 'PUC-1') \\}`), `$1'pu1ch${n}_neural_progress_v1'$2, live: true }`), `pu1ch${n}_neural_progress_v1`);
  edit('pyq/pyq-weightage.js', s => s.replace(new RegExp(`("${id}":\\{[^}]*"h":)""`), `$1"${id}.html"`), `"h":"${id}.html"`);
  edit('pyq.html', s => s.replace(new RegExp(`('${id}':\\['[^']*','[^']*','#[0-9A-Fa-f]{6}')\\]`), `$1,'${id}.html']`), `'${id}.html'`);
  edit('ncert-library.html', s => s.replace(new RegExp(`(\\{n:${n}, title:'[^']*'(?:, orig:\\d+)?)\\}`), `$1, href:'${id}.html'}`), `href:'${id}.html'`);
  edit('pu1-planner/data.js', s => s.replace(new RegExp(`\\[${n},'[^']*','([^']*)',(\\d+,\\d+,\\[[\\d,]+\\],\\d+),''\\]`), `[${n},'${ic}','$1',$2,'${id}.html']`), `'${id}.html'`);
  edit('careers/report.js', s => nx === 18 ? before(s, /\n\s*\[18,'🧠','Neural Control and Coordination','pu1-ch18\.html'\]/, `\n      [${n},'${ic}','${esc(T)}','${id}.html'],`)
    : before(s, new RegExp(`\\[${nx},'[^']*','[^']*','(ch${nx}/|pu1-ch${nx}\\.html)'\\]`), `[${n},'${ic}','${esc(T)}','${id}.html'],`), `'${id}.html'`);
  edit('important-cards.html', s => before(s, new RegExp(`\\{"id": "pu1-ch${nx}"`), `{"id": "${id}", "pu": 1, "ch": ${n}, "page": "${id}.html", "title": "${T}"}, `), `"id": "${id}"`);

  /* Mind Maps */
  edit('mind-maps.html', keyAt, mk);
  const [w, h] = cp.execFileSync('python3', ['-c', `from PIL import Image;print(*Image.open('${id}-assets/mindmap.jpg').size)`]).toString().trim().split(' ').map(Number);
  edit('mind-maps/mm-data.js', s => before(s, new RegExp(`"pu1-ch${nx}":\\[`), `"${id}":[{"f":"${id}-assets/mindmap.jpg","t":"One-page mind map","w":${w},"h":${h}}],\n`), `"${id}"`);

  /* Handwritten Notes */
  edit('handwritten-notes.html', s => s.replace("'pu1ch18_premium_unlock'", `'pu1ch${n}_premium_unlock','pu1ch18_premium_unlock'`), `'pu1ch${n}_premium_unlock'`);
  const pdf = `${id}-assets/pdf-handwritten_notes.pdf`, kb = Math.round(fs.statSync(pdf).size / 1024);
  const pages = +cp.execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/)[1];
  edit('handwritten-notes/hw-data.js', s => { const m = s.match(/\n"pu1-ch18":\{[^}]*\},/); if (!m) throw new Error('hw-data');
    return before(s, new RegExp(`"pu1-ch${nx}":\\{`), clone18(m[0], n).slice(1).replace(/"pages":\d+/, '"pages":' + pages).replace(/"kb":\d+/, '"kb":' + kb) + '\n'); }, `"${id}"`);

  /* Board Important: weightage from the planner (marks, [1M,2M,3M,5M], importance) + premium key */
  const W = { 1: '[2,[2,0,0,0],1]', 7: '[3,[0,0,1,0],2]', 14: '[5,[0,1,1,0],5]', 15: '[6,[1,0,0,1],5]', 16: '[6,[1,0,0,1],5]', 17: '[6,[1,0,0,1],5]' }[n];
  edit('board-important.html', s => keyAt(s.replace(`"pu1-ch${nx}":[`, `"${id}":${W},"pu1-ch${nx}":[`)), `"${id}"`);

  /* NEET Tricks */
  edit('neet-tricks.html', keyAt, mk);
  edit('neet-tricks/nt-pu1.js', s => before(s, new RegExp(`\\n'pu1-ch${nx}': \\{`), '\n' + ntEntry(L) + ','), mk);

  /* Short Notes & Tricks */
  fs.writeFileSync(`tricks/${id}.js`, tricksFile(L));
  edit('tricks.html', s => before(s, new RegExp(`<script src="tricks/pu1-ch${nx}\\.js\\?v=1"></script>`), `<script src="tricks/${id}.js?v=1"></script>\n`)
    .replace(new RegExp(`\\['pu1-ch${nx}','[^']*','[^']*',${nx}\\]`), m => `['${id}','${id}.html','${esc(T)}',${n}],` + m), mk);

  /* Flash Cards, NEET facts */
  edit('flashcards/fc-pu1.js', s => before(s, new RegExp(`\\nFC\\['pu1-ch${nx}'\\]`), fcEntry(L)), `FC['${id}']`);
  const nf = JSON.parse(rd('scripts/quick-cards/neet-facts.json'));
  if (!nf[id]){ const o = {}; for (const k of Object.keys(nf)){ if (k === 'pu1-ch' + nx) o[id] = C.qcard.neet.map(plain); o[k] = nf[k]; }
    fs.writeFileSync('scripts/quick-cards/neet-facts.json', JSON.stringify(o, null, 2) + '\n'); console.log('wired scripts/quick-cards/neet-facts.json'); }

  /* Key generator: the Ch18 rows cloned for this chapter (no podcast; Special Edition is already listed) */
  edit('ns-gen.html', s => {
    const re = /\n(\s*)\{ key: '([^']*)',(\s*)label: 'PU1 Chapter 18 \\u2014 ([^']*)' \},/g; let out = s, m; const hits = [];
    while ((m = re.exec(s))) if (!/Audio Podcast|Special Edition/.test(m[4])) hits.push(m);
    for (const m2 of hits.reverse()){ if (!m2[2].includes('CH18')) throw new Error('ns-gen key pattern');
      const row = m2[0].replace(m2[2], m2[2].split('CH18').join('CH' + n)).replace('PU1 Chapter 18 ', 'PU1 Chapter ' + n + ' ');
      const at = nx === 18 ? -1 : out.search(new RegExp(`\\n\\s*\\{ key: '[^']*',\\s*label: 'PU1 Chapter ${nx} \\\\u2014 ${m2[4].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}' \\},`));
      const pos = at >= 0 ? at : out.indexOf(m2[0]);
      out = out.slice(0, pos) + row + out.slice(pos); }
    return out; }, `label: 'PU1 Chapter ${n} \\u2014 Premium Unlock Code'`);
}

/* "Jump to Chapter" lists on every chapter page (Ch1, Ch7, Ch14-17 links; the kit pages also mark themselves) */
const JUMP = require('./jump.js'); let nj = 0;
const pages = cp.execFileSync('grep', ['-rl', '--include=*.html', 'chapter-jump-group">PUC-1', '.']).toString().trim().split('\n');
for (const f of pages){ const s = rd(f), m = f.match(/pu1-ch(1|7|1[4-7])\.html$/), t = JUMP.apply(s, m ? 'pu1-ch' + m[1] : undefined, '../'.repeat(f.replace(/^\.\//, '').split('/').length - 1));
  if (t !== s){ fs.writeFileSync(f, t); nj++; } }
console.log('jump lists updated:', nj, 'of', pages.length);
