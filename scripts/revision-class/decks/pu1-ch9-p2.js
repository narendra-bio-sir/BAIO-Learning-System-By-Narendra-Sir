/* PU-I Biology Chapter 9 (Biomolecules), revision class Part 2 of 2 (Wed 6 Jan): enzymes.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 2.
   Facts follow NCERT Biology Class XI, Chapter 9 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch9', n: 9, name: 'Biomolecules', part: 'Part 2',
  title: 'Biomolecules · Part 2', sub: 'Enzymes',
  date: '2027-01-06', dateLabel: 'Wed 6 Jan',
  desc: 'Part 2 of the Chapter 9 revision class: enzymes, with NCERT figures, PYQs and question bank practice. Revision Test Part 2 follows.',
  t1: 'Biomolecules', t2: 'Part 2', big: 120, coverSub: 'Revision Class', coverFig: 'fig-9-4',
  chips: ['⏱ 3 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 11 Photosynthesis · Sat 9 Jan'
};
const PARTS = [
  { n: 1, title: 'Enzymes: Speed & Energy', ic: '⚡' },
  { n: 2, title: 'Enzyme Action, Factors & Classes', ic: '🔑' },
  { n: 3, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Part 1 covered chemical composition, metabolites, macromolecules and protein structure. Today, Part 2: enzymes. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 2', min: 0.75, parts: PARTS,
    note: 'Show the 3 parts. All of it is in Revision Test Part 2. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Ribozymes, active site, thermal stability', 'Rate of a reaction', 'Activation energy'], 'Part 1, about nine minutes.'),
  { type: 'pts', title: 'Enzymes:', hl: 'Biological Catalysts', part: 1, min: 2,
    pts: [
      ['🧬', 'Almost all are <b>proteins</b> · nucleic acid enzymes = <b>ribozymes</b>'],
      ['🕳️', '<b>Active site</b>: crevice or pocket the substrate fits into'],
      ['🔥', 'Damaged above <b>40°C</b>; thermophile enzymes stable to <b>80-90°C</b>'],
      ['⚙️', 'Inorganic catalysts need high temperature and pressure']
    ],
    note: 'An enzyme has primary, secondary and tertiary structure like any protein. In the tertiary structure the chain criss-crosses itself, making pockets; one is the active site. Enzymes from hot vents and sulphur springs keep catalytic power at high temperatures: thermal stability. Question bank 2-mark: define ribozymes and active site.' },
  { type: 'nums', title: 'How Fast?', hl: 'Rate of Reaction', part: 1, min: 2,
    items: [
      ['δP/δt', 'Rate = product per unit time'], ['×2', 'Rate per 10°C rise (rule of thumb)'], ['200/h', 'H₂CO₃ without enzyme'], ['600,000/s', 'With carbonic anhydrase'],
      ['10⁷×', 'Faster: 10 million times'], ['10', 'Enzyme steps glucose → pyruvic acid'], ['💪', 'Lactic acid: muscle, anaerobic'], ['🍺', 'Ethanol: yeast fermentation']
    ],
    note: 'A physical change alters shape or state without breaking bonds (ice melting); a chemical reaction breaks and makes bonds (Ba(OH)2 + H2SO4, hydrolysis of starch). Rate, or velocity when the direction is specified, doubles or halves for every 10 degrees change. Carbonic anhydrase speeds CO2 + H2O to H2CO3 about 10 million times. A multistep reaction with each step catalysed is a metabolic pathway: glucose to pyruvic acid in ten steps.' },
  { type: 'fig', title: 'Activation', hl: 'Energy', part: 1, min: 2.25, fig: 'fig-9-4', cap: 'NCERT · FIG. 9.4 · CONCEPT OF ACTIVATION ENERGY',
    pts: [
      ['🔗', 'S binds the active site: obligatory, <b>transient ES complex</b>'],
      ['⛰️', '<b>Transition state</b>: unstable, higher energy'],
      ['📉', 'P lower than S = <b>exothermic</b>'],
      ['🛝', 'Enzymes <b>lower the activation energy</b>']
    ],
    note: 'y-axis: potential energy; x-axis: progress of reaction. Activation energy is the difference in average energy content of S and the transition state. Whether the reaction is exothermic or endothermic, S has to go through the transition state. Point to the two humps: without enzyme (higher) and with enzyme (lower). Question bank: 100 moles in 20 seconds gives a rate of 5 moles per second.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2016",
    q: "What is the role of a competitive inhibitor during enzyme action?",
    o: ["It enhances enzyme action", "It declines the enzyme action", "It alters the active site and prevents substrate binding", "It inhibits breaking of chemical bonds of the substrate"], a: 1, wide: true,
    x: "The inhibitor resembles the substrate and competes for the binding site, so the substrate cannot bind and <b>enzyme action declines</b>.",
    note: "20 seconds. Malonate and succinic dehydrogenase is the NCERT example." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Catalytic cycle', 'Temperature, pH, substrate, inhibitors', 'Six classes and three co-factors'], 'Part 2, about ten minutes.'),
  { type: 'timeline', title: 'The Catalytic', hl: 'Cycle', part: 2, min: 2,
    items: [
      ['1', 'Bind', 'Substrate fits into the <b>active site</b>'],
      ['2', 'Fit', 'Enzyme <b>alters its shape</b>, fits tightly around S'],
      ['3', 'Break', 'Bonds of S broken → <b>enzyme-product complex</b>'],
      ['4', 'Release', 'Products released; free enzyme <b>ready again</b>']
    ],
    note: 'E + S ⇌ ES → EP → E + P. The ES complex is highly reactive and short-lived, and its formation is essential for catalysis. Question bank 5-mark: depict the nature of enzyme action and explain the four steps. KCET 2026 and NEET 2024 asked the sequence.' },
  { type: 'fig', title: 'Factors Affecting', hl: 'Enzyme Activity', part: 2, min: 2.25, fig: 'fig-9-5', cap: 'NCERT · FIG. 9.5 · pH, TEMPERATURE, SUBSTRATE',
    pts: [
      ['🌡️', '<b>Optimum</b> temperature and pH; falls on either side'],
      ['❄️', 'Low temp: temporarily inactive · high: <b>denatured</b>'],
      ['📈', 'Substrate ↑ → V ↑ to <b>V<sub>max</sub></b>: enzymes saturated'],
      ['🚫', '<b>Competitive inhibitor</b>: malonate vs succinate']
    ],
    note: 'Anything that alters tertiary structure affects activity. Graph c: Vmax is not exceeded because enzyme molecules are fewer than substrate molecules; Km is the substrate concentration at half Vmax. A chemical that shuts off activity is an inhibitor; a competitive inhibitor resembles the substrate and competes for the binding site, e.g. malonate inhibits succinic dehydrogenase. Used to control bacterial pathogens.' },
  { type: 'table', title: 'Six Classes', hl: 'of Enzymes', part: 2, min: 2,
    head: ['Class', 'Reaction'],
    rows: [
      ['Oxidoreductases', 'S<sub>red</sub> + S′<sub>ox</sub> → S<sub>ox</sub> + S′<sub>red</sub>'], ['Transferases', 'S–G + S′ → S + S′–G'], ['Hydrolases', 'Hydrolysis: ester, ether, peptide, glycosidic bonds'],
      ['Lyases', 'Remove groups, <b>not</b> by hydrolysis → double bonds'], ['Isomerases', 'Optical, geometric, positional <b>isomers</b>'], ['Ligases', '<b>Join</b> 2 compounds: C–O, C–S, C–N, P–O']
    ],
    tip: 'Glucose ⇌ fructose (same formula, different structure): <b>isomerase</b>.',
    note: 'Six classes, each with 4 to 13 subclasses, named by a four-digit number. Question bank 5-mark: classify enzymes by reaction type.' },
  { type: 'layers', title: 'Three', hl: 'Co-factors', part: 2, min: 1.5,
    items: [
      ['Prosthetic group', '<b>Tightly bound</b> organic; <b>haem</b> in peroxidase, catalase'],
      ['Co-enzyme', '<b>Transient</b> organic; NAD, NADP contain <b>niacin</b>'],
      ['Metal ion', 'Coordination bonds; <b>zinc</b> for carboxypeptidase'],
      ['Apoenzyme', 'The <b>protein portion</b>; activity lost without the co-factor']
    ],
    note: 'Question bank 3-mark and the 5-mark "name the following": protein part = apoenzyme; haem = prosthetic group; zinc = co-factor of carboxypeptidase; ribozyme = nucleic acid enzyme.' },
  ...recall({ round: 1, part: 2, min: 1,
    qs: ['Enzyme that speeds CO₂ + H₂O → H₂CO₃?', 'Competitive inhibitor of succinic dehydrogenase?', 'Class that joins two compounds?', 'Vitamin in NAD and NADP?'],
    as: ['<b>Carbonic anhydrase</b>', '<b>Malonate</b>', '<b>Ligases</b>', '<b>Niacin</b>'] }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 3, the final round.'),
  ...rapid({ part: 3, min: 1.5,
    qs: ['Nucleic acid enzymes?', 'Prosthetic group of catalase?', 'Co-factor of carboxypeptidase?'],
    as: ['Ribozymes', 'Haem', 'Zinc'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 3, min: 2,
    items: [
      [2, 'Define: a) Ribozymes b) Active site.'],
      [3, 'Explain competitive inhibition with a suitable example.'],
      [5, 'Classify enzymes based on the type of reaction they catalyse.'],
      [5, 'Explain the four steps of the catalytic cycle of an enzyme.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 9 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 2 in', hl: '2 Lines', part: 3, min: 1,
    items: [
      'Enzymes lower <b>activation energy</b>: E + S ⇌ ES → EP → E + P',
      '<b>6 classes</b> · co-factors: prosthetic group, co-enzyme, metal ion'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 2.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 2 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 9 are in the BAIO app. Next class, Saturday 9 January: Chapter 11, Photosynthesis in Higher Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
