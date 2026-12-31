/* PU-I Biology Chapter 11 (Photosynthesis in Higher Plants), full-chapter revision class in ONE hour, before Revision Tests
   Part 1 (Sat 9 Jan) and Part 2 (Tue 12 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds,
   PYQs, a rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 11 (2026-27 reprint). PYQs are the app's own
   NEET/KCET questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch11', n: 11, name: 'Photosynthesis in Higher Plants', part: 'Full chapter',
  title: 'Photosynthesis in Higher Plants · Full Chapter', sub: 'Early experiments, pigments, light reaction, chemiosmosis, Calvin cycle, C4 pathway, photorespiration and factors in one hour',
  date: '2027-01-09', dateLabel: 'Sat 9 Jan',
  desc: 'The whole of Chapter 11 in one hour: early experiments, the chloroplast, pigments and spectra, photosystems and the Z scheme, splitting of water, cyclic and non-cyclic photophosphorylation, chemiosmosis, the Calvin cycle, the C4 pathway and Kranz anatomy, photorespiration and the factors affecting photosynthesis, with NCERT figures, PYQs and question bank practice. Revision Tests Part 1 and Part 2 follow.',
  t1: 'Photo', t2: 'synthesis', big: 124, coverSub: 'Full Chapter', coverFig: 'fig-11-5',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 12 Respiration in Plants · Wed 13 Jan'
};
const PARTS = [
  { n: 1, title: 'Early Experiments', ic: '🕯️' },
  { n: 2, title: 'Chloroplast & Pigments', ic: '🌿' },
  { n: 3, title: 'Light Reaction & Z Scheme', ic: '☀️' },
  { n: 4, title: 'Photophosphorylation & Chemiosmosis', ic: '🔋' },
  { n: 5, title: 'Calvin Cycle', ic: '🔄' },
  { n: 6, title: 'C4, Photorespiration & Factors', ic: '🌽' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 11, Photosynthesis in Higher Plants, in one hour. Part 1 of the test covers 11.1 to 11.6 (experiments, pigments, light reaction, chemiosmosis); Part 2 covers 11.7 to 11.10 (Calvin cycle, C4, photorespiration, factors). Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Parts 1 to 4 are the Part 1 test on Saturday; Parts 5 and 6 are the Part 2 test on Tuesday. Two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end.' },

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
  part(5, ['Why “dark” reaction is a misnomer', 'RuBP: the 5-carbon acceptor', 'Three stages and the ATP count'], 'Part 5, about eight minutes.'),
  { type: 'pts', title: 'Where Are ATP', hl: 'and NADPH Used?', part: 5, min: 1.5,
    pts: [
      ['🍬', '<b>Biosynthetic phase</b> in the stroma: sugars from CO₂'],
      ['🔌', 'Needs ATP + NADPH (and CO₂, H₂O), not light directly'],
      ['⏸️', 'Light off: continues <b>for some time</b>, then <b>stops</b>'],
      ['☢️', 'Calvin, <b>¹⁴C</b>: first product = <b>3-PGA</b>; acceptor = <b>RuBP</b> (5C)']
    ],
    note: 'Question bank 2-mark: even though the dark reaction is not light dependent, it is indirectly dependent on light; discuss. Scientists expected a 2-carbon acceptor for years before finding the 5-carbon ketose sugar RuBP.' },
  { type: 'fig', title: 'The', hl: 'Calvin Cycle', part: 5, min: 2.25, fig: 'fig-11-8', cap: 'NCERT · FIG. 11.8 · THE CALVIN CYCLE IN THREE STAGES',
    pts: [
      ['1️⃣', '<b>Carboxylation</b>: RuBP + CO₂ → 2 × 3-PGA, by <b>RuBisCO</b> (most crucial)'],
      ['2️⃣', '<b>Reduction</b>: 2 ATP + 2 NADPH per CO₂ → glucose'],
      ['3️⃣', '<b>Regeneration</b>: 1 ATP per CO₂ remakes RuBP'],
      ['🌍', 'Occurs in <b>all</b> photosynthetic plants, C₃ or C₄']
    ],
    note: 'Question bank 3-mark: briefly describe the stages of the Calvin cycle; 5-mark: represent it diagrammatically; VI.4 study the schematic and identify A to E (RuBP, RuBisCO, 3-PGA, NADPH count, ATP for regeneration). The enzyme is RuBP carboxylase-oxygenase because it also has an oxygenation activity.' },
  { type: 'nums', title: 'Calvin Cycle', hl: 'Arithmetic', part: 5, min: 1.5,
    items: [
      ['3 ATP', 'per CO₂ fixed'], ['2 NADPH', 'per CO₂ fixed'], ['6', 'turns for 1 glucose'], ['6 CO₂', 'In'],
      ['18 ATP', 'In'], ['12 NADPH', 'In'], ['1 glucose', 'Out'], ['18 ADP + 12 NADP', 'Out']
    ],
    note: 'Question bank 2-mark: ATP and NADPH for one glucose = 18 and 12. The extra ATP need (3 ATP : 2 NADPH) is probably why cyclic photophosphorylation takes place. RE-NEET 2026: three glucose molecules need 18 turns.' },
  ...pyq({ part: 5, min: 0.75, ex: "KCET 2017",
    q: "The outcome (output) of the Calvin cycle includes",
    o: ["6 CO₂, 18 ATP, 12 NADPH", "One glucose, 18 ATP, 12 NADPH", "6 CO₂, 18 ADP, 12 NADP", "One glucose, 18 ADP, 12 NADP"], a: 3,
    x: "Six turns: in 6 CO₂, 18 ATP, 12 NADPH; out <b>one glucose, 18 ADP, 12 NADP</b>.",
    note: "20 seconds." }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Kranz anatomy and the Hatch and Slack pathway', 'Photorespiration', 'Light, CO₂, temperature, water'], 'Part 6, about eleven minutes.'),
  { type: 'pts', title: 'C₄ Plants:', hl: 'Kranz Anatomy', part: 6, min: 1.5,
    pts: [
      ['🌵', 'Dry tropical plants; first product <b>OAA (4C)</b>, main pathway still Calvin'],
      ['💍', '<b>Kranz</b> = wreath: large <b>bundle sheath cells</b> round vascular bundles'],
      ['🧱', 'Many <b>chloroplasts</b>, <b>thick walls</b> impervious to gases, <b>no intercellular spaces</b>'],
      ['🌽', 'e.g. <b>maize, sorghum</b>; tolerate high temperature, high light']
    ],
    note: 'Question bank 2-mark and 3-mark: what is Kranz anatomy, its features. C4 plants have a special leaf anatomy, tolerate higher temperatures, respond to high light intensities, lack photorespiration and have greater productivity of biomass.' },
  { type: 'fig', title: 'Hatch and Slack', hl: 'Pathway', part: 6, min: 2, fig: 'fig-11-9', cap: 'NCERT · FIG. 11.9 · THE HATCH AND SLACK PATHWAY',
    pts: [
      ['1️⃣', 'Mesophyll: <b>PEP (3C)</b> + CO₂ by <b>PEPcase</b> → <b>OAA</b>; no RuBisCO here'],
      ['2️⃣', 'OAA → <b>malic or aspartic acid</b> → bundle sheath'],
      ['3️⃣', 'C₄ acid releases <b>CO₂</b> + a 3C molecule (back to PEP)'],
      ['4️⃣', 'CO₂ enters <b>Calvin cycle</b>; bundle sheath has RuBisCO, <b>no PEPcase</b>']
    ],
    note: 'Question bank 5-mark: explain the C4 pathway; VI.3: the Calvin pathway occurs in all mesophyll cells of C3 plants but only in the bundle sheath cells of C4 plants, justify. KCET 2018: maize mesophyll uses PEP carboxylase, bundle sheath RuBisCO.' },
  { type: 'table', title: 'C₃ vs C₄:', hl: 'Table 11.1', part: 6, min: 1.5,
    head: ['Character', 'C₃', 'C₄'],
    rows: [
      ['Primary CO₂ acceptor', 'RuBP (5C)', '<b>PEP (3C)</b>'], ['First product', '3-PGA (3C)', '<b>OAA (4C)</b>'],
      ['Calvin cycle in', 'Mesophyll', '<b>Bundle sheath</b>'], ['Cell types fixing CO₂', 'One', '<b>Two</b>'],
      ['PEPcase', 'No', 'Yes (mesophyll)'], ['Photorespiration', '<b>High</b>', 'Negligible'],
      ['Temperature optimum', '20-25 °C', '<b>30-40 °C</b>']
    ],
    tip: 'KCET 2021: <b>PEP carboxylase</b> is the enzyme not found in C₃ plants.',
    note: 'Question bank 5-mark: differentiate between C3 and C4 plants. The temperature ranges are the choices given in NCERT Table 11.1.' },
  { type: 'pts', title: 'Photo-', hl: 'respiration', part: 6, min: 1.5,
    pts: [
      ['⚖️', 'RuBisCO binds <b>CO₂ or O₂</b>: competitive; prefers CO₂ when CO₂ : O₂ is nearly equal'],
      ['🔀', 'C₃: RuBP + O₂ → <b>1 phosphoglycerate + 1 phosphoglycolate (2C)</b>'],
      ['🗑️', 'No sugar, <b>no ATP or NADPH</b>; CO₂ released, ATP used: wasteful'],
      ['🌽', 'C₄: C₄ acid releases CO₂ in bundle sheath → RuBisCO acts as <b>carboxylase</b>']
    ],
    note: 'Question bank 2-mark: photorespiration is a wasteful process, justify; RuBisCO acts as carboxylase and oxygenase; 3-mark: photorespiration occurs only in C3, why; productivity of C4 is more, how. The biological function of photorespiration is not known yet.' },
  { type: 'fig', title: 'Factors:', hl: 'Light', part: 6, min: 1.75, fig: 'fig-11-10', cap: 'NCERT · FIG. 11.10 · LIGHT INTENSITY AND RATE OF PHOTOSYNTHESIS',
    pts: [
      ['📏', '<b>Blackman (1905)</b>: rate set by the factor <b>nearest its minimal value</b>'],
      ['📈', 'Low light: rate rises <b>linearly</b> (A); then other factors limit (C)'],
      ['☀️', '<b>Light saturation at 10%</b> of full sunlight'],
      ['⚠️', 'Too much light: <b>chlorophyll breaks down</b>']
    ],
    note: 'Question bank 5-mark: explain Blackman’s law of limiting factors with light as an example. Internal factors: number, size, age and orientation of leaves, mesophyll cells, chloroplasts, internal CO2 and chlorophyll. External: sunlight, temperature, CO2 and water. Except for plants in shade or dense forests, light is rarely limiting in nature.' },
  { type: 'table', title: 'CO₂, Temperature,', hl: 'Water', part: 6, min: 1.5,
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
  ...pyq({ part: 6, min: 0.75, ex: "KCET 2020",
    q: "In C₄ plants, the C₃ (Calvin) cycle takes place in",
    o: ["Mesophyll cells", "Bulliform cells", "Companion cells", "Bundle sheath cells"], a: 3,
    x: "The Calvin pathway occurs in the <b>bundle sheath cells</b> of C₄ plants.",
    note: "15 seconds." }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['First stable product in sorghum?', 'Enzyme that fixes CO₂ in C₄ mesophyll?', '2-carbon product of photorespiration?', 'Greenhouse crop grown in CO₂-enriched air?'],
    as: ['<b>OAA</b> (oxaloacetic acid)', '<b>PEP carboxylase</b> (PEPcase)', '<b>Phosphoglycolate</b>', '<b>Tomato</b> (or bell pepper)'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Hydrogen donor in green sulphur bacteria?', 'Pigment that is yellow in a chromatogram?', 'Reaction centre of PS II?', 'Carriers between PS II and PS I?', 'Stroma lamellae lack?',
      'Part of ATP synthase in the membrane?', 'Primary CO₂ acceptor in C₃?', 'Turns of the Calvin cycle for one glucose?', 'Kranz means?', 'Light saturation occurs at?'],
    as: ['H₂S', 'Xanthophylls', 'P680', 'Cytochromes (ETS)', 'PS II and NADP reductase', 'CF₀', 'RuBP', '6', 'Wreath', '10% of full sunlight'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'The bundle sheath cells of C₄ leaves are rich in RuBisCO but lack ____.'],
      [2, 'Differentiate between PS I and PS II.'],
      [2, 'How many ATP and NADPH are required to produce one glucose?'],
      [3, 'Explain the half leaf experiment to show the necessity of CO₂.'],
      [3, 'Photorespiration occurs only in C₃ plants but not in C₄ plants. Why?'],
      [5, 'Explain the Z scheme of the light reaction.'],
      [5, 'Diagrammatically represent the Calvin cycle.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 11 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Chapter 11 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Priestley (air) → Ingenhousz (light, O₂) → Sachs (glucose) → Engelmann → <b>van Niel</b> (O₂ from water)',
      'Membranes: <b>light reactions</b> · stroma: <b>carbon reactions</b>',
      '<b>Chlorophyll a</b> chief pigment; accessory pigments widen the spectrum',
      'PS II <b>P680</b> → ETS → PS I <b>P700</b> → NADPH: the <b>Z scheme</b>',
      'Cyclic (PS I only): <b>ATP only</b> · non-cyclic: ATP + NADPH',
      'H⁺ in lumen → <b>CF₀</b> channel → <b>CF₁</b> makes ATP',
      'Calvin: carboxylation, reduction, regeneration · <b>18 ATP + 12 NADPH</b> per glucose',
      'C₄: PEP, OAA, Kranz, <b>no photorespiration</b> · CO₂ limits C₃'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision tests (30 minutes, 20 marks): Part 1 on Saturday 9 January, Part 2 on Tuesday 12 January. Notes, MCQs, PYQs and the question bank for Chapter 11 are in the BAIO app. Next class, Wednesday 13 January: Chapter 12, Respiration in Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
