/* PU-I Biology Chapter 9 (Biomolecules), full-chapter revision class in ONE hour, before Revision Tests Part 1 (Sat 2 Jan)
   and Part 2 (Wed 6 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a rapid-fire round.
   Facts follow NCERT Biology Class XI, Chapter 9 (2026-27 reprint). PYQs are the app's own NEET/KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch9', n: 9, name: 'Biomolecules', part: 'Full chapter',
  title: 'Biomolecules · Full Chapter', sub: 'Chemical analysis, metabolites, macromolecules, protein structure and enzymes in one hour',
  date: '2027-01-02', dateLabel: 'Sat 2 Jan',
  desc: 'The whole of Chapter 9 in one hour: analysing living tissue, amino acids, lipids and nucleotides, primary and secondary metabolites, proteins, polysaccharides, nucleic acids, the four levels of protein structure, and enzymes, with NCERT figures, PYQs and question bank practice. Revision Tests Part 1 and Part 2 follow.',
  t1: 'Bio', t2: 'molecules', big: 132, coverSub: 'Full Chapter', coverFig: 'fig-9-3',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 11 Photosynthesis in Higher Plants · Sat 9 Jan'
};
const PARTS = [
  { n: 1, title: 'Analysing Living Tissue', ic: '⚗️' },
  { n: 2, title: 'Metabolites & Macromolecules', ic: '🧪' },
  { n: 3, title: 'Proteins, Sugars & Nucleic Acids', ic: '🧬' },
  { n: 4, title: 'Structure of Proteins', ic: '🌀' },
  { n: 5, title: 'Enzymes: Speed & Energy', ic: '⚡' },
  { n: 6, title: 'Enzyme Action, Factors & Classes', ic: '🔑' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 9, Biomolecules, in one hour. Part 1 of the test covers sections 9.1 to 9.7 (analysis, metabolites, macromolecules, protein structure); Part 2 covers 9.8, enzymes. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Parts 1 to 4 are the Part 1 test on Saturday; Parts 5 and 6 are the Part 2 test on Wednesday. Two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end.' },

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
  part(5, ['Ribozymes, active site, thermal stability', 'Rate of a reaction', 'Activation energy'], 'Part 5, about nine minutes.'),
  { type: 'pts', title: 'Enzymes:', hl: 'Biological Catalysts', part: 5, min: 2,
    pts: [
      ['🧬', 'Almost all are <b>proteins</b> · nucleic acid enzymes = <b>ribozymes</b>'],
      ['🕳️', '<b>Active site</b>: crevice or pocket the substrate fits into'],
      ['🔥', 'Damaged above <b>40°C</b>; thermophile enzymes stable to <b>80-90°C</b>'],
      ['⚙️', 'Inorganic catalysts need high temperature and pressure']
    ],
    note: 'An enzyme has primary, secondary and tertiary structure like any protein. In the tertiary structure the chain criss-crosses itself, making pockets; one is the active site. Enzymes from hot vents and sulphur springs keep catalytic power at high temperatures: thermal stability. Question bank 2-mark: define ribozymes and active site.' },
  { type: 'nums', title: 'How Fast?', hl: 'Rate of Reaction', part: 5, min: 2,
    items: [
      ['δP/δt', 'Rate = product per unit time'], ['×2', 'Rate per 10°C rise (rule of thumb)'], ['200/h', 'H₂CO₃ without enzyme'], ['600,000/s', 'With carbonic anhydrase'],
      ['10⁷×', 'Faster: 10 million times'], ['10', 'Enzyme steps glucose → pyruvic acid'], ['💪', 'Lactic acid: muscle, anaerobic'], ['🍺', 'Ethanol: yeast fermentation']
    ],
    note: 'A physical change alters shape or state without breaking bonds (ice melting); a chemical reaction breaks and makes bonds (Ba(OH)2 + H2SO4, hydrolysis of starch). Rate, or velocity when the direction is specified, doubles or halves for every 10 degrees change. Carbonic anhydrase speeds CO2 + H2O to H2CO3 about 10 million times. A multistep reaction with each step catalysed is a metabolic pathway: glucose to pyruvic acid in ten steps.' },
  { type: 'fig', title: 'Activation', hl: 'Energy', part: 5, min: 2.25, fig: 'fig-9-4', cap: 'NCERT · FIG. 9.4 · CONCEPT OF ACTIVATION ENERGY',
    pts: [
      ['🔗', 'S binds the active site: obligatory, <b>transient ES complex</b>'],
      ['⛰️', '<b>Transition state</b>: unstable, higher energy'],
      ['📉', 'P lower than S = <b>exothermic</b>'],
      ['🛝', 'Enzymes <b>lower the activation energy</b>']
    ],
    note: 'y-axis: potential energy; x-axis: progress of reaction. Activation energy is the difference in average energy content of S and the transition state. Whether the reaction is exothermic or endothermic, S has to go through the transition state. Point to the two humps: without enzyme (higher) and with enzyme (lower). Question bank: 100 moles in 20 seconds gives a rate of 5 moles per second.' },
  ...pyq({ part: 5, min: 0.75, ex: "KCET 2016",
    q: "What is the role of a competitive inhibitor during enzyme action?",
    o: ["It enhances enzyme action", "It declines the enzyme action", "It alters the active site and prevents substrate binding", "It inhibits breaking of chemical bonds of the substrate"], a: 1, wide: true,
    x: "The inhibitor resembles the substrate and competes for the binding site, so the substrate cannot bind and <b>enzyme action declines</b>.",
    note: "20 seconds. Malonate and succinic dehydrogenase is the NCERT example." }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Catalytic cycle', 'Temperature, pH, substrate, inhibitors', 'Six classes and three co-factors'], 'Part 6, about ten minutes.'),
  { type: 'timeline', title: 'The Catalytic', hl: 'Cycle', part: 6, min: 2,
    items: [
      ['1', 'Bind', 'Substrate fits into the <b>active site</b>'],
      ['2', 'Fit', 'Enzyme <b>alters its shape</b>, fits tightly around S'],
      ['3', 'Break', 'Bonds of S broken → <b>enzyme-product complex</b>'],
      ['4', 'Release', 'Products released; free enzyme <b>ready again</b>']
    ],
    note: 'E + S ⇌ ES → EP → E + P. The ES complex is highly reactive and short-lived, and its formation is essential for catalysis. Question bank 5-mark: depict the nature of enzyme action and explain the four steps. KCET 2026 and NEET 2024 asked the sequence.' },
  { type: 'fig', title: 'Factors Affecting', hl: 'Enzyme Activity', part: 6, min: 2.25, fig: 'fig-9-5', cap: 'NCERT · FIG. 9.5 · pH, TEMPERATURE, SUBSTRATE',
    pts: [
      ['🌡️', '<b>Optimum</b> temperature and pH; falls on either side'],
      ['❄️', 'Low temp: temporarily inactive · high: <b>denatured</b>'],
      ['📈', 'Substrate ↑ → V ↑ to <b>V<sub>max</sub></b>: enzymes saturated'],
      ['🚫', '<b>Competitive inhibitor</b>: malonate vs succinate']
    ],
    note: 'Anything that alters tertiary structure affects activity. Graph c: Vmax is not exceeded because enzyme molecules are fewer than substrate molecules; Km is the substrate concentration at half Vmax. A chemical that shuts off activity is an inhibitor; a competitive inhibitor resembles the substrate and competes for the binding site, e.g. malonate inhibits succinic dehydrogenase. Used to control bacterial pathogens.' },
  { type: 'table', title: 'Six Classes', hl: 'of Enzymes', part: 6, min: 2,
    head: ['Class', 'Reaction'],
    rows: [
      ['Oxidoreductases', 'S<sub>red</sub> + S′<sub>ox</sub> → S<sub>ox</sub> + S′<sub>red</sub>'], ['Transferases', 'S–G + S′ → S + S′–G'], ['Hydrolases', 'Hydrolysis: ester, ether, peptide, glycosidic bonds'],
      ['Lyases', 'Remove groups, <b>not</b> by hydrolysis → double bonds'], ['Isomerases', 'Optical, geometric, positional <b>isomers</b>'], ['Ligases', '<b>Join</b> 2 compounds: C–O, C–S, C–N, P–O']
    ],
    tip: 'Glucose ⇌ fructose (same formula, different structure): <b>isomerase</b>.',
    note: 'Six classes, each with 4 to 13 subclasses, named by a four-digit number. Question bank 5-mark: classify enzymes by reaction type.' },
  { type: 'layers', title: 'Three', hl: 'Co-factors', part: 6, min: 1.5,
    items: [
      ['Prosthetic group', '<b>Tightly bound</b> organic; <b>haem</b> in peroxidase, catalase'],
      ['Co-enzyme', '<b>Transient</b> organic; NAD, NADP contain <b>niacin</b>'],
      ['Metal ion', 'Coordination bonds; <b>zinc</b> for carboxypeptidase'],
      ['Apoenzyme', 'The <b>protein portion</b>; activity lost without the co-factor']
    ],
    note: 'Question bank 3-mark and the 5-mark "name the following": protein part = apoenzyme; haem = prosthetic group; zinc = co-factor of carboxypeptidase; ribozyme = nucleic acid enzyme.' },
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Enzyme that speeds CO₂ + H₂O → H₂CO₃?', 'Competitive inhibitor of succinic dehydrogenase?', 'Class that joins two compounds?', 'Vitamin in NAD and NADP?'],
    as: ['<b>Carbonic anhydrase</b>', '<b>Malonate</b>', '<b>Ligases</b>', '<b>Niacin</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['A basic amino acid?', 'Lecithin is a?', 'Molecular weight range of acid-soluble pool?', 'Most abundant protein in the biosphere?', 'Exoskeleton of arthropods?',
      'Purines are?', 'Subunits in adult haemoglobin?', 'Nucleic acid enzymes?', 'Prosthetic group of catalase?', 'Co-factor of carboxypeptidase?'],
    as: ['Lysine', 'Phospholipid', '18 to ~800 Da', 'RuBisCO', 'Chitin', 'Adenine, guanine', '4 (2α + 2β)', 'Ribozymes', 'Haem', 'Zinc'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 2,
    items: [
      [1, 'The most abundant protein in the whole biosphere is ____.'],
      [2, 'Differentiate between primary and secondary metabolites with examples.'],
      [2, 'Define: a) Ribozymes b) Active site.'],
      [3, 'What are nucleotides? Mention the 5 types of nucleotides.'],
      [3, 'Explain competitive inhibition with a suitable example.'],
      [5, 'Classify enzymes based on the type of reaction they catalyse.'],
      [5, 'Explain the four steps of the catalytic cycle of an enzyme.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 9 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Chapter 9 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Grind in <b>trichloroacetic acid</b> → soluble pool + insoluble fraction; burn → <b>ash</b>',
      '<b>Water</b> is the most abundant chemical; O > C > H > N in the body',
      'Primary metabolites: known roles · <b>secondary</b>: alkaloids, toxins, drugs',
      'Macromolecules ≥ <b>10,000 Da</b>; lipids (< 800 Da) are not strictly macro',
      'Proteins: <b>heteropolymers</b> · cellulose, inulin, chitin: <b>homopolymers</b>',
      'Protein structure: <b>primary, secondary, tertiary, quaternary</b>',
      'Enzymes lower <b>activation energy</b>: E + S ⇌ ES → EP → E + P',
      '<b>6 classes</b> · co-factors: prosthetic group, co-enzyme, metal ion'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision tests (30 minutes, 20 marks): Part 1 on Saturday 2 January, Part 2 on Wednesday 6 January. Notes, MCQs, PYQs and the question bank for Chapter 9 are in the BAIO app. Next class, Saturday 9 January: Chapter 11, Photosynthesis in Higher Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
