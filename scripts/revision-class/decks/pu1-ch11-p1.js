/* PU-I Biology Chapter 11 (Photosynthesis in Higher Plants), revision class Part 1 of 2 (Sat 9 Jan): early experiments, pigments, light reaction and chemiosmosis.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 1.
   Facts follow NCERT Biology Class XI, Chapter 11 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch11', n: 11, name: 'Photosynthesis in Higher Plants', part: 'Part 1',
  title: 'Photosynthesis in Higher Plants · Part 1', sub: 'Early experiments, pigments, light reaction and chemiosmosis',
  date: '2027-01-09', dateLabel: 'Sat 9 Jan',
  desc: 'Part 1 of the Chapter 11 revision class: early experiments, pigments, light reaction and chemiosmosis, with NCERT figures, PYQs and question bank practice. Revision Test Part 1 follows.',
  t1: 'Photosynthesis', t2: 'Part 1', big: 120, coverSub: 'Revision Class', coverFig: 'fig-11-5',
  chips: ['⏱ 5 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Part 2 · Tue 12 Jan'
};
const PARTS = [
  { n: 1, title: 'Early Experiments', ic: '🕯️' },
  { n: 2, title: 'Chloroplast & Pigments', ic: '🌿' },
  { n: 3, title: 'Light Reaction & Z Scheme', ic: '☀️' },
  { n: 4, title: 'Photophosphorylation & Chemiosmosis', ic: '🔋' },
  { n: 5, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Chapter 11, Photosynthesis in Higher Plants, in two classes. Today, Part 1: early experiments, pigments, light reaction and chemiosmosis. On Tue 12 January, Part 2: Calvin cycle, C4 pathway, photorespiration and factors. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 1', min: 0.75, parts: PARTS,
    note: 'Show the 5 parts. All of it is in Revision Test Part 1. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Starch tests: light, chlorophyll, CO₂', 'Priestley to van Niel', 'Where the O₂ comes from'], 'Part 1, about seven minutes.'),
  { type: 'pts', title: 'What Do We', hl: 'Already Know?', part: 1, min: 1.25,
    pts: [
      ['🍃', 'Variegated or half-covered leaf: starch <b>only in green parts in light</b>'],
      ['🧪', '<b>Half-leaf experiment</b>: part of leaf in a tube with <b>KOH-soaked cotton</b>'],
      ['❌', 'KOH absorbs CO₂ → enclosed part tests <b>negative</b> for starch'],
      ['✅', 'Exposed half positive → <b>CO₂ is required</b> for photosynthesis']
    ],
    note: 'Question bank 3-mark: explain the half leaf experiment. Part of a leaf is enclosed in a test tube with KOH-soaked cotton, which absorbs CO2; the other half is exposed to air. After some time in light, the exposed part tests positive for starch and the enclosed part negative, so CO2 is needed.' },
  { type: 'fig', title: 'Priestley’s', hl: 'Experiment', part: 1, min: 1.25, fig: 'fig-11-1', cap: 'NCERT · FIG. 11.1 · PRIESTLEY’S EXPERIMENT',
    pts: [
      ['🕯️', '1770: candle goes out, mouse suffocates in a <b>bell jar</b>'],
      ['🌱', 'Add a <b>mint plant</b>: mouse lives, candle burns'],
      ['💨', 'Plants <b>restore to the air</b> what animals and candles remove'],
      ['🧑‍🔬', 'Priestley also <b>discovered oxygen</b> (1774)']
    ],
    note: 'Joseph Priestley (1733-1804) in 1770 revealed the essential role of air in the growth of green plants. A burning candle or a breathing animal somehow damages the air; a plant restores it.' },
  { type: 'timeline', title: 'Milestones', hl: 'Before Biochemistry', part: 1, min: 1.5,
    items: [
      ['1', 'Ingenhousz', 'Same set-up, light vs dark: <b>sunlight</b> is essential; bubbles (O₂) only from <b>green parts</b>'],
      ['2', 'Sachs (1854)', 'Plants make <b>glucose</b>, stored as <b>starch</b>; chlorophyll in chloroplasts'],
      ['3', 'Engelmann', 'Prism + <b>Cladophora</b> + aerobic bacteria → bacteria in <b>blue and red</b>: first <b>action spectrum</b>'],
      ['4', 'van Niel', 'Purple and green bacteria: 2H₂A + CO₂ → 2A + CH₂O + H₂O; <b>O₂ comes from water</b>']
    ],
    note: 'Jan Ingenhousz (1730-1799) used an aquatic plant: in bright sunlight bubbles formed around the green parts, not in the dark. Julius von Sachs, about 1854. T.W. Engelmann (1843-1909) split light with a prism; aerobic bacteria detected the sites of O2 evolution. Cornelius van Niel (1897-1985), a microbiologist: in green plants H2O is the hydrogen donor and is oxidised to O2; in purple and green sulphur bacteria H2S is the donor and the product is sulphur or sulphate, not O2. Correct equation: 6CO2 + 12H2O → C6H12O6 + 6H2O + 6O2.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2016",
    q: "A plant in ideal conditions for photosynthesis is supplied with ¹⁴CO₂. What would be the nature of the products?",
    o: ["Both glucose and oxygen are labelled", "Only oxygen is labelled", "Both glucose and oxygen are normal", "Only glucose is labelled; oxygen is normal"], a: 3, wide: true,
    x: "Carbon of CO₂ goes into glucose, but the O₂ released comes from <b>water</b>: only glucose is labelled.",
    note: "20 seconds. Links to van Niel: O₂ comes from H₂O, not CO₂." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Division of labour in the chloroplast', 'Four pigments in a chromatogram', 'Absorption vs action spectrum'], 'Part 2, about seven minutes.'),
  { type: 'fig', title: 'Where Does', hl: 'Photosynthesis Happen?', part: 2, min: 1.5, fig: 'fig-11-2', cap: 'NCERT · FIG. 11.2 · SECTION OF A CHLOROPLAST',
    pts: [
      ['🟩', '<b>Membranes</b> (grana, stroma lamellae): trap light, make <b>ATP + NADPH</b>'],
      ['💧', '<b>Stroma</b>: enzymes make sugar → starch'],
      ['☀️', '<b>Light reactions</b> = photochemical'],
      ['🌑', '<b>Dark (carbon) reactions</b>: not in darkness, use ATP + NADPH']
    ],
    note: 'Question bank 2-mark: draw a labelled diagram of a chloroplast. Labels: outer membrane, inner membrane, stromal lamella, grana, stroma, ribosomes, starch granule, lipid droplet. Chloroplasts align along mesophyll walls to get optimum light.' },
  { type: 'table', title: 'Leaf Pigments in a', hl: 'Chromatogram', part: 2, min: 1.5,
    head: ['Pigment', 'Colour'],
    rows: [
      ['<b>Chlorophyll a</b>', 'Bright or <b>blue green</b>'], ['Chlorophyll b', '<b>Yellow green</b>'],
      ['Xanthophylls', '<b>Yellow</b>'], ['Carotenoids', 'Yellow to <b>yellow-orange</b>']
    ],
    tip: 'Chlorophyll a is the <b>chief pigment</b>; the other three are <b>accessory pigments</b>.',
    note: 'Paper chromatography shows that the colour of leaves is due to four pigments. NEET 2025 and KCET 2024 both asked this match. Accessory pigments absorb light and transfer the energy to chlorophyll a; they widen the range of wavelengths used and protect chlorophyll a from photo-oxidation (question bank 3-mark: a plant without chlorophyll a).' },
  { type: 'fig', title: 'Absorption vs', hl: 'Action Spectrum', part: 2, min: 1.5, fig: 'fig-11-3', cap: 'NCERT · FIG. 11.3 · ABSORPTION AND ACTION SPECTRA',
    pts: [
      ['📈', '(a) Absorption: chlorophyll a peaks in <b>blue and red</b>'],
      ['🌱', '(b) Action spectrum: photosynthesis also high in <b>blue and red</b>'],
      ['🔍', '(c) Overlap is <b>not one-to-one</b>: accessory pigments help'],
      ['👑', 'So chlorophyll a is the <b>chief pigment</b>']
    ],
    note: 'Most photosynthesis takes place in the blue and red regions; some does take place at other wavelengths of the visible spectrum, because chlorophyll b, xanthophylls and carotenoids also absorb light and pass the energy on to chlorophyll a.' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Light harvesting complex', 'PS I and PS II', 'Z scheme and splitting of water'], 'Part 3, about nine minutes.'),
  { type: 'fig', title: 'The Light', hl: 'Harvesting Complex', part: 3, min: 1.25, fig: 'fig-11-4', cap: 'NCERT · FIG. 11.4 · THE LIGHT HARVESTING COMPLEX',
    pts: [
      ['☀️', 'Light reaction: absorption, <b>water splitting</b>, O₂ release, ATP + NADPH'],
      ['📡', 'Hundreds of pigments + proteins = <b>antennae</b> (LHC)'],
      ['🎯', '<b>One chlorophyll a</b> molecule = <b>reaction centre</b>'],
      ['🔢', 'PS I and PS II named by <b>order of discovery</b>']
    ],
    note: 'Question bank 2-mark: what is a photosystem, mention its components. Each photosystem has all the pigments except one molecule of chlorophyll a forming a light harvesting system (antennae); the single chlorophyll a forms the reaction centre.' },
  { type: 'vs', title: 'PS I vs', hl: 'PS II', part: 3, min: 1.5, a: 'PS I', b: 'PS II',
    rows: [['Reaction centre', 'Absorbs <b>700 nm</b>: P700', 'Absorbs <b>680 nm</b>: P680'], ['Water splitting', 'No', '<b>Yes</b>: O₂, H⁺, e⁻'], ['Electrons go to', '<b>NADP⁺</b> → NADPH', 'Electron transport chain → PS I'], ['Stroma lamellae', 'Present', '<b>Absent</b>']],
    note: 'Question bank 2-mark: differentiate PS I and PS II. NEET 2023 (and the question bank MCQ): the reaction centre in PS II has absorption maxima at 680 nm.' },
  { type: 'fig', title: 'The', hl: 'Z Scheme', part: 3, min: 2, fig: 'fig-11-5', cap: 'NCERT · FIG. 11.5 · Z SCHEME OF LIGHT REACTION',
    pts: [
      ['1️⃣', 'PS II absorbs <b>680 nm</b>; electrons excited → <b>acceptor</b>'],
      ['2️⃣', 'Downhill through <b>cytochromes</b> (ETS) to PS I'],
      ['3️⃣', 'PS I excited at <b>700 nm</b> → another acceptor'],
      ['4️⃣', 'Downhill to <b>NADP⁺ → NADPH + H⁺</b>; Z shape on <b>redox scale</b>']
    ],
    note: 'Question bank 5-mark: explain the Z scheme. Electrons are not used up as they pass through the electron transport chain. The Z shape is formed when all the carriers are placed in sequence on a redox potential scale.' },
  { type: 'pts', title: 'Splitting of', hl: 'Water', part: 3, min: 1.5,
    pts: [
      ['💧', '<b>2H₂O → 4H⁺ + O₂ + 4e⁻</b>'],
      ['🔁', 'Replaces the electrons that <b>PS II</b> lost'],
      ['📍', 'Water-splitting complex with PS II, on the <b>inner side</b> of the thylakoid membrane'],
      ['🫧', 'Protons and O₂ released into the <b>lumen</b>']
    ],
    note: 'Question bank 2-mark: explain how oxygen is evolved by splitting of water; and the 3-mark on the equation: where does it take place (PS II, inner side of thylakoid membrane, lumen) and its significance (electrons to PS II, O2 as a net product, protons for the gradient).' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2024",
    q: "Match the pigment with its colour on the chromatogram: 1. Chlorophyll b 2. Carotenoids 3. Chlorophyll a 4. Xanthophylls with p. Yellow-orange q. Orange-red r. Yellow s. Blue-green t. Yellow-green",
    o: ["1-s, 2-t, 3-r, 4-q", "1-t, 2-p, 3-s, 4-r", "1-p, 2-q, 3-r, 4-t", "1-t, 2-p, 3-r, 4-s"], a: 1,
    x: "Chlorophyll a <b>blue-green</b>, chlorophyll b <b>yellow-green</b>, xanthophylls <b>yellow</b>, carotenoids <b>yellow to yellow-orange</b>.",
    note: "30 seconds." }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Cyclic vs non-cyclic', 'Proton gradient in the lumen', 'ATP synthase: CF₀ and CF₁'], 'Part 4, about nine minutes.'),
  { type: 'fig', title: 'Cyclic', hl: 'Photophosphorylation', part: 4, min: 1.5, fig: 'fig-11-6', cap: 'NCERT · FIG. 11.6 · CYCLIC PHOTOPHOSPHORYLATION',
    pts: [
      ['1️⃣', 'Only <b>PS I</b> works; electron <b>cycles back</b> to PS I'],
      ['📍', 'Likely in <b>stroma lamellae</b>: no PS II, no NADP reductase'],
      ['🔋', 'Only <b>ATP</b>, no NADPH'],
      ['🔴', 'Also when only light <b>beyond 680 nm</b> is available']
    ],
    note: 'Question bank 2-mark: only ATP is produced in cyclic photophosphorylation, why; 3-mark: schematic representation of cyclic photophosphorylation and why stroma lamellae is its likely location. Photophosphorylation is the synthesis of ATP from ADP and inorganic phosphate in the presence of light.' },
  { type: 'vs', title: 'Cyclic vs', hl: 'Non-cyclic', part: 4, min: 1.5, a: 'Non-cyclic', b: 'Cyclic',
    rows: [['Photosystems', '<b>PS II + PS I</b> in series', '<b>PS I</b> only'], ['Electron flow', 'One way, to NADP⁺ (Z scheme)', 'Back to PS I'], ['Products', '<b>ATP + NADPH</b> (+ O₂)', '<b>ATP</b> only'], ['Location', 'Grana lamellae', 'Stroma lamellae']],
    note: 'Question bank 5-mark: differentiate between cyclic and non-cyclic photophosphorylation. NEET 2021 trap: cyclic photophosphorylation does NOT involve both PS I and PS II.' },
  { type: 'fig', title: 'ATP Synthesis by', hl: 'Chemiosmosis', part: 4, min: 2, fig: 'fig-11-7', cap: 'NCERT · FIG. 11.7 · ATP SYNTHESIS THROUGH CHEMIOSMOSIS',
    pts: [
      ['💧', '(a) Water split on the inner side → H⁺ in the <b>lumen</b>'],
      ['🚚', '(b) Primary acceptor passes e⁻ to an <b>H carrier</b>: H⁺ from stroma to lumen'],
      ['🧲', '(c) <b>NADP reductase</b> on stroma side removes stromal H⁺'],
      ['📉', 'Lumen: more H⁺, <b>lower pH</b> → proton gradient']
    ],
    note: 'Question bank 5-mark: breakdown of the proton gradient leads to ATP synthesis, describe. In respiration protons collect in the intermembrane space of mitochondria; in photosynthesis they collect inside, in the lumen. Chemiosmosis needs a membrane, a proton pump, a proton gradient and ATP synthase.' },
  { type: 'layers', title: 'ATP Synthase:', hl: 'Two Parts', part: 4, min: 1.25,
    items: [
      ['CF₀', 'Embedded in the thylakoid membrane; <b>channel</b> for facilitated diffusion of H⁺ to the stroma'],
      ['CF₁', 'Protrudes on the <b>stroma side</b> of the thylakoid membrane'],
      ['Gradient breaks down', 'Energy causes a <b>conformational change in CF₁</b>'],
      ['Result', 'CF₁ synthesises <b>ATP</b>; used at once in the stroma with NADPH']
    ],
    note: 'Question bank 3-mark: name the two parts of the ATPase enzyme and their roles.' },
  ...pyq({ part: 4, min: 0.75, ex: "KCET 2019",
    q: "During chemiosmotic synthesis of ATP in photosynthesis",
    o: ["The proton gradient is not required", "The protons accumulate within the lumen of the thylakoids", "The protons accumulate in the intermembrane space of chloroplast", "The protons accumulate in the intermembrane space of mitochondrion"], a: 1, wide: true,
    x: "Protons accumulate <b>inside the thylakoid lumen</b>; their flow back through CF₀ to the stroma drives ATP synthesis.",
    note: "20 seconds." }),
  ...recall({ round: 1, part: 4, min: 1.25,
    qs: ['Alga used by Engelmann?', 'Chief photosynthetic pigment?', 'Wavelength absorbed by the PS I reaction centre?', 'Where do protons accumulate in a chloroplast?'],
    as: ['<b>Cladophora</b>', '<b>Chlorophyll a</b>', '<b>700 nm</b> (P700)', '<b>Lumen</b> of the thylakoid'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 5, the final round.'),
  ...rapid({ part: 5, min: 1.5,
    qs: ['Hydrogen donor in green sulphur bacteria?', 'Pigment that is yellow in a chromatogram?', 'Reaction centre of PS II?', 'Carriers between PS II and PS I?', 'Stroma lamellae lack?', 'Part of ATP synthase in the membrane?'],
    as: ['H₂S', 'Xanthophylls', 'P680', 'Cytochromes (ETS)', 'PS II and NADP reductase', 'CF₀'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 5, min: 1.5,
    items: [
      [2, 'Differentiate between PS I and PS II.'],
      [3, 'Explain the half leaf experiment to show the necessity of CO₂.'],
      [5, 'Explain the Z scheme of the light reaction.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 11 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 1 in', hl: '6 Lines', part: 5, min: 1,
    items: [
      'Priestley (air) → Ingenhousz (light, O₂) → Sachs (glucose) → Engelmann → <b>van Niel</b> (O₂ from water)',
      'Membranes: <b>light reactions</b> · stroma: <b>carbon reactions</b>',
      '<b>Chlorophyll a</b> chief pigment; accessory pigments widen the spectrum',
      'PS II <b>P680</b> → ETS → PS I <b>P700</b> → NADPH: the <b>Z scheme</b>',
      'Cyclic (PS I only): <b>ATP only</b> · non-cyclic: ATP + NADPH',
      'H⁺ in lumen → <b>CF₀</b> channel → <b>CF₁</b> makes ATP'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 1.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 1 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 11 are in the BAIO app. Next, Tue 12 January: Part 2, Calvin cycle, C4 pathway, photorespiration and factors.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
