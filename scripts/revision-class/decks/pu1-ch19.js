/* PU-I Biology Chapter 19 (Chemical Coordination and Integration), full-chapter revision class in ONE hour, before the
   Revision Test (Sat 16 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a
   rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 19 (2026-27 reprint). PYQs are the app's own NEET/KCET
   questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch19', n: 19, name: 'Chemical Coordination and Integration', part: 'Full chapter',
  title: 'Chemical Coordination and Integration · Full Chapter', sub: 'Hormones, the hypothalamus and pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, gonads, hormones of the heart, kidney and gut, and how hormones act, in one hour',
  date: '2027-01-16', dateLabel: 'Sat 16 Jan',
  desc: 'The whole of Chapter 19 in one hour: what a hormone is, the human endocrine glands, the hypothalamus and the pituitary, the pineal, thyroid, parathyroid and thymus, the adrenal gland and the pancreas, the testis and ovary, hormones of the heart, kidney and gastrointestinal tract, and the mechanism of hormone action, with NCERT figures, PYQs and question bank practice. The Revision Test follows.',
  t1: 'Chemical', t2: 'Coordination', big: 104, coverSub: 'Full Chapter', coverFig: 'fig-19-1',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 5 · Wed 20 Jan'
};
const PARTS = [
  { n: 1, title: 'Hormones & the Endocrine System', ic: '🧪' },
  { n: 2, title: 'Hypothalamus & Pituitary', ic: '🧠' },
  { n: 3, title: 'Pineal, Thyroid, Parathyroid & Thymus', ic: '🦋' },
  { n: 4, title: 'Adrenal Gland & Pancreas', ic: '⚡' },
  { n: 5, title: 'Gonads; Heart, Kidney & Gut Hormones', ic: '❤️' },
  { n: 6, title: 'Mechanism of Hormone Action', ic: '🔑' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 19, Chemical Coordination and Integration, in one hour, followed by the 30-minute revision test. Keep a notebook open for the recall rounds. Every gland today: where it is, what it secretes, what the hormone does, and what goes wrong.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Six parts of content, two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end. In the blueprint Chapter 19 carries one 1-mark and one 5-mark question.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Why chemical coordination', 'Ductless glands and the new definition of hormone', 'The organised endocrine bodies'], 'Part 1, about five minutes.'),
  { type: 'vs', title: 'Neural vs', hl: 'Chemical Coordination', part: 1, min: 1.25, a: 'Neural', b: 'Hormonal',
    rows: [['Speed', '<b>Fast</b>, point-to-point', 'Slower, through blood'], ['Duration', '<b>Short-lived</b>', 'Long-lasting, continuous regulation'], ['Reach', 'Only cells the nerve fibres <b>innervate</b>', 'Cells with the right <b>receptors</b>'], ['Together', 'Jointly coordinate and regulate', 'physiological functions']],
    note: 'NCERT opening: nerve fibres do not innervate all cells, and cellular functions need continuous regulation, so a special kind of coordination is provided by hormones. The neural and endocrine systems jointly coordinate the body.' },
  { type: 'pts', title: 'What Is a', hl: 'Hormone?', part: 1, min: 1.25,
    pts: [
      ['🚫', 'Endocrine glands <b>lack ducts</b>: <b>ductless glands</b>; secretions = <b>hormones</b>'],
      ['📜', 'Classical: made by endocrine glands, carried by <b>blood</b> to a <b>distant target</b>'],
      ['🆕', 'Now: <b>non-nutrient chemicals</b>, <b>intercellular messengers</b>, produced in <b>trace amounts</b>'],
      ['🦎', 'Invertebrates: few hormones; vertebrates: a <b>large number</b>']
    ],
    note: 'Question bank fill-in II.1 and MCQ I.26: non-nutrient chemicals which act as intercellular messengers and are produced in trace amounts are hormones. 5-mark V.22 starts with this definition. The new definition covers molecules beyond those secreted by organised glands.' },
  { type: 'fig', title: 'Human', hl: 'Endocrine System', part: 1, min: 1.5, fig: 'fig-19-1', cap: 'NCERT · FIG. 19.1 · LOCATION OF ENDOCRINE GLANDS',
    pts: [
      ['🧠', '<b>Pituitary, pineal</b>, hypothalamus in the brain'],
      ['🦋', '<b>Thyroid, parathyroid, thymus</b> in the neck and chest'],
      ['🫘', '<b>Adrenal, pancreas</b>, <b>gonads</b> (testis, ovary)'],
      ['➕', 'Also: <b>GI tract, liver, kidney, heart</b> produce hormones']
    ],
    note: 'Question bank 2-mark III.2: name four organised endocrine bodies. Pituitary, pineal, thyroid, adrenal, pancreas, parathyroid, thymus and gonads are the organised endocrine bodies. Point to each on the figure.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['Hypothalamus: releasing and inhibiting hormones', 'Pituitary: adenohypophysis and neurohypophysis', 'GH disorders, ADH and oxytocin'], 'Part 2, about eleven minutes.'),
  { type: 'pts', title: 'The', hl: 'Hypothalamus', part: 2, min: 1.25,
    pts: [
      ['📍', '<b>Basal part of diencephalon</b>, forebrain; regulates many body functions'],
      ['🧬', 'Groups of <b>neurosecretory cells</b> called <b>nuclei</b> make hormones'],
      ['🟢', '<b>Releasing hormones</b>: e.g. <b>GnRH</b> → pituitary releases gonadotrophins'],
      ['🔴', '<b>Inhibiting hormones</b>: e.g. <b>somatostatin</b> inhibits GH release']
    ],
    note: 'Question bank fill-ins II.2 (hypothalamus is the basal part of diencephalon) and II.3 (somatostatin inhibits GH release). MCQ I.3: the incorrect statement is "somatostatin stimulates the release of GH". MCQ I.4: GnRH acts on the anterior pituitary and stimulates LH and FSH. 2-mark III.3 and III.4.' },
  { type: 'fig', title: 'Hypothalamus', hl: 'and Pituitary', part: 2, min: 2, fig: 'fig-19-2', cap: 'NCERT · FIG. 19.2 · PITUITARY AND ITS RELATIONSHIP WITH HYPOTHALAMUS',
    pts: [
      ['🛣️', 'Hormones leave nerve endings → <b>portal circulation</b> → <b>anterior pituitary</b>'],
      ['⚡', '<b>Posterior pituitary</b>: under <b>direct neural regulation</b>'],
      ['🦴', 'Pituitary sits in the <b>sella tursica</b>, on a stalk'],
      ['🧩', '<b>Adenohypophysis</b> (pars distalis + intermedia) · <b>neurohypophysis</b> (pars nervosa)']
    ],
    note: 'Question bank 3-mark IV.1: the mode of action of hypothalamic hormones on the pituitary (also in today\'s test). 2-mark III.22: identify A, B, C, D on this very figure: hypothalamic neurons, portal circulation, posterior pituitary, anterior pituitary. Fill-in II.4: sella tursica. MCQ I.1 and I.2.' },
  { type: 'table', title: 'Hormones of the', hl: 'Adenohypophysis', part: 2, min: 2,
    head: ['Hormone', 'Action'],
    rows: [
      ['<b>GH</b>', 'Growth of the body'],
      ['<b>PRL</b> (prolactin)', 'Growth of <b>mammary glands</b>, milk formation'],
      ['<b>TSH</b>', 'Synthesis and secretion of <b>thyroid hormones</b>'],
      ['<b>ACTH</b>', '<b>Glucocorticoids</b> from adrenal cortex'],
      ['<b>LH, FSH</b>', 'Gonadotrophins: gonadal activity'],
      ['<b>MSH</b> (pars intermedia)', 'Melanocytes: <b>skin pigmentation</b>']
    ],
    tip: 'Pars distalis: GH, PRL, TSH, ACTH, LH, FSH · Pars intermedia: MSH only',
    note: 'Question bank 3-mark IV.3: six hormones of the adenohypophysis; 5-mark V.2: functions of its hormones (the 5-mark choice in today\'s test). 2-mark III.13: target of ACTH (adrenal cortex) and MSH (melanocytes). In humans the pars intermedia is almost merged with the pars distalis.' },
  { type: 'vs', title: 'LH and FSH:', hl: 'Gonadotrophins', part: 2, min: 1.25, a: 'Males', b: 'Females',
    rows: [['LH', 'Androgens from <b>testis</b>', 'Induces <b>ovulation</b>; maintains <b>corpus luteum</b>'], ['FSH', 'With androgens, regulates <b>spermatogenesis</b>', 'Growth of <b>ovarian follicles</b>']],
    note: 'Question bank 5-mark V.3: role of gonadotrophins in males and females. MCQ I.5: androgens from the testis are stimulated by LH. In females LH induces ovulation of fully mature (Graafian) follicles.' },
  { type: 'nums', title: 'GH', hl: 'Disorders', part: 2, min: 1.25,
    items: [['Excess', 'in children'], ['Gigantism', 'abnormal growth'], ['Low', 'in children'], ['Dwarfism', 'pituitary dwarfism'], ['Excess', 'in adults'], ['Acromegaly', 'disfigured face'], ['Hard', 'to diagnose early'], ['Premature', 'death if unchecked']],
    note: 'Question bank 3-mark IV.4: disorders of GH secretion. Fill-in II.5: excess GH in adults, especially middle age, results in acromegaly, a severe disfigurement especially of the face. It may go undetected for years until external features change.' },
  { type: 'pts', title: 'The', hl: 'Neurohypophysis', part: 2, min: 1.25,
    pts: [
      ['📦', '<b>Stores and releases</b> oxytocin and vasopressin; both <b>made in the hypothalamus</b>'],
      ['🤱', '<b>Oxytocin</b>: smooth muscle contraction: <b>uterus at child birth</b>, <b>milk ejection</b>'],
      ['💧', '<b>Vasopressin (ADH)</b>: water and electrolyte <b>resorption by distal tubules</b>'],
      ['🏜️', 'ADH impaired → <b>diabetes insipidus</b>: water loss, dehydration']
    ],
    note: 'Question bank 2-mark III.8 to III.12: hormones of the neurohypophysis, their functions, vasopressin as ADH, oxytocin at child birth, diabetes insipidus. Fill-in II.6: vasopressin. MCQ I.6 and I.7: the posterior pituitary stores and releases hypothalamic hormones; ADH is synthesised elsewhere.' },
  ...pyq({ part: 2, min: 0.75, ex: 'NEET 2025',
    q: 'Which of the following hormones released from the pituitary is actually synthesized in the hypothalamus?',
    o: ['Luteinizing hormone (LH)', 'Anti-diuretic hormone (ADH)', 'Follicle-stimulating hormone (FSH)', 'Adrenocorticotrophic hormone (ACTH)'], a: 1,
    x: 'Oxytocin and <b>vasopressin (ADH)</b> are made in the hypothalamus and transported axonally to the neurohypophysis.',
    note: '20 seconds. AIPMT 2015 re-exam asked the same idea.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Pineal: melatonin', 'Thyroid: T₄, T₃, TCT and its disorders', 'Parathyroid and thymus'], 'Part 3, about ten minutes.'),
  { type: 'pts', title: 'The', hl: 'Pineal Gland', part: 3, min: 1.25,
    pts: [
      ['📍', 'On the <b>dorsal side of forebrain</b>'],
      ['🌙', 'Secretes <b>melatonin</b>: regulates the <b>24-hour (diurnal) rhythm</b>'],
      ['😴', 'Sleep-wake cycle, body temperature'],
      ['➕', 'Also metabolism, pigmentation, menstrual cycle, defence capability']
    ],
    note: 'Question bank MCQ I.8 and I.25: diurnal rhythm is regulated by melatonin from the pineal. 3-mark IV.5: melatonin and the diurnal rhythm. 2-mark III.24: two regulations by melatonin. NEET 2019 Odisha: artificial light and reduced sleep disrupt the pineal.' },
  { type: 'fig', title: 'Thyroid and', hl: 'Parathyroid', part: 3, min: 1.5, fig: 'fig-19-3', cap: 'NCERT · FIG. 19.3 · THYROID (VENTRAL) AND PARATHYROID (DORSAL)',
    pts: [
      ['🦋', 'Two lobes on either side of the <b>trachea</b>, joined by the <b>isthmus</b>'],
      ['🫧', '<b>Follicles</b> + stromal tissue; follicular cells enclose a cavity'],
      ['🧪', 'Follicular cells: <b>T₄ (thyroxine)</b> and <b>T₃</b>; <b>iodine</b> essential'],
      ['🔴', '<b>Four parathyroids</b> on the back, one pair in each lobe']
    ],
    note: 'Question bank fill-in II.7: isthmus (also in today\'s test). 2-mark III.18 (hormones of follicular cells), III.20 (thyroid composed of), III.14 (why iodine is essential). 5-mark V.5: the thyroid gland.' },
  { type: 'pts', title: 'Thyroid Hormones:', hl: 'Functions', part: 3, min: 1.25,
    pts: [
      ['🔥', 'Regulate the <b>basal metabolic rate (BMR)</b>'],
      ['🩸', 'Support <b>RBC formation</b>'],
      ['🍞', 'Control metabolism of <b>carbohydrates, proteins and fats</b>; water and electrolyte balance'],
      ['🦴', '<b>Thyrocalcitonin (TCT)</b>, a protein hormone, regulates blood calcium']
    ],
    note: 'Question bank 2-mark III.19: four functions of thyroid hormones; III.23: TCT and its function. Fill-in II.8: BMR is regulated by hormones of the thyroid. 5-mark V.6. NEET 2023 asked which are not under thyroid control.' },
  { type: 'table', title: 'Thyroid', hl: 'Disorders', part: 3, min: 1.5,
    head: ['Condition', 'Cause and features'],
    rows: [
      ['<b>Goitre</b>', 'Iodine deficiency → hypothyroidism, <b>enlarged thyroid</b>'],
      ['<b>Cretinism</b>', 'Hypothyroidism in <b>pregnancy</b>: stunted growth, mental retardation, low IQ, deaf-mutism'],
      ['Adult women', 'Hypothyroidism: <b>irregular menstrual cycle</b>'],
      ['<b>Hyperthyroidism</b>', 'Cancer or <b>nodules</b> of thyroid: hormones abnormally high'],
      ['<b>Graves’ disease</b>', 'Exophthalmic goitre: <b>protruding eyeballs</b>, high BMR, weight loss']
    ],
    tip: 'Goitre = hypo (iodine) · Exophthalmic goitre = hyper',
    note: 'Question bank MCQ I.9 (cretinism, in today\'s test), I.10 (Graves’ = hypersecretion of thyroid), I.11. 2-mark III.15 to III.17 and III.21; III.16 goitre vs exophthalmic goitre is in today\'s test. 3-mark IV.6: hypothyroidism in a pregnant woman.' },
  { type: 'vs', title: 'Calcium', hl: 'Balance', part: 3, min: 1.25, a: 'PTH (parathyroid)', b: 'TCT (thyroid)',
    rows: [['Nature', '<b>Peptide</b> hormone', '<b>Protein</b> hormone'], ['Blood Ca²⁺', '<b>Increases</b>: hypercalcemic', 'Regulates (lowers) blood Ca²⁺'], ['How', '<b>Bone resorption</b>; Ca²⁺ reabsorption in <b>renal tubules</b>; absorption from <b>food</b>', 'Antagonistic to PTH'], ['Together', 'Secretion controlled by circulating <b>Ca²⁺</b>', 'With PTH: <b>calcium balance</b>']],
    note: 'Question bank 3-mark IV.7: PTH is hypercalcemic, substantiate (in today\'s test). MCQ I.18: parathyroid hormone regulates circulating calcium. 2-mark III.25: two hormones regulating blood calcium. KCET 2017: PTH and TCT. NEET 2022 listed effects that are not PTH effects.' },
  { type: 'pts', title: 'The', hl: 'Thymus', part: 3, min: 1,
    pts: [
      ['📍', 'Lobular, <b>between the lungs</b> behind the sternum, ventral to the aorta'],
      ['🛡️', 'Secretes peptide hormones: <b>thymosins</b>'],
      ['🧫', '<b>T-lymphocyte</b> differentiation (cell-mediated); <b>antibodies</b> (humoral)'],
      ['👴', '<b>Degenerates in old age</b> → weak immune response']
    ],
    note: 'Question bank 3-mark IV.8: thymus and immunity. 2-mark III.26: functions of thymosins. 5-mark V.8. The thymus plays a major role in the development of the immune system.' },
  ...pyq({ part: 3, min: 0.75, ex: 'NEET-II 2016',
    q: 'Graves\' disease is caused due to',
    o: ['Hyposecretion of adrenal gland', 'Hypersecretion of adrenal gland', 'Hyposecretion of thyroid gland', 'Hypersecretion of thyroid gland'], a: 3,
    x: 'Exophthalmic goitre (Graves’ disease) is a form of <b>hyperthyroidism</b>.',
    note: '20 seconds. Also question bank MCQ I.10.' }),
  ...recall({ round: 1, part: 3, min: 1.25,
    qs: ['Hypothalamic hormone that inhibits GH?', 'Bony cavity holding the pituitary?', 'Only hormone of pars intermedia?', 'Hormone for the diurnal rhythm?'],
    as: ['<b>Somatostatin</b>', '<b>Sella tursica</b>', '<b>MSH</b>', '<b>Melatonin</b> (pineal)'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Adrenal medulla: fight or flight', 'Adrenal cortex: three zones, two groups of corticoids', 'Pancreas: insulin vs glucagon, diabetes'], 'Part 4, about ten minutes.'),
  { type: 'fig', title: 'The', hl: 'Adrenal Gland', part: 4, min: 1.5, fig: 'fig-19-4', cap: 'NCERT · FIG. 19.4 · ADRENAL GLAND ABOVE KIDNEY, AND ITS TWO PARTS',
    pts: [
      ['🫘', 'One pair, <b>one above each kidney</b>'],
      ['🎯', 'Central <b>adrenal medulla</b>, outer <b>adrenal cortex</b>'],
      ['🧅', 'Cortex: <b>zona reticularis</b> (inner), <b>fasciculata</b> (middle), <b>glomerulosa</b> (outer)'],
      ['😩', 'Cortex underproduction → <b>Addison’s disease</b>']
    ],
    note: 'Question bank 5-mark V.9: write a note on the adrenal gland (the other 5-mark choice today; draw this figure). 3-mark IV.10: three layers of the adrenal cortex. 2-mark III.27: tissues of the adrenal gland. Addison’s disease: altered carbohydrate metabolism, acute weakness and fatigue.' },
  { type: 'pts', title: 'Adrenal Medulla:', hl: 'Fight or Flight', part: 4, min: 1.25,
    pts: [
      ['⚡', '<b>Adrenaline (epinephrine)</b> and <b>noradrenaline</b>: <b>catecholamines</b>'],
      ['🚨', 'Rapidly secreted in <b>stress and emergency</b>: emergency hormones'],
      ['🔆', 'Alertness, <b>pupillary dilation</b>, piloerection, sweating'],
      ['💓', '↑ heart beat, strength of contraction, respiration; breakdown of <b>glycogen, lipids, proteins</b>']
    ],
    note: 'Question bank 5-mark V.10: catecholamines are fight or flight hormones. 3-mark IV.9: when emergency hormones are secreted. MCQ I.12: false statement is "decrease heart beat and respiration". NEET 2025: pupillary constriction is wrong; it is hyperglycemic, causes piloerection. KCET 2018 asked the same.' },
  { type: 'vs', title: 'Adrenal Cortex:', hl: 'Corticoids', part: 4, min: 1.5, a: 'Glucocorticoids', b: 'Mineralocorticoids',
    rows: [['Main', '<b>Cortisol</b>', '<b>Aldosterone</b>'], ['Metabolism', 'Gluconeogenesis, lipolysis, proteolysis; ↓ glucose uptake', 'Na⁺ and water <b>reabsorption</b>; K⁺ and phosphate <b>excretion</b> (renal tubules)'], ['Other', 'Heart and kidney function; <b>anti-inflammatory</b>, suppress immunity; ↑ RBC', 'Electrolytes, fluid volume, osmotic pressure, <b>blood pressure</b>'], ['Also', 'Small amounts of <b>androgenic steroids</b>: axial, pubic, facial hair at puberty', 'Cortex underproduction → <b>Addison’s disease</b>']],
    note: 'Question bank MCQ I.13: main glucocorticoid is cortisol. Fill-in II.9: aldosterone. 2-mark III.29 to III.32 and III.37. 3-mark IV.11 and IV.12. MCQ I.15: glucocorticoids stimulate gluconeogenesis. MCQ I.21: aldosterone is not involved in sugar metabolism.' },
  { type: 'vs', title: 'Pancreas:', hl: 'Glucagon vs Insulin', part: 4, min: 1.5, a: 'Glucagon (α-cells)', b: 'Insulin (β-cells)',
    rows: [['Acts on', '<b>Liver</b> (hepatocytes)', '<b>Hepatocytes and adipocytes</b>'], ['Action', '<b>Glycogenolysis</b>, gluconeogenesis; ↓ glucose uptake', '↑ glucose uptake; <b>glycogenesis</b>'], ['Blood sugar', '<b>Hyperglycemic</b>', '<b>Hypoglycemic</b>'], ['Nature', 'Peptide', 'Peptide']],
    tip: 'Prolonged hyperglycemia → <b>diabetes mellitus</b>: glucose in urine, <b>ketone bodies</b>; insulin therapy',
    note: 'Pancreas is a composite gland, exocrine and endocrine; 1 to 2 million Islets of Langerhans, only 1 to 2 per cent of pancreatic tissue. Diabetes mellitus: question bank 3-mark IV.13 and MCQ I.14 (glucose in urine); contrast with diabetes insipidus (ADH). 3-mark IV.16 and IV.17: hormone deficiency behind diabetes mellitus (insulin), diabetes insipidus (ADH), cretinism (thyroid). Question bank 2-mark III.34 to III.36; 5-mark V.12 to V.15 (insulin and glucagon antagonistic). MCQ I.20 (insulin), I.22 (decreases blood glucose by forming glycogen), I.23 (insulin and glucagon antagonistic).' },
  ...pyq({ part: 4, min: 0.75, ex: 'NEET 2020',
    q: 'Select the CORRECT statement.',
    o: ['Glucagon is associated with hypoglycaemia.', 'Insulin acts on pancreatic cells and adipocytes.', 'Insulin is associated with hyperglycemia.', 'Glucocorticoids stimulate gluconeogenesis.'], a: 3,
    x: 'Glucagon is hyperglycemic; insulin acts on <b>hepatocytes</b> and adipocytes and is hypoglycemic; <b>glucocorticoids stimulate gluconeogenesis</b>.',
    note: '20 seconds. Question bank MCQ I.15 is the same question.' }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Testis: Leydig cells and androgens', 'Ovary: estrogen and progesterone', 'Hormones of heart, kidney and gut'], 'Part 5, about seven minutes.'),
  { type: 'pts', title: 'Testis:', hl: 'Androgens', part: 5, min: 1.25,
    pts: [
      ['📍', 'In the <b>scrotal sac</b>; primary sex organ and endocrine gland'],
      ['🧫', '<b>Leydig (interstitial) cells</b> → <b>androgens</b>, mainly <b>testosterone</b>'],
      ['🧔', 'Accessory sex organs; muscular growth, facial and axillary hair, aggressiveness, low voice'],
      ['🧬', '<b>Spermatogenesis</b>, libido, <b>anabolic</b> effects on protein and carbohydrate metabolism']
    ],
    note: 'Question bank 5-mark V.16 to V.18: testis, Leydig cells, androgens. KCET 2019: muscular growth, facial hair, low pitch → testosterone. Accessory organs: epididymis, vas deferens, seminal vesicles, prostate, urethra.' },
  { type: 'pts', title: 'Ovary:', hl: 'Estrogen & Progesterone', part: 5, min: 1.25,
    pts: [
      ['🥚', 'One ovum per menstrual cycle; <b>steroid</b> hormones'],
      ['🌸', '<b>Estrogen</b> from <b>growing follicles</b>: female secondary sex organs and characters, high voice, mammary glands'],
      ['🟡', 'After ovulation: <b>corpus luteum</b> → mainly <b>progesterone</b>'],
      ['🤰', 'Progesterone <b>supports pregnancy</b>; <b>alveoli</b> and milk secretion']
    ],
    note: 'Question bank MCQ I.19: corpus luteum is a temporary endocrine gland (in today\'s test). 3-mark IV.14: actions of estrogen. 2-mark III.38, III.39. 5-mark V.19, V.20. KCET 2020: follicles, mammary glands, high voice → estrogens.' },
  { type: 'table', title: 'Hormones of Heart,', hl: 'Kidney & Gut', part: 5, min: 1.5,
    head: ['Source', 'Hormone → action'],
    rows: [
      ['Atrial wall', '<b>ANF</b>: dilates vessels, <b>decreases BP</b>'],
      ['Kidney (JG cells)', '<b>Erythropoietin</b>: RBC formation'],
      ['GI tract', '<b>Gastrin</b>: gastric glands → HCl, pepsinogen'],
      ['GI tract', '<b>Secretin</b>: exocrine pancreas → water, HCO₃⁻'],
      ['GI tract', '<b>CCK</b>: pancreatic enzymes + <b>bile</b>'],
      ['GI tract', '<b>GIP</b>: inhibits gastric secretion, motility']
    ],
    tip: 'Non-endocrine tissues also secrete <b>growth factors</b>: growth, repair, regeneration',
    note: 'Question bank 3-mark IV.15: ANF. Fill-in II.10: JG cells produce erythropoietin. 2-mark III.40 to III.42. 5-mark V.21: GI hormones. MCQ I.29: growth factors. NEET 2025 and NEET 2023 match-the-following on these.' },
  ...pyq({ part: 5, min: 0.75, ex: 'NEET 2021',
    q: 'Erythropoietin hormone which stimulates R.B.C. formation is produced by:',
    o: ['The cells of rostral adenohypophysis', 'The cells of bone marrow', 'Juxtaglomerular cells of the kidney', 'Alpha cells of pancreas'], a: 2,
    x: 'The <b>juxtaglomerular cells of the kidney</b> produce erythropoietin.',
    note: '20 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Receptors and the hormone-receptor complex', 'Four chemical groups', 'Protein hormones vs steroid hormones'], 'Part 6, about seven minutes.'),
  { type: 'pts', title: 'Hormone', hl: 'Receptors', part: 6, min: 1.25,
    pts: [
      ['🎯', 'Specific proteins in <b>target tissues only</b>'],
      ['🧱', '<b>Membrane-bound</b> receptors on the cell membrane'],
      ['🧬', '<b>Intracellular</b> receptors, mostly <b>nuclear</b>'],
      ['🔐', 'Each receptor fits <b>one hormone</b>: <b>hormone-receptor complex</b> → biochemical changes']
    ],
    note: 'Question bank 5-mark V.22 to V.24 and the mechanism questions. MCQ I.30: the incorrect statement is that membrane-bound receptor hormones enter the target cell (in today\'s test).' },
  { type: 'layers', title: 'Hormones by', hl: 'Chemical Nature', part: 6, min: 1.25,
    items: [
      ['Peptide, protein', '<b>Insulin, glucagon</b>, pituitary and hypothalamic hormones'],
      ['Steroids', '<b>Cortisol, testosterone, estradiol, progesterone</b>'],
      ['Iodothyronines', '<b>Thyroid hormones</b>'],
      ['Amino-acid derivatives', '<b>Epinephrine</b>']
    ],
    note: 'Question bank MCQ I.27: epinephrine is amino-acid derived (also NEET 2018). MCQ I.28: pituitary hormones are peptide, polypeptide, protein. NEET 2024: glucagon is not a steroid hormone.' },
  { type: 'fig', title: 'Protein', hl: 'Hormone Action', part: 6, min: 1.5, fig: 'fig-19-5a', cap: 'NCERT · FIG. 19.5 (a) · MECHANISM OF PROTEIN HORMONE ACTION',
    pts: [
      ['🚪', 'Binds <b>membrane-bound receptor</b>; does <b>not enter</b> the cell'],
      ['📨', 'Generates <b>second messengers</b>: <b>cAMP</b>, IP₃, Ca²⁺'],
      ['⚙️', 'Second messenger regulates <b>cellular metabolism</b>'],
      ['🌱', 'e.g. <b>FSH</b> → ovarian growth']
    ],
    note: 'Question bank 5-mark V.23, V.25 and V.27: mechanism of protein hormone action, diagram, schematic of FSH action. Draw: hormone, receptor, response 1, second messenger, biochemical responses, physiological responses.' },
  { type: 'fig', title: 'Steroid', hl: 'Hormone Action', part: 6, min: 1.5, fig: 'fig-19-5b', cap: 'NCERT · FIG. 19.5 (b) · MECHANISM OF STEROID HORMONE ACTION',
    pts: [
      ['🧈', '<b>Steroids</b> and <b>iodothyronines</b> act this way'],
      ['🧬', '<b>Intracellular (nuclear) receptor</b>: hormone-receptor complex'],
      ['📜', 'Acts on the <b>genome</b>: <b>gene expression</b> → mRNA → proteins'],
      ['🌸', 'e.g. <b>estrogen</b> → tissue growth and differentiation']
    ],
    note: 'Question bank 5-mark V.24, V.26, V.28: steroid hormone action, its diagram, schematic of estrogen action. Steroids and iodothyronines act this way. NEET 2019: a steroid hormone acts by binding to DNA and forming a gene-hormone complex.' },
  ...pyq({ part: 6, min: 0.75, ex: 'NEET 2018',
    q: 'Which of the following is an amino acid derived hormone?',
    o: ['Estradiol', 'Ecdysone', 'Epinephrine', 'Estriol'], a: 2,
    x: '<b>Epinephrine</b> is an amino-acid derivative; estradiol and estriol are steroids.',
    note: '20 seconds.' }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Main mineralocorticoid?', 'Cells of the islets that secrete insulin?', 'Hormone of the atrial wall?', 'Second messengers of protein hormones?'],
    as: ['<b>Aldosterone</b>', '<b>β-cells</b>', '<b>ANF</b> (decreases BP)', '<b>cAMP, IP₃, Ca²⁺</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Ductless glands secrete?', 'Gland in the sella tursica?', 'Excess GH in adults?', 'Thin flap joining thyroid lobes?', 'Hormone that raises blood Ca²⁺?',
      'Hormones of thymus?', 'Emergency hormones?', 'Disease of cortex underproduction?', 'Temporary endocrine gland?', 'Kidney hormone for RBC?'],
    as: ['Hormones', 'Pituitary', 'Acromegaly', 'Isthmus', 'PTH', 'Thymosins', 'Adrenaline, noradrenaline', 'Addison’s disease', 'Corpus luteum', 'Erythropoietin'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'Excess secretion of growth hormone in adults results in ____.'],
      [2, 'Vasopressin is called the anti-diuretic hormone. Justify.'],
      [2, 'Differentiate between goitre and exophthalmic goitre.'],
      [3, 'Enumerate the mode of action of hypothalamic hormones on the pituitary.'],
      [3, 'Parathyroid hormone is hypercalcemic. Substantiate.'],
      [5, 'Enumerate the functions of the hormones of the adenohypophysis.'],
      [5, 'Write a note on the adrenal gland.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 19 carries one 1-mark and one 5-mark question (6 marks).' },
  { type: 'summary', title: 'Chapter 19 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Hormones: <b>non-nutrient</b> intercellular messengers in <b>trace amounts</b>; ductless glands',
      'Hypothalamus: <b>releasing</b> (GnRH) and <b>inhibiting</b> (somatostatin) hormones; portal circulation',
      'Anterior pituitary: <b>GH, PRL, TSH, ACTH, LH, FSH</b>; MSH; posterior: <b>oxytocin, ADH</b>',
      'Pineal: <b>melatonin</b>; thyroid: <b>T₄, T₃, TCT</b>; goitre, cretinism, Graves’',
      'Parathyroid: <b>PTH</b> raises Ca²⁺; thymus: <b>thymosins</b>, T-cells',
      'Adrenal: medulla <b>catecholamines</b>; cortex <b>cortisol, aldosterone</b>; Addison’s',
      'Pancreas: <b>glucagon</b> ↑ sugar, <b>insulin</b> ↓ sugar; gonads; ANF, erythropoietin, GI hormones',
      'Membrane receptor → <b>second messenger</b>; nuclear receptor → <b>gene expression</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test (30 minutes, 20 marks) today, Saturday 16 January. Notes, MCQs, PYQs and the question bank for Chapter 19 are in the BAIO app. Next class, Wednesday 20 January: Chapter 5, Morphology of Flowering Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
