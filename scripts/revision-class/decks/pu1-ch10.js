/* PU-I Biology Chapter 10 (Cell Cycle and Cell Division), full-chapter revision class in ONE hour, before the
   Revision Test (Thu 21 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a
   rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 10 (2026-27 reprint). PYQs are the app's own NEET/KCET
   questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch10', n: 10, name: 'Cell Cycle and Cell Division', part: 'Full chapter',
  title: 'Cell Cycle and Cell Division · Full Chapter', sub: 'Cell cycle and its phases, G₀, the four stages of mitosis, cytokinesis, significance of mitosis, meiosis I with the five stages of prophase I, meiosis II and the significance of meiosis in one hour',
  date: '2027-01-21', dateLabel: 'Thu 21 Jan',
  desc: 'The whole of Chapter 10 in one hour: the cell cycle, interphase (G₁, S, G₂) and the quiescent stage, prophase, metaphase, anaphase and telophase of mitosis, cytokinesis in plant and animal cells, syncytium, significance of mitosis, meiosis I with leptotene, zygotene, pachytene, diplotene and diakinesis, interkinesis, meiosis II and the significance of meiosis, with NCERT figures, PYQs and question bank practice. The Revision Test follows.',
  t1: 'Cell Cycle &', t2: 'Cell Division', big: 112, coverSub: 'Full Chapter', coverFig: 'fig-10-1',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 2 · Wed 27 Jan'
};
const PARTS = [
  { n: 1, title: 'The Cell Cycle', ic: '🔄' },
  { n: 2, title: 'Mitosis: Prophase & Metaphase', ic: '🧬' },
  { n: 3, title: 'Anaphase, Telophase & Cytokinesis', ic: '✂️' },
  { n: 4, title: 'Meiosis: Prophase I', ic: '🔀' },
  { n: 5, title: 'Rest of Meiosis I & Meiosis II', ic: '➗' },
  { n: 6, title: 'Significance & Comparison', ic: '⚖️' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 10, Cell Cycle and Cell Division, in one hour, followed by the 30-minute revision test. This chapter is about sequence: learn the order of phases and the key event of each. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Six parts of content, two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end. In the blueprint Chapter 10 has no 5-mark question, so the test has 1-, 2- and 3-mark questions.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['What a cell cycle is', 'Interphase: G₁, S, G₂', 'The quiescent stage G₀'], 'Part 1, about nine minutes.'),
  { type: 'pts', title: 'The', hl: 'Cell Cycle', part: 1, min: 1.5,
    pts: [
      ['🔄', '<b>Cell cycle</b>: the sequence of events by which a cell duplicates its genome, synthesises other constituents and divides into <b>two daughter cells</b>'],
      ['🧫', 'Cell growth is continuous, but <b>DNA synthesis</b> occurs only in one specific stage'],
      ['⏱️', 'Human cells in culture: about <b>24 hours</b> · <b>yeast</b>: about <b>90 minutes</b>'],
      ['🧩', 'Two basic phases: <b>interphase</b> and <b>M phase</b> (mitosis phase)']
    ],
    note: 'Question bank 2-mark III.1 (what is cell cycle, time taken by yeast) and III.2 (two basic phases). MCQ I.1 and I.2 (yeast, 90 minutes). The events of the cell cycle are themselves under genetic control.' },
  { type: 'fig', title: 'Phases of the', hl: 'Cell Cycle', part: 1, min: 2.25, fig: 'fig-10-1', cap: 'NCERT · FIG. 10.1 · A DIAGRAMMATIC VIEW OF CELL CYCLE',
    pts: [
      ['⏳', '<b>Interphase</b>: over <b>95%</b> of the cycle; preparing for division'],
      ['⚡', '<b>M phase</b>: about <b>an hour</b> of a 24-hour human cycle'],
      ['🧬', 'M phase: <b>karyokinesis</b> (nuclear division), then <b>cytokinesis</b>'],
      ['➡️', 'Order: <b>G₁ → S → G₂ → M</b>']
    ],
    note: 'Question bank 3-mark IV.2 (draw this diagram, in today\'s test) and IV.1; 5-mark V.1. Interphase is called the resting phase, but it is the time the cell prepares for division by cell growth and DNA replication in an orderly manner. MCQ I.6 (sequence, in today\'s test); NEET 2019 and RE-NEET 2026 asked the same sequence.' },
  { type: 'table', title: 'Three Phases of', hl: 'Interphase', part: 1, min: 2,
    head: ['Phase', 'What happens'],
    rows: [
      ['<b>G₁</b> (Gap 1)', 'Interval between mitosis and DNA replication; cell <b>metabolically active, grows</b>, no DNA replication'],
      ['<b>S</b> (Synthesis)', '<b>DNA replicates</b>: 2C → <b>4C</b>; chromosome number stays <b>2n</b>; animal cells: <b>centriole duplicates</b>'],
      ['<b>G₂</b> (Gap 2)', '<b>Proteins synthesised</b> for mitosis; cell growth continues']
    ],
    tip: 'S phase doubles the <b>DNA</b>, not the <b>chromosome number</b>',
    note: 'MCQ I.3 (G1 feature), I.7 (S phase), I.8 and I.9 (DNA amount). NEET 2023: DNA replication in S phase. NEET 2021: fruit fly 2n = 8 at G1 still has 8 chromosomes after S. AIPMT 2014: DNA stays at 4C in G2 and M.' },
  { type: 'pts', title: 'Quiescent Stage', hl: 'G₀', part: 1, min: 1.25,
    pts: [
      ['🛑', 'Cells that do not divide further <b>exit G₁</b> into an inactive stage, <b>G₀</b>'],
      ['❤️', 'Adult animal cells that do not divide, e.g. <b>heart cells</b>'],
      ['⚙️', 'Remain <b>metabolically active</b> but no longer proliferate unless called on'],
      ['🐝', 'Animals: mitosis in <b>diploid somatic cells</b>; exception: haploid <b>male honey bees</b>; plants: haploid and diploid']
    ],
    note: 'Question bank MCQ I.4 and I.5 (cells in G0 exit the cell cycle), I.27 (male honey bees). NEET 2019: cells in G0 exit the cell cycle. KCET 2019: G0 cells remain metabolically active.' },
  ...pyq({ part: 1, min: 0.75, ex: 'NEET 2021',
    q: 'The centriole undergoes duplication during:',
    o: ['Prophase', 'Metaphase', 'G<sub>2</sub> phase', 'S phase'], a: 3,
    x: 'In animal cells, during the <b>S phase</b>, DNA replicates in the nucleus and the <b>centriole duplicates</b> in the cytoplasm.',
    note: '20 seconds.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['M phase: equational division', 'Prophase', 'Metaphase'], 'Part 2, about eight minutes.'),
  { type: 'figw', title: 'Mitosis:', hl: 'Prophase to Metaphase', part: 2, min: 1.25, fig: 'fig-10-2a', cap: 'NCERT · FIG. 10.2 a AND b · STAGES IN MITOSIS',
    pts: [
      ['⚖️', '<b>Equational division</b>: same chromosome number in parent and progeny'],
      ['🔢', 'Karyokinesis: <b>prophase, metaphase, anaphase, telophase</b>'],
      ['🎞️', 'A <b>progressive</b> process; no clear-cut lines between stages'],
      ['📍', 'Most dramatic period: reorganisation of virtually all cell components']
    ],
    note: 'Question bank 2-mark III.4 (four phases of mitosis), III.5 (equational division, in today\'s test). 5-mark V.2: explain the stages of mitosis.' },
  { type: 'pts', title: 'Prophase', hl: 'Key Events', part: 2, min: 2,
    pts: [
      ['🧶', 'Chromosomal material <b>condenses</b> into compact mitotic chromosomes, each of <b>two chromatids</b> joined at the <b>centromere</b>'],
      ['↔️', '<b>Centrosome</b> (duplicated in S phase) moves to opposite poles'],
      ['✳️', 'Each centrosome radiates <b>asters</b>; asters + spindle fibres = <b>mitotic apparatus</b>'],
      ['🫥', 'End of prophase: <b>no Golgi complex, ER, nucleolus, nuclear envelope</b>']
    ],
    note: 'Question bank 3-mark IV.5 (explain prophase); 2-mark III.6 (structures that disappear, in today\'s test).' },
  { type: 'pts', title: 'Metaphase', hl: 'Key Events', part: 2, min: 2,
    pts: [
      ['🧨', 'Starts with <b>complete disintegration</b> of the nuclear envelope'],
      ['🔬', 'Condensation complete: best stage to study <b>chromosome morphology</b>'],
      ['🎯', '<b>Kinetochores</b>: small discs on the centromere; sites where <b>spindle fibres attach</b>'],
      ['➖', 'Chromosomes aligned at the equator: the <b>metaphase plate</b>']
    ],
    note: 'Question bank 2-mark III.7 (key features of metaphase); fill-in II.4 (metaphase plate); MCQ I.10 (spindle fibres attach to kinetochores). NEET 2024 and NEET 2013 both asked kinetochore attachment.' },
  ...pyq({ part: 2, min: 0.75, ex: 'NEET 2024',
    q: 'Spindle fibres attach to kinetochores of chromosomes during:',
    o: ['Anaphase', 'Telophase', 'Prophase', 'Metaphase'], a: 3,
    x: 'A key feature of <b>metaphase</b>: spindle fibres attach to kinetochores of chromosomes.',
    note: '20 seconds.' }),
  ...recall({ round: 1, part: 2, min: 1.25,
    qs: ['Cell cycle time of yeast?', 'Phase in which DNA doubles?', 'Inactive stage cells enter from G₁?', 'Discs on the centromere?'],
    as: ['About <b>90 minutes</b>', '<b>S phase</b> (2C → 4C)', '<b>G₀</b> (quiescent stage)', '<b>Kinetochores</b>'] }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Anaphase and telophase', 'Cytokinesis: animal vs plant', 'Syncytium; significance of mitosis'], 'Part 3, about nine minutes.'),
  { type: 'fig', title: 'Anaphase &', hl: 'Telophase', part: 3, min: 2, fig: 'fig-10-2b', cap: 'NCERT · FIG. 10.2 c TO e · ANAPHASE, TELOPHASE, DAUGHTER CELLS',
    pts: [
      ['✂️', 'Anaphase: <b>centromeres split</b>, chromatids separate'],
      ['↕️', 'Chromatids (<b>daughter chromosomes</b>) move to opposite poles, centromere leading'],
      ['🧩', 'Telophase: chromosomes <b>decondense</b>, lose identity; <b>nuclear envelope</b> forms'],
      ['♻️', '<b>Nucleolus, Golgi complex and ER reform</b>']
    ],
    note: 'Question bank 2-mark III.8 (anaphase, in today\'s test); 3-mark IV.6 (telophase, in today\'s test), IV.10 (organelles that reappear). Fill-in II.5: chromatids move to opposite poles during anaphase. KCET 2026: splitting of centromere and daughter chromatids is anaphase.' },
  { type: 'vs', title: 'Cytokinesis:', hl: 'Animal vs Plant', part: 3, min: 2, a: 'Animal cell', b: 'Plant cell',
    rows: [['How', 'A <b>furrow</b> in the plasma membrane deepens and joins in the centre', 'Wall formation starts in the <b>centre</b> and grows outward'], ['Why', 'No cell wall', 'Relatively <b>inextensible cell wall</b>'], ['Begins with', 'Furrow', '<b>Cell plate</b> = middle lamella']],
    note: 'Question bank 5-mark V.6 and V.7 (cytokinesis in plant and animal cells); MCQ I.14 (cell plate); fill-in II.6 (cell plate, in today\'s test). Organelles like mitochondria and plastids get distributed between the two daughter cells.' },
  { type: 'pts', title: 'Syncytium &', hl: 'Significance of Mitosis', part: 3, min: 2,
    pts: [
      ['🥥', 'Karyokinesis <b>not followed by cytokinesis</b> → multinucleate <b>syncytium</b>: liquid endosperm of <b>coconut</b>'],
      ['🧬', 'Diploid daughter cells with <b>identical genetic complement</b>; <b>growth</b> of multicellular organisms'],
      ['⚖️', 'Restores the <b>nucleo-cytoplasmic ratio</b>'],
      ['🩹', '<b>Cell repair</b>: epidermis, gut lining, blood cells; <b>meristems</b> (apical, lateral cambium)']
    ],
    note: 'Question bank 2-mark III.9 (syncytium, in today\'s test); 3-mark IV.3 (significance of mitosis, in today\'s test). Mitosis is usually restricted to diploid cells; some lower plants and social insects show it in haploid cells.' },
  ...pyq({ part: 3, min: 0.75, ex: 'NEET 2022',
    q: 'Which one of the following never occurs during mitotic cell division?',
    o: ['Coiling and condensation of the chromatids', 'Spindle fibres attach to kinetochores of chromosomes', 'Movement of centrioles towards opposite poles', 'Pairing of homologous chromosomes'], a: 3,
    x: '<b>Pairing of homologous chromosomes</b> (synapsis) happens only in prophase I of meiosis.',
    note: '20 seconds. NEET-I 2016 asked the same idea: synapsis is not a feature of mitosis.' }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Meiosis: key features', 'Five stages of prophase I', 'Crossing over and chiasmata'], 'Part 4, about ten minutes.'),
  { type: 'pts', title: 'Meiosis:', hl: 'Key Features', part: 4, min: 1.75,
    pts: [
      ['➗', 'Reduces chromosome number by <b>half</b>: haploid daughter cells; seen in <b>gametogenesis</b>'],
      ['2️⃣', '<b>Two</b> cycles of division (meiosis I and II) but <b>one</b> DNA replication'],
      ['🧷', 'Pairing of homologous chromosomes; <b>recombination</b> between non-sister chromatids'],
      ['4️⃣', '<b>Four haploid cells</b> at the end of meiosis II']
    ],
    note: 'Meiosis I starts after the parental chromosomes replicate to identical sister chromatids in S phase. Meiosis gives the haploid phase; fertilisation restores the diploid phase. KCET 2026: a 2n = 8 cell gives daughter cells with 4 chromosomes.' },
  { type: 'table', title: 'Prophase I:', hl: 'Five Stages', part: 4, min: 3,
    head: ['Stage', 'Key event'],
    rows: [
      ['<b>Leptotene</b>', 'Chromosomes gradually <b>visible</b>; compaction continues'],
      ['<b>Zygotene</b>', 'Pairing = <b>synapsis</b>; <b>synaptonemal complex</b>; <b>bivalent</b> (tetrad)'],
      ['<b>Pachytene</b>', '<b>Recombination nodules</b>; <b>crossing over</b> by <b>recombinase</b>'],
      ['<b>Diplotene</b>', 'Synaptonemal complex <b>dissolves</b>; X-shaped <b>chiasmata</b>; months or years in oocytes'],
      ['<b>Diakinesis</b>', '<b>Terminalisation</b> of chiasmata; nucleolus and nuclear envelope break down']
    ],
    tip: 'Order: <b>L</b>ept · <b>Z</b>yg · <b>P</b>achy · <b>D</b>iplo · <b>D</b>iakinesis',
    note: 'Question bank 5-mark V.3 (events of prophase I), V.8 (define bivalent, recombination nodules, crossing over, recombination, chiasmata); 3-mark IV.8 (diplotene, in today\'s test) and IV.9 (pachytene). MCQ I.15 to I.24. Crossing over is between non-sister chromatids of homologous chromosomes. Zygotene and leptotene are short-lived compared to pachytene.' },
  { type: 'timeline', title: 'Prophase I:', hl: 'Sequence of Events', part: 4, min: 1.25,
    items: [
      ['1', 'Synapsis', 'Homologous chromosomes pair in <b>zygotene</b>'],
      ['2', 'Crossing over', 'Exchange between non-sister chromatids in <b>pachytene</b>'],
      ['3', 'Chiasmata', 'X-shaped crossover sites seen in <b>diplotene</b>'],
      ['4', 'Terminalisation', 'Chiasmata terminalise; by the end of <b>diakinesis</b> the nucleolus disappears']
    ],
    note: 'Question bank MCQ I.20: (ii) synapsis → (i) crossing over → (iii) terminalisation of chiasmata → (iv) disappearance of nucleolus, option d. AIPMT 2015 re-exam and KCET 2021 asked the same order.' },
  ...pyq({ part: 4, min: 0.75, ex: 'NEET 2023',
    q: 'Recombination nodules appear at which sub-stage of prophase I?',
    o: ['Diakinesis', 'Pachytene', 'Zygotene', 'Diplotene'], a: 1,
    x: '<b>Pachytene</b> is characterised by recombination nodules, the sites of crossing over.',
    note: '20 seconds. NEET 2022 asked what the nodules mark: sites at which crossing over occurs.' }),
  ...pyq({ part: 4, min: 0.75, ex: 'NEET 2020',
    q: 'Dissolution of the synaptonemal complex occurs during:',
    o: ['Zygotene', 'Diplotene', 'Leptotene', 'Pachytene'], a: 1,
    x: 'The beginning of <b>diplotene</b> is recognised by the dissolution of the synaptonemal complex.',
    note: '20 seconds. NEET 2018: separation of paired homologues begins in diplotene.' }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Metaphase I to telophase I', 'Interkinesis', 'Meiosis II'], 'Part 5, about eight minutes.'),
  { type: 'fig', title: 'Stages of', hl: 'Meiosis I', part: 5, min: 2.25, fig: 'fig-10-3', cap: 'NCERT · FIG. 10.3 · STAGES OF MEIOSIS I',
    pts: [
      ['➖', '<b>Metaphase I</b>: <b>bivalents</b> align on the equatorial plate'],
      ['↕️', '<b>Anaphase I</b>: <b>homologous chromosomes</b> separate; sister chromatids stay joined'],
      ['👥', '<b>Telophase I</b>: nucleus reappears; cytokinesis → <b>dyad</b> of cells'],
      ['⏸️', '<b>Interkinesis</b>: short-lived; <b>no DNA replication</b>']
    ],
    note: 'Question bank 2-mark III.11 and III.12; 3-mark IV.7 (telophase I); MCQ I.25 (anaphase I, in today\'s test), I.26 (dyad); fill-in II.9 (interkinesis, in today\'s test). In metaphase I microtubules attach to the kinetochore of homologous chromosomes.' },
  { type: 'fig', title: 'Stages of', hl: 'Meiosis II', part: 5, min: 2.25, fig: 'fig-10-4', cap: 'NCERT · FIG. 10.4 · STAGES OF MEIOSIS II',
    pts: [
      ['🔁', '<b>Prophase II</b>: right after cytokinesis; <b>resembles normal mitosis</b>'],
      ['➖', '<b>Metaphase II</b>: fibres attach to kinetochores of <b>sister chromatids</b>'],
      ['✂️', '<b>Anaphase II</b>: <b>centromere splits</b>; chromatids to opposite poles'],
      ['4️⃣', '<b>Telophase II</b>: <b>tetrad</b> of cells: four haploid daughter cells']
    ],
    note: 'Question bank 2-mark III.13 to III.16; 5-mark V.5 (explain meiosis II); fill-in II.10 (tetrad). NEET 2023: division of centromere in anaphase II.' },
  ...pyq({ part: 5, min: 0.75, ex: 'NEET 2023',
    q: 'Which stage of meiosis involves division of the centromere?',
    o: ['Telophase', 'Metaphase I', 'Metaphase II', 'Anaphase II'], a: 3,
    x: '<b>Anaphase II</b> begins with the simultaneous splitting of the centromere of each chromosome.',
    note: '20 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Significance of meiosis', 'Mitosis vs meiosis', 'DNA and chromosome counts'], 'Part 6, about six minutes.'),
  { type: 'layers', title: 'Significance of', hl: 'Meiosis', part: 6, min: 1.75,
    items: [
      ['Conserves number', 'Keeps the <b>specific chromosome number</b> of each species across generations, though it halves it'],
      ['Variation', 'Increases <b>genetic variability</b> from one generation to the next'],
      ['Evolution', 'Variations are very important for the process of <b>evolution</b>']
    ],
    note: 'Question bank 3-mark IV.4 (significance of meiosis). Paradoxically, the process itself reduces the chromosome number by half.' },
  { type: 'vs', title: 'Mitosis vs', hl: 'Meiosis', part: 6, min: 2.5, a: 'Mitosis', b: 'Meiosis',
    rows: [['Where', 'Diploid <b>somatic</b> cells', '<b>Gametogenesis</b> (specialised diploid cells)'], ['Divisions', 'One', '<b>Two</b>, one DNA replication'], ['Pairing', 'No synapsis or crossing over', '<b>Synapsis, crossing over</b>'], ['Result', '<b>2 diploid</b>, identical cells', '<b>4 haploid</b> cells'], ['Called', '<b>Equational</b> division', '<b>Reduction</b> division']],
    note: 'Question bank 5-mark V.4: differentiate between mitosis and meiosis. NEET-I 2016: synapsis is not a feature of mitosis.' },
  ...pyq({ part: 6, min: 0.75, ex: 'NEET 2021',
    q: 'Fruit fly has 8 chromosomes (2n). If G<sub>1</sub> has 8 chromosomes, how many will there be after S phase?',
    o: ['16', '4', '32', '8'], a: 3,
    x: 'S phase doubles the DNA (2C → 4C), but the chromosome number stays <b>2n = 8</b>.',
    note: '20 seconds.' }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Enzyme for crossing over?', 'X-shaped sites in diplotene?', 'Stage between meiosis I and II?', 'Cells formed after telophase I?'],
    as: ['<b>Recombinase</b>', '<b>Chiasmata</b>', '<b>Interkinesis</b>', '<b>Dyad</b> of cells'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Human cell cycle (in culture)?', 'Longest part of the cycle?', 'Phase where proteins for mitosis form?', 'Best stage to study chromosomes?', 'Precursor of the new plant cell wall?',
      'Syncytium example?', 'Pairing of homologues?', 'Chiasmata terminalise in?', 'Meiosis II resembles?', 'Haploid cells after meiosis?'],
    as: ['About 24 hours', 'Interphase', 'G₂', 'Metaphase', 'Cell plate', 'Coconut endosperm', 'Synapsis', 'Diakinesis', 'Mitosis', 'Four'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'The stage between two meiotic divisions is called ____.'],
      [2, 'Mitosis is called an equational division. Justify.'],
      [2, 'How is the syncytium condition formed? Give an example.'],
      [3, 'Draw a neat labelled diagram showing phases of cell cycle.'],
      [3, 'Write a note on diplotene.'],
      [5, 'Describe the events of prophase I of meiosis I.'],
      [5, 'Differentiate between mitosis and meiosis.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 10 has no 5-mark question, but the 5-mark answers still cover the 2- and 3-mark questions.' },
  { type: 'summary', title: 'Chapter 10 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Cell cycle: interphase (<b>G₁ → S → G₂</b>, over 95%) + <b>M phase</b>; yeast 90 min, human 24 h',
      'S phase: DNA <b>2C → 4C</b>, chromosome number unchanged; centriole duplicates',
      'Non-dividing cells exit G₁ into <b>G₀</b>; metabolically active',
      'Prophase: condensation, asters; metaphase: <b>kinetochores</b>, metaphase plate',
      'Anaphase: centromeres split; telophase: nuclear envelope, nucleolus, Golgi, ER reform',
      'Cytokinesis: <b>furrow</b> (animal), <b>cell plate</b> (plant); syncytium: coconut endosperm',
      'Prophase I: <b>leptotene, zygotene, pachytene, diplotene, diakinesis</b>',
      'Anaphase I: homologues separate · anaphase II: centromeres split · 4 haploid cells'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test (30 minutes, 20 marks) today, Thursday 21 January. Notes, MCQs, PYQs and the question bank for Chapter 10 are in the BAIO app. Next class, Wednesday 27 January: Chapter 2, Biological Classification.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
