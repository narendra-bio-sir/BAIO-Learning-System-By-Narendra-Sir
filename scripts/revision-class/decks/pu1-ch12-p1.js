/* PU-I Biology Chapter 12 (Respiration in Plants), revision class Part 1 of 2 (Wed 13 Jan): do plants breathe, glycolysis and fermentation.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 1.
   Facts follow NCERT Biology Class XI, Chapter 12 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch12', n: 12, name: 'Respiration in Plants', part: 'Part 1',
  title: 'Respiration in Plants · Part 1', sub: 'Do plants breathe, glycolysis and fermentation',
  date: '2027-01-13', dateLabel: 'Wed 13 Jan',
  desc: 'Part 1 of the Chapter 12 revision class: do plants breathe, glycolysis and fermentation, with NCERT figures, PYQs and question bank practice. Revision Test Part 1 follows.',
  t1: 'Respiration', t2: 'Part 1', big: 120, coverSub: 'Revision Class', coverFig: 'fig-12-1',
  chips: ['⏱ 4 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Part 2 · Thu 14 Jan'
};
const PARTS = [
  { n: 1, title: 'Do Plants Breathe?', ic: '🌬️' },
  { n: 2, title: 'Glycolysis', ic: '🍬' },
  { n: 3, title: 'Fermentation', ic: '🍺' },
  { n: 4, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Chapter 12, Respiration in Plants, in two classes. Today, Part 1: do plants breathe, glycolysis and fermentation. On Thu 14 January, Part 2: aerobic respiration, the balance sheet, the amphibolic pathway and RQ. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 1', min: 0.75, parts: PARTS,
    note: 'Show the 4 parts. All of it is in Revision Test Part 1. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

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
  part(4, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 4, the final round.'),
  ...rapid({ part: 4, min: 1.5,
    qs: ['Other name of glycolysis?', 'Enzyme that splits sucrose?', 'Products of alcoholic fermentation?'],
    as: ['EMP pathway', 'Invertase', 'Ethanol + CO₂'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 4, min: 1.5,
    items: [
      [2, 'Differentiate alcoholic fermentation from lactic acid fermentation.'],
      [3, 'Plants can get along without respiratory organs. Three reasons.'],
      [5, 'Give the schematic representation of glycolysis.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 12 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 1 in', hl: '4 Lines', part: 4, min: 1,
    items: [
      'Respiration: <b>C–C bonds</b> oxidised step by step; energy trapped as <b>ATP</b>',
      'Plants: no lungs; <b>stomata, lenticels</b>, low demand, short distances',
      'Glycolysis (EMP), cytoplasm: glucose → <b>2 pyruvate</b>, net <b>2 ATP</b> + 2 NADH',
      'Fermentation: yeast → <b>ethanol + CO₂</b>; muscle → <b>lactic acid</b>; &lt;7% energy'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 1.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 1 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 12 are in the BAIO app. Next, Thu 14 January: Part 2, aerobic respiration, the balance sheet, the amphibolic pathway and RQ.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
