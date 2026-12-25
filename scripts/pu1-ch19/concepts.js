/* PU-I Ch19 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 19. KN/HI versions are in tr-kn-more.js / tr-hi-more.js. */
const CA = 'Ca<sup>2+</sup>', NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>';
module.exports = {
  'endo': {
    hook:'A nerve impulse is over in a fraction of a second, yet you keep growing for years and your blood sugar stays steady all day. Which system keeps working that long, in every cell, without any wires?',
    chain:[
      'The neural system gives point-to-point, rapid coordination, but it is short-lived.',
      'Nerve fibres do not reach every cell, while cellular functions need continuous regulation.',
      'This continuous chemical coordination is done by hormones from ductless (endocrine) glands.',
      'Hormones are non-nutrient chemicals that act as intercellular messengers and are produced in trace amounts.',
      'The human endocrine system has organised glands plus hormone-making cells in the GI tract, liver, kidney and heart.'
    ],
    misconceptions:[
      {wrong:'Hormones are nutrients that give energy to cells.', right:'Hormones are non-nutrient chemicals; they only carry messages between cells.'},
      {wrong:'Only organised endocrine glands make hormones.', right:'The GI tract, liver, kidney and heart also produce hormones.'},
      {wrong:'Endocrine glands pour hormones through ducts.', right:'Endocrine glands are ductless; hormones are released into the blood.'}
    ],
    analogy:'The neural system is like a phone call to one person: instant but brief. Hormones are like a broadcast message to the whole town: slower, but every house tuned to that channel (with the right receptor) hears it and keeps acting on it.',
    analytical:[
      {q:'Why are hormones needed only in trace amounts?', a:'They are messengers, not nutrients: binding to specific receptors in the target tissue is enough to start the biochemical changes, so only trace amounts are needed.'},
      {q:'Why can the neural system alone not regulate growth over many years?', a:'Neural coordination is short-lived and reaches only innervated cells; long-term, body-wide regulation like growth needs hormones carried in the blood.'}
    ]
  },
  'hypo': {
    hook:'The pituitary is often called the master gland, yet it waits for orders from a tiny part of the brain above it. Who is the real boss?',
    chain:[
      'The hypothalamus (base of the diencephalon) has neurosecretory nuclei that make hormones.',
      'Releasing hormones (e.g. GnRH) stimulate and inhibiting hormones (e.g. somatostatin) stop pituitary secretion.',
      'These reach the anterior pituitary through a portal circulatory system; the posterior pituitary is under direct neural control.',
      'The pars distalis makes GH, PRL, TSH, ACTH, LH and FSH; the pars intermedia makes MSH.',
      'Oxytocin and vasopressin are made in the hypothalamus, carried down axons and released by the neurohypophysis.'
    ],
    misconceptions:[
      {wrong:'The posterior pituitary synthesises oxytocin and vasopressin.', right:'They are synthesised by the hypothalamus; the neurohypophysis only stores and releases them.'},
      {wrong:'Gigantism and acromegaly are the same disease.', right:'Gigantism is excess GH in childhood; acromegaly is excess GH in adults (middle age), mainly disfiguring the face.'},
      {wrong:'Diabetes insipidus is a sugar disease.', right:'It is due to impaired ADH, causing loss of water and dehydration, not high blood sugar.'}
    ],
    analogy:'The hypothalamus is the CEO, the anterior pituitary is the general manager who passes orders to department heads (thyroid, adrenal, gonads), and the portal circulation is the private lift that carries the CEO&rsquo;s memos straight to the manager.',
    analytical:[
      {q:'Why does a person with impaired ADH pass large volumes of dilute urine?', a:'ADH normally makes the distal tubules resorb water and electrolytes; without it the kidney cannot conserve water, so much water is lost in urine and the person becomes dehydrated.'},
      {q:'Why are LH and FSH called gonadotrophins?', a:'Both stimulate gonadal activity: in males LH stimulates androgen secretion and FSH with androgens regulates spermatogenesis; in females LH causes ovulation and FSH grows the follicles.'}
    ]
  },
  'thyroid': {
    hook:'In some hilly regions, many people once had swollen necks. Adding a little iodine to table salt made the swellings disappear. Why?',
    chain:[
      'The pineal on the dorsal forebrain secretes melatonin, which sets our 24-hour (diurnal) rhythm.',
      'The thyroid has two lobes joined by the isthmus; its follicular cells make T4 (thyroxine) and T3.',
      'Iodine is essential for thyroid hormone synthesis; its deficiency causes hypothyroidism and goitre.',
      'Thyroid hormones regulate BMR, RBC formation and the metabolism of carbohydrates, proteins and fats; TCT regulates blood calcium.',
      'Four parathyroids secrete PTH, which raises blood '+CA+' by bone resorption, renal reabsorption and absorption from food.'
    ],
    misconceptions:[
      {wrong:'All goitres are due to too little thyroid hormone.', right:'Simple goitre is hypothyroid, but exophthalmic goitre (Graves&rsquo; disease) is a form of hyperthyroidism.'},
      {wrong:'PTH builds bone.', right:'PTH stimulates bone resorption (demineralisation) to raise blood calcium.'},
      {wrong:'Melatonin only controls sleep.', right:'It also influences body temperature, metabolism, pigmentation, the menstrual cycle and defense capability.'}
    ],
    analogy:'Blood calcium is like water in a tank: PTH is the tap that fills it (from the bone store, kidney and food) and TCT is the drain that lowers it. Together they keep the level just right.',
    analytical:[
      {q:'Why does iodine deficiency enlarge the thyroid?', a:'Without iodine the thyroid cannot make enough hormone (hypothyroidism), and the gland enlarges, giving goitre.'},
      {q:'Why is hypothyroidism in a pregnant mother harmful to the baby?', a:'Thyroid hormones are needed for normal development and maturation; their lack causes cretinism: stunted growth, mental retardation, low IQ, abnormal skin and deaf-mutism.'}
    ]
  },
  'adrenal': {
    hook:'A dog suddenly barks behind you: your heart pounds, your hair stands up, you sweat and you are wide awake in a second. Which gland just fired?',
    chain:[
      'The thymus behind the sternum secretes thymosins for T-lymphocyte differentiation and antibody production; it degenerates in old age.',
      'Each adrenal gland sits above a kidney, with a central medulla and an outer cortex.',
      'The medulla secretes adrenaline and noradrenaline (catecholamines): the Fight or Flight hormones.',
      'The cortex has three zones (reticularis, fasciculata, glomerulosa from inside) and secretes corticoids.',
      'Cortisol (glucocorticoid) controls carbohydrate metabolism and inflammation; aldosterone (mineralocorticoid) controls '+NA+', '+K+' and water balance.'
    ],
    misconceptions:[
      {wrong:'The adrenal cortex secretes adrenaline.', right:'Adrenaline and noradrenaline come from the adrenal medulla; the cortex secretes corticoids.'},
      {wrong:'Cortisol strengthens the immune response.', right:'Cortisol produces anti-inflammatory reactions and suppresses the immune response.'},
      {wrong:'Aldosterone makes the kidney lose sodium.', right:'Aldosterone makes the renal tubules reabsorb '+NA+' and water and excrete '+K+' and phosphate.'}
    ],
    analogy:'The adrenal gland is a fire station: the medulla is the siren crew that rushes out in seconds (adrenaline), while the cortex is the maintenance team that keeps the water supply (aldosterone) and fuel (cortisol) steady every day.',
    analytical:[
      {q:'Why do catecholamines raise blood glucose during an emergency?', a:'They stimulate breakdown of glycogen, lipids and proteins, making fuel available quickly for the muscles and heart during Fight or Flight.'},
      {q:'How does aldosterone help keep blood pressure normal?', a:'By making the renal tubules reabsorb '+NA+' and water, it maintains body fluid volume and osmotic pressure, and therefore blood pressure.'}
    ]
  },
  'pancreas': {
    hook:'After a sweet, your blood sugar rises, and some hours later it falls back to normal, even if you eat nothing. Who turns the sugar level down and up again?',
    chain:[
      'The pancreas is a composite gland; its endocrine part is the Islets of Langerhans (1-2 million, 1-2% of the tissue).',
      '&alpha;-cells secrete glucagon and &beta;-cells secrete insulin; both are peptide hormones.',
      'Glucagon acts on hepatocytes: glycogenolysis and gluconeogenesis raise blood sugar (hyperglycemia).',
      'Insulin acts on hepatocytes and adipocytes: glucose uptake and glycogenesis lower blood sugar (hypoglycemia).',
      'Prolonged hyperglycemia causes diabetes mellitus, with glucose in urine and ketone bodies; it is treated with insulin.'
    ],
    misconceptions:[
      {wrong:'The pancreas is only an endocrine gland.', right:'It is a composite gland: exocrine (digestive juice) and endocrine (islets).'},
      {wrong:'Glucagon converts glucose into glycogen.', right:'Glucagon breaks glycogen down (glycogenolysis); insulin makes glycogen (glycogenesis).'},
      {wrong:'Diabetes mellitus and diabetes insipidus are caused by the same hormone.', right:'Diabetes mellitus involves insulin; diabetes insipidus involves ADH.'}
    ],
    analogy:'Blood sugar is a see-saw: insulin pushes it down by moving glucose into liver and fat cells, glucagon pushes it up by releasing glucose from the liver&rsquo;s glycogen store.',
    analytical:[
      {q:'Why does glucose appear in the urine of an untreated diabetic?', a:'With prolonged hyperglycemia, blood glucose is so high that it is lost through urine; cells cannot take up and use glucose without enough insulin action.'},
      {q:'Why are insulin and glucagon said to maintain glucose homeostasis jointly?', a:'They have opposite effects on blood glucose: insulin lowers it and glucagon raises it, so together they keep it within a narrow range.'}
    ]
  },
  'gonads': {
    hook:'At puberty, boys&rsquo; voices crack and deepen while girls&rsquo; voices stay high. Two small organs, far from the throat, decide this. How?',
    chain:[
      'The testes in the scrotal sac are both primary sex organs and endocrine glands.',
      'Leydig (interstitial) cells between the seminiferous tubules secrete androgens, mainly testosterone.',
      'Androgens develop the male accessory sex organs and secondary sex characters, stimulate spermatogenesis and have anabolic effects.',
      'The ovaries make one ovum per cycle and two steroid hormones: estrogen (growing follicles) and progesterone (corpus luteum).',
      'Estrogen builds female sex organs and characters; progesterone supports pregnancy and forms milk-storing alveoli.'
    ],
    misconceptions:[
      {wrong:'Androgens are made inside the seminiferous tubules.', right:'Androgens are made by Leydig cells in the intertubular spaces.'},
      {wrong:'The corpus luteum mainly secretes estrogen.', right:'Estrogen comes mainly from growing follicles; the corpus luteum secretes mainly progesterone.'},
      {wrong:'Androgens act only on the reproductive organs.', right:'They also act on the CNS (libido), muscles, voice, hair and protein and carbohydrate metabolism.'}
    ],
    analogy:'The ovary works in shifts: the growing follicle is the morning shift that makes estrogen, and after ovulation the corpus luteum takes the night shift, making progesterone to protect a possible pregnancy.',
    analytical:[
      {q:'Why is the testis said to have dual functions?', a:'Its seminiferous tubules produce sperms (primary sex organ) and its Leydig cells secrete androgens (endocrine gland).'},
      {q:'Why is progesterone needed after ovulation?', a:'The corpus luteum secretes progesterone, which supports pregnancy and prepares the mammary glands (alveoli, milk secretion).'}
    ]
  },
  'nonendo': {
    hook:'Your heart pumps blood, your kidney makes urine and your stomach digests food. But each of them also quietly releases hormones. What do they send out?',
    chain:[
      'Hormones are also secreted by tissues that are not endocrine glands.',
      'The atrial wall of the heart secretes ANF when blood pressure rises; ANF dilates vessels and lowers blood pressure.',
      'Juxtaglomerular cells of the kidney secrete erythropoietin, which stimulates RBC formation.',
      'The GI tract secretes four peptide hormones: gastrin, secretin, CCK and GIP, which regulate digestive juices.',
      'Several non-endocrine tissues secrete growth factors for normal growth and repair of tissues.'
    ],
    misconceptions:[
      {wrong:'ANF raises blood pressure.', right:'ANF is secreted when blood pressure rises and lowers it by dilating blood vessels.'},
      {wrong:'Secretin makes the stomach release acid.', right:'Gastrin stimulates HCl and pepsinogen; secretin makes the pancreas release water and bicarbonate.'},
      {wrong:'Erythropoietin comes from the bone marrow.', right:'Erythropoietin is produced by the juxtaglomerular cells of the kidney.'}
    ],
    analogy:'The digestive tract runs its own traffic lights: gastrin is green for acid in the stomach, GIP is red that slows the stomach, secretin and CCK are signals that call the pancreas and gall bladder to send their juices.',
    analytical:[
      {q:'How does ANF act as a safety valve for blood pressure?', a:'A rise in blood pressure triggers ANF release from the atria; ANF dilates blood vessels, so pressure falls back.'},
      {q:'Why would kidney failure cause anaemia?', a:'The juxtaglomerular cells would make less erythropoietin, so erythropoiesis (RBC formation) would fall.'}
    ]
  },
  'mechanism': {
    hook:'Insulin floats past every cell in the blood, yet only some cells respond to it. How does a cell &ldquo;know&rdquo; that a hormone is meant for it?',
    chain:[
      'Hormones act only by binding specific protein receptors present in their target tissues.',
      'Receptors are membrane-bound (on the cell membrane) or intracellular (mostly nuclear); each is specific to one hormone.',
      'Binding forms a hormone-receptor complex that causes biochemical changes in the target cell.',
      'Peptide hormones stay outside and generate second messengers (cyclic AMP, IP<sub>3</sub>, Ca<sup>++</sup>) that regulate metabolism.',
      'Steroids and iodothyronines bind intracellular receptors; the complex acts on the genome to regulate gene expression.'
    ],
    misconceptions:[
      {wrong:'All hormones enter the target cell.', right:'Hormones with membrane-bound receptors normally do not enter the cell; they act through second messengers.'},
      {wrong:'A receptor can bind any hormone.', right:'Each receptor is specific to one hormone only.'},
      {wrong:'Thyroid hormones are steroids.', right:'Thyroid hormones are iodothyronines; steroids include cortisol, testosterone, estradiol and progesterone.'}
    ],
    analogy:'A protein hormone is a visitor who rings the doorbell (receptor) and a servant inside (second messenger) carries the message; a steroid hormone has a key, walks in, and talks directly to the boss in the nucleus (genome).',
    analytical:[
      {q:'Why do steroid hormones act on the genome while peptide hormones do not?', a:'Steroids bind intracellular (mostly nuclear) receptors, and the hormone-receptor complex interacts with the genome. Peptide hormones bind membrane-bound receptors and normally do not enter the cell, so they act through second messengers.'},
      {q:'Why does FSH act only on ovarian cells and not on liver cells?', a:'Only cells with specific FSH receptors respond; receptors are present in the target tissues only.'}
    ]
  }
};
