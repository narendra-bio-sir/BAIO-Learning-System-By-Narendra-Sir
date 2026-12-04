// II PUC Biology · Preparatory Examination I (70 marks, 3 hours): full syllabus, all 13 chapters.
//
// Layout is the KSEAB 2026-27 II PU Model Question Paper (biology-ii-puc-annual-mqp-1.pdf): 44 questions,
//   Part A: I 15 MCQ × 1 + II 5 fill-ups × 1 (word box with one extra word) = 20
//   Part B: III any 5 of 7 × 2 = 10 · Part C: IV any 5 of 7 × 3 = 15
//   Part D: V any 4 of 7 × 5 = 20 + VI any 1 of 3 × 5 = 5 (application / picture-based)          = 70
// Chapter pattern is exactly the official 2026-27 II PUC Blue Print (KSEAB): every chapter has the same number of
// 1, 2, 3 and 5-mark questions as in the blueprint (checked below), so the marks set per chapter equal the blueprint
// marks (11, 10, 6, 13, 13, 7, 11, 7, 7, 6, 6, 4, 4 = 105 with choice).
// Every question is from the II PUC Biology Question Bank (biology-ii-puc-question-bank-2025-26.pdf); questions that
// already appear in the five KSEAB 2026-27 model papers were avoided, except Q21 (the monocot embryo diagram, chosen by
// Narendra Sir; Model Paper 1 asks it for 3 marks). Answers follow the current NCERT Class XII text.
// NCERT figures used in the paper and the key are in scripts/class-tests/pu2-figs/.
// Builds 3 PDFs into exam-corner/pu-board-2026-27/: …-1.pdf (question paper), …-1-answer-key.pdf, …-1-blueprint.pdf
// Run: NODE_PATH=<global node_modules with playwright> node scripts/class-tests/pu2-preparatory-exam-1.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'exam-corner', 'pu-board-2026-27');
const BASE = 'biology-ii-puc-preparatory-exam-1';
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'pu2-figs', f)).toString('base64');
const CHN = {1: 'Sexual Reproduction in Flowering Plants', 2: 'Human Reproduction', 3: 'Reproductive Health', 4: 'Principles of Inheritance and Variation',
  5: 'Molecular Basis of Inheritance', 6: 'Evolution', 7: 'Human Health and Disease', 8: 'Microbes in Human Welfare', 9: 'Biotechnology: Principles and Processes',
  10: 'Biotechnology and its Applications', 11: 'Organisms and Populations', 12: 'Ecosystem', 13: 'Biodiversity and Conservation'};
/* official 2026-27 II PUC Blue Print: hours, marks, number of 1, 2, 3 and 5-mark questions */
const BP = {1: [12, 11, 1, 1, 1, 1], 2: [11, 10, 2, 0, 1, 1], 3: [7, 6, 1, 1, 1, 0], 4: [15, 13, 1, 1, 0, 2], 5: [15, 13, 1, 1, 0, 2], 6: [8, 7, 2, 1, 1, 0],
  7: [13, 11, 3, 0, 1, 1], 8: [8, 7, 2, 1, 1, 0], 9: [8, 7, 2, 0, 0, 1], 10: [7, 6, 1, 0, 0, 1], 11: [6, 6, 1, 0, 0, 1], 12: [5, 4, 1, 0, 1, 0], 13: [5, 4, 2, 1, 0, 0]};
const sm = (m) => `<span class="sm">${m}</span>`;

/* ---------------------------------------------------------------- Part A ---------------------------------------------------------------- */
const MCQ = [
  {ch: 1, ref: 'A I · Q23', lv: 'Average', q: 'In a fertilised embryo sac, the haploid, diploid and triploid structures are represented by', one: true,
    o: ['Synergid, zygote and primary endosperm nucleus', 'Synergid, antipodal and polar nuclei', 'Antipodal, synergid and primary endosperm nucleus', 'Synergid, polar nuclei and zygote'], a: 0,
    e: 'Synergids are haploid (n), the zygote (egg + male gamete) is diploid (2n) and the primary endosperm nucleus (two polar nuclei + male gamete) is triploid (3n).'},
  {ch: 2, ref: 'A I · Q11', lv: 'Easy', q: 'To produce 2000 sperms and 400 ova, how many spermatogonia and oogonia are required?', wide: true,
    o: ['500 spermatogonia and 200 oogonia', '500 spermatogonia and 400 oogonia', '250 spermatogonia and 250 oogonia', '250 spermatogonia and 400 oogonia'], a: 1,
    e: 'Each spermatogonium (through one primary spermatocyte) gives 4 sperms, so 2000 ÷ 4 = 500; each oogonium gives only 1 ovum (the polar bodies degenerate), so 400.'},
  {ch: 4, ref: 'A I · Q17', lv: 'Average', q: 'A couple has three daughters. What is the possibility of them having a son next time?', o: ['0 %', '25 %', '50 %', '100 %'], a: 2,
    e: 'Each child gets X from the mother and X or Y (in equal proportion) from the father, so every birth has a 50 % chance of being a son, whatever the earlier children are.'},
  {ch: 5, ref: 'A I · Q6', lv: 'Difficult', q: 'GGU, GGC, GGA and GGG all code for glycine. Which salient feature of the genetic code does it prove?', o: ['Unambiguous', 'Degenerate', 'Universal', 'Initiator code'], a: 1,
    e: 'Some amino acids are coded by more than one codon; the code is degenerate.'},
  {ch: 6, ref: 'A I · Q6', lv: 'Average', q: 'A brown-billed duck is newly added to a farm of white-billed ducks. This indicates', o: ['Gene flow', 'Genetic drift', 'Mutation', 'Natural selection'], a: 0,
    e: 'Movement of a new individual (and its alleles) into a population changes gene frequencies: gene migration or gene flow.'},
  {ch: 6, ref: 'A I · Q8', lv: 'Easy', q: 'The first amphibians that lived both on land and water evolved from', o: ['Fishes', 'Turtles', 'Lobefins', 'Frogs'], a: 2,
    e: 'Fish with stout and strong fins (lobefins, e.g. coelacanth) could move on land and go back to water; they evolved into the first amphibians.'},
  {ch: 7, ref: 'A I · Q23', lv: 'Average', q: 'Injection of antitoxin in tetanus confers which type of immunisation?', wide: true, o: ['Active immunisation', 'Passive immunisation', 'Auto-immunisation', 'Humoral immunisation'], a: 1,
    e: 'Preformed antibodies (antitoxin) are directly injected for quick protection: passive immunisation.'},
  {ch: 7, ref: 'A I · Q36', lv: 'Easy', q: 'Cocaine interferes with the transport of the neurotransmitter', o: ['Acetylcholine', 'Glutamate', 'Dopamine', 'Glycine'], a: 2,
    e: 'Cocaine (from Erythroxylum coca) interferes with the transport of dopamine and stimulates the central nervous system.'},
  {ch: 8, ref: 'A I · Q5', lv: 'Average', q: 'Because of the presence of which vitamin is curd considered nutritionally richer than milk?', o: ['Vitamin B<sub>1</sub>', 'Vitamin B<sub>2</sub>', 'Vitamin B<sub>9</sub>', 'Vitamin B<sub>12</sub>'], a: 3,
    e: 'LAB (lactic acid bacteria) in curd increase vitamin B<sub>12</sub>, improving its nutritional quality.'},
  {ch: 9, ref: 'A I · Q1', lv: 'Difficult', q: 'Which of the following is not a feature of plasmids?', o: ['Extra-chromosomal', 'Circular', 'Single-stranded', 'Independent replication'], a: 2,
    e: 'Plasmids are autonomously replicating, circular, extra-chromosomal, double-stranded DNA.'},
  {ch: 9, ref: 'A I · Q7', lv: 'Easy', q: 'The recognition (restriction) site of the enzyme EcoRI is', o: ["5′–GAATTC–3′", "3′–GAATTC–5′", 'GAATTC', "5′–CTTAAG–3′"], a: 0,
    e: 'EcoRI recognises the palindrome 5′–GAATTC–3′ (3′–CTTAAG–5′ on the other strand) and cuts between G and A.'},
  {ch: 10, ref: 'A I · Q18', lv: 'Difficult', q: 'Pollen grains of a plant with 2n = 48 are cultured to produce a callus. The number of chromosomes in the cells of the callus is', o: ['48', '24', '36', '12'], a: 1,
    e: 'Pollen grains are haploid (n = 24), so the callus grown from them is haploid: 24.'},
  {ch: 11, ref: 'A I · Q3', lv: 'Average', q: 'In an aquarium there are 8 fishes and during a week 2 fishes die. The death rate is', wide: true,
    o: ['0.25 individuals per fish per week', '3.0 individuals per fish per week', '0.25 individual fish per week', '3.0 individual fish per week'], a: 0,
    e: 'Death rate = deaths ÷ population = 2 ÷ 8 = 0.25 individuals per fish per week (a per capita rate).'},
  {ch: 12, ref: 'A I · Q17', lv: 'Average', q: 'A food chain with 1000 kcal of energy at the first trophic level is expected to transfer what amount of energy to the third trophic level?', o: ['100 kcal', '500 kcal', '10 kcal', '1 kcal'], a: 2,
    e: '10 per cent law: 1000 → 100 (second level) → 10 kcal (third level).'},
  {ch: 13, ref: 'A I · Q14', lv: 'Easy', q: 'Which of the following species, introduced for aquaculture, is posing a serious threat to the indigenous catfishes of our rivers?', wide: true,
    o: ['<i>Clarias gariepinus</i>', '<i>Eichhornia</i>', '<i>Parthenium</i>', '<i>Lantana</i>'], a: 0,
    e: 'The illegal introduction of the African catfish <i>Clarias gariepinus</i> for aquaculture is threatening the indigenous catfishes (alien species invasion).'}
];
const WORDS = ['Acrosome', 'ICSI', 'Implant', 'Methanogens', 'Sacred groves', 'Typhoid'];   /* "Implant" is the extra word */
const EXTRA = 'Implant';
const FIB = [
  {ch: 2, ref: 'A II · Q4', lv: 'Easy', q: 'The anterior portion of the sperm head is covered by a cap-like structure called ____________.', a: 'Acrosome',
    e: 'The acrosome is filled with enzymes that help in fertilisation of the ovum.'},
  {ch: 3, ref: 'A II · Q12', lv: 'Easy', q: 'An assisted reproductive technology in which a sperm is directly injected into the ovum to ensure conception is ____________.', a: 'ICSI',
    e: 'ICSI: intracytoplasmic sperm injection, a specialised procedure to form an embryo in the laboratory.'},
  {ch: 7, ref: 'A II · Q3', lv: 'Easy', q: 'Mary Mallon, nicknamed a "carrier", is associated with ____________.', a: 'Typhoid',
    e: 'Mary Mallon (Typhoid Mary) was a cook and a typhoid carrier who spread typhoid through the food she prepared.'},
  {ch: 8, ref: 'A II · Q8', lv: 'Easy', q: '____________ are the bacteria found in the rumen of cattle.', a: 'Methanogens',
    e: 'Methanogens (e.g. <i>Methanobacterium</i>) in the rumen help in the breakdown of cellulose; cattle dung is rich in them.'},
  {ch: 13, ref: 'A II · Q11', lv: 'Easy', q: 'Tracts of forest set aside, where all the trees and wildlife are venerated and given total protection, are called ____________.', a: 'Sacred groves',
    e: 'Sacred groves (e.g. Khasi and Jaintia Hills, Aravalli Hills, Western Ghats, Sarguja–Chanda–Bastar) are refuges for rare and threatened species.'}
];

/* ---------------------------------------------------------------- Part B: 2 marks ---------------------------------------------------------------- */
const B = [
  /* QB C IV Q13 (L.S. of grass embryo, 3 marks) set as a 2-mark diagram: diagram 1 + any four labels 1 */
  {ch: 1, ref: 'C IV · Q13 (as 2 marks)', lv: 'Easy', q: 'Draw a neat labelled diagram of the L.S. of a monocotyledonous (grass) embryo and label any four parts.', fig: 'fig-1-14b.jpg', figT: 'NCERT Figure 1.14 (b): L.S. of an embryo of grass', figW: '42mm',
    p: [['Correct diagram of the L.S. of a grass embryo (single cotyledon, the scutellum, at one side of the embryonal axis)', 1], ['Any four correct labels: scutellum, coleoptile, shoot apex, epiblast, radicle, root cap, coleorhiza (½ mark for every two labels)', 1]],
    m: `<p>Embryos of monocotyledons (e.g. grass) possess only <b>one cotyledon</b>, called the <b>scutellum</b>, situated towards one side (lateral) of the embryonal axis. At its lower end the embryonal axis has the <b>radicle</b> and <b>root cap</b> enclosed in an undifferentiated sheath called the <b>coleorhiza</b>. The portion of the axis above the level of attachment of the scutellum is the epicotyl; it has the <b>shoot apex</b> and a few leaf primordia enclosed in a hollow foliar structure, the <b>coleoptile</b>. The <b>epiblast</b> is a small outgrowth opposite the scutellum.</p>`},
  {ch: 3, ref: 'B III · Q6', lv: 'Difficult', q: 'Parents of a one-year-old child wanted to space their second child. Their doctor suggested Cu-T. Explain its contraceptive actions.',
    p: [['Cu-T is a copper-releasing intra-uterine device (IUD) inserted by a doctor into the uterus through the vagina; an ideal method for spacing children', 1], ['IUDs increase phagocytosis of sperms within the uterus, and the Cu ions released suppress sperm motility and the fertilising capacity of sperms', 1]],
    m: `<ul><li><b>Cu-T</b> is a <b>copper-releasing IUD</b> (intra-uterine device) inserted by a doctor or trained nurse into the uterus through the vagina. IUDs are ideal contraceptives for females who want to <b>delay pregnancy or space children</b>.</li><li>IUDs <b>increase phagocytosis of sperms</b> within the uterus, and the <b>Cu ions released suppress sperm motility and the fertilising capacity</b> of sperms.</li></ul>`},
  {ch: 4, ref: 'B III · Q11', lv: 'Average', q: 'A child has blood group O. If the father has blood group A and the mother blood group B, work out the genotypes of the parents and the possible genotypes of the other offspring.',
    p: [['Child O is ii (i from each parent), so father A is I<sup>A</sup>i and mother B is I<sup>B</sup>i', 1], ['Offspring: I<sup>A</sup>I<sup>B</sup> (AB), I<sup>A</sup>i (A), I<sup>B</sup>i (B), ii (O), in the ratio 1 : 1 : 1 : 1', 1]],
    m: `<ul><li>A child with blood group O has the genotype <b>ii</b>; it received one <b>i</b> from each parent. So the father (A) is <b>I<sup>A</sup>i</b> and the mother (B) is <b>I<sup>B</sup>i</b>.</li><li>Cross I<sup>A</sup>i × I<sup>B</sup>i → gametes I<sup>A</sup>, i and I<sup>B</sup>, i →</li></ul>
<table style="width:60%;margin-left:18px"><tr><th></th><th>I<sup>B</sup></th><th>i</th></tr><tr><th>I<sup>A</sup></th><td>I<sup>A</sup>I<sup>B</sup> (AB)</td><td>I<sup>A</sup>i (A)</td></tr><tr><th>i</th><td>I<sup>B</sup>i (B)</td><td>ii (O)</td></tr></table>
<p>Possible offspring: <b>AB, A, B and O</b>, each with a probability of ¼.</p>`},
  {ch: 5, ref: 'B III · Q20', lv: 'Difficult', q: 'In a double-stranded DNA of 400 bp, there are 150 adenines. Find the number of the other bases.',
    p: [['400 bp = 800 bases; by Chargaff\'s rule A = T, so T = 150', 1], ['G + C = 800 − 300 = 500, and G = C, so G = 250 and C = 250', 1]],
    m: `<ul><li>A double-stranded DNA of 400 bp has <b>800 nucleotides (bases)</b>.</li><li>Chargaff's rule: A = T and G = C. So <b>T = 150</b>.</li><li>G + C = 800 − (150 + 150) = 500; so <b>G = 250</b> and <b>C = 250</b>.</li></ul>`},
  {ch: 6, ref: 'B III · Q21', lv: 'Easy', q: 'What is adaptive radiation? Give an example.',
    p: [['Adaptive radiation: the process of evolution of different species in a given geographical area starting from a point and literally radiating to other areas of geography (habitats)', 1], ['Example: Darwin\'s finches of the Galapagos Islands, or Australian marsupials', 1]],
    m: `<ul><li><b>Adaptive radiation</b> is the process of evolution of different species in a given geographical area starting from a point and literally radiating to other areas of geography (habitats).</li><li><b>Example:</b> Darwin's finches of the Galapagos Islands, which evolved from seed-eating ancestors into insectivorous and other forms with altered beaks; or the Australian marsupials, which evolved from an ancestral stock within the Australian continent.</li></ul>`},
  {ch: 8, ref: 'B III · Q2', lv: 'Average', q: 'Discuss the importance of the aeration tank and the anaerobic sludge digester in sewage treatment.',
    p: [['Aeration tank (secondary treatment): the primary effluent is constantly agitated and air is pumped in; aerobic heterotrophic microbes form flocs and consume organic matter, reducing the BOD', 1], ['Anaerobic sludge digester: part of the activated sludge is pumped here; anaerobic bacteria digest the bacteria and fungi in the sludge, producing biogas (methane, H<sub>2</sub>S, CO<sub>2</sub>)', 1]],
    m: `<ul><li><b>Aeration tank:</b> in secondary (biological) treatment the primary effluent is passed into large aeration tanks, where it is constantly agitated mechanically and air is pumped in. This allows vigorous growth of useful <b>aerobic microbes into flocs</b> (bacteria associated with fungal filaments), which consume the major part of the organic matter and <b>significantly reduce the BOD</b>.</li><li><b>Anaerobic sludge digester:</b> a small part of the activated sludge is pumped back into the aeration tank as inoculum; the major part is pumped into large tanks called anaerobic sludge digesters. Here <b>anaerobic bacteria digest the bacteria and fungi</b> in the sludge and produce <b>biogas</b> (a mixture of methane, hydrogen sulphide and CO<sub>2</sub>), which can be used as a source of energy.</li></ul>`},
  {ch: 13, ref: 'B III · Q17', lv: 'Easy', q: 'What is co-extinction? Give an example.',
    p: [['Co-extinction: when a species becomes extinct, the plant and animal species associated with it in an obligatory way also become extinct', 1], ['Example: when a host fish species becomes extinct, its unique assemblage of parasites also meets the same fate; or co-evolved plant–pollinator mutualism', 1]],
    m: `<ul><li><b>Co-extinction:</b> when a species becomes extinct, the plant and animal species associated with it in an <b>obligatory</b> way also become extinct.</li><li><b>Example:</b> when a host fish species becomes extinct, its unique assemblage of <b>parasites</b> also meets the same fate. Another example is a co-evolved <b>plant–pollinator mutualism</b>, where the extinction of one invariably leads to the extinction of the other.</li></ul>`}
];

/* ---------------------------------------------------------------- Part C: 3 marks ---------------------------------------------------------------- */
const C = [
  {ch: 1, ref: 'C IV · Q10', lv: 'Easy', q: 'What is triple fusion? Where does it take place in the megasporangium? Name the nuclei involved in triple fusion.',
    p: [['Triple fusion: fusion of the second male gamete with the two polar nuclei, forming the triploid primary endosperm nucleus (PEN)', 1], ['It takes place in the central cell of the embryo sac (female gametophyte) inside the ovule', 1], ['Nuclei involved: one male gamete and the two polar nuclei', 1]],
    m: `<ul><li><b>Triple fusion</b> is the fusion of the <b>second male gamete</b> with the <b>two polar nuclei</b>; it involves three haploid nuclei and forms the <b>triploid primary endosperm nucleus (PEN)</b>, which develops into the endosperm.</li><li>It takes place in the <b>central cell of the embryo sac</b> (female gametophyte) in the ovule (megasporangium).</li><li><b>Nuclei involved:</b> one male gamete (n) + two polar nuclei (n + n) → PEN (3n). The central cell becomes the primary endosperm cell (PEC).</li></ul>`},
  {ch: 2, ref: 'C IV · Q8', lv: 'Easy', q: 'Parturition is induced by a complex neuroendocrine mechanism. Comment.',
    p: [['Signals for parturition originate from the fully developed foetus and the placenta, which induce mild uterine contractions called the foetal ejection reflex', 1], ['This triggers the release of oxytocin from the maternal pituitary; oxytocin acts on the uterine muscle and causes stronger uterine contractions', 1], ['Stronger contractions stimulate further secretion of oxytocin (stimulatory reflex); this continues and leads to the expulsion of the baby out of the uterus through the birth canal', 1]],
    m: `<ul><li>Vigorous contraction of the uterus at the end of pregnancy causes expulsion of the foetus (parturition). The <b>signals for parturition originate from the fully developed foetus and the placenta</b>, which induce mild uterine contractions called the <b>foetal ejection reflex</b>.</li><li>This triggers the release of <b>oxytocin from the maternal pituitary</b>. Oxytocin acts on the uterine muscle and causes <b>stronger uterine contractions</b>.</li><li>The stronger contractions in turn stimulate <b>further secretion of oxytocin</b>. This stimulatory reflex between uterine contraction and oxytocin secretion continues, resulting in stronger and stronger contractions, and leads to the <b>expulsion of the baby</b> through the birth canal. Thus parturition is induced by a complex neuroendocrine mechanism.</li></ul>`},
  {ch: 3, ref: 'C IV · Q20', lv: 'Average', q: 'Explain the steps involved in in vitro fertilisation, popularly known as the "test tube baby" programme.',
    p: [['IVF: fertilisation outside the body in almost similar conditions as in the body; ova from the wife or a donor and sperms from the husband or a donor are collected', 1], ['They are induced to form a zygote under simulated conditions in the laboratory', 1], ['Embryo transfer (ET): the zygote or early embryo up to 8 blastomeres is transferred into the fallopian tube (ZIFT), and embryos with more than 8 blastomeres into the uterus (IUT), to complete further development', 1]],
    m: `<ul><li><b>In vitro fertilisation (IVF)</b> is fertilisation outside the body in almost similar conditions as in the body, followed by <b>embryo transfer (ET)</b>.</li><li>Ova from the wife or a donor (female) and sperms from the husband or a donor (male) are collected and induced to form a <b>zygote under simulated conditions in the laboratory</b>.</li><li>The zygote or early embryo (with up to <b>8 blastomeres</b>) is transferred into the <b>fallopian tube (ZIFT</b>: zygote intra-fallopian transfer), and embryos with <b>more than 8 blastomeres</b> into the <b>uterus (IUT</b>: intra-uterine transfer), to complete further development.</li></ul>`},
  {ch: 6, ref: 'C IV · Q11', lv: 'Easy', q: 'State the Hardy–Weinberg principle. List four factors which upset the genetic equilibrium.',
    p: [['Hardy–Weinberg principle: allele (gene) frequencies in a population are stable and constant from generation to generation; the gene pool remains constant (genetic equilibrium)', 1], ['p<sup>2</sup> + 2pq + q<sup>2</sup> = 1, where p and q are the frequencies of the two alleles', 0.5], ['Any four factors: gene migration (gene flow), genetic drift, mutation, genetic recombination, natural selection', 1.5]],
    m: `<ul><li><b>Hardy–Weinberg principle:</b> in a given population, the frequency of occurrence of alleles of a gene (or a locus) is supposed to be <b>stable and constant from generation to generation</b>; the gene pool (total genes and their alleles in a population) remains constant. This is called <b>genetic equilibrium</b>. Sum total of all the allelic frequencies is 1: <b>p<sup>2</sup> + 2pq + q<sup>2</sup> = 1</b>.</li><li>Five factors affect the Hardy–Weinberg equilibrium: <b>gene migration or gene flow, genetic drift, mutation, genetic recombination and natural selection</b> (any four).</li></ul>`},
  {ch: 7, ref: 'C IV · Q14', lv: 'Easy', q: 'What are carcinogens? Mention any two groups of carcinogens with an example for each.',
    p: [['Carcinogens: physical, chemical or biological agents that cause the transformation of normal cells into cancerous neoplastic cells', 1], ['Physical carcinogens: ionising radiations (X-rays, gamma rays) and non-ionising radiations (UV), which cause DNA damage', 1], ['Chemical carcinogens: e.g. those present in tobacco smoke (main cause of lung cancer); or biological: oncogenic viruses with viral oncogenes', 1]],
    m: `<ul><li><b>Carcinogens</b> are the physical, chemical or biological agents that induce the transformation of normal cells into cancerous neoplastic cells.</li><li><b>Physical carcinogens:</b> ionising radiations like <b>X-rays and gamma rays</b>, and non-ionising radiations like <b>UV</b>, cause DNA damage leading to neoplastic transformation.</li><li><b>Chemical carcinogens:</b> e.g. those present in <b>tobacco smoke</b>, identified as a major cause of lung cancer.</li><li><b>Biological carcinogens:</b> cancer-causing (oncogenic) <b>viruses</b>, which have genes called viral oncogenes. (Any two groups with an example.)</li></ul>`},
  {ch: 8, ref: 'C IV · Q9', lv: 'Difficult', q: `Substantiate the following:<br>a) Methanogens are found in the rumen of cattle.<br>b) Nucleopolyhedroviruses (NPV) are species-specific.<br>c) BOD is an index of water pollution.`,
    p: [['a) Methanogens (e.g. Methanobacterium) in the rumen help in the breakdown of cellulose and play an important role in the nutrition of cattle; dung, rich in them, is used for biogas', 1], ['b) Baculoviruses of the genus Nucleopolyhedrovirus attack only the target insect; they have no negative impact on plants, mammals, birds, fish or non-target insects, so they suit integrated pest management (IPM)', 1], ['c) BOD is the amount of oxygen consumed if all the organic matter in one litre of water were oxidised by bacteria; it measures organic matter, so the greater the BOD, the more the polluting potential', 1]],
    m: `<ul><li><b>a)</b> Methanogens such as <i>Methanobacterium</i> are present in the <b>rumen</b> (a part of the stomach) of cattle. A lot of cellulosic material in the food of cattle is present in the rumen; these bacteria help in the <b>breakdown of cellulose</b> and play an important role in the nutrition of cattle. The dung (gobar) of cattle is rich in them and is used to generate biogas.</li><li><b>b)</b> Baculoviruses of the genus <i>Nucleopolyhedrovirus</i> are excellent candidates for <b>species-specific, narrow-spectrum</b> insecticidal applications: they have <b>no negative impacts on plants, mammals, birds, fish or even on non-target insects</b>. This is desirable in integrated pest management (IPM) and in ecologically sensitive areas, where beneficial insects are conserved.</li><li><b>c)</b> BOD (biochemical oxygen demand) is the amount of oxygen that would be consumed if all the organic matter in one litre of water were oxidised by bacteria. It is a measure of the organic matter present in water; the <b>greater the BOD of waste water, the more is its polluting potential</b>.</li></ul>`},
  {ch: 12, ref: 'C IV · Q3', lv: 'Average', q: 'Explain the factors that regulate decomposition.',
    p: [['Decomposition is largely an oxygen-requiring process; its rate is controlled by the chemical composition of detritus and by climatic factors', 1], ['Chemical composition: slower if detritus is rich in lignin and chitin; quicker if rich in nitrogen and water-soluble substances like sugars', 1], ['Climatic factors: temperature and soil moisture; warm and moist environment favours decomposition, whereas low temperature and anaerobiosis inhibit it, resulting in build-up of organic material', 1]],
    m: `<ul><li>Decomposition is largely an <b>oxygen-requiring</b> process. Its rate is controlled by the <b>chemical composition of detritus</b> and <b>climatic factors</b>.</li><li><b>Chemical composition:</b> in a particular climatic condition, decomposition is <b>slower if detritus is rich in lignin and chitin</b>, and <b>quicker if detritus is rich in nitrogen and water-soluble substances like sugars</b>.</li><li><b>Climatic factors:</b> <b>temperature and soil moisture</b> are the most important; they regulate decomposition through their effects on the activities of soil microbes. A <b>warm and moist</b> environment favours decomposition, whereas <b>low temperature and anaerobiosis</b> inhibit it, resulting in the build-up of organic materials.</li></ul>`}
];

/* ---------------------------------------------------------------- Part D: V (any four) ---------------------------------------------------------------- */
const V = [
  {ch: 2, ref: 'D V · Q2', lv: 'Average', q: 'Draw a neat labelled diagram of the sectional view of the human female reproductive system.', fig: 'fig-2-3b.jpg', figT: 'NCERT Figure 2.3 (b): Diagrammatic sectional view of the female reproductive system',
    p: [['Correct diagram showing the uterus with fallopian tubes, ovaries, cervix and vagina', 2], ['Any six correct labels, ½ mark each: ovary, infundibulum, fimbriae, ampulla, isthmus, uterine fundus, uterine cavity, endometrium, myometrium, perimetrium, cervix, cervical canal, vagina', 3]],
    m: `<p>The female reproductive system consists of a pair of <b>ovaries</b> along with a pair of <b>oviducts</b> (fallopian tubes: infundibulum with fimbriae, ampulla, isthmus), the <b>uterus</b> (fundus, body and cervix; wall of perimetrium, myometrium and endometrium), the <b>cervical canal</b> and the <b>vagina</b>.</p>`},
  {ch: 4, ref: 'D V · Q1', lv: 'Average', q: 'State the law of segregation. Schematically represent it with reference to the inheritance of height in pea plants.', fig: 'fig-4-4.jpg', figT: 'NCERT Figure 4.4: A diagrammatic representation of a monohybrid cross', figW: '62mm',
    p: [['Law of segregation: the two alleles of a pair do not blend; they segregate (separate) during gamete formation, so each gamete receives only one of the two factors (gametes are pure)', 1], ['Parents: tall TT × dwarf tt; gametes T and t; F<sub>1</sub>: all Tt (tall)', 1], ['F<sub>1</sub> selfed: Tt × Tt; gametes T, t from each parent', 1], ['F<sub>2</sub> Punnett square: TT, Tt, Tt, tt', 1], ['Phenotypic ratio 3 tall : 1 dwarf; genotypic ratio 1 TT : 2 Tt : 1 tt', 1]],
    m: `<ul><li><b>Law of segregation:</b> the alleles (factors) of a pair do not show any blending; both characters are recovered as such in the F<sub>2</sub> generation, though one of them is not seen in F<sub>1</sub>. Though the parents contain two alleles, during gamete formation the factors or alleles of a pair <b>segregate from each other</b>, so that a gamete receives only one of the two factors. A homozygous parent produces one kind of gamete; a heterozygous parent produces two kinds in equal proportion.</li><li><b>Monohybrid cross:</b> P: Tall (TT) × Dwarf (tt) → gametes T and t → F<sub>1</sub>: all <b>Tt (tall)</b>. F<sub>1</sub> selfed: Tt × Tt → gametes T, t and T, t →</li></ul>
<table style="width:55%;margin-left:18px"><tr><th>♂ \\ ♀</th><th>T</th><th>t</th></tr><tr><th>T</th><td>TT (tall)</td><td>Tt (tall)</td></tr><tr><th>t</th><td>Tt (tall)</td><td>tt (dwarf)</td></tr></table>
<p>F<sub>2</sub>: phenotypic ratio <b>3 tall : 1 dwarf</b>; genotypic ratio <b>1 TT : 2 Tt : 1 tt</b>.</p>`},
  {ch: 5, ref: 'D V · Q7', lv: 'Average', q: 'Explain the experiment to prove that DNA replicates semi-conservatively.', fig: 'fig-5-7.jpg', figT: "NCERT Figure 5.7: Meselson and Stahl's experiment",
    p: [['Meselson and Stahl (1958) grew E. coli for many generations in a medium with <sup>15</sup>NH<sub>4</sub>Cl (only nitrogen source), so <sup>15</sup>N was incorporated into newly synthesised DNA (heavy DNA)', 1], ['Heavy (<sup>15</sup>N) DNA and light (<sup>14</sup>N) DNA can be separated by centrifugation in a caesium chloride (CsCl) density gradient', 1], ['The cells were transferred to a medium with normal <sup>14</sup>NH<sub>4</sub>Cl and samples were taken as the cells multiplied (E. coli divides in 20 minutes)', 1], ['After one generation (20 min) the DNA had an intermediate (hybrid) density', 1], ['After two generations (40 min) there were equal amounts of hybrid DNA and light DNA, which proves semi-conservative replication', 1]],
    m: `<ul><li><b>Meselson and Stahl (1958)</b> grew <i>E. coli</i> for many generations in a medium containing <b><sup>15</sup>NH<sub>4</sub>Cl</b> (<sup>15</sup>N is the heavy isotope of nitrogen) as the only nitrogen source. <sup>15</sup>N was incorporated into newly synthesised DNA, which became heavy.</li><li>Heavy DNA can be distinguished from normal DNA by <b>centrifugation in a caesium chloride (CsCl) density gradient</b>.</li><li>The cells were then transferred into a medium with normal <b><sup>14</sup>NH<sub>4</sub>Cl</b>, and samples were taken at definite time intervals as the cells multiplied; the DNA was extracted and centrifuged.</li><li>DNA extracted from the culture <b>one generation</b> after the transfer (after <b>20 minutes</b>; <i>E. coli</i> divides in 20 minutes) had a <b>hybrid or intermediate density</b>.</li><li>DNA extracted after <b>two generations (40 minutes)</b> had <b>equal amounts of hybrid DNA and light DNA</b>. This shows that DNA replicates <b>semi-conservatively</b>: each daughter DNA has one parental and one new strand.</li></ul>`},
  {ch: 7, ref: 'D V · Q8', lv: 'Easy', q: 'What is addiction? List four warning signals and four harmful effects of drug abuse.',
    p: [['Addiction: a psychological attachment to certain effects such as euphoria and a temporary feeling of well-being associated with drugs and alcohol', 1], ['Any four warning signs, ½ mark each', 2], ['Any four harmful effects, ½ mark each', 2]],
    m: `<ul><li><b>Addiction</b> is a psychological attachment to certain effects, such as euphoria and a temporary feeling of well-being, associated with drugs and alcohol. These drive people to take them even when they are not needed or even when their use becomes self-destructive.</li><li><b>Warning signs</b> of drug and alcohol abuse among youth (any four): drop in academic performance; unexplained absence from school or college; lack of interest in personal hygiene; withdrawal and isolation; depression and fatigue; aggressive and rebellious behaviour; deteriorating relationships with family and friends; loss of interest in hobbies; change in sleeping and eating habits; fluctuations in weight and appetite.</li><li><b>Harmful effects</b> (any four): reckless behaviour, vandalism and violence; excessive doses may lead to <b>coma and death</b> due to respiratory failure, heart failure or cerebral haemorrhage; intravenous drug users are prone to <b>AIDS and hepatitis B</b>; chronic use of alcohol damages the <b>nervous system and liver (cirrhosis)</b>; use during pregnancy adversely affects the foetus; a user may turn to stealing to support the habit, and becomes a cause of mental and financial distress to the family.</li></ul>`},
  {ch: 9, ref: 'D V · Q8', lv: 'Easy', q: 'Describe the process of separation of DNA fragments using gel electrophoresis.',
    p: [['The cutting of DNA by restriction endonucleases results in fragments of DNA, which are separated by gel electrophoresis', 1], ['DNA fragments are negatively charged, so they move towards the anode under an electric field through a medium/matrix; the commonly used matrix is agarose, a natural polymer extracted from sea weeds', 1], ['Fragments separate (resolve) according to their size by the sieving effect of the agarose gel; the smaller the fragment, the farther it moves', 1], ['Separated DNA fragments are visualised after staining with ethidium bromide followed by exposure to UV radiation, as bright orange-coloured bands', 1], ['The separated bands are cut out from the agarose gel and extracted from the gel piece (elution); these purified fragments are used in constructing recombinant DNA', 1]],
    m: `<ul><li>Cutting of DNA by <b>restriction endonucleases</b> results in fragments of DNA, which are separated by a technique known as <b>gel electrophoresis</b>.</li><li>Since DNA fragments are <b>negatively charged</b> molecules, they can be separated by forcing them to <b>move towards the anode</b> under an electric field through a medium (matrix). The most commonly used matrix is <b>agarose</b>, a natural polymer extracted from sea weeds.</li><li>The DNA fragments separate (resolve) according to their <b>size</b> through the sieving effect provided by the agarose gel; the <b>smaller the fragment size, the farther it moves</b>.</li><li>The separated DNA fragments can be visualised only after <b>staining with ethidium bromide</b> followed by exposure to <b>UV radiation</b>; they appear as bright orange-coloured bands.</li><li>The separated bands of DNA are cut out from the agarose gel and extracted from the gel piece: <b>elution</b>. The purified DNA fragments are used in constructing recombinant DNA by joining them with cloning vectors.</li></ul>`},
  {ch: 10, ref: 'D V · Q5', lv: 'Difficult', q: 'What is RNA interference? How does RNA interference help to develop resistance in the tobacco plant against nematode infection?', fig: 'fig-10-2.jpg', figT: 'NCERT Figure 10.2: Host plant-generated dsRNA triggers protection against nematode infestation: (a) roots of a typical control plant (b) transgenic plant 5 days after deliberate infection with nematode but protected through a novel mechanism',
    p: [['RNA interference (RNAi): a method of cellular defence in all eukaryotic organisms that involves silencing of a specific mRNA by a complementary dsRNA molecule, which binds to and prevents translation of the mRNA', 1], ['The nematode Meloidogyne incognita infects the roots of tobacco plants and causes a great reduction in yield', 1], ['Using Agrobacterium vectors, nematode-specific genes were introduced into the host plant', 1], ['The introduced DNA produced both sense and anti-sense RNA in the host cells; these two complementary RNAs formed a double-stranded RNA (dsRNA) that initiated RNAi', 1], ['The dsRNA silenced the specific mRNA of the nematode; the parasite could not survive in a transgenic host expressing the specific interfering RNA, so the plant got protected', 1]],
    m: `<ul><li><b>RNA interference (RNAi)</b> takes place in all eukaryotic organisms as a method of cellular defence. It involves <b>silencing of a specific mRNA</b> due to a complementary <b>dsRNA</b> molecule that binds to and prevents translation of the mRNA. The source of this complementary RNA could be an infection by viruses having RNA genomes or mobile genetic elements (transposons) that replicate via an RNA intermediate.</li><li>A nematode, <b><i>Meloidogyne incognita</i></b>, infects the roots of tobacco plants and causes a great reduction in yield.</li><li>Using <b><i>Agrobacterium</i> vectors</b>, nematode-specific genes were introduced into the host plant.</li><li>The introduction of DNA was such that it produced both <b>sense and anti-sense RNA</b> in the host cells. These two RNAs, being complementary to each other, formed a <b>double-stranded RNA (dsRNA)</b> that initiated RNAi and thus <b>silenced the specific mRNA of the nematode</b>.</li><li>The consequence was that the parasite <b>could not survive</b> in a transgenic host expressing specific interfering RNA; the transgenic plant therefore got itself protected from the parasite.</li></ul>`},
  {ch: 11, ref: 'D V · Q1', lv: 'Difficult', q: 'Explain the Verhulst–Pearl logistic growth with a diagram and write its mathematical expression.', fig: 'fig-11-3.jpg', figT: 'NCERT Figure 11.3: Population growth curve: a = exponential growth, b = logistic growth (K = carrying capacity)', figW: '75mm',
    p: [['No population in nature has unlimited resources, so there is competition between individuals for limited resources; eventually the "fittest" individual survives and reproduces', 1], ['In nature a given habitat has enough resources to support a maximum possible number, beyond which no further growth is possible: the carrying capacity (K) for that species in that habitat', 1], ['A population growing in a habitat with limited resources shows an initial lag phase, followed by phases of acceleration and deceleration, and finally an asymptote, when the population density reaches the carrying capacity', 1], ['A plot of N in relation to time (t) is a sigmoid curve (diagram)', 1], ['dN/dt = rN ((K − N)/K), where N = population density at time t, r = intrinsic rate of natural increase, K = carrying capacity', 1]],
    m: `<ul><li>No population of any species in nature has at its disposal unlimited resources to permit exponential growth. This leads to <b>competition between individuals for limited resources</b>; eventually the "fittest" individual survives and reproduces.</li><li>In nature, a given habitat has enough resources to support a maximum possible number, beyond which no further growth is possible. This limit is the <b>carrying capacity (K)</b> for that species in that habitat.</li><li>A population growing in a habitat with limited resources shows initially a <b>lag phase</b>, followed by phases of <b>acceleration and deceleration</b>, and finally an <b>asymptote</b>, when the population density reaches the carrying capacity. A plot of N in relation to time (t) results in a <b>sigmoid curve</b>. This type of population growth is called <b>Verhulst–Pearl logistic growth</b>, and is considered more realistic.</li><li><b>Equation:</b> <b>dN/dt = rN ((K − N)/K)</b>, where N = population density at time t, r = intrinsic rate of natural increase, K = carrying capacity.</li></ul>`}
];

/* ---------------------------------------------------------------- Part D: VI (any one) ---------------------------------------------------------------- */
const PED = `<svg width="330" height="200" viewBox="0 0 330 200" font-family="DejaVu Sans, Arial" font-size="10">
<g stroke="#111" stroke-width="1.4" fill="none">
<rect x="40" y="14" width="22" height="22" fill="#fff"/><circle cx="131" cy="25" r="11" fill="#fff"/><circle cx="131" cy="25" r="3.2" fill="#111"/>
<line x1="62" y1="25" x2="120" y2="25"/><line x1="91" y1="25" x2="91" y2="62"/><line x1="51" y1="62" x2="170" y2="62"/>
<line x1="51" y1="62" x2="51" y2="84"/><line x1="170" y1="62" x2="170" y2="84"/>
<rect x="40" y="84" width="22" height="22" fill="#111"/><circle cx="170" cy="95" r="11" fill="#fff"/><circle cx="170" cy="95" r="3.2" fill="#111"/>
<rect x="240" y="84" width="22" height="22" fill="#fff"/><line x1="181" y1="95" x2="240" y2="95"/><line x1="210" y1="95" x2="210" y2="146"/>
<rect x="199" y="146" width="22" height="22" fill="#111"/></g>
<g fill="#111"><text x="4" y="30">I</text><text x="4" y="100">II</text><text x="4" y="162">III</text>
<text x="38" y="50">X<tspan font-size="7" dy="-4">H</tspan><tspan dy="4">Y</tspan></text><text x="117" y="50">X<tspan font-size="7" dy="-4">H</tspan><tspan dy="4">X</tspan><tspan font-size="7" dy="-4">h</tspan></text>
<text x="38" y="120">X<tspan font-size="7" dy="-4">h</tspan><tspan dy="4">Y</tspan></text><text x="156" y="120">X<tspan font-size="7" dy="-4">H</tspan><tspan dy="4">X</tspan><tspan font-size="7" dy="-4">h</tspan></text>
<text x="238" y="120">X<tspan font-size="7" dy="-4">H</tspan><tspan dy="4">Y</tspan></text><text x="197" y="182">X<tspan font-size="7" dy="-4">h</tspan><tspan dy="4">Y</tspan></text>
<text x="68" y="99" font-size="9">haemophilic son</text><text x="250" y="160" font-size="9">■ affected male</text><text x="250" y="174" font-size="9">⊙ carrier female</text><text x="230" y="146" font-size="9">grandson</text></g></svg>`;
const VI = [
  {ch: 1, ref: 'D VI · Q1', lv: 'Easy', qfig: 'fig-1-8c-letters.jpg', qfigT: 'A mature embryo sac', q: `The picture of a mature angiosperm embryo sac is given below. Answer the questions that follow.<br>a) Which of the labelled cells/nuclei produce the zygote and the primary endosperm nucleus after fertilisation? ${sm(2)}<br>b) What is the ploidy of the antipodal cells (A) and of the primary endosperm nucleus? ${sm(2)}<br>c) Why does endosperm development precede embryo development? ${sm(1)}`,
    fig: 'fig-1-8c.jpg', figT: 'NCERT Figure 1.8 (c): A diagrammatic representation of the mature embryo sac', figW: '45mm',
    p: [['a) Zygote: the egg cell (D) fuses with one male gamete (syngamy)', 1], ['a) Primary endosperm nucleus: the two polar nuclei (B) in the central cell (C) fuse with the second male gamete (triple fusion)', 1], ['b) Antipodal cells: haploid (n)', 1], ['b) Primary endosperm nucleus: triploid (3n)', 1], ['c) The endosperm cells are filled with reserve food materials, which are used for the nutrition of the developing embryo', 1]],
    m: `<p>Labels: A – antipodals, B – polar nuclei, C – central cell, D – egg, E – synergids, F – filiform apparatus.</p><ul><li><b>a)</b> One male gamete fuses with the <b>egg cell (D)</b> (syngamy) and forms the diploid <b>zygote</b>. The other male gamete fuses with the <b>two polar nuclei (B)</b> located in the <b>central cell (C)</b> (triple fusion) and produces the triploid <b>primary endosperm nucleus (PEN)</b>.</li><li><b>b)</b> Antipodal cells: <b>haploid (n)</b>. Primary endosperm nucleus: <b>triploid (3n)</b>.</li><li><b>c)</b> Endosperm development precedes embryo development because the endosperm cells are filled with <b>reserve food materials</b> that are used for the <b>nutrition of the developing embryo</b>. (The PEC divides repeatedly to form a triploid endosperm tissue before the zygote divides.)</li></ul>`},
  {ch: 4, ref: 'D VI · Q3', lv: 'Average', q: `A cross between a normal couple resulted in a son who was haemophilic and a normal daughter. The daughter was married to a normal man. To their surprise, the grandson was also haemophilic.<br>a) Represent the cross in the form of a pedigree chart. Give the genotypes of the daughter and her husband. ${sm(3)}<br>b) Write the conclusion you draw about the inheritance pattern of this disease. ${sm(2)}`,
    svg: PED, svgT: 'Pedigree chart (X<sup>H</sup> = normal allele, X<sup>h</sup> = haemophilia allele)',
    p: [['a) Correct pedigree chart over three generations with the correct symbols (affected males shaded, carrier females marked)', 1.5], ['a) Genotypes: daughter is a carrier X<sup>H</sup>X<sup>h</sup>; her husband is normal X<sup>H</sup>Y (the mother in generation I is also a carrier, X<sup>H</sup>X<sup>h</sup>)', 1.5], ['b) Haemophilia is a sex-linked recessive disease: the gene is on the X chromosome and is transmitted from an unaffected carrier female to some of her male progeny (criss-cross inheritance)', 1], ['b) Females are rarely affected: a daughter is haemophilic only if the mother is at least a carrier and the father is haemophilic', 1]],
    m: `<ul><li><b>a)</b> The normal parents had a haemophilic son, so the mother must be a <b>carrier (X<sup>H</sup>X<sup>h</sup>)</b>; the father is normal (X<sup>H</sup>Y). The normal daughter received X<sup>h</sup> from her mother and is also a <b>carrier: X<sup>H</sup>X<sup>h</sup></b>. Her husband is <b>normal: X<sup>H</sup>Y</b>. Their son (the grandson) received X<sup>h</sup> from his carrier mother and is haemophilic (X<sup>h</sup>Y).</li><li><b>b)</b> Haemophilia is a <b>sex-linked recessive</b> disease. The gene is on the X chromosome, so the disease is transmitted from an <b>unaffected carrier female to some of her male progeny</b> (criss-cross inheritance) and males are affected far more often. A heterozygous female (carrier) may transmit it to her sons; the possibility of a female becoming haemophilic is extremely rare because the mother of such a female has to be at least a carrier and the father should be haemophilic (unviable in the later stage of life).</li></ul>`},
  {ch: 5, ref: 'D VI · Q3', lv: 'Average', q: `Regarding the Hershey and Chase experiment:<br>a) Mention the three steps involved. ${sm(3)}<br>b) Radioactive sulphur and radioactive phosphorus get incorporated into which parts of the viral particle? ${sm(2)}`,
    p: [['a) Infection: bacteriophages grown on radioactive <sup>32</sup>P or <sup>35</sup>S medium are allowed to infect E. coli', 1], ['a) Blending: as infection proceeds, the viral coats are removed from the bacteria by agitating them in a blender', 1], ['a) Centrifugation: virus particles are separated from the bacteria by spinning them in a centrifuge; bacteria infected with <sup>32</sup>P viruses were radioactive, those with <sup>35</sup>S viruses were not, so DNA is the genetic material', 1], ['b) Radioactive sulphur (<sup>35</sup>S) gets incorporated into the protein coat', 1], ['b) Radioactive phosphorus (<sup>32</sup>P) gets incorporated into the DNA', 1]],
    m: `<ul><li><b>a)</b> Hershey and Chase (1952) grew some viruses (bacteriophages) on a medium containing <b>radioactive phosphorus</b> and some on a medium containing <b>radioactive sulphur</b>. The three steps are:<ol><li><b>Infection:</b> the radioactive phages were allowed to attach to and infect <i>E. coli</i> bacteria.</li><li><b>Blending:</b> as the infection proceeded, the viral coats were removed from the bacteria by agitating them in a blender.</li><li><b>Centrifugation:</b> the virus particles were separated from the bacteria by spinning them in a centrifuge.</li></ol>Bacteria infected with viruses having radioactive DNA were radioactive, whereas those infected with viruses having radioactive proteins were not; the radioactivity of <sup>35</sup>S was in the supernatant. So DNA, not protein, enters the bacteria from the virus: <b>DNA is the genetic material</b>.</li><li><b>b)</b> Radioactive sulphur (<b><sup>35</sup>S</b>) is incorporated into the <b>protein coat</b> (proteins contain sulphur, DNA does not). Radioactive phosphorus (<b><sup>32</sup>P</b>) is incorporated into the <b>DNA</b> (DNA contains phosphorus, proteins do not).</li></ul>`}
];

/* ---------------------------------------------------------------- numbering and checks ---------------------------------------------------------------- */
const ALL = [...MCQ.map(q => ({...q, t: 'mcq', mk: 1})), ...FIB.map(q => ({...q, t: 'fib', mk: 1})), ...B.map(q => ({...q, t: 'B', mk: 2})), ...C.map(q => ({...q, t: 'C', mk: 3})),
  ...V.map(q => ({...q, t: 'V', mk: 5})), ...VI.map(q => ({...q, t: 'VI', mk: 5}))];
ALL.forEach((q, i) => { q.n = i + 1; if (q.p) { const s = q.p.reduce((a, p) => a + p[1], 0); if (Math.abs(s - q.mk) > 1e-9) throw new Error(`Q${q.n}: points ${s} ≠ ${q.mk}`); } });
if (ALL.length !== 44) throw new Error('expected 44 questions, got ' + ALL.length);
const kind = (t) => ({mcq: 1, fib: 1, B: 2, C: 3, V: 5, VI: 5})[t];
for (const ch in BP) {
  const got = [1, 2, 3, 5].map(m => ALL.filter(q => q.ch === +ch && kind(q.t) === m).length);
  const want = BP[ch].slice(2);
  if (got.join() !== want.join()) throw new Error(`Ch ${ch}: questions ${got} ≠ blueprint ${want}`);
}
if (!WORDS.includes(EXTRA) || FIB.some(f => f.a === EXTRA) || FIB.some(f => !WORDS.includes(f.a))) throw new Error('word box mismatch');
const setBy = (ch) => ALL.filter(q => q.ch === ch).reduce((a, q) => a + q.mk, 0);
for (const ch in BP) if (setBy(+ch) !== BP[ch][1]) throw new Error(`Ch ${ch}: marks set ${setBy(+ch)} ≠ blueprint ${BP[ch][1]}`);

/* ---------------------------------------------------------------- HTML ---------------------------------------------------------------- */
const css = `
@page{size:A4}
*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:10.7pt;line-height:1.3;color:#111;margin:0}
.hd{text-align:center;border-bottom:2px solid #111;padding-bottom:5px;margin-bottom:7px}
.hd .t0{font-size:9.6pt;letter-spacing:.5px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:15pt;letter-spacing:.5px;margin-top:2px}
.hd .t2{font-weight:700;font-size:12pt;margin-top:2px}
.hd .t3{font-size:9.8pt;margin-top:3px}
.meta{display:flex;justify-content:space-between;font-weight:700;font-size:10.8pt;margin:5px 0 3px}
.who{display:flex;gap:18px;font-size:10.3pt;margin:6px 0 8px}
.who span{flex:1;border-bottom:1px dotted #555;padding-bottom:2px}
.ins{font-size:9.8pt;border:1px solid #999;border-radius:4px;padding:4px 9px;margin-bottom:6px}
.ins ol{margin:2px 0 0 18px;padding:0}
.part{text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:11pt;margin:9px 0 1px;letter-spacing:1px;break-after:avoid}
.sec{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;margin:4px 0 3px;font-size:10.7pt;break-after:avoid}
.sec .mk{white-space:nowrap;margin-left:10px}
.q{display:flex;gap:6px;margin:3px 0;page-break-inside:avoid}
.q .n{width:24px;flex:none;font-weight:700}
.q .b{flex:1}
.sm{float:right;font-weight:700;margin-left:8px}
.op{display:grid;grid-template-columns:repeat(4,auto);justify-content:start;gap:1px 24px;margin:1px 0 0}
.op.w{grid-template-columns:repeat(2,minmax(0,82mm))}
.op.o1{grid-template-columns:1fr}
.wb{text-align:center;font-weight:700;margin:2px 0 4px}
.qf{text-align:center;margin:4px 0 2px}
.qf img{max-height:52mm}
.qf div{font-size:8.8pt;color:#333}
.end{text-align:center;margin-top:10px;font-size:10pt;letter-spacing:1px}
h2{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12.3pt;margin:13px 0 6px;border-bottom:1.5px solid #333;padding-bottom:3px;break-after:avoid}
table{border-collapse:collapse;width:100%;font-size:9.4pt;margin:4px 0}
th,td{border:1px solid #555;padding:3px 5px;text-align:center;vertical-align:middle}
th{background:#eee}
td.l,th.l{text-align:left}
.ka{margin:5px 0 9px;page-break-inside:avoid}
.ka .qq{font-weight:700}
.ka ul,.ka ol{margin:2px 0 0 18px;padding:0}
.ka li{margin:1px 0}
.ka p{margin:3px 0}
.sch{font-size:9.3pt;margin:3px 0 0;padding:3px 8px;border-left:3px solid #999;background:#f6f6f6}
.sch b{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.6pt}
.pts{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.4pt;font-weight:700;background:#eee;border:1px solid #999;border-radius:3px;padding:0 4px;margin-left:3px;white-space:nowrap}
.note{font-size:9.4pt;color:#333}
.fig{text-align:center;margin:4px 0}
.fig img{max-width:120mm;max-height:72mm}
.fig div{font-size:8.6pt;color:#333}
.ka .sm{display:none}
`;
const CHAP = 'Full syllabus · Chapters 1–13';
const header = (sub) => `<div class="hd"><div class="t0">2026-27 · II PUC · Tuesday, 22 December 2026</div><div class="t1">PREPARATORY EXAMINATION – I</div><div class="t2">BIOLOGY (36) · ${sub}</div><div class="t3">${CHAP}</div></div>
<div class="meta"><span>Time: 10:00 AM – 1:00 PM (3 hours)</span><span>No. of questions: 44</span><span>Max. Marks: 70</span></div>`;
const doc = (body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${css}${extra}</style></head><body>${body}</body></html>`;
const pts = (v) => String(v).replace('0.5', '½').replace('1.5', '1½');
const qline = (q) => `<div class="q"><span class="n">${q.n}.</span><div class="b">${q.q}${q.o ? `<div class="op${q.wide ? ' w' : ''}${q.one ? ' o1' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${o}</span>`).join('')}</div>` : ''}${q.qfig ? `<div class="qf"><img src="${img(q.qfig)}"><div>${q.qfigT}</div></div>` : ''}</div></div>`;
const sec = (t, mk) => `<div class="sec"><span>${t}</span><span class="mk">${mk}</span></div>`;
const part = (t) => `<div class="part">${t}</div>`;
const by = (t) => ALL.filter(q => q.t === t);

const paper = doc(`${header('Question Paper')}
<div class="who"><span>Name:</span><span style="flex:.6">Reg. No.:</span><span style="flex:.45">Section:</span><span style="flex:.55">Room No.:</span></div>
<div class="ins"><b>General Instructions:</b><ol>
<li>This question paper consists of four parts A, B, C and D. Part A consists of I and II, and Part D consists of V and VI.</li>
<li>All the parts are compulsory. Follow the internal choice given in Parts B, C and D.</li>
<li>The answers for Part A written in the first two pages of the answer booklet only are considered for evaluation.</li>
<li>Draw neat, labelled diagrams wherever necessary.</li></ol></div>
${part('PART – A')}
${sec('I. Select the correct alternative from the choices given below:', '15 × 1 = 15')}
${by('mcq').map(qline).join('\n')}
${sec('II. Fill in the blanks by choosing the appropriate word/words from those given below:', '5 × 1 = 5')}
<div class="wb">( ${WORDS.join(', &nbsp;')} )</div>
${by('fib').map(qline).join('\n')}
${part('PART – B')}
${sec('III. Answer any FIVE of the following questions in 3–5 sentences each, wherever applicable:', '5 × 2 = 10')}
${by('B').map(qline).join('\n')}
${part('PART – C')}
${sec('IV. Answer any FIVE of the following questions in 40–80 words each, wherever applicable:', '5 × 3 = 15')}
${by('C').map(qline).join('\n')}
${part('PART – D')}
${sec('V. Answer any FOUR of the following questions in about 200–250 words each, wherever applicable:', '4 × 5 = 20')}
${by('V').map(qline).join('\n')}
${sec('VI. Answer any ONE of the following questions in about 200–250 words each, wherever applicable:', '1 × 5 = 5')}
${by('VI').map(qline).join('\n')}
<div class="end">✦ ✦ ✦ &nbsp; ALL THE BEST &nbsp; ✦ ✦ ✦</div>`);

/* blueprint tables */
const TYPES = ['mcq', 'fib', 'B', 'C', 'V', 'VI'];
const cnt = (ch, t) => ALL.filter(q => q.ch === ch && q.t === t);
const cell = (ch, t, withQ) => { const a = cnt(ch, t); return `<td>${a.length || '–'}${withQ && a.length ? `<br><small>Q${a.map(q => q.n).join(', ')}</small>` : ''}</td>`; };
const chs = Object.keys(BP).map(Number);
const weight = (withQ) => `<table>
<tr><th class="l">Chapter</th><th>I · MCQ<br>1 mark</th><th>II · Fill in<br>1 mark</th><th>III<br>2 marks</th><th>IV<br>3 marks</th><th>V<br>5 marks</th><th>VI<br>5 marks</th><th>Qs</th><th>Marks set</th></tr>
${chs.map(ch => `<tr><td class="l"><b>${ch}.</b> ${CHN[ch]}</td>${TYPES.map(t => cell(ch, t, withQ)).join('')}<td>${ALL.filter(q => q.ch === ch).length}</td><td><b>${setBy(ch)}</b></td></tr>`).join('\n')}
<tr><th class="l">Questions set</th>${TYPES.map(t => `<th>${by(t).length}</th>`).join('')}<th>${ALL.length}</th><th>${chs.reduce((a, c) => a + setBy(c), 0)}</th></tr>
<tr><th class="l">To answer</th><th>all 15</th><th>all 5</th><th>any 5</th><th>any 5</th><th>any 4</th><th>any 1</th><th colspan="2">70 marks</th></tr>
</table>`;
const official = `<table>
<tr><th class="l">Chapter (2026-27 II PUC Blue Print, KSEAB)</th><th>Hours</th><th>Marks</th><th>1 mark</th><th>2 marks</th><th>3 marks</th><th>5 marks</th><th>Total Qs</th></tr>
${chs.map(ch => { const b = BP[ch]; return `<tr><td class="l">${ch}. ${CHN[ch]}</td><td>${b[0]}</td><td>${b[1]}</td>${b.slice(2).map(x => `<td>${x || '–'}</td>`).join('')}<td>${b.slice(2).reduce((a, x) => a + x, 0)}</td></tr>`; }).join('\n')}
<tr><th class="l">Total</th><th>${chs.reduce((a, c) => a + BP[c][0], 0)}</th><th>${chs.reduce((a, c) => a + BP[c][1], 0)}</th><th>20</th><th>7</th><th>7</th><th>10</th><th>44</th></tr>
</table>`;
const NOTE = `This preparatory examination follows the <b>KSEAB 2026-27 II PU Model Question Paper</b> layout (70 marks, 3 hours, 44 questions: Part A 15 MCQs and 5 fill-ups; Part B any 5 of 7 two-markers; Part C any 5 of 7 three-markers; Part D Section V any 4 of 7 and Section VI any 1 of 3 five-markers) and the chapter pattern of the official <b>2026-27 II PUC Blue Print</b> exactly: every chapter has the same number of 1, 2, 3 and 5-mark questions as in the blueprint, so the marks set per chapter equal the blueprint marks (105 with choice).`;

/* answer key */
const srcRows = []; const half = Math.ceil(ALL.length / 2);
for (let i = 0; i < half; i++) { const c = (q) => q ? `<td>${q.n}</td><td>${q.ch}</td><td class="l">${q.ref}</td><td>${q.lv}</td>` : '<td></td><td></td><td></td><td></td>'; srcRows.push(`<tr>${c(ALL[i])}${c(ALL[i + half])}</tr>`); }
const one = [...by('mcq'), ...by('fib')];
const ansCell = (q) => `<td>${q.o ? `${'abcd'[q.a]}) ${q.o[q.a]}` : q.a}</td>`;
const oneTable = [0, 5, 10, 15].map(s => `<tr>${one.slice(s, s + 5).map(q => `<th>Q${q.n}</th>`).join('')}</tr><tr>${one.slice(s, s + 5).map(ansCell).join('')}</tr>`).join('');
const longKey = (t, mk) => by(t).map(q => `<div class="ka"><span class="qq">${q.n}. ${q.q}</span>${q.m}${q.fig ? `<div class="fig"><img src="${img(q.fig)}"${q.figW ? ` style="width:${q.figW}"` : ''}><div>${q.figT}</div></div>` : ''}${q.svg ? `<div class="fig">${q.svg}<div>${q.svgT}</div></div>` : ''}
<div class="sch"><b>SCHEME OF VALUATION (${mk} marks):</b> ${q.p.map(p => `${p[0]} <span class="pts">${pts(p[1])}</span>`).join(' · ')}</div></div>`).join('\n');
const key = doc(`${header('Answer Key &amp; Scheme of Valuation')}
<h2>Blueprint of this paper</h2>
<p class="note">${NOTE}</p>
${weight(true)}
<h2>Source of each question in the Question Bank</h2>
<table><tr><th>Q</th><th>Ch</th><th>QB reference</th><th>Level</th><th>Q</th><th>Ch</th><th>QB reference</th><th>Level</th></tr>${srcRows.join('\n')}</table>
<p class="note">All 44 questions are from the <b>II PUC Biology Question Bank</b> (Department of School Education (Pre-University) and KSEAB); references are part · section · question number within the chapter. Apart from Q21 (the monocot embryo diagram, also asked in KSEAB Model Paper 1 for 3 marks), questions already used in the five KSEAB 2026-27 model papers were avoided. "${EXTRA}" in the word box is the extra word and is not an answer. Answers follow the current NCERT Class XII Biology text.</p>
<div><h2>Part A: Answer key (1 mark each)</h2>
<table>${oneTable}</table>
<p class="note">${one.map(q => `<b>Q${q.n}:</b> ${q.e}`).join(' ')}</p></div>
<h2>Part B · III: 2 marks each (any five)</h2>${longKey('B', 2)}
<h2>Part C · IV: 3 marks each (any five)</h2>${longKey('C', 3)}
<h2>Part D · V: 5 marks each (any four)</h2>${longKey('V', 5)}
<h2>Part D · VI: 5 marks each (any one)</h2>${longKey('VI', 5)}`);

const bp = doc(`${header('Blueprint')}
<p class="note">${NOTE} All questions are taken from the II PUC Biology Question Bank.</p>
<h2>Official 2026-27 II PUC Blue Print (KSEAB)</h2>
${official}
<h2>Chapter-wise number of questions in this paper</h2>
${weight(false)}
<h2>Question paper design</h2>
<table>
<tr><th>Part</th><th class="l">Type of question</th><th>Q. No.</th><th>Marks each</th><th>Questions set</th><th>To answer</th><th>Marks</th></tr>
<tr><td rowspan="2">A</td><td class="l">I. Multiple choice questions</td><td>1–15</td><td>1</td><td>15</td><td>all</td><td>15</td></tr>
<tr><td class="l">II. Fill in the blanks (choose from the words given)</td><td>16–20</td><td>1</td><td>5</td><td>all</td><td>5</td></tr>
<tr><td>B</td><td class="l">III. Short answer (3–5 sentences)</td><td>21–27</td><td>2</td><td>7</td><td>any 5</td><td>10</td></tr>
<tr><td>C</td><td class="l">IV. Short answer (40–80 words)</td><td>28–34</td><td>3</td><td>7</td><td>any 5</td><td>15</td></tr>
<tr><td rowspan="2">D</td><td class="l">V. Long answer (200–250 words)</td><td>35–41</td><td>5</td><td>7</td><td>any 4</td><td>20</td></tr>
<tr><td class="l">VI. Long answer: application, picture and pedigree based</td><td>42–44</td><td>5</td><td>3</td><td>any 1</td><td>5</td></tr>
<tr><th></th><th class="l">Total</th><th></th><th></th><th>44</th><th></th><th>70</th></tr>
</table>
<p class="note" style="margin-top:8px"><b>How to prepare:</b> the 5-mark questions come from Sexual Reproduction in Flowering Plants, Human Reproduction, Principles of Inheritance and Variation (two), Molecular Basis of Inheritance (two), Human Health and Disease, Biotechnology: Principles and Processes, Biotechnology and its Applications, and Organisms and Populations; practise the NCERT diagrams, crosses, pedigree charts and simple problems of these chapters. Every chapter also gives 1-mark questions, so revise the whole Question Bank for Part A. Section VI has application, picture and pedigree based questions.</p>`, 'h2{margin:9px 0 4px}table{font-size:8.9pt}th,td{padding:2px 4px}.note{font-size:9pt}');

(async () => {
  const {chromium} = require('playwright');
  const b = await chromium.launch();
  for (const [name, html, m] of [[BASE, paper, '10mm'], [BASE + '-answer-key', key, '11mm'], [BASE + '-blueprint', bp, '10mm']]) {
    const p = await b.newPage();
    await p.setContent(html, {waitUntil: 'load'});
    await p.pdf({path: path.join(OUT, name + '.pdf'), format: 'A4', printBackground: true, margin: {top: m, bottom: '11mm', left: '15mm', right: '15mm'},
      displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#555">II PUC Biology · Preparatory Examination – I · Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>'});
    await p.close();
    console.log('wrote', name + '.pdf');
  }
  await b.close();
  console.log('marks set by chapter:', chs.map(c => `Ch${c} ${setBy(c)}`).join(' · '));
})();
