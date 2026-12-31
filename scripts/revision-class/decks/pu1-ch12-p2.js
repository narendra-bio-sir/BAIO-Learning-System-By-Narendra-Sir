/* PU-I Biology Chapter 12 (Respiration in Plants), revision class Part 2 of 2 (Thu 14 Jan): aerobic respiration, the balance sheet, the amphibolic pathway and RQ.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 2.
   Facts follow NCERT Biology Class XI, Chapter 12 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch12', n: 12, name: 'Respiration in Plants', part: 'Part 2',
  title: 'Respiration in Plants · Part 2', sub: 'Aerobic respiration, the balance sheet, the amphibolic pathway and RQ',
  date: '2027-01-14', dateLabel: 'Thu 14 Jan',
  desc: 'Part 2 of the Chapter 12 revision class: aerobic respiration, the balance sheet, the amphibolic pathway and RQ, with NCERT figures, PYQs and question bank practice. Revision Test Part 2 follows.',
  t1: 'Respiration', t2: 'Part 2', big: 120, coverSub: 'Revision Class', coverFig: 'fig-12-3',
  chips: ['⏱ 4 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 19 · Sat 16 Jan'
};
const PARTS = [
  { n: 1, title: 'Link Reaction & Krebs’ Cycle', ic: '🔄' },
  { n: 2, title: 'Electron Transport & ATP Synthase', ic: '⚡' },
  { n: 3, title: 'Balance Sheet, Amphibolic Pathway & RQ', ic: '⚖️' },
  { n: 4, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Part 1 covered do plants breathe, glycolysis and fermentation. Today, Part 2: aerobic respiration, the balance sheet, the amphibolic pathway and RQ. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 2', min: 0.75, parts: PARTS,
    note: 'Show the 4 parts. All of it is in Revision Test Part 2. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Pyruvate into the matrix: acetyl CoA', 'The citric acid cycle', 'NADH, FADH₂ and GTP per turn'], 'Part 1, about nine minutes.'),
  { type: 'pts', title: 'Aerobic Respiration:', hl: 'Two Stages', part: 1, min: 1.25,
    pts: [
      ['🔥', 'Complete oxidation: <b>CO₂</b> removed step by step'],
      ['🔄', 'Stage 1 in the <b>matrix</b>: pyruvate → 3 CO₂ (link reaction + Krebs’ cycle)'],
      ['⚡', 'Stage 2 on the <b>inner membrane</b>: electrons to O₂ with ATP synthesis'],
      ['📍', 'Pyruvate from the cytoplasm is <b>transported into the mitochondria</b>']
    ],
    note: 'Question bank 3-mark IV.2: main steps in aerobic respiration. The crucial events: complete oxidation of pyruvate by stepwise removal of all hydrogen atoms, leaving three molecules of CO2; and passing the electrons removed as part of the hydrogen atoms to O2, with simultaneous synthesis of ATP.' },
  { type: 'pts', title: 'The', hl: 'Link Reaction', part: 1, min: 1.5,
    pts: [
      ['✂️', '<b>Oxidative decarboxylation</b> by <b>pyruvic dehydrogenase</b> (Mg²⁺)'],
      ['🧪', 'Pyruvic acid + CoA + NAD⁺ → <b>acetyl CoA</b> + CO₂ + NADH + H⁺'],
      ['✌️', '<b>2 NADH</b> per glucose (from two pyruvic acid)'],
      ['➡️', 'Acetyl CoA enters the <b>TCA (Krebs’) cycle</b>']
    ],
    note: 'Question bank 3-mark IV.6: note on oxidative decarboxylation of pyruvate. Fill-in II.4: pyruvate in the matrix undergoes oxidative decarboxylation. KCET 2024: acetyl CoA links glycolysis with the TCA cycle. KCET 2018: X = pyruvate dehydrogenase, Y = acetyl CoA.' },
  { type: 'fig', title: 'The', hl: 'Citric Acid Cycle', part: 1, min: 2.25, fig: 'fig-12-3', cap: 'NCERT · FIG. 12.3 · THE CITRIC ACID CYCLE',
    pts: [
      ['1️⃣', 'Acetyl + <b>OAA</b> + H₂O → <b>citric acid</b> (citrate synthase); CoA released'],
      ['2️⃣', 'Citrate → isocitrate → <b>α-ketoglutaric acid</b> → <b>succinyl-CoA</b> (2 decarboxylations)'],
      ['3️⃣', '<b>Succinyl-CoA → succinic acid</b>: <b>GTP</b> → ATP'],
      ['4️⃣', 'Succinyl-CoA oxidised back to <b>OAA</b>; cycle continues']
    ],
    note: 'Question bank 5-mark V.3 and V.4: schematic representation and events of the Krebs’ cycle; VI.4: fill in boxes A to E in the citric acid cycle. Hans Krebs first elucidated it. The cycle needs continued replenishment of OAA and regeneration of NAD+ and FAD+ from NADH and FADH2. MCQ I.9 and NEET 2017: the cycle does NOT start with pyruvic acid.' },
  { type: 'nums', title: 'Per Pyruvate:', hl: 'The Count', part: 1, min: 1.5,
    items: [
      ['3 CO₂', 'out'], ['4 NADH', '1 link + 3 cycle'], ['1 FADH₂', 'succinate step'], ['1 ATP', 'via GTP'],
      ['1', 'substrate-level phosphorylation per turn'], ['2 turns', 'per glucose'], ['Matrix', 'site'], ['OAA', '4C acceptor']
    ],
    note: 'NCERT summary: pyruvic acid + 4NAD+ + FAD+ + 2H2O + ADP + Pi → 3CO2 + 4NADH + 4H+ + FADH2 + ATP. Question bank 2-mark III.8: the step with substrate level phosphorylation is succinyl-CoA → succinic acid. NEET 2020 and MCQ I.7: one substrate-level phosphorylation per turn.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2020",
    q: "Which organic acids of the citric acid cycle have 4C, 5C and 6C respectively?",
    o: ["Oxaloacetic, citric and succinic acid", "Succinic, α-ketoglutaric and citric acid", "Pyruvic, malic and α-ketoglutaric acid", "Pyruvic, α-ketoglutaric and citric acid"], a: 1, wide: true,
    x: "<b>Succinic acid (4C), α-ketoglutaric acid (5C), citric acid (6C)</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Complexes I to V on the inner membrane', 'Oxygen: the final hydrogen acceptor', 'F₀ and F₁ of ATP synthase'], 'Part 2, about nine minutes.'),
  { type: 'fig', title: 'Electron Transport', hl: 'System', part: 2, min: 2.25, fig: 'fig-12-4', cap: 'NCERT · FIG. 12.4 · ELECTRON TRANSPORT SYSTEM (ETS)',
    pts: [
      ['📍', 'On the <b>inner mitochondrial membrane</b>'],
      ['➡️', 'NADH → <b>complex I</b> → <b>ubiquinone</b> ← FADH₂ (<b>complex II</b>)'],
      ['🚌', 'Ubiquinol → <b>complex III</b> → <b>cytochrome c</b> (mobile carrier) → <b>complex IV</b>'],
      ['💧', 'O₂ accepts electrons → <b>water</b>']
    ],
    note: 'Question bank 5-mark VI.2: list the complexes of the ETS with their names. MCQ I.8 and NEET 2019 Odisha: ETS is in the inner mitochondrial membrane. Fill-in II.8: the pathway through which electrons pass from one carrier to another is the electron transport system.' },
  { type: 'table', title: 'The Five', hl: 'Complexes', part: 2, min: 1.75,
    head: ['Complex', 'Name / role'],
    rows: [
      ['<b>I</b>', '<b>NADH dehydrogenase</b>: oxidises NADH, e⁻ to ubiquinone'],
      ['<b>II</b>', 'Receives <b>FADH₂</b> from oxidation of <b>succinate</b>'],
      ['<b>III</b>', '<b>Cytochrome bc₁</b> complex: ubiquinol → cytochrome c'],
      ['<b>IV</b>', '<b>Cytochrome c oxidase</b>: cyt a, a₃ + two copper centres'],
      ['<b>V</b>', '<b>ATP synthase</b>: F₀ + F₁']
    ],
    tip: '1 NADH → <b>3 ATP</b> · 1 FADH₂ → <b>2 ATP</b>',
    note: 'NEET 2025 asked complex II by its enzyme name, succinate dehydrogenase: it oxidises succinate in the cycle and passes the electrons through FADH2. NEET 2021 trap: one NADH gives 3 ATP, not 2.' },
  { type: 'pts', title: 'Oxygen Comes', hl: 'Last, Matters Most', part: 2, min: 1.25,
    pts: [
      ['🏁', 'Role of O₂ is <b>limited to the terminal stage</b>'],
      ['🧲', 'Yet <b>vital</b>: it drives the whole process by <b>removing hydrogen</b>'],
      ['💧', '<b>Final hydrogen acceptor</b>, reduced to water'],
      ['⚡', 'Energy of <b>oxidation-reduction</b> makes the proton gradient: <b>oxidative</b> phosphorylation']
    ],
    note: 'Question bank 2-mark III.9: oxygen is essential for aerobic respiration but enters at the end; discuss. Unlike photophosphorylation, where light energy makes the proton gradient, here it is the energy of oxidation-reduction. KCET 2015: oxygen is vital in respiration for removal of hydrogen.' },
  { type: 'fig', title: 'ATP Synthase:', hl: 'F₀ and F₁', part: 2, min: 1.75, fig: 'fig-12-5', cap: 'NCERT · FIG. 12.5 · ATP SYNTHESIS IN MITOCHONDRIA',
    pts: [
      ['🚪', '<b>F₀</b>: integral membrane protein; <b>channel</b> for protons'],
      ['🍄', '<b>F₁</b>: peripheral headpiece; site of <b>ADP + Pi → ATP</b>'],
      ['4️⃣', '<b>4H⁺</b> per ATP, intermembrane space → matrix'],
      ['📉', 'Down the electrochemical <b>proton gradient</b>']
    ],
    note: 'Question bank 3-mark IV.3: draw a diagram to show ATP synthesis in mitochondria (the Part 2 diagram question); IV.8: replace symbols A, B and C. Fill-in II.9: F0-F1 particles participate in the synthesis of ATP. MCQ I.12: protons accumulate in the intermembrane space.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2021",
    q: "Match: 1. Mitochondrial matrix 2. Cytoplasm 3. F₀ and F₁ 4. Inner mitochondrial membrane with p. Krebs' cycle q. ETC r. Glycolysis s. ATP synthesis",
    o: ["1-p, 2-r, 3-s, 4-q", "1-q, 2-s, 3-q, 4-r", "1-r, 2-q, 3-p, 4-s", "1-s, 2-p, 3-r, 4-q"], a: 0,
    x: "Krebs' cycle in the <b>matrix</b>, glycolysis in the <b>cytoplasm</b>, ATP synthesis by <b>F₀–F₁</b>, ETC on the <b>inner membrane</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['38 ATP and its assumptions', 'Fermentation vs aerobic respiration', 'Amphibolic pathway and RQ'], 'Part 3, about nine minutes.'),
  { type: 'pts', title: 'The Respiratory', hl: 'Balance Sheet', part: 3, min: 1.25,
    pts: [
      ['🔢', 'Net gain of <b>38 ATP</b> per glucose in aerobic respiration'],
      ['📋', 'Assumes a <b>sequential, orderly</b> pathway: glycolysis → TCA → ETS'],
      ['🚫', 'Assumes <b>no intermediate</b> is withdrawn and <b>only glucose</b> is respired'],
      ['🌀', 'Reality: all pathways run <b>simultaneously</b>; substrates enter and leave as needed']
    ],
    note: 'Question bank 2-mark III.7: aerobic respiration is more efficient; justify (38 ATP versus 2). The NADH of glycolysis is assumed to be transferred into the mitochondria for oxidative phosphorylation (fill-in II.6). The exercise is still useful for appreciating the efficiency of the living system.' },
  { type: 'vs', title: 'Fermentation vs', hl: 'Aerobic', part: 3, min: 1.5, a: 'Fermentation', b: 'Aerobic respiration',
    rows: [['Breakdown', '<b>Partial</b>', '<b>Complete</b> to CO₂ + H₂O'], ['Net ATP', '<b>2</b> per glucose', 'Many more: <b>38</b>'], ['NADH oxidised', 'Rather <b>slowly</b>', 'Very <b>vigorously</b>'], ['O₂', 'Not needed', 'Final H acceptor']],
    note: 'Question bank 3-mark IV.4: distinguish between aerobic respiration and fermentation. MCQ I.13: end products of aerobic respiration are carbon dioxide, water and energy.' },
  { type: 'pts', title: 'The Amphibolic', hl: 'Pathway', part: 3, min: 1.5,
    pts: [
      ['🧈', 'Fats → <b>glycerol</b> (enters as <b>PGAL</b>) + fatty acids (as <b>acetyl CoA</b>)'],
      ['🥩', 'Proteins → amino acids (deaminated) enter as <b>pyruvate, acetyl CoA</b> or Krebs’ intermediates'],
      ['🏗️', 'To make fatty acids, <b>acetyl CoA is withdrawn</b> from the pathway'],
      ['🔁', 'Both catabolism and anabolism → <b>amphibolic</b>, not just catabolic']
    ],
    note: 'Question bank 5-mark V.5: the respiratory pathway is an amphibolic pathway; discuss. Fill-in II.10 and MCQ I.15: amphibolic. NEET-II 2016: acetyl CoA is common to the breakdown of fats, carbohydrates and proteins.' },
  { type: 'table', title: 'Respiratory', hl: 'Quotient', part: 3, min: 1.5,
    head: ['Substrate', 'RQ'],
    rows: [
      ['Definition', 'Volume of <b>CO₂ evolved</b> ÷ volume of <b>O₂ consumed</b>'],
      ['Carbohydrates', '6CO₂ / 6O₂ = <b>1.0</b>'],
      ['Fats (tripalmitin)', '102CO₂ / 145O₂ = <b>0.7</b>'],
      ['Proteins', 'About <b>0.9</b>']
    ],
    tip: 'Living organisms respire <b>more than one substrate</b>; pure proteins or fats are never used alone.',
    note: 'Question bank 2-mark III.10 and III.11: RQ = A/B, and RQ of proteins; 3-mark IV.7: formula and RQ of fats and glucose. MCQ I.16 and NEET 2019: RQ of tripalmitin 0.7. KCET 2022: RQ of glucose 1.0.' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2019",
    q: "When tripalmitin is the respiratory substrate, 145 O₂ are consumed and 102 CO₂ released. The RQ is",
    o: ["0.7", "1.0", "0.5", "1.4"], a: 0,
    x: "RQ = CO₂ / O₂ = 102 / 145 = <b>0.7</b>, the NCERT example for fats.",
    note: "15 seconds." }),
  ...recall({ round: 1, part: 3, min: 1,
    qs: ['Acceptor that condenses with acetyl CoA?', 'ATP from one FADH₂?', 'Final hydrogen acceptor?', 'RQ of proteins?'],
    as: ['<b>Oxaloacetic acid</b> (OAA)', '<b>2 ATP</b>', '<b>Oxygen</b>', 'About <b>0.9</b>'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 4, the final round.'),
  ...rapid({ part: 4, min: 1.5,
    qs: ['Enzyme of the link reaction?', 'First product of the TCA cycle?', 'Nucleotide made at succinyl-CoA → succinic acid?', 'Complex IV?', 'H⁺ through F₀ per ATP?', 'Net ATP per glucose, aerobic?', 'RQ of fats?'],
    as: ['Pyruvic dehydrogenase', 'Citric acid', 'GTP', 'Cytochrome c oxidase', '4', '38', '0.7 (less than 1)'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 4, min: 1.5,
    items: [
      [1, 'Pyruvate in the mitochondrial matrix undergoes ____.'],
      [2, 'Oxygen enters the respiratory process at the end. Discuss.'],
      [3, 'Draw a diagram to show ATP synthesis in mitochondria.'],
      [5, 'Explain the events of Krebs’ cycle.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 12 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 2 in', hl: '4 Lines', part: 4, min: 1,
    items: [
      'Link: <b>pyruvic dehydrogenase</b> → acetyl CoA + CO₂ + NADH',
      'Krebs’: OAA + acetyl → <b>citric acid</b>; 3 NADH, 1 FADH₂, 1 GTP per turn',
      'ETS: I → Q → III → cyt c → IV → <b>O₂</b>; F₀F₁ makes ATP (NADH 3, FADH₂ 2)',
      '<b>38 ATP</b> · <b>amphibolic</b> · RQ: carbs 1.0, fats 0.7, proteins 0.9'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 2.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 2 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 12 are in the BAIO app. Next class, Saturday 16 January: Chapter 19, Chemical Coordination and Integration.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
