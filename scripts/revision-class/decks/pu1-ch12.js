/* PU-I Biology Chapter 12 (Respiration in Plants), full-chapter revision class in ONE hour, before Revision Tests
   Part 1 (Wed 13 Jan) and Part 2 (Thu 14 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds,
   PYQs, a rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 12 (2026-27 reprint). PYQs are the app's own
   NEET/KCET questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch12', n: 12, name: 'Respiration in Plants', part: 'Full chapter',
  title: 'Respiration in Plants · Full Chapter', sub: 'Do plants breathe, glycolysis, fermentation, Krebs’ cycle, electron transport, the balance sheet, the amphibolic pathway and RQ in one hour',
  date: '2027-01-13', dateLabel: 'Wed 13 Jan',
  desc: 'The whole of Chapter 12 in one hour: why plants need no respiratory organs, glycolysis step by step, alcoholic and lactic acid fermentation, the link reaction, the Krebs’ cycle, the electron transport system and ATP synthase, the respiratory balance sheet, the amphibolic pathway and the respiratory quotient, with NCERT figures, PYQs and question bank practice. Revision Tests Part 1 and Part 2 follow.',
  t1: 'Respiration', t2: 'in Plants', big: 112, coverSub: 'Full Chapter', coverFig: 'fig-12-3',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 19 · Sat 16 Jan'
};
const PARTS = [
  { n: 1, title: 'Do Plants Breathe?', ic: '🌬️' },
  { n: 2, title: 'Glycolysis', ic: '🍬' },
  { n: 3, title: 'Fermentation', ic: '🍺' },
  { n: 4, title: 'Link Reaction & Krebs’ Cycle', ic: '🔄' },
  { n: 5, title: 'Electron Transport & ATP Synthase', ic: '⚡' },
  { n: 6, title: 'Balance Sheet, Amphibolic Pathway & RQ', ic: '⚖️' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 12, Respiration in Plants, in one hour. Part 1 of the test covers 12.1 to 12.3 (do plants breathe, glycolysis, fermentation); Part 2 covers 12.4 to 12.7 (aerobic respiration, the balance sheet, the amphibolic pathway and RQ). Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Parts 1 to 3 are the Part 1 test today; Parts 4 to 6 are the Part 2 test tomorrow. Two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Why respiration, and what is oxidised', 'ATP: the energy currency', 'Three reasons plants need no lungs'], 'Part 1, about seven minutes.'),
  { type: 'pts', title: 'What Is', hl: 'Cellular Respiration?', part: 1, min: 1.5,
    pts: [
      ['🔥', 'Breaking of <b>C–C bonds</b> of complex compounds by <b>oxidation</b> within cells'],
      ['🍞', '<b>Respiratory substrates</b>: usually carbohydrates; also proteins, fats, organic acids'],
      ['🪜', 'Not one step: <b>several small, enzyme-controlled steps</b>; energy trapped as <b>ATP</b>'],
      ['🧱', 'Carbon skeletons → <b>precursors</b> for biosynthesis']
    ],
    note: 'Question bank 2-mark: name respiratory substrates other than glucose (proteins, fats, organic acids) and the fill-in: compounds oxidised in respiration are respiratory substrates. Complete combustion would give out most energy as heat; the cell instead couples some steps to ATP synthesis. Even in green plants, non-green cells need food translocated to them for oxidation.' },
  { type: 'pts', title: 'ATP: The', hl: 'Energy Currency', part: 1, min: 1.25,
    pts: [
      ['💰', 'Energy of oxidation is <b>not used directly</b>; it makes <b>ATP</b>'],
      ['🔓', 'ATP is broken down <b>whenever and wherever</b> energy is needed'],
      ['🧪', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy'],
      ['🌱', 'All living organisms, plants and microbes too, need O₂ for aerobic respiration']
    ],
    note: 'Like money, ATP is made in one place and spent in another. Question bank MCQ I.10: mitochondria produce cellular energy in the form of ATP.' },
  { type: 'layers', title: 'Plants Have No Lungs:', hl: 'Three Reasons', part: 1, min: 1.75,
    items: [
      ['Each part for itself', 'Every plant part takes care of its own gas-exchange needs; <b>very little transport</b> of gases'],
      ['Low demand', 'Roots, stems, leaves respire at <b>far lower rates</b> than animals; in photosynthesis O₂ is released <b>within the cell</b>'],
      ['Short distances', 'Living cells lie <b>close to the surface</b>; stems: thin living layers under the bark, with <b>lenticels</b>'],
      ['Air spaces', 'Loosely packed <b>parenchyma</b>: interconnected air spaces; stomata and lenticels for exchange']
    ],
    note: 'Question bank 3-mark IV.1: plants can get along without respiratory organs; substantiate with three valid reasons. This is also question 9 of the Part 1 test pattern. The interior of a large stem is dead and provides only mechanical support.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2015",
    q: "Choose the correct statement.",
    o: ["Pyruvate is formed in the mitochondrial matrix", "A molecule of ATP is synthesised when succinyl CoA becomes succinic acid", "Oxygen is vital in respiration for removal of hydrogen", "There is complete breakdown of glucose in fermentation"], a: 2, wide: true,
    x: "Oxygen drives the whole process by <b>removing hydrogen</b>; it is the final hydrogen acceptor. (NCERT: succinyl CoA to succinic acid gives GTP.)",
    note: "30 seconds." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Ten steps in the cytoplasm', 'Where ATP is used and made', 'Count the ATP and NADH'], 'Part 2, about nine minutes.'),
  { type: 'pts', title: 'Glycolysis:', hl: 'The EMP Pathway', part: 2, min: 1.5,
    pts: [
      ['🔤', '<i>Glycos</i> = sugar, <i>lysis</i> = splitting; Embden, Meyerhof, Parnas'],
      ['📍', 'In the <b>cytoplasm</b> of all living organisms; only process in <b>anaerobes</b>'],
      ['🔟', '<b>Ten reactions</b>, each by a different enzyme: glucose → <b>2 pyruvic acid</b>'],
      ['🍭', 'Sucrose → glucose + fructose by <b>invertase</b>']
    ],
    note: 'Question bank fill-ins: glycolysis occurs in the cytoplasm; the end product of glycolysis is pyruvic acid. MCQ I.3: end product of glycolysis is pyruvic acid. Glucose is only partially oxidised.' },
  { type: 'fig', title: 'Steps of', hl: 'Glycolysis', part: 2, min: 2.25, fig: 'fig-12-1', cap: 'NCERT · FIG. 12.1 · STEPS OF GLYCOLYSIS',
    pts: [
      ['1️⃣', 'Glucose → <b>glucose 6-phosphate</b> (hexokinase, <b>ATP used</b>)'],
      ['2️⃣', 'Fructose 6-P → <b>fructose 1,6-bisphosphate</b> (<b>ATP used</b>) → DHAP + PGAL'],
      ['3️⃣', '<b>PGAL → BPGA</b>: NAD⁺ → <b>NADH + H⁺</b>'],
      ['4️⃣', '<b>BPGA → PGA</b> and <b>PEP → pyruvic acid</b>: <b>ATP made</b>']
    ],
    note: 'Question bank 5-mark V.1 and V.2: schematic representation and steps of glycolysis (this is a likely 5-mark choice in Part 1). MCQ I.2: hexokinase catalyses glucose to glucose 6-phosphate. 2-mark III.2 and III.3: steps where ATP is utilised and where it is synthesised.' },
  { type: 'nums', title: 'Glycolysis', hl: 'Arithmetic', part: 2, min: 1.5,
    items: [
      ['10', 'reactions'], ['2 ATP', 'used'], ['4 ATP', 'made directly'], ['2 ATP', 'net gain'],
      ['2 NADH', 'formed'], ['2', 'pyruvic acid'], ['2 × 3C', 'from one 6C glucose'], ['Cytoplasm', 'site']
    ],
    note: 'After the split, every step happens twice per glucose, so BPGA → PGA and PEP → pyruvate give 2 + 2 = 4 ATP; minus 2 used = net 2. Question bank MCQ I.18 and NEET 2022: net gain of ATP when glucose → 2 pyruvic acid is two.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2017",
    q: "The number of ATP molecules utilised for the breakdown of one molecule of glucose during glycolysis is",
    o: ["4", "2", "6", "8"], a: 1,
    x: "Two ATP are used: glucose to glucose-6-phosphate and fructose-6-phosphate to fructose-1,6-bisphosphate.",
    note: "15 seconds." }),
  { type: 'pts', title: 'Fate of', hl: 'Pyruvic Acid', part: 2, min: 1.5,
    pts: [
      ['🥛', '<b>Lactic acid fermentation</b>: some bacteria; muscles short of O₂'],
      ['🍺', '<b>Alcoholic fermentation</b>: yeast → ethanol + CO₂'],
      ['🔄', '<b>Aerobic respiration</b>: Krebs’ cycle → CO₂ + H₂O; needs O₂'],
      ['🎯', 'Which path? It <b>depends on the cellular need</b>']
    ],
    note: 'Question bank 3-mark IV.5: three pathways that decide the metabolic fate of pyruvate. 5-mark VI.3: where glycolysis occurs, its end product, and the fate of the end product in aerobic and anaerobic respiration.' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Incomplete oxidation without oxygen', 'Alcoholic vs lactic acid', 'Why it is inefficient and hazardous'], 'Part 3, about seven minutes.'),
  { type: 'fig', title: 'Anaerobic', hl: 'Pathways', part: 3, min: 1.75, fig: 'fig-12-2', cap: 'NCERT · FIG. 12.2 · MAJOR PATHWAYS OF ANAEROBIC RESPIRATION',
    pts: [
      ['🍺', 'Yeast: pyruvic acid → <b>CO₂ + ethanol</b>'],
      ['🧪', 'Enzymes: <b>pyruvic acid decarboxylase</b>, <b>alcohol dehydrogenase</b>'],
      ['🥛', 'Bacteria, muscles: pyruvic acid → <b>lactic acid</b> (<b>lactate dehydrogenase</b>)'],
      ['🔁', 'NADH + H⁺ is <b>reoxidised to NAD⁺</b> in both']
    ],
    note: 'Question bank 3-mark VI.1(a): in yeast and bacteria, incomplete oxidation of glucose under anaerobic conditions; illustrate the steps. Fill-in II.5: in muscles during exercise pyruvic acid is reduced to lactic acid. MCQ I.5: yeast gives ethanol and CO2.' },
  { type: 'vs', title: 'Alcoholic vs', hl: 'Lactic Acid', part: 3, min: 1.25, a: 'Alcoholic', b: 'Lactic acid',
    rows: [['Organisms', '<b>Yeast</b>', 'Some <b>bacteria</b>; <b>muscles</b> in exercise'], ['Product', '<b>Ethanol + CO₂</b>', '<b>Lactic acid</b> (no CO₂)'], ['Enzymes', 'Pyruvic acid decarboxylase, alcohol dehydrogenase', 'Lactate dehydrogenase'], ['NADH', 'Reoxidised to NAD⁺', 'Reoxidised to NAD⁺']],
    note: 'Question bank 2-mark III.6: differentiate alcoholic fermentation from lactic acid fermentation. III.4: the two types of fermentation. AIPMT 2014 and question bank MCQ I.4: CO2 is not released in lactate fermentation.' },
  { type: 'pts', title: 'Why Fermentation', hl: 'Falls Short', part: 3, min: 1,
    pts: [
      ['📉', 'Less than <b>7%</b> of the energy in glucose is released'],
      ['⚠️', '<b>Hazardous</b>: acid or alcohol is produced'],
      ['☠️', 'Yeasts poison themselves at about <b>13% alcohol</b>'],
      ['🔋', 'Net gain: only <b>2 ATP</b> per glucose']
    ],
    note: 'NEET 2022: energy released in lactic acid fermentation is less than 7 per cent. Not all of it is trapped as ATP. Naturally fermented beverages therefore hold at most about 13 per cent alcohol; stronger drinks are distilled.' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2018",
    q: "Pyruvic acid + CoA + NAD⁺ → (Mg²⁺, X) → Y + CO₂ + NADH + H⁺. Identify X and Y.",
    o: ["Water, Acetyl CoA", "Acetyl CoA, Pyruvate dehydrogenase", "Pyruvate dehydrogenase, Acetyl CoA", "Pyruvate dehydrogenase, Oxaloacetic acid"], a: 2, wide: true,
    x: "Oxidative decarboxylation of pyruvate by <b>pyruvate dehydrogenase</b> gives <b>acetyl CoA</b>.",
    note: "20 seconds. The aerobic fate of pyruvate, compared with fermentation." }),
  ...recall({ round: 1, part: 3, min: 1.25,
    qs: ['Enzyme: glucose → glucose 6-phosphate?', 'Net ATP gain in glycolysis?', 'Enzyme reducing pyruvic acid to lactic acid?', 'Alcohol level at which yeast dies?'],
    as: ['<b>Hexokinase</b>', '<b>2 ATP</b>', '<b>Lactate dehydrogenase</b>', 'About <b>13%</b>'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Pyruvate into the matrix: acetyl CoA', 'The citric acid cycle', 'NADH, FADH₂ and GTP per turn'], 'Part 4, about nine minutes.'),
  { type: 'pts', title: 'Aerobic Respiration:', hl: 'Two Stages', part: 4, min: 1.25,
    pts: [
      ['🔥', 'Complete oxidation: <b>CO₂</b> removed step by step'],
      ['🔄', 'Stage 1 in the <b>matrix</b>: pyruvate → 3 CO₂ (link reaction + Krebs’ cycle)'],
      ['⚡', 'Stage 2 on the <b>inner membrane</b>: electrons to O₂ with ATP synthesis'],
      ['📍', 'Pyruvate from the cytoplasm is <b>transported into the mitochondria</b>']
    ],
    note: 'Question bank 3-mark IV.2: main steps in aerobic respiration. The crucial events: complete oxidation of pyruvate by stepwise removal of all hydrogen atoms, leaving three molecules of CO2; and passing the electrons removed as part of the hydrogen atoms to O2, with simultaneous synthesis of ATP.' },
  { type: 'pts', title: 'The', hl: 'Link Reaction', part: 4, min: 1.5,
    pts: [
      ['✂️', '<b>Oxidative decarboxylation</b> by <b>pyruvic dehydrogenase</b> (Mg²⁺)'],
      ['🧪', 'Pyruvic acid + CoA + NAD⁺ → <b>acetyl CoA</b> + CO₂ + NADH + H⁺'],
      ['✌️', '<b>2 NADH</b> per glucose (from two pyruvic acid)'],
      ['➡️', 'Acetyl CoA enters the <b>TCA (Krebs’) cycle</b>']
    ],
    note: 'Question bank 3-mark IV.6: note on oxidative decarboxylation of pyruvate. Fill-in II.4: pyruvate in the matrix undergoes oxidative decarboxylation. KCET 2024: acetyl CoA links glycolysis with the TCA cycle. KCET 2018: X = pyruvate dehydrogenase, Y = acetyl CoA.' },
  { type: 'fig', title: 'The', hl: 'Citric Acid Cycle', part: 4, min: 2.25, fig: 'fig-12-3', cap: 'NCERT · FIG. 12.3 · THE CITRIC ACID CYCLE',
    pts: [
      ['1️⃣', 'Acetyl + <b>OAA</b> + H₂O → <b>citric acid</b> (citrate synthase); CoA released'],
      ['2️⃣', 'Citrate → isocitrate → <b>α-ketoglutaric acid</b> → <b>succinyl-CoA</b> (2 decarboxylations)'],
      ['3️⃣', '<b>Succinyl-CoA → succinic acid</b>: <b>GTP</b> → ATP'],
      ['4️⃣', 'Succinyl-CoA oxidised back to <b>OAA</b>; cycle continues']
    ],
    note: 'Question bank 5-mark V.3 and V.4: schematic representation and events of the Krebs’ cycle; VI.4: fill in boxes A to E in the citric acid cycle. Hans Krebs first elucidated it. The cycle needs continued replenishment of OAA and regeneration of NAD+ and FAD+ from NADH and FADH2. MCQ I.9 and NEET 2017: the cycle does NOT start with pyruvic acid.' },
  { type: 'nums', title: 'Per Pyruvate:', hl: 'The Count', part: 4, min: 1.5,
    items: [
      ['3 CO₂', 'out'], ['4 NADH', '1 link + 3 cycle'], ['1 FADH₂', 'succinate step'], ['1 ATP', 'via GTP'],
      ['1', 'substrate-level phosphorylation per turn'], ['2 turns', 'per glucose'], ['Matrix', 'site'], ['OAA', '4C acceptor']
    ],
    note: 'NCERT summary: pyruvic acid + 4NAD+ + FAD+ + 2H2O + ADP + Pi → 3CO2 + 4NADH + 4H+ + FADH2 + ATP. Question bank 2-mark III.8: the step with substrate level phosphorylation is succinyl-CoA → succinic acid. NEET 2020 and MCQ I.7: one substrate-level phosphorylation per turn.' },
  ...pyq({ part: 4, min: 0.75, ex: "KCET 2020",
    q: "Which organic acids of the citric acid cycle have 4C, 5C and 6C respectively?",
    o: ["Oxaloacetic, citric and succinic acid", "Succinic, α-ketoglutaric and citric acid", "Pyruvic, malic and α-ketoglutaric acid", "Pyruvic, α-ketoglutaric and citric acid"], a: 1, wide: true,
    x: "<b>Succinic acid (4C), α-ketoglutaric acid (5C), citric acid (6C)</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Complexes I to V on the inner membrane', 'Oxygen: the final hydrogen acceptor', 'F₀ and F₁ of ATP synthase'], 'Part 5, about nine minutes.'),
  { type: 'fig', title: 'Electron Transport', hl: 'System', part: 5, min: 2.25, fig: 'fig-12-4', cap: 'NCERT · FIG. 12.4 · ELECTRON TRANSPORT SYSTEM (ETS)',
    pts: [
      ['📍', 'On the <b>inner mitochondrial membrane</b>'],
      ['➡️', 'NADH → <b>complex I</b> → <b>ubiquinone</b> ← FADH₂ (<b>complex II</b>)'],
      ['🚌', 'Ubiquinol → <b>complex III</b> → <b>cytochrome c</b> (mobile carrier) → <b>complex IV</b>'],
      ['💧', 'O₂ accepts electrons → <b>water</b>']
    ],
    note: 'Question bank 5-mark VI.2: list the complexes of the ETS with their names. MCQ I.8 and NEET 2019 Odisha: ETS is in the inner mitochondrial membrane. Fill-in II.8: the pathway through which electrons pass from one carrier to another is the electron transport system.' },
  { type: 'table', title: 'The Five', hl: 'Complexes', part: 5, min: 1.75,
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
  { type: 'pts', title: 'Oxygen Comes', hl: 'Last, Matters Most', part: 5, min: 1.25,
    pts: [
      ['🏁', 'Role of O₂ is <b>limited to the terminal stage</b>'],
      ['🧲', 'Yet <b>vital</b>: it drives the whole process by <b>removing hydrogen</b>'],
      ['💧', '<b>Final hydrogen acceptor</b>, reduced to water'],
      ['⚡', 'Energy of <b>oxidation-reduction</b> makes the proton gradient: <b>oxidative</b> phosphorylation']
    ],
    note: 'Question bank 2-mark III.9: oxygen is essential for aerobic respiration but enters at the end; discuss. Unlike photophosphorylation, where light energy makes the proton gradient, here it is the energy of oxidation-reduction. KCET 2015: oxygen is vital in respiration for removal of hydrogen.' },
  { type: 'fig', title: 'ATP Synthase:', hl: 'F₀ and F₁', part: 5, min: 1.75, fig: 'fig-12-5', cap: 'NCERT · FIG. 12.5 · ATP SYNTHESIS IN MITOCHONDRIA',
    pts: [
      ['🚪', '<b>F₀</b>: integral membrane protein; <b>channel</b> for protons'],
      ['🍄', '<b>F₁</b>: peripheral headpiece; site of <b>ADP + Pi → ATP</b>'],
      ['4️⃣', '<b>4H⁺</b> per ATP, intermembrane space → matrix'],
      ['📉', 'Down the electrochemical <b>proton gradient</b>']
    ],
    note: 'Question bank 3-mark IV.3: draw a diagram to show ATP synthesis in mitochondria (the Part 2 diagram question); IV.8: replace symbols A, B and C. Fill-in II.9: F0-F1 particles participate in the synthesis of ATP. MCQ I.12: protons accumulate in the intermembrane space.' },
  ...pyq({ part: 5, min: 0.75, ex: "KCET 2021",
    q: "Match: 1. Mitochondrial matrix 2. Cytoplasm 3. F₀ and F₁ 4. Inner mitochondrial membrane with p. Krebs' cycle q. ETC r. Glycolysis s. ATP synthesis",
    o: ["1-p, 2-r, 3-s, 4-q", "1-q, 2-s, 3-q, 4-r", "1-r, 2-q, 3-p, 4-s", "1-s, 2-p, 3-r, 4-q"], a: 0,
    x: "Krebs' cycle in the <b>matrix</b>, glycolysis in the <b>cytoplasm</b>, ATP synthesis by <b>F₀–F₁</b>, ETC on the <b>inner membrane</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['38 ATP and its assumptions', 'Fermentation vs aerobic respiration', 'Amphibolic pathway and RQ'], 'Part 6, about nine minutes.'),
  { type: 'pts', title: 'The Respiratory', hl: 'Balance Sheet', part: 6, min: 1.25,
    pts: [
      ['🔢', 'Net gain of <b>38 ATP</b> per glucose in aerobic respiration'],
      ['📋', 'Assumes a <b>sequential, orderly</b> pathway: glycolysis → TCA → ETS'],
      ['🚫', 'Assumes <b>no intermediate</b> is withdrawn and <b>only glucose</b> is respired'],
      ['🌀', 'Reality: all pathways run <b>simultaneously</b>; substrates enter and leave as needed']
    ],
    note: 'Question bank 2-mark III.7: aerobic respiration is more efficient; justify (38 ATP versus 2). The NADH of glycolysis is assumed to be transferred into the mitochondria for oxidative phosphorylation (fill-in II.6). The exercise is still useful for appreciating the efficiency of the living system.' },
  { type: 'vs', title: 'Fermentation vs', hl: 'Aerobic', part: 6, min: 1.5, a: 'Fermentation', b: 'Aerobic respiration',
    rows: [['Breakdown', '<b>Partial</b>', '<b>Complete</b> to CO₂ + H₂O'], ['Net ATP', '<b>2</b> per glucose', 'Many more: <b>38</b>'], ['NADH oxidised', 'Rather <b>slowly</b>', 'Very <b>vigorously</b>'], ['O₂', 'Not needed', 'Final H acceptor']],
    note: 'Question bank 3-mark IV.4: distinguish between aerobic respiration and fermentation. MCQ I.13: end products of aerobic respiration are carbon dioxide, water and energy.' },
  { type: 'pts', title: 'The Amphibolic', hl: 'Pathway', part: 6, min: 1.5,
    pts: [
      ['🧈', 'Fats → <b>glycerol</b> (enters as <b>PGAL</b>) + fatty acids (as <b>acetyl CoA</b>)'],
      ['🥩', 'Proteins → amino acids (deaminated) enter as <b>pyruvate, acetyl CoA</b> or Krebs’ intermediates'],
      ['🏗️', 'To make fatty acids, <b>acetyl CoA is withdrawn</b> from the pathway'],
      ['🔁', 'Both catabolism and anabolism → <b>amphibolic</b>, not just catabolic']
    ],
    note: 'Question bank 5-mark V.5: the respiratory pathway is an amphibolic pathway; discuss. Fill-in II.10 and MCQ I.15: amphibolic. NEET-II 2016: acetyl CoA is common to the breakdown of fats, carbohydrates and proteins.' },
  { type: 'table', title: 'Respiratory', hl: 'Quotient', part: 6, min: 1.5,
    head: ['Substrate', 'RQ'],
    rows: [
      ['Definition', 'Volume of <b>CO₂ evolved</b> ÷ volume of <b>O₂ consumed</b>'],
      ['Carbohydrates', '6CO₂ / 6O₂ = <b>1.0</b>'],
      ['Fats (tripalmitin)', '102CO₂ / 145O₂ = <b>0.7</b>'],
      ['Proteins', 'About <b>0.9</b>']
    ],
    tip: 'Living organisms respire <b>more than one substrate</b>; pure proteins or fats are never used alone.',
    note: 'Question bank 2-mark III.10 and III.11: RQ = A/B, and RQ of proteins; 3-mark IV.7: formula and RQ of fats and glucose. MCQ I.16 and NEET 2019: RQ of tripalmitin 0.7. KCET 2022: RQ of glucose 1.0.' },
  ...pyq({ part: 6, min: 0.75, ex: "KCET 2019",
    q: "When tripalmitin is the respiratory substrate, 145 O₂ are consumed and 102 CO₂ released. The RQ is",
    o: ["0.7", "1.0", "0.5", "1.4"], a: 0,
    x: "RQ = CO₂ / O₂ = 102 / 145 = <b>0.7</b>, the NCERT example for fats.",
    note: "15 seconds." }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Acceptor that condenses with acetyl CoA?', 'ATP from one FADH₂?', 'Final hydrogen acceptor?', 'RQ of proteins?'],
    as: ['<b>Oxaloacetic acid</b> (OAA)', '<b>2 ATP</b>', '<b>Oxygen</b>', 'About <b>0.9</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Other name of glycolysis?', 'Enzyme that splits sucrose?', 'Products of alcoholic fermentation?', 'Enzyme of the link reaction?', 'First product of the TCA cycle?',
      'Nucleotide made at succinyl-CoA → succinic acid?', 'Complex IV?', 'H⁺ through F₀ per ATP?', 'Net ATP per glucose, aerobic?', 'RQ of fats?'],
    as: ['EMP pathway', 'Invertase', 'Ethanol + CO₂', 'Pyruvic dehydrogenase', 'Citric acid', 'GTP', 'Cytochrome c oxidase', '4', '38', '0.7 (less than 1)'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'Pyruvate in the mitochondrial matrix undergoes ____.'],
      [2, 'Differentiate alcoholic fermentation from lactic acid fermentation.'],
      [2, 'Oxygen enters the respiratory process at the end. Discuss.'],
      [3, 'Plants can get along without respiratory organs. Three reasons.'],
      [3, 'Draw a diagram to show ATP synthesis in mitochondria.'],
      [5, 'Give the schematic representation of glycolysis.'],
      [5, 'Explain the events of Krebs’ cycle.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 12 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Chapter 12 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Respiration: <b>C–C bonds</b> oxidised step by step; energy trapped as <b>ATP</b>',
      'Plants: no lungs; <b>stomata, lenticels</b>, low demand, short distances',
      'Glycolysis (EMP), cytoplasm: glucose → <b>2 pyruvate</b>, net <b>2 ATP</b> + 2 NADH',
      'Fermentation: yeast → <b>ethanol + CO₂</b>; muscle → <b>lactic acid</b>; &lt;7% energy',
      'Link: <b>pyruvic dehydrogenase</b> → acetyl CoA + CO₂ + NADH',
      'Krebs’: OAA + acetyl → <b>citric acid</b>; 3 NADH, 1 FADH₂, 1 GTP per turn',
      'ETS: I → Q → III → cyt c → IV → <b>O₂</b>; F₀F₁ makes ATP (NADH 3, FADH₂ 2)',
      '<b>38 ATP</b> · <b>amphibolic</b> · RQ: carbs 1.0, fats 0.7, proteins 0.9'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision tests (30 minutes, 20 marks): Part 1 today, Wednesday 13 January, and Part 2 on Thursday 14 January. Notes, MCQs, PYQs and the question bank for Chapter 12 are in the BAIO app. Next class, Saturday 16 January: Chapter 19, Chemical Coordination and Integration.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
