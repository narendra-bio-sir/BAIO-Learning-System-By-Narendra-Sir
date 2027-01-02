/* PU-I Biology Chapter 9 (Biomolecules), revision class Part 1 of 2 (Sat 2 Jan): chemical composition, metabolites, macromolecules and protein structure.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 1.
   Facts follow NCERT Biology Class XI, Chapter 9 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch9', n: 9, name: 'Biomolecules', part: 'Part 1', pptxV: 2,
  title: 'Biomolecules · Part 1', sub: 'Chemical composition, metabolites, macromolecules and protein structure',
  date: '2027-01-02', dateLabel: 'Sat 2 Jan',
  desc: 'Part 1 of the Chapter 9 revision class: chemical composition, metabolites, macromolecules and protein structure, with NCERT figures, PYQs and question bank practice. Revision Test Part 1 follows.',
  t1: 'Biomolecules', t2: 'Part 1', big: 120, coverSub: 'Revision Class', coverFig: 'fig-9-3',
  chips: ['⏱ 5 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Part 2 · Wed 6 Jan'
};
const PARTS = [
  { n: 1, title: 'Analysing Living Tissue', ic: '⚗️' },
  { n: 2, title: 'Metabolites & Macromolecules', ic: '🧪' },
  { n: 3, title: 'Proteins, Sugars & Nucleic Acids', ic: '🧬' },
  { n: 4, title: 'Structure of Proteins', ic: '🌀' },
  { n: 5, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Chapter 9, Biomolecules, in two classes. Today, Part 1: chemical composition, metabolites, macromolecules and protein structure. On Wed 6 January, Part 2: enzymes. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 1', min: 0.75, parts: PARTS,
    note: 'Show the 5 parts. All of it is in Revision Test Part 1. A recall round, PYQs, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Grind in acid: two fractions', 'Burn to ash: inorganic part', 'Amino acids, lipids, nitrogen bases'], 'Part 1, about nine minutes.'),
  { type: 'timeline', title: 'Two Ways to', hl: 'Analyse a Tissue', part: 1, min: 2,
    items: [
      ['1', 'Grind', 'Tissue + <b>trichloroacetic acid</b> (Cl₃CCOOH), mortar and pestle'],
      ['2', 'Strain', 'Filtrate = <b>acid-soluble pool</b> · retentate = <b>acid-insoluble</b>'],
      ['3', 'Dry', 'Wet weight → <b>dry weight</b> (water evaporates)'],
      ['4', 'Burn', 'Carbon compounds → CO₂ + vapour; <b>ash</b> = inorganic (Ca, Mg)']
    ],
    note: 'Question bank 5-mark: the tissue is either dissolved and filtered or burnt to analyse the ash. Grinding in trichloroacetic acid and straining through cheesecloth gives the acid-soluble pool (thousands of organic compounds) and the acid-insoluble fraction. Compounds are isolated and purified; all carbon compounds from living tissue are biomolecules. Burning is destructive: wet weight, dry weight, then ash with inorganic elements like calcium and magnesium; sulphate and phosphate show up in the acid-soluble fraction.' },
  { type: 'nums', title: 'Table 9.1:', hl: 'Living vs Non-living', part: 1, min: 1.25,
    items: [
      ['65%', 'Oxygen in human body'], ['18.5%', 'Carbon'], ['9.5%', 'Hydrogen'], ['3.3%', 'Nitrogen'],
      ['46.6%', 'Oxygen in earth’s crust'], ['0.03%', 'Carbon in crust'], ['27.7%', 'Silicon in crust'], ['≈0', 'Silicon in body'],
      ['70-90%', 'Water in a cell'], ['10-15%', 'Proteins'], ['5-7%', 'Nucleic acids'], ['3%', 'Carbohydrates']
    ],
    note: 'The same elements occur in living tissue and the earth’s crust, but carbon, hydrogen and oxygen are relatively more abundant in living organisms. Table 9.4: water is the most abundant chemical in living organisms (70 to 90 per cent), proteins 10 to 15, nucleic acids 5 to 7, carbohydrates 3, lipids 2, ions 1.' },
  { type: 'fig', title: 'Small', hl: 'Biomolecules', part: 1, min: 2.25, fig: 'fig-9-1', cap: 'NCERT · FIG. 9.1 · SMALL MOLECULAR WEIGHT COMPOUNDS',
    pts: [
      ['🔗', '<b>α-amino acids</b>: amino + acid group on the α-carbon; R group varies; <b>20</b> in proteins'],
      ['⚖️', 'Acidic <b>glutamic acid</b> · basic <b>lysine</b> · neutral <b>valine</b> · aromatic <b>tyrosine</b>'],
      ['🧈', 'Fatty acid + <b>glycerol</b> (trihydroxy propane) → mono-, di-, <b>triglycerides</b>'],
      ['🫧', '<b>Lecithin</b> = phospholipid in membranes']
    ],
    note: 'Amino acids are substituted methanes: hydrogen, carboxyl, amino and an R group. R = H is glycine, methyl is alanine, hydroxy methyl is serine. In solutions of different pH the structure changes; the form B with both charges is the zwitterionic form. Lipids are water insoluble. Palmitic acid has 16 carbons, arachidonic acid 20 including the carboxyl carbon. Saturated fatty acids have no double bond; unsaturated have one or more C=C. Oils have lower melting point, e.g. gingelly oil.' },
  { type: 'fig', title: 'Bases, Nucleosides,', hl: 'Nucleotides', part: 1, min: 1.5, fig: 'fig-9-1n', cap: 'NCERT · FIG. 9.1 (PART) · NUCLEIC ACID BUILDING BLOCKS',
    pts: [
      ['🧱', '<b>Purines</b>: adenine, guanine · <b>pyrimidines</b>: C, U, T'],
      ['🍬', 'Base + sugar = <b>nucleoside</b> (adenosine, uridine)'],
      ['➕', '+ phosphate = <b>nucleotide</b> (adenylic acid)'],
      ['5️⃣', 'Adenylic, guanylic, cytidylic, thymidylic, uridylic acids']
    ],
    note: 'Question bank 3-mark: what are nucleotides, and name the five. Adenosine, guanosine, thymidine, uridine and cytidine are nucleosides; adenylic, thymidylic, guanylic, uridylic and cytidylic acids are nucleotides. DNA and RNA consist of nucleotides only.' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2020",
    q: "The element whose percentage weight is highest in both the earth's crust and the human body is",
    o: ["Hydrogen", "Carbon", "Oxygen", "Calcium"], a: 2,
    x: "Table 9.1: <b>oxygen</b> is 46.6% of the earth's crust and 65% of the human body.",
    note: "15 seconds." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Primary and secondary metabolites', 'Micro- vs macromolecules', 'Why lipids sit in the acid-insoluble fraction'], 'Part 2, about seven minutes.'),
  { type: 'vs', title: 'Primary vs', hl: 'Secondary Metabolites', part: 2, min: 1.5, a: 'Primary', b: 'Secondary',
    rows: [['Found in', 'Animal tissues too', 'Plant, fungal, microbial cells'], ['Function', '<b>Identifiable</b>, known roles', 'Roles of all <b>not understood</b>'], ['Examples', 'Amino acids, sugars', 'Alkaloids, rubber, antibiotics'], ['Use', 'Normal physiology', 'Human welfare, ecology']],
    note: 'Question bank 2-mark: differentiate primary and secondary metabolites with examples. Secondary metabolites include alkaloids, flavonoids, rubber, essential oils, antibiotics, coloured pigments, scents, gums and spices.' },
  { type: 'table', title: 'Table 9.3:', hl: 'Secondary Metabolites', part: 2, min: 1.75,
    head: ['Group', 'Examples'],
    rows: [
      ['Pigments', 'Carotenoids, anthocyanins'], ['Alkaloids', '<b>Morphine</b>, codeine'], ['Terpenoides', 'Monoterpenes, diterpenes'], ['Essential oils', '<b>Lemon grass oil</b>'],
      ['Toxins', '<b>Abrin, ricin</b>'], ['Lectins', '<b>Concanavalin A</b>'], ['Drugs', '<b>Vinblastin, curcumin</b>'], ['Polymeric', 'Rubber, gums, cellulose']
    ],
    tip: 'Ricin is a <b>toxin</b>, not a drug; curcumin is a <b>drug</b>. A favourite match-the-following.',
    note: 'This table is the question bank match-the-following (alkaloids-morphine, essential oils-lemon grass oil, drugs-curcumin, polymeric-rubber) and the 3-mark "identify coloured, scents, medicines".' },
  { type: 'vs', title: 'Micro vs', hl: 'Macromolecules', part: 2, min: 1.5, a: 'Micromolecules', b: 'Macromolecules',
    rows: [['Fraction', 'Acid-<b>soluble</b> pool', 'Acid-<b>insoluble</b> fraction'], ['Mol. weight', '18 to ~800 Da (< 1000)', '<b>10,000 Da</b> and above'], ['Examples', 'Amino acids, sugars, nucleotides', 'Proteins, nucleic acids, polysaccharides'], ['Represents', 'Cytoplasmic composition', 'Cytoplasm + organelles']],
    note: 'Question bank 2-mark: differentiate biomacromolecules and biomicromolecules. The acid-insoluble fraction has only four types: proteins, nucleic acids, polysaccharides and lipids; together the two represent the whole chemical composition.' },
  { type: 'pts', title: 'Lipids:', hl: 'Not Strictly Macromolecules', part: 2, min: 1.25,
    pts: [
      ['⚖️', 'Molecular weight <b>not more than 800 Da</b>'],
      ['🧱', 'Arranged into <b>cell membrane</b> and other membranes'],
      ['🔨', 'Grinding breaks membranes into <b>vesicles</b>'],
      ['🚫', 'Vesicles are <b>water insoluble</b> → acid-insoluble pool']
    ],
    note: 'Question bank 3-mark: lipids are not strictly macromolecules, substantiate. They are small molecules, but because they form membranes they separate with the macromolecular fraction.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2024",
    q: "The exoskeleton of arthropods is made up of a complex polysaccharide known as",
    o: ["Hyaluronic acid", "Chitin", "Waxes", "Cellulose"], a: 1,
    x: "Exoskeletons of arthropods have a complex polysaccharide called <b>chitin</b>.",
    note: "15 seconds." }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Proteins: heteropolymers and their jobs', 'Polysaccharides: cellulose to chitin', 'Nucleic acids: three parts of a nucleotide'], 'Part 3, about nine minutes.'),
  { type: 'table', title: 'Proteins:', hl: 'Table 9.5', part: 3, min: 2,
    head: ['Protein', 'Function'],
    rows: [['<b>Collagen</b>', 'Intercellular ground substance'], ['<b>Trypsin</b>', 'Enzyme'], ['<b>Insulin</b>', 'Hormone'], ['<b>Antibody</b>', 'Fights infectious agents'], ['<b>Receptor</b>', 'Sensory reception (smell, taste, hormone)'], ['<b>GLUT-4</b>', 'Enables glucose transport into cells']],
    tip: 'Most abundant protein: <b>collagen</b> in animals, <b>RuBisCO</b> in the whole biosphere.',
    note: 'Proteins are polypeptides: linear chains of amino acids joined by peptide bonds. With 20 types of amino acids, a protein is a heteropolymer; a homopolymer has one monomer repeating n times. Dietary proteins are the source of essential amino acids; non-essential ones our body makes. Question bank 5-mark: five functions of proteins with examples.' },
  { type: 'fig', title: 'Polysaccharides:', hl: 'Glycogen', part: 3, min: 2, fig: 'fig-9-2', cap: 'NCERT · FIG. 9.2 · A PORTION OF GLYCOGEN',
    pts: [
      ['🧵', '<b>Cellulose</b>: only glucose → <b>homopolymer</b>; cell walls, cotton, paper'],
      ['🔵', '<b>Starch</b>: helices hold I₂ → <b>blue</b>; cellulose cannot'],
      ['🍯', '<b>Glycogen</b> in animals · <b>inulin</b> = polymer of fructose'],
      ['🦐', '<b>Chitin</b>: amino-sugars, exoskeleton of arthropods']
    ],
    note: 'Point to the right end, the reducing end, and the left, the non-reducing end, and the branches. Complex polysaccharides have amino-sugars and modified sugars (glucosamine, N-acetyl galactosamine); they are mostly homopolymers. NEET 2023: cellulose does not form blue colour with iodine because it does not contain complex helices.' },
  { type: 'layers', title: 'Nucleic Acids:', hl: 'Polynucleotides', part: 3, min: 1.75,
    items: [
      ['Heterocyclic base', 'Purines <b>A, G</b> · pyrimidines <b>C, U, T</b>'],
      ['Sugar', '<b>Ribose</b> (RNA) or <b>2′ deoxyribose</b> (DNA)'],
      ['Phosphate', 'Phosphoric acid joins the nucleotides'],
      ['Macromolecules', 'With polysaccharides and polypeptides: the <b>true</b> macromolecular fraction']
    ],
    note: 'A nucleotide has three chemically distinct components: a heterocyclic compound, a monosaccharide and phosphoric acid. Thymine is a pyrimidine present only in DNA; uracil only in RNA; cytosine in both (question bank fill in the blank).' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2016",
    q: "In a polysaccharide, the monosaccharides are linked by",
    o: ["Peptide bond", "Phosphoester bond", "Glycosidic bond", "Hydrogen bond"], a: 2,
    x: "Individual monosaccharides in a polysaccharide are linked by a <b>glycosidic bond</b>.",
    note: "15 seconds." }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Four levels of protein structure', 'Haemoglobin: quaternary', 'Recall round 1'], 'Part 4, about six minutes.'),
  { type: 'fig', title: 'Four Levels of', hl: 'Protein Structure', part: 4, min: 2.5, fig: 'fig-9-3', cap: 'NCERT · FIG. 9.3 · LEVELS OF PROTEIN STRUCTURE',
    pts: [
      ['1️⃣', '<b>Primary</b>: amino acid sequence; N-terminal → C-terminal'],
      ['2️⃣', '<b>Secondary</b>: helix (only <b>right-handed</b>), pleated sheet'],
      ['3️⃣', '<b>Tertiary</b>: hollow woollen ball; needed for <b>activity</b>'],
      ['4️⃣', '<b>Quaternary</b>: subunits; Hb = <b>2α + 2β</b>']
    ],
    note: 'A protein is imagined as a line; the left end is the first amino acid (N-terminal) and the right end the last (C-terminal). The helix is like a revolving staircase. Tertiary structure gives a 3-dimensional view and is absolutely necessary for biological activities. Quaternary is the architecture of subunits; adult haemoglobin has 4 subunits, 2 alpha and 2 beta. NEET 2026: alpha-helix is secondary structure. NEET 2023 trap: the left end is N-terminal, not C-terminal.' },
  ...recall({ round: 1, part: 4, min: 1.25,
    qs: ['Acid used to grind tissue for analysis?', 'Most abundant chemical in living organisms?', 'A homopolymer of fructose?', 'Which level of protein structure is needed for biological activity?'],
    as: ['<b>Trichloroacetic acid</b>', '<b>Water</b> (70-90%)', '<b>Inulin</b>', '<b>Tertiary</b> structure'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 5, the final round.'),
  ...rapid({ part: 5, min: 1.5,
    qs: ['A basic amino acid?', 'Lecithin is a?', 'Molecular weight range of acid-soluble pool?', 'Most abundant protein in the biosphere?', 'Exoskeleton of arthropods?', 'Purines are?', 'Subunits in adult haemoglobin?'],
    as: ['Lysine', 'Phospholipid', '18 to ~800 Da', 'RuBisCO', 'Chitin', 'Adenine, guanine', '4 (2α + 2β)'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 5, min: 2,
    items: [
      [1, 'The most abundant protein in the whole biosphere is ____.'],
      [2, 'Differentiate between primary and secondary metabolites with examples.'],
      [3, 'What are nucleotides? Mention the 5 types of nucleotides.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 9 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Part 1 in', hl: '6 Lines', part: 5, min: 1,
    items: [
      'Grind in <b>trichloroacetic acid</b> → soluble pool + insoluble fraction; burn → <b>ash</b>',
      '<b>Water</b> is the most abundant chemical; O > C > H > N in the body',
      'Primary metabolites: known roles · <b>secondary</b>: alkaloids, toxins, drugs',
      'Macromolecules ≥ <b>10,000 Da</b>; lipids (< 800 Da) are not strictly macro',
      'Proteins: <b>heteropolymers</b> · cellulose, inulin, chitin: <b>homopolymers</b>',
      'Protein structure: <b>primary, secondary, tertiary, quaternary</b>'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 1.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 1 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 9 are in the BAIO app. Next, Wed 6 January: Part 2, enzymes.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
