/* PU-I Biology Chapter 11 (Photosynthesis in Higher Plants), revision class Part 2 of 2 (Tue 12 Jan): Calvin cycle, C4 pathway, photorespiration and factors.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 2.
   Facts follow NCERT Biology Class XI, Chapter 11 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch11', n: 11, name: 'Photosynthesis in Higher Plants', part: 'Part 2',
  title: 'Photosynthesis in Higher Plants · Part 2', sub: 'Calvin cycle, C4 pathway, photorespiration and factors',
  date: '2027-01-12', dateLabel: 'Tue 12 Jan',
  desc: 'Part 2 of the Chapter 11 revision class: Calvin cycle, C4 pathway, photorespiration and factors, with NCERT figures, PYQs and question bank practice. Revision Test Part 2 follows.',
  t1: 'Photosynthesis', t2: 'Part 2', big: 120, coverSub: 'Revision Class', coverFig: 'fig-11-8',
  chips: ['⏱ 3 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 12 Respiration · Wed 13 Jan'
};
const PARTS = [
  { n: 1, title: 'Calvin Cycle', ic: '🔄' },
  { n: 2, title: 'C4, Photorespiration & Factors', ic: '🌽' },
  { n: 3, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Part 1 covered early experiments, pigments, light reaction and chemiosmosis. Today, Part 2: Calvin cycle, C4 pathway, photorespiration and factors. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 2', min: 0.75, parts: PARTS,
    note: 'Show the 3 parts. All of it is in Revision Test Part 2. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Why “dark” reaction is a misnomer', 'RuBP: the 5-carbon acceptor', 'Three stages and the ATP count'], 'Part 1, about eight minutes.'),
  { type: 'pts', title: 'Where Are ATP', hl: 'and NADPH Used?', part: 1, min: 1.5,
    pts: [
      ['🍬', '<b>Biosynthetic phase</b> in the stroma: sugars from CO₂'],
      ['🔌', 'Needs ATP + NADPH (and CO₂, H₂O), not light directly'],
      ['⏸️', 'Light off: continues <b>for some time</b>, then <b>stops</b>'],
      ['☢️', 'Calvin, <b>¹⁴C</b>: first product = <b>3-PGA</b>; acceptor = <b>RuBP</b> (5C)']
    ],
    note: 'Question bank 2-mark: even though the dark reaction is not light dependent, it is indirectly dependent on light; discuss. Scientists expected a 2-carbon acceptor for years before finding the 5-carbon ketose sugar RuBP.' },
  { type: 'fig', title: 'The', hl: 'Calvin Cycle', part: 1, min: 2.25, fig: 'fig-11-8', cap: 'NCERT · FIG. 11.8 · THE CALVIN CYCLE IN THREE STAGES',
    pts: [
      ['1️⃣', '<b>Carboxylation</b>: RuBP + CO₂ → 2 × 3-PGA, by <b>RuBisCO</b> (most crucial)'],
      ['2️⃣', '<b>Reduction</b>: 2 ATP + 2 NADPH per CO₂ → glucose'],
      ['3️⃣', '<b>Regeneration</b>: 1 ATP per CO₂ remakes RuBP'],
      ['🌍', 'Occurs in <b>all</b> photosynthetic plants, C₃ or C₄']
    ],
    note: 'Question bank 3-mark: briefly describe the stages of the Calvin cycle; 5-mark: represent it diagrammatically; VI.4 study the schematic and identify A to E (RuBP, RuBisCO, 3-PGA, NADPH count, ATP for regeneration). The enzyme is RuBP carboxylase-oxygenase because it also has an oxygenation activity.' },
  { type: 'nums', title: 'Calvin Cycle', hl: 'Arithmetic', part: 1, min: 1.5,
    items: [
      ['3 ATP', 'per CO₂ fixed'], ['2 NADPH', 'per CO₂ fixed'], ['6', 'turns for 1 glucose'], ['6 CO₂', 'In'],
      ['18 ATP', 'In'], ['12 NADPH', 'In'], ['1 glucose', 'Out'], ['18 ADP + 12 NADP', 'Out']
    ],
    note: 'Question bank 2-mark: ATP and NADPH for one glucose = 18 and 12. The extra ATP need (3 ATP : 2 NADPH) is probably why cyclic photophosphorylation takes place. RE-NEET 2026: three glucose molecules need 18 turns.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2017",
    q: "The outcome (output) of the Calvin cycle includes",
    o: ["6 CO₂, 18 ATP, 12 NADPH", "One glucose, 18 ATP, 12 NADPH", "6 CO₂, 18 ADP, 12 NADP", "One glucose, 18 ADP, 12 NADP"], a: 3,
    x: "Six turns: in 6 CO₂, 18 ATP, 12 NADPH; out <b>one glucose, 18 ADP, 12 NADP</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Kranz anatomy and the Hatch and Slack pathway', 'Photorespiration', 'Light, CO₂, temperature, water'], 'Part 2, about eleven minutes.'),
  { type: 'pts', title: 'C₄ Plants:', hl: 'Kranz Anatomy', part: 2, min: 1.5,
    pts: [
      ['🌵', 'Dry tropical plants; first product <b>OAA (4C)</b>, main pathway still Calvin'],
      ['💍', '<b>Kranz</b> = wreath: large <b>bundle sheath cells</b> round vascular bundles'],
      ['🧱', 'Many <b>chloroplasts</b>, <b>thick walls</b> impervious to gases, <b>no intercellular spaces</b>'],
      ['🌽', 'e.g. <b>maize, sorghum</b>; tolerate high temperature, high light']
    ],
    note: 'Question bank 2-mark and 3-mark: what is Kranz anatomy, its features. C4 plants have a special leaf anatomy, tolerate higher temperatures, respond to high light intensities, lack photorespiration and have greater productivity of biomass.' },
  { type: 'fig', title: 'Hatch and Slack', hl: 'Pathway', part: 2, min: 2, fig: 'fig-11-9', cap: 'NCERT · FIG. 11.9 · THE HATCH AND SLACK PATHWAY',
    pts: [
      ['1️⃣', 'Mesophyll: <b>PEP (3C)</b> + CO₂ by <b>PEPcase</b> → <b>OAA</b>; no RuBisCO here'],
      ['2️⃣', 'OAA → <b>malic or aspartic acid</b> → bundle sheath'],
      ['3️⃣', 'C₄ acid releases <b>CO₂</b> + a 3C molecule (back to PEP)'],
      ['4️⃣', 'CO₂ enters <b>Calvin cycle</b>; bundle sheath has RuBisCO, <b>no PEPcase</b>']
    ],
    note: 'Question bank 5-mark: explain the C4 pathway; VI.3: the Calvin pathway occurs in all mesophyll cells of C3 plants but only in the bundle sheath cells of C4 plants, justify. KCET 2018: maize mesophyll uses PEP carboxylase, bundle sheath RuBisCO.' },
  { type: 'table', title: 'C₃ vs C₄:', hl: 'Table 11.1', part: 2, min: 1.5,
    head: ['Character', 'C₃', 'C₄'],
    rows: [
      ['Primary CO₂ acceptor', 'RuBP (5C)', '<b>PEP (3C)</b>'], ['First product', '3-PGA (3C)', '<b>OAA (4C)</b>'],
      ['Calvin cycle in', 'Mesophyll', '<b>Bundle sheath</b>'], ['Cell types fixing CO₂', 'One', '<b>Two</b>'],
      ['PEPcase', 'No', 'Yes (mesophyll)'], ['Photorespiration', '<b>High</b>', 'Negligible'],
      ['Temperature optimum', '20-25 °C', '<b>30-40 °C</b>']
    ],
    tip: 'KCET 2021: <b>PEP carboxylase</b> is the enzyme not found in C₃ plants.',
    note: 'Question bank 5-mark: differentiate between C3 and C4 plants. The temperature ranges are the choices given in NCERT Table 11.1.' },
  { type: 'pts', title: 'Photo-', hl: 'respiration', part: 2, min: 1.5,
    pts: [
      ['⚖️', 'RuBisCO binds <b>CO₂ or O₂</b>: competitive; prefers CO₂ when CO₂ : O₂ is nearly equal'],
      ['🔀', 'C₃: RuBP + O₂ → <b>1 phosphoglycerate + 1 phosphoglycolate (2C)</b>'],
      ['🗑️', 'No sugar, <b>no ATP or NADPH</b>; CO₂ released, ATP used: wasteful'],
      ['🌽', 'C₄: C₄ acid releases CO₂ in bundle sheath → RuBisCO acts as <b>carboxylase</b>']
    ],
    note: 'Question bank 2-mark: photorespiration is a wasteful process, justify; RuBisCO acts as carboxylase and oxygenase; 3-mark: photorespiration occurs only in C3, why; productivity of C4 is more, how. The biological function of photorespiration is not known yet.' },
  { type: 'fig', title: 'Factors:', hl: 'Light', part: 2, min: 1.75, fig: 'fig-11-10', cap: 'NCERT · FIG. 11.10 · LIGHT INTENSITY AND RATE OF PHOTOSYNTHESIS',
    pts: [
      ['📏', '<b>Blackman (1905)</b>: rate set by the factor <b>nearest its minimal value</b>'],
      ['📈', 'Low light: rate rises <b>linearly</b> (A); then other factors limit (C)'],
      ['☀️', '<b>Light saturation at 10%</b> of full sunlight'],
      ['⚠️', 'Too much light: <b>chlorophyll breaks down</b>']
    ],
    note: 'Question bank 5-mark: explain Blackman’s law of limiting factors with light as an example. Internal factors: number, size, age and orientation of leaves, mesophyll cells, chloroplasts, internal CO2 and chlorophyll. External: sunlight, temperature, CO2 and water. Except for plants in shade or dense forests, light is rarely limiting in nature.' },
  { type: 'table', title: 'CO₂, Temperature,', hl: 'Water', part: 2, min: 1.5,
    head: ['Factor', 'Key facts'],
    rows: [
      ['CO₂', '<b>Major limiting factor</b>; 0.03-0.04% in air; up to <b>0.05%</b> raises fixation'],
      ['C₃ vs C₄', 'C₄ saturate ~<b>360 µL L⁻¹</b>; C₃ beyond <b>450 µL L⁻¹</b>: CO₂ limits C₃'],
      ['Greenhouse', '<b>Tomato, bell pepper</b> in CO₂-enriched air: higher yields'],
      ['Temperature', 'Dark reactions (enzymatic) more sensitive; tropical > temperate optimum'],
      ['Water', 'Stress closes <b>stomata</b> (less CO₂), leaves <b>wilt</b>']
    ],
    tip: 'Exam trap: it is <b>C₄</b> plants that respond to higher temperatures, not C₃.',
    note: 'Question bank MCQ and II.10: the availability of CO2 is limiting to C3 plants. Water acts more through its effect on the plant than directly on photosynthesis.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2020",
    q: "In C₄ plants, the C₃ (Calvin) cycle takes place in",
    o: ["Mesophyll cells", "Bulliform cells", "Companion cells", "Bundle sheath cells"], a: 3,
    x: "The Calvin pathway occurs in the <b>bundle sheath cells</b> of C₄ plants.",
    note: "15 seconds." }),
  ...recall({ round: 1, part: 2, min: 1,
    qs: ['First stable product in sorghum?', 'Enzyme that fixes CO₂ in C₄ mesophyll?', '2-carbon product of photorespiration?', 'Greenhouse crop grown in CO₂-enriched air?'],
    as: ['<b>OAA</b> (oxaloacetic acid)', '<b>PEP carboxylase</b> (PEPcase)', '<b>Phosphoglycolate</b>', '<b>Tomato</b> (or bell pepper)'] }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 3, the final round.'),
  ...rapid({ part: 3, min: 1.5,
    qs: ['Primary CO₂ acceptor in C₃?', 'Turns of the Calvin cycle for one glucose?', 'Kranz means?', 'Light saturation occurs at?'],
    as: ['RuBP', '6', 'Wreath', '10% of full sunlight'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 3, min: 1.5,
    items: [
      [1, 'The bundle sheath cells of C₄ leaves are rich in RuBisCO but lack ____.'],
      [2, 'How many ATP and NADPH are required to produce one glucose?'],
      [3, 'Photorespiration occurs only in C₃ plants but not in C₄ plants. Why?'],
      [5, 'Diagrammatically represent the Calvin cycle.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 11 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 2 in', hl: '2 Lines', part: 3, min: 1,
    items: [
      'Calvin: carboxylation, reduction, regeneration · <b>18 ATP + 12 NADPH</b> per glucose',
      'C₄: PEP, OAA, Kranz, <b>no photorespiration</b> · CO₂ limits C₃'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 2.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 2 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 11 are in the BAIO app. Next class, Wednesday 13 January: Chapter 12, Respiration in Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
