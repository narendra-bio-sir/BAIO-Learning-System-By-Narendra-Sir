/* PU-I Chapter 19 — Chemical Coordination and Integration: topics and Study Mode text (English).
   Source: Narendra Sir's BAIO notes + NCERT Class 11 Ch 19 (reprint 2026-27, sections 19.1-19.4).
   Used for the class presentation decks (slides.js); the other chapter tabs come later. */
const NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>', CA = 'Ca<sup>2+</sup>';
const topics = [
  {id:'endo', name:'Endocrine Glands & Hormones'},
  {id:'hypo', name:'Hypothalamus & Pituitary'},
  {id:'thyroid', name:'Pineal, Thyroid & Parathyroid'},
  {id:'adrenal', name:'Thymus & Adrenal Gland'},
  {id:'pancreas', name:'Pancreas: Insulin & Glucagon'},
  {id:'gonads', name:'Testis & Ovary'},
  {id:'nonendo', name:'Hormones of Heart, Kidney & GI Tract'},
  {id:'mechanism', name:'Mechanism of Hormone Action'}
];

const study = {
  'endo': {
    recap: [
      'The neural system gives <b>point-to-point, rapid</b> coordination, but it is <b>short-lived</b>',
      'Endocrine glands are <b>ductless</b>; their secretions are called <b>hormones</b>',
      'Hormones are <b>non-nutrient chemicals</b> that act as <b>intercellular messengers</b> and are made in <b>trace amounts</b>',
      'Organised endocrine glands: <b>pituitary, pineal, thyroid, adrenal, pancreas, parathyroid, thymus and gonads</b>',
      'The <b>GI tract, liver, kidney and heart</b> also produce hormones'
    ],
    sections: [
      {h:'Why Chemical Coordination?', body:'The neural system provides a <b>point-to-point rapid coordination</b> among organs. This neural coordination is <b>fast but short-lived</b>. The nerve fibres do not reach all the cells of the body, yet cellular functions must be <b>regulated continuously</b>. This special kind of coordination and integration is carried out by <b>hormones</b>. So the <b>neural system and the endocrine system jointly</b> coordinate and regulate the physiological functions of the body.'},
      {h:'Endocrine Glands and Hormones', body:'Endocrine glands <b>lack ducts</b>, so they are called <b>ductless glands</b>. Their secretions are called <b>hormones</b>. The classical definition says a hormone is a chemical made by an endocrine gland, released into the <b>blood</b> and carried to a <b>distant target organ</b>. The current definition is: hormones are <b>non-nutrient chemicals</b> which act as <b>intercellular messengers</b> and are produced in <b>trace amounts</b>.'},
      {h:'Hormones in Animals', body:'The new definition covers many new molecules in addition to the hormones of the organised endocrine glands. <b>Invertebrates</b> have very <b>simple endocrine systems</b> with only a few hormones. In <b>vertebrates</b>, a <b>large number of chemicals</b> act as hormones and provide coordination.'},
      {h:'The Human Endocrine System', body:'The endocrine glands and the hormone-producing <b>diffused tissues and cells</b> in different parts of the body make up the <b>endocrine system</b>. The <b>pituitary, pineal, thyroid, adrenal, pancreas, parathyroid, thymus and gonads</b> (testis in males, ovary in females) are the organised endocrine bodies (NCERT Fig. 19.1). In addition, the <b>gastrointestinal tract, liver, kidney and heart</b> also produce hormones.'}
    ],
    table: {title:'Neural vs Hormonal Coordination', headers:['Feature','Neural coordination','Hormonal coordination'], rows:[
      ['Messenger','Nerve impulse','Hormone (a chemical)'],
      ['Carried by','Nerve fibres','Blood'],
      ['Speed','Very fast','Slower'],
      ['Effect','Short-lived','Long-lasting'],
      ['Reach','Only cells that nerves reach','All cells with the right receptors'],
      ['Example','Pulling the hand away from heat','Growth, metabolism, reproduction']
    ]},
    keyList: {title:'Remember: Hormones', items:[
      'Endocrine glands are ductless; hormones travel in the blood',
      'Hormones: non-nutrient intercellular messengers made in trace amounts',
      'Glands: pituitary, pineal, thyroid, parathyroid, adrenal, pancreas, thymus, gonads',
      'GI tract, liver, kidney and heart also make hormones'
    ]}
  },
  'hypo': {
    recap: [
      '<b>Hypothalamus</b>: the basal part of the <b>diencephalon</b> (forebrain); its <b>neurosecretory cells (nuclei)</b> make hormones',
      'Two kinds of hypothalamic hormones: <b>releasing</b> (e.g., <b>GnRH</b>) and <b>inhibiting</b> (e.g., <b>somatostatin</b>)',
      'They reach the <b>anterior pituitary</b> through a <b>portal circulatory system</b>; the posterior pituitary is under <b>direct neural</b> control',
      '<b>Pituitary</b> sits in the <b>sella tursica</b>: <b>adenohypophysis</b> (pars distalis + pars intermedia) and <b>neurohypophysis</b> (pars nervosa)',
      'Pars distalis: <b>GH, PRL, TSH, ACTH, LH, FSH</b>; pars intermedia: <b>MSH</b>; neurohypophysis releases <b>oxytocin and vasopressin</b>'
    ],
    sections: [
      {h:'The Hypothalamus', body:'The <b>hypothalamus</b> is the <b>basal part of the diencephalon</b> of the forebrain, and it regulates a wide range of body functions. It contains several groups of <b>neurosecretory cells</b> called <b>nuclei</b>, which produce hormones. These hormones <b>regulate the synthesis and secretion of pituitary hormones</b>.'},
      {h:'Releasing and Inhibiting Hormones', body:'The hypothalamic hormones are of two types. <b>Releasing hormones</b> stimulate the secretion of pituitary hormones, and <b>inhibiting hormones</b> inhibit it. For example, <b>gonadotrophin releasing hormone (GnRH)</b> stimulates the pituitary to make and release gonadotrophins, while <b>somatostatin</b> inhibits the release of growth hormone. These hormones pass along the <b>axons</b> of hypothalamic neurons and reach the pituitary through a <b>portal circulatory system</b>. They regulate the <b>anterior pituitary</b>; the <b>posterior pituitary</b> is under the <b>direct neural regulation</b> of the hypothalamus (NCERT Fig. 19.2).'},
      {h:'Parts of the Pituitary', body:'The <b>pituitary gland</b> lies in a bony cavity called the <b>sella tursica</b> and is attached to the hypothalamus by a <b>stalk</b>. It has two parts: the <b>adenohypophysis</b> and the <b>neurohypophysis</b>. The adenohypophysis has the <b>pars distalis</b> (anterior pituitary), which makes <b>GH, PRL, TSH, ACTH, LH and FSH</b>, and the <b>pars intermedia</b>, which makes only <b>MSH</b>. The <b>neurohypophysis</b> (pars nervosa or posterior pituitary) <b>stores and releases oxytocin and vasopressin</b>, which are actually made in the <b>hypothalamus</b> and carried down the axons.'},
      {h:'Disorders of Pituitary Hormones', body:'<b>Over-secretion of GH</b> causes abnormal body growth called <b>gigantism</b>, and <b>low GH</b> causes stunted growth called <b>pituitary dwarfism</b>. Excess GH in adults, especially in middle age, causes severe disfigurement of the face called <b>acromegaly</b>. When the synthesis or release of <b>ADH</b> is impaired, the kidney cannot conserve water, which leads to water loss and dehydration. This condition is called <b>diabetes insipidus</b>.'}
    ],
    table: {title:'Pituitary Hormones and Their Functions', headers:['Hormone','Part','Main function'], rows:[
      ['GH','Pars distalis','Body growth'],
      ['Prolactin (PRL)','Pars distalis','Growth of mammary glands, milk formation'],
      ['TSH','Pars distalis','Release of thyroid hormones'],
      ['ACTH','Pars distalis','Glucocorticoids from the adrenal cortex'],
      ['LH','Pars distalis','Androgens (male); ovulation and corpus luteum (female)'],
      ['FSH','Pars distalis','Spermatogenesis (male); growth of ovarian follicles (female)'],
      ['MSH','Pars intermedia','Skin pigmentation (melanocytes)'],
      ['Oxytocin','Pars nervosa','Uterine contraction at childbirth, milk ejection'],
      ['Vasopressin (ADH)','Pars nervosa','Water reabsorption in distal tubules']
    ]},
    keyList: {title:'Remember: Hypothalamus and Pituitary', items:[
      'Hypothalamus: releasing (GnRH) and inhibiting (somatostatin) hormones',
      'Anterior pituitary: GH, PRL, TSH, ACTH, LH, FSH; pars intermedia: MSH',
      'Posterior pituitary releases oxytocin and ADH made in the hypothalamus',
      'GH: gigantism, dwarfism, acromegaly; low ADH: diabetes insipidus'
    ]}
  },
  'thyroid': {
    recap: [
      '<b>Pineal</b> (dorsal side of the forebrain) secretes <b>melatonin</b>, which regulates the <b>24-hour (diurnal) rhythm</b>',
      '<b>Thyroid</b>: two lobes on either side of the <b>trachea</b>, joined by the <b>isthmus</b>; made of <b>follicles</b> and stromal tissue',
      'Follicular cells make <b>thyroxine (T4)</b> and <b>triiodothyronine (T3)</b>; <b>iodine</b> is essential',
      'Low iodine: <b>hypothyroidism</b> and <b>goitre</b>; too much hormone: <b>hyperthyroidism</b> (exophthalmic goitre)',
      'Four <b>parathyroids</b> on the back of the thyroid secrete <b>PTH</b>, a <b>hypercalcemic</b> hormone'
    ],
    sections: [
      {h:'The Pineal Gland', body:'The <b>pineal gland</b> lies on the <b>dorsal side of the forebrain</b> and secretes <b>melatonin</b>. Melatonin regulates the <b>24-hour (diurnal) rhythm</b> of the body, for example the normal rhythms of the <b>sleep-wake cycle</b> and <b>body temperature</b>. It also influences <b>metabolism, pigmentation, the menstrual cycle</b> and our <b>defence capability</b>.'},
      {h:'The Thyroid Gland', body:'The <b>thyroid gland</b> has <b>two lobes</b> on either side of the <b>trachea</b>, joined by a thin flap of connective tissue called the <b>isthmus</b> (NCERT Fig. 19.3). It is made of <b>follicles</b> and <b>stromal tissue</b>. Each follicle has <b>follicular cells</b> around a cavity. These cells make two hormones: <b>tetraiodothyronine or thyroxine (T4)</b> and <b>triiodothyronine (T3)</b>. <b>Iodine</b> is essential for the normal rate of thyroid hormone synthesis.'},
      {h:'Thyroid Disorders', body:'<b>Iodine deficiency</b> in the diet causes <b>hypothyroidism</b> and enlargement of the thyroid called <b>goitre</b>. Hypothyroidism during <b>pregnancy</b> harms the growing baby, causing <b>stunted growth (cretinism)</b>, mental retardation, low IQ, abnormal skin and <b>deaf-mutism</b>. In adult women it may make the <b>menstrual cycle irregular</b>. Cancer or nodules of the thyroid raise hormone levels abnormally, causing <b>hyperthyroidism</b>. <b>Exophthalmic goitre (Graves&rsquo; disease)</b> is a form of hyperthyroidism with an enlarged thyroid, <b>protruding eyeballs</b>, a higher BMR and weight loss.'},
      {h:'Functions of Thyroid Hormones', body:'Thyroid hormones regulate the <b>basal metabolic rate (BMR)</b>. They support <b>red blood cell formation</b> and control the <b>metabolism of carbohydrates, proteins and fats</b>. They also influence the <b>water and electrolyte balance</b>. The thyroid also secretes a protein hormone called <b>thyrocalcitonin (TCT)</b>, which <b>regulates blood calcium</b> by lowering it.'},
      {h:'The Parathyroid Gland', body:'Humans have <b>four parathyroid glands</b> on the <b>back side of the thyroid</b>, one pair in each lobe. They secrete a peptide hormone, the <b>parathyroid hormone (PTH)</b>, whose secretion is regulated by the <b>level of calcium ions</b> in the blood. PTH <b>raises blood ' + CA + '</b>: it stimulates <b>bone resorption</b> (demineralisation), <b>reabsorption of ' + CA + ' by the renal tubules</b> and <b>absorption of ' + CA + ' from digested food</b>. So PTH is a <b>hypercalcemic hormone</b>. Along with TCT, it keeps the body&rsquo;s calcium in balance.'}
    ],
    table: {title:'Pineal, Thyroid and Parathyroid at a Glance', headers:['Hormone / condition','Source','Effect'], rows:[
      ['Melatonin','Pineal gland','Diurnal rhythm: sleep-wake cycle, body temperature'],
      ['T4 and T3','Thyroid follicles','BMR, RBC formation, metabolism, water balance'],
      ['Thyrocalcitonin (TCT)','Thyroid','Lowers blood calcium'],
      ['PTH','Parathyroid','Raises blood calcium (hypercalcemic)'],
      ['Hypothyroidism','Iodine deficiency','Goitre; cretinism in the baby; irregular cycles'],
      ['Hyperthyroidism','Cancer or nodules','Exophthalmic goitre: bulging eyes, weight loss']
    ]},
    keyList: {title:'Remember: Pineal, Thyroid, Parathyroid', items:[
      'Melatonin (pineal): sleep-wake cycle and body temperature',
      'T4 and T3 need iodine; they control BMR and RBC formation',
      'TCT lowers blood calcium; PTH raises it',
      'Cretinism, goitre and Graves&rsquo; disease are thyroid disorders'
    ]}
  },
  'adrenal': {
    recap: [
      '<b>Thymus</b>: between the lungs, behind the sternum; secretes <b>thymosins</b> for <b>T-lymphocytes</b> and <b>antibodies</b>',
      '<b>Adrenal glands</b>: one above each <b>kidney</b>; inner <b>medulla</b> and outer <b>cortex</b>',
      'Medulla: <b>adrenaline and noradrenaline</b> (catecholamines), the <b>fight or flight</b> hormones',
      'Cortex layers: <b>zona reticularis, fasciculata, glomerulosa</b>; <b>cortisol</b> (glucocorticoid), <b>aldosterone</b> (mineralocorticoid)',
      'Under-secretion of cortical hormones causes <b>Addison&rsquo;s disease</b>'
    ],
    sections: [
      {h:'The Thymus', body:'The <b>thymus</b> is a lobular gland <b>between the lungs, behind the sternum</b>, on the ventral side of the aorta. It plays a major role in the <b>development of the immune system</b>. It secretes peptide hormones called <b>thymosins</b>. Thymosins help the <b>differentiation of T-lymphocytes</b>, which provide <b>cell-mediated immunity</b>, and promote the production of <b>antibodies</b> for <b>humoral immunity</b>. The thymus <b>degenerates in old people</b>, so thymosins fall and their <b>immune responses become weak</b>.'},
      {h:'Structure of the Adrenal Gland', body:'We have <b>one pair of adrenal glands</b>, one <b>above each kidney</b> (NCERT Fig. 19.4). Each gland has two kinds of tissue: the centrally placed <b>adrenal medulla</b> and the outer <b>adrenal cortex</b>. The cortex has three layers: <b>zona reticularis</b> (inner), <b>zona fasciculata</b> (middle) and <b>zona glomerulosa</b> (outer). Under-production of cortical hormones alters carbohydrate metabolism, causing acute weakness and fatigue: <b>Addison&rsquo;s disease</b>.'},
      {h:'Adrenal Medulla: Fight or Flight', body:'The adrenal medulla secretes <b>adrenaline (epinephrine)</b> and <b>noradrenaline (norepinephrine)</b>, together called <b>catecholamines</b>. They are rapidly secreted during <b>stress and emergencies</b>, so they are called <b>emergency hormones</b> or hormones of <b>fight or flight</b>. They increase <b>alertness, pupil dilation, piloerection</b> (raising of hairs) and <b>sweating</b>. They raise the <b>heart beat</b>, the strength of heart contraction and the <b>rate of respiration</b>. They also stimulate the breakdown of <b>glycogen, lipids and proteins</b>, raising blood glucose.'},
      {h:'Glucocorticoids', body:'The adrenal cortex secretes hormones called <b>corticoids</b>. Corticoids involved in <b>carbohydrate metabolism</b> are called <b>glucocorticoids</b>; <b>cortisol</b> is the main one. Glucocorticoids stimulate <b>gluconeogenesis, lipolysis and proteolysis</b>, and inhibit the cellular uptake and use of amino acids. Cortisol helps maintain the <b>heart, blood vessels and kidney</b> functions. It produces <b>anti-inflammatory reactions</b>, <b>suppresses the immune response</b> and stimulates <b>RBC production</b>.'},
      {h:'Mineralocorticoids', body:'Corticoids that regulate the <b>water and electrolyte balance</b> are called <b>mineralocorticoids</b>; <b>aldosterone</b> is the main one. Aldosterone acts on the <b>renal tubules</b>: it stimulates <b>reabsorption of ' + NA + ' and water</b> and <b>excretion of ' + K + ' and phosphate ions</b>. So it maintains <b>electrolytes, body fluid volume, osmotic pressure and blood pressure</b>. The cortex also secretes small amounts of <b>androgenic steroids</b>, which help the growth of <b>axial, pubic and facial hair</b> during puberty.'}
    ],
    table: {title:'Hormones of the Adrenal Gland', headers:['Part','Hormone','Main action'], rows:[
      ['Medulla','Adrenaline, noradrenaline','Fight or flight: alertness, heart beat, breathing'],
      ['Medulla','Catecholamines','Breakdown of glycogen, lipids and proteins'],
      ['Cortex','Cortisol (glucocorticoid)','Gluconeogenesis; anti-inflammatory; more RBCs'],
      ['Cortex','Aldosterone (mineralocorticoid)',NA + ' and water reabsorption; ' + K + ' excretion'],
      ['Cortex','Androgenic steroids','Axial, pubic and facial hair at puberty'],
      ['Thymus','Thymosins','T-lymphocytes and antibodies']
    ]},
    keyList: {title:'Remember: Thymus and Adrenal', items:[
      'Thymosins: T-lymphocytes (cell-mediated) and antibodies (humoral)',
      'Adrenal medulla: adrenaline and noradrenaline, the fight or flight hormones',
      'Cortisol = main glucocorticoid; aldosterone = main mineralocorticoid',
      'Low cortical hormones: Addison&rsquo;s disease'
    ]}
  },
  'pancreas': {
    recap: [
      'Pancreas is a <b>composite gland</b>: both <b>exocrine</b> and <b>endocrine</b>',
      'Endocrine part: <b>Islets of Langerhans</b>, 1 to 2 million, only <b>1 to 2%</b> of the tissue',
      '<b>&alpha;-cells</b> secrete <b>glucagon</b>; <b>&beta;-cells</b> secrete <b>insulin</b>',
      'Glucagon is <b>hyperglycemic</b>; insulin is <b>hypoglycemic</b>; together they keep <b>glucose homeostasis</b>',
      'Prolonged hyperglycemia: <b>diabetes mellitus</b>, treated with <b>insulin therapy</b>'
    ],
    sections: [
      {h:'Islets of Langerhans', body:'The <b>pancreas</b> is a <b>composite gland</b>: it acts as both an <b>exocrine</b> and an <b>endocrine</b> gland. The endocrine pancreas consists of the <b>Islets of Langerhans</b>. A normal human pancreas has about <b>1 to 2 million islets</b>, forming only <b>1 to 2 per cent</b> of the pancreatic tissue. The two main cell types in an islet are <b>&alpha;-cells</b>, which secrete <b>glucagon</b>, and <b>&beta;-cells</b>, which secrete <b>insulin</b>.'},
      {h:'Glucagon: Raises Blood Sugar', body:'<b>Glucagon</b> is a <b>peptide hormone</b> that helps maintain normal blood glucose. It acts mainly on the <b>liver cells (hepatocytes)</b> and stimulates <b>glycogenolysis</b>, which increases blood sugar (<b>hyperglycemia</b>). It also stimulates <b>gluconeogenesis</b>, which adds to hyperglycemia. Glucagon <b>reduces</b> the cellular uptake and use of glucose. So glucagon is a <b>hyperglycemic hormone</b>.'},
      {h:'Insulin: Lowers Blood Sugar', body:'<b>Insulin</b> is a <b>peptide hormone</b> with a major role in <b>glucose homeostasis</b>. It acts mainly on <b>hepatocytes</b> and <b>adipocytes</b> (fat cells) and increases the <b>cellular uptake and use of glucose</b>. Glucose moves rapidly from the blood into these cells, so blood glucose falls (<b>hypoglycemia</b>). Insulin also stimulates the conversion of glucose to <b>glycogen (glycogenesis)</b>. So insulin is a <b>hypoglycemic hormone</b>.'},
      {h:'Glucose Homeostasis and Diabetes', body:'Blood glucose is kept steady <b>jointly by insulin and glucagon</b>. <b>Prolonged hyperglycemia</b> leads to a complex disorder called <b>diabetes mellitus</b>. It is associated with <b>loss of glucose through urine</b> and the formation of harmful compounds called <b>ketone bodies</b>. Insulin deficiency or insulin resistance causes it. Diabetic patients are successfully treated with <b>insulin therapy</b>.'}
    ],
    table: {title:'Glucagon vs Insulin', headers:['Feature','Glucagon','Insulin'], rows:[
      ['Secreted by','&alpha;-cells of the islets','&beta;-cells of the islets'],
      ['Nature','Peptide hormone','Peptide hormone'],
      ['Acts mainly on','Liver cells (hepatocytes)','Hepatocytes and adipocytes'],
      ['Process','Glycogenolysis, gluconeogenesis','Glucose uptake, glycogenesis'],
      ['Blood glucose','Raises it (hyperglycemic)','Lowers it (hypoglycemic)'],
      ['Disorder linked','&mdash;','Deficiency: diabetes mellitus']
    ]},
    keyList: {title:'Remember: Pancreas', items:[
      'Islets of Langerhans: &alpha;-cells make glucagon, &beta;-cells make insulin',
      'Glucagon raises blood glucose; insulin lowers it',
      'Insulin: glucose into liver and fat cells, glucose to glycogen',
      'Diabetes mellitus: glucose in urine, ketone bodies; insulin therapy'
    ]}
  },
  'gonads': {
    recap: [
      '<b>Testes</b> lie in the <b>scrotal sac</b>: primary sex organ and endocrine gland',
      '<b>Leydig (interstitial) cells</b> between the seminiferous tubules make <b>androgens</b>, mainly <b>testosterone</b>',
      '<b>Ovaries</b> lie in the <b>abdomen</b>; they make <b>estrogen</b> and <b>progesterone</b> (steroid hormones)',
      'Growing <b>ovarian follicles</b> make <b>estrogen</b>; the <b>corpus luteum</b> makes mainly <b>progesterone</b>',
      'Progesterone <b>supports pregnancy</b> and the milk-storing <b>alveoli</b> of the mammary glands'
    ],
    sections: [
      {h:'The Testis', body:'A pair of <b>testes</b> lies in the <b>scrotal sac</b>, outside the abdomen, in males (NCERT Fig. 19.1). The testis has a dual function: it is a <b>primary sex organ</b> and an <b>endocrine gland</b>. It is made of <b>seminiferous tubules</b> and <b>stromal or interstitial tissue</b>. The <b>Leydig cells</b> (interstitial cells) in the spaces between the tubules produce hormones called <b>androgens</b>, mainly <b>testosterone</b>.'},
      {h:'Functions of Androgens', body:'Androgens regulate the development, maturation and functions of the <b>male accessory sex organs</b> such as the epididymis, vas deferens, seminal vesicles, prostate gland and urethra. They stimulate <b>muscular growth</b>, growth of <b>facial and axillary hair</b>, aggressiveness and a <b>low pitch of voice</b>. They play a major role in <b>spermatogenesis</b>. They act on the central neural system and influence <b>male sexual behaviour (libido)</b>. They also have <b>anabolic (synthetic) effects</b> on protein and carbohydrate metabolism.'},
      {h:'The Ovary', body:'Females have a pair of <b>ovaries in the abdomen</b>. The ovary is the <b>primary female sex organ</b> and produces <b>one ovum</b> in each menstrual cycle. It also produces two groups of <b>steroid hormones</b>: <b>estrogen</b> and <b>progesterone</b>. The ovary is made of <b>ovarian follicles</b> and stromal tissue. Estrogen is made mainly by the <b>growing follicles</b>. After <b>ovulation</b>, the ruptured follicle becomes the <b>corpus luteum</b>, which secretes mainly <b>progesterone</b>.'},
      {h:'Estrogen and Progesterone', body:'<b>Estrogens</b> stimulate the growth and activities of the <b>female secondary sex organs</b>, the development of growing <b>ovarian follicles</b>, the appearance of <b>female secondary sex characters</b> (for example a high pitch of voice) and <b>mammary gland development</b>. They also regulate female sexual behaviour. <b>Progesterone supports pregnancy</b>. It also acts on the mammary glands and stimulates the formation of <b>alveoli</b> (sac-like structures that store milk) and <b>milk secretion</b>.'}
    ],
    table: {title:'Hormones of the Gonads', headers:['Hormone','Made by','Main actions'], rows:[
      ['Testosterone (androgen)','Leydig cells of the testis','Male accessory organs, secondary sex characters'],
      ['Androgens','Leydig cells','Spermatogenesis, libido, anabolic effects'],
      ['Estrogen','Growing ovarian follicles','Female sex organs and characters, mammary glands'],
      ['Progesterone','Corpus luteum','Supports pregnancy; alveoli and milk secretion']
    ]},
    keyList: {title:'Remember: Testis and Ovary', items:[
      'Leydig cells make androgens, mainly testosterone',
      'Androgens: male characters, spermatogenesis, libido, anabolic effects',
      'Follicles make estrogen; the corpus luteum makes progesterone',
      'Progesterone supports pregnancy and milk-storing alveoli'
    ]}
  },
  'nonendo': {
    recap: [
      'Some tissues that are <b>not endocrine glands</b> also secrete hormones',
      'Heart: the <b>atrial wall</b> secretes <b>ANF</b>, which <b>lowers blood pressure</b>',
      'Kidney: <b>juxtaglomerular cells</b> make <b>erythropoietin</b> for <b>RBC formation</b>',
      'GI tract: <b>gastrin, secretin, CCK and GIP</b> control digestive juices',
      '<b>Growth factors</b> help normal growth, <b>repair and regeneration</b> of tissues'
    ],
    sections: [
      {h:'Heart: Atrial Natriuretic Factor', body:'Hormones are also secreted by some tissues which are <b>not endocrine glands</b>. The <b>atrial wall of the heart</b> secretes a very important peptide hormone called <b>atrial natriuretic factor (ANF)</b>. When <b>blood pressure rises</b>, ANF is secreted. It causes <b>dilation of the blood vessels</b>, and this <b>reduces the blood pressure</b>.'},
      {h:'Kidney: Erythropoietin', body:'The <b>juxtaglomerular cells</b> of the kidney produce a peptide hormone called <b>erythropoietin</b>. It stimulates <b>erythropoiesis</b>, the formation of <b>red blood cells</b>.'},
      {h:'Hormones of the GI Tract', body:'Endocrine cells in different parts of the <b>gastrointestinal tract</b> secrete four major peptide hormones. <b>Gastrin</b> acts on the gastric glands and stimulates the secretion of <b>hydrochloric acid and pepsinogen</b>. <b>Secretin</b> acts on the exocrine pancreas and stimulates the secretion of <b>water and bicarbonate ions</b>. <b>Cholecystokinin (CCK)</b> acts on the pancreas and gall bladder and stimulates the secretion of <b>pancreatic enzymes and bile juice</b>. <b>Gastric inhibitory peptide (GIP)</b> <b>inhibits gastric secretion and motility</b>.'},
      {h:'Growth Factors', body:'Several other <b>non-endocrine tissues</b> secrete hormones called <b>growth factors</b>. These factors are essential for the <b>normal growth of tissues</b> and for their <b>repair and regeneration</b>.'}
    ],
    table: {title:'Hormones of Heart, Kidney and GI Tract', headers:['Hormone','Source','Action'], rows:[
      ['ANF','Atrial wall of the heart','Dilates blood vessels, lowers blood pressure'],
      ['Erythropoietin','Juxtaglomerular cells (kidney)','RBC formation (erythropoiesis)'],
      ['Gastrin','GI tract','HCl and pepsinogen from gastric glands'],
      ['Secretin','GI tract','Water and bicarbonate from the pancreas'],
      ['CCK','GI tract','Pancreatic enzymes and bile juice'],
      ['GIP','GI tract','Inhibits gastric secretion and motility']
    ]},
    keyList: {title:'Remember: Non-endocrine Hormones', items:[
      'ANF from the atria lowers blood pressure',
      'Erythropoietin from the kidney makes RBCs',
      'Gastrin, secretin, CCK, GIP: the four GI hormones',
      'Growth factors: tissue growth, repair, regeneration'
    ]}
  },
  'mechanism': {
    recap: [
      'Hormones act by binding to specific <b>hormone receptors</b> in the <b>target tissue</b> only',
      'Receptors are <b>membrane-bound</b> (on the cell membrane) or <b>intracellular</b> (mostly nuclear)',
      'Hormone + receptor = <b>hormone-receptor complex</b>; each receptor is <b>specific</b> to one hormone',
      'Four chemical groups: <b>peptide/protein, steroids, iodothyronines, amino-acid derivatives</b>',
      'Membrane receptors use <b>second messengers</b> (cAMP, IP<sub>3</sub>, Ca<sup>++</sup>); intracellular receptors regulate <b>gene expression</b>'
    ],
    sections: [
      {h:'Hormone Receptors', body:'Hormones act on target tissues by binding to specific proteins called <b>hormone receptors</b>, found in the <b>target tissues only</b>. Receptors on the cell membrane are called <b>membrane-bound receptors</b>; those inside the cell are <b>intracellular receptors</b>, mostly <b>nuclear receptors</b>. Binding forms a <b>hormone-receptor complex</b>. Each receptor is <b>specific to one hormone</b>. The complex causes biochemical changes, so the metabolism and physiological functions of the target tissue are regulated.'},
      {h:'Chemical Nature of Hormones', body:'On the basis of their chemical nature, hormones are of four groups. (i) <b>Peptide, polypeptide and protein hormones</b>, e.g., insulin, glucagon, pituitary and hypothalamic hormones. (ii) <b>Steroids</b>, e.g., cortisol, testosterone, estradiol and progesterone. (iii) <b>Iodothyronines</b>, the thyroid hormones. (iv) <b>Amino-acid derivatives</b>, e.g., epinephrine.'},
      {h:'Membrane-bound Receptors', body:'Hormones that bind <b>membrane-bound receptors</b> normally <b>do not enter the target cell</b>. Instead they generate <b>second messengers</b>, such as <b>cyclic AMP, IP<sub>3</sub> and Ca<sup>++</sup></b>. The second messengers in turn <b>regulate cellular metabolism</b>. Protein hormones such as <b>FSH</b> act this way (NCERT Fig. 19.5a).'},
      {h:'Intracellular Receptors', body:'Hormones that bind <b>intracellular receptors</b>, such as <b>steroid hormones and iodothyronines</b>, enter the cell. Their hormone-receptor complex interacts with the <b>genome</b> and mostly regulates <b>gene expression</b> or chromosome function. The cumulative biochemical actions give <b>physiological and developmental effects</b> (NCERT Fig. 19.5b).'}
    ],
    table: {title:'Membrane-bound vs Intracellular Receptors', headers:['Feature','Membrane-bound receptor','Intracellular receptor'], rows:[
      ['Location','On the cell membrane','Inside the cell (mostly nucleus)'],
      ['Hormone enters cell?','No','Yes'],
      ['Type of hormone','Peptide/protein, e.g., FSH, insulin','Steroids, iodothyronines'],
      ['Works through','Second messengers (cAMP, IP<sub>3</sub>, Ca<sup>++</sup>)','Hormone-receptor complex on the genome'],
      ['Result','Regulates cellular metabolism','Regulates gene expression']
    ]},
    keyList: {title:'Remember: Hormone Action', items:[
      'Receptors are specific and found only in target tissues',
      'Peptide, steroid, iodothyronine and amino-acid-derived hormones',
      'Membrane receptors: second messengers such as cAMP',
      'Steroid and thyroid hormones: intracellular receptors, gene expression'
    ]}
  }
};

module.exports = { topics, study };
