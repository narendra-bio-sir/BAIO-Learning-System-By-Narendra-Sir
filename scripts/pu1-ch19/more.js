/* PU-I Ch19 — Chemical Coordination and Integration: KCET practice, descriptive questions, board important, glossary,
   tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch19.html by build.js.
   Facts follow NCERT Class 11 Ch 19 (reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';
const CA='Ca<sup>2+</sup>', NA='Na<sup>+</sup>', K='K<sup>+</sup>';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'endo': [
    ['recall',E,'Endocrine glands are called ductless glands because:',['They lack ducts','They have long ducts','They pour juices into the gut','They are found only in the brain'],'NCERT 19.1.'],
    ['recall',M,'Hormones are best defined as:',['Non-nutrient chemicals acting as intercellular messengers, made in trace amounts','Nutrients made in large amounts','Enzymes of the gut','Antibodies'],'Current definition.'],
    ['recall',M,'Which is NOT an organised endocrine gland?',['Kidney','Pineal','Thymus','Parathyroid'],'Kidney also makes hormones but is not an organised gland.'],
    ['recall',M,'Neural coordination is:',['Fast but short-lived','Slow and long-lasting','Chemical','Through blood'],'NCERT intro.'],
    ['recall',E,'Organs that produce hormones besides endocrine glands include:',['GI tract, liver, kidney, heart','Lungs and skin only','Bones only','Eyes and ears'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Neural: fast, short-lived; hormones: trace-amount messengers.',['A. Neural coordination','B. Hormones'],['i. Intercellular messengers in trace amounts','ii. Point-to-point, fast, short-lived']],
    ['statement',H,'Which of the following is/are correct?\n(i) Invertebrates have very simple endocrine systems\n(ii) Endocrine glands release secretions into ducts\n(iii) Hormones are non-nutrient chemicals',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Endocrine glands are ductless.'],
    ['diagram',M,'In NCERT Fig. 19.1 (location of endocrine glands), the gland marked ? lying in the chest',['Thymus','Thyroid','Pancreas','Adrenal'],'Thymus lies behind the sternum.']
  ],
  'hypo': [
    ['recall',M,'Somatostatin from the hypothalamus inhibits the release of:',['Growth hormone','Insulin','Oxytocin','TSH'],'NCERT example.'],
    ['recall',M,'The pituitary lies in a bony cavity called:',['Sella tursica','Foramen magnum','Orbit','Acetabulum'],'NCERT.'],
    ['recall',M,'The only hormone of the pars intermedia is:',['MSH','GH','PRL','LH'],'NCERT.'],
    ['recall',H,'Excess GH in middle-aged adults causes:',['Acromegaly','Gigantism','Dwarfism','Cretinism'],'NCERT.'],
    ['recall',M,'Diabetes insipidus is due to impaired synthesis or release of:',['ADH','Insulin','Glucagon','Thyroxine'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT.',['A. Prolactin','B. Oxytocin','C. Vasopressin'],['i. Water resorption in distal tubules','ii. Growth of mammary glands, milk formation','iii. Uterine contraction, milk ejection']],
    ['diagram',M,'In NCERT Fig. 19.2, the route marked ? that carries hypothalamic hormones to the anterior pituitary',['Portal circulation','Axons to the posterior pituitary','Lymph vessels','Ducts'],'Portal circulatory system.'],
    ['diagram',H,'In NCERT Fig. 19.2, the lobe marked ? that is under direct neural regulation of the hypothalamus',['Posterior pituitary','Anterior pituitary','Pars intermedia','Pineal'],'Neurohypophysis.']
  ],
  'thyroid': [
    ['recall',E,'Melatonin is secreted by the:',['Pineal gland','Thyroid','Thymus','Parathyroid'],'NCERT.'],
    ['recall',M,'The two thyroid lobes are joined by the:',['Isthmus','Stalk','Hilum','Cortex'],'NCERT.'],
    ['recall',M,'Exophthalmic goitre (Graves&rsquo; disease) is a form of:',['Hyperthyroidism','Hypothyroidism','Hypoparathyroidism','Diabetes'],'NCERT.'],
    ['recall',M,'Thyrocalcitonin regulates blood:',['Calcium','Glucose','Sodium','Iodine'],'NCERT.'],
    ['recall',H,'PTH increases blood calcium by all EXCEPT:',['Depositing calcium in bones','Bone resorption','Renal reabsorption of '+CA,'Absorption of '+CA+' from digested food'],'PTH demineralises bone.'],
    ['statement',H,'Which of the following is/are correct?\n(i) Iodine deficiency causes goitre\n(ii) Hypothyroidism in pregnancy causes cretinism\n(iii) Hyperthyroidism causes weight gain',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Hyperthyroidism causes weight loss.'],
    ['diagram',M,'In NCERT Fig. 19.3 (b) (dorsal view), the glands marked ?',['Parathyroid glands','Thyroid lobes','Thymus lobes','Adrenal glands'],'Four parathyroids on the back of the thyroid.'],
    ['diagram',M,'In NCERT Fig. 19.1, the gland marked ? on the dorsal side of the forebrain',['Pineal','Pituitary','Hypothalamus','Thyroid'],'Pineal secretes melatonin.']
  ],
  'adrenal': [
    ['recall',M,'Thymosins help in the differentiation of:',['T-lymphocytes','RBCs','Platelets','Neurons'],'Cell-mediated immunity.'],
    ['recall',M,'Hormones of Fight or Flight are secreted by the:',['Adrenal medulla','Adrenal cortex','Thymus','Pancreas'],'Catecholamines.'],
    ['recall',H,'The correct order of adrenal cortex layers from inside to outside is:',['Zona reticularis, fasciculata, glomerulosa','Zona glomerulosa, fasciculata, reticularis','Zona fasciculata, reticularis, glomerulosa','Zona reticularis, glomerulosa, fasciculata'],'NCERT.'],
    ['recall',M,'Aldosterone acts on renal tubules to reabsorb:',[NA+' and water',K+' and phosphate','Glucose','Urea'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT.',['A. Cortisol','B. Aldosterone','C. Adrenaline'],['i. Electrolyte and water balance','ii. Emergency (Fight or Flight)','iii. Main glucocorticoid']],
    ['statement',H,'Which of the following is/are correct?\n(i) Cortisol suppresses the immune response\n(ii) Addison&rsquo;s disease is due to excess cortisol\n(iii) The thymus degenerates in old age',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Addison&rsquo;s: underproduction of cortex hormones.'],
    ['diagram',M,'In NCERT Fig. 19.4 (b), the centrally located tissue marked ?',['Adrenal medulla','Adrenal cortex','Kidney','Zona glomerulosa'],'Secretes catecholamines.'],
    ['diagram',M,'In NCERT Fig. 19.4, the outer part of the adrenal gland marked ?',['Adrenal cortex','Adrenal medulla','Renal pelvis','Capsule of kidney'],'Secretes corticoids.']
  ],
  'pancreas': [
    ['recall',E,'Insulin is secreted by:',['&beta;-cells','&alpha;-cells','Acinar cells','Leydig cells'],'NCERT.'],
    ['recall',M,'Glucagon acts mainly on:',['Hepatocytes','Adipocytes','Neurons','Muscle only'],'NCERT.'],
    ['recall',M,'Islets of Langerhans form about:',['1-2% of pancreatic tissue','20%','50%','80%'],'NCERT.'],
    ['recall',M,'Conversion of glucose to glycogen, stimulated by insulin, is:',['Glycogenesis','Glycogenolysis','Gluconeogenesis','Lipolysis'],'NCERT.'],
    ['recall',H,'Diabetes mellitus is associated with:',['Glucose in urine and ketone bodies','Low ADH','Low blood calcium','Goitre'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'NCERT.',['A. Glucagon','B. Insulin'],['i. Hypoglycemic: glucose uptake by hepatocytes and adipocytes','ii. Hyperglycemic: glycogenolysis and gluconeogenesis']],
    ['statement',H,'Which of the following is/are correct?\n(i) The pancreas is a composite gland\n(ii) Glucagon is a steroid hormone\n(iii) Glucagon reduces cellular glucose uptake',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Glucagon is a peptide.'],
    ['diagram',M,'In NCERT Fig. 19.1, the composite gland marked ? that has both exocrine and endocrine parts',['Pancreas','Adrenal','Thymus','Thyroid'],'Islets of Langerhans.']
  ],
  'gonads': [
    ['recall',M,'Androgens are secreted by:',['Leydig cells','Sertoli cells','Follicular cells','Corpus luteum'],'Interstitial cells.'],
    ['recall',M,'The corpus luteum mainly secretes:',['Progesterone','Estrogen','Testosterone','LH'],'NCERT.'],
    ['recall',M,'Estrogen is secreted mainly by:',['Growing ovarian follicles','Corpus luteum','Leydig cells','Uterus'],'NCERT.'],
    ['recall',H,'Androgens produce which effect on protein and carbohydrate metabolism?',['Anabolic','Catabolic','None','Inhibitory'],'NCERT.'],
    ['recall',M,'Formation of mammary alveoli is stimulated by:',['Progesterone','Oxytocin','Androgens','MSH'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT.',['A. Testosterone','B. Estrogen','C. Progesterone'],['i. Supports pregnancy','ii. Low pitch of voice in males','iii. High pitch of voice in females']],
    ['statement',H,'Which of the following is/are correct?\n(i) Testes lie in the scrotal sac outside the abdomen\n(ii) Leydig cells lie inside the seminiferous tubules\n(iii) Androgens stimulate spermatogenesis',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Leydig cells lie in intertubular spaces.'],
    ['diagram',M,'In NCERT Fig. 19.1, the gonad marked ? (in male)',['Testis','Ovary','Adrenal','Kidney'],'Testis in the scrotal sac.']
  ],
  'nonendo': [
    ['recall',E,'ANF is secreted by the:',['Atrial wall of heart','Kidney','Stomach','Liver'],'NCERT.'],
    ['recall',M,'ANF:',['Decreases blood pressure by dilating blood vessels','Increases blood pressure','Raises blood sugar','Lowers blood calcium'],'NCERT.'],
    ['recall',M,'Erythropoietin is produced by the:',['Juxtaglomerular cells of kidney','Atrial wall','Islets','Gastric glands'],'NCERT.'],
    ['recall',M,'Secretin acts on the exocrine pancreas to secrete:',['Water and bicarbonate ions','Bile','HCl','Pepsinogen'],'NCERT.'],
    ['recall',M,'GIP:',['Inhibits gastric secretion and motility','Stimulates HCl','Stimulates bile','Stimulates RBC formation'],'NCERT.'],
    ['recall',H,'The hormone acting on both pancreas and gall bladder is:',['CCK','Gastrin','Secretin','GIP'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT.',['A. Gastrin','B. Erythropoietin','C. Growth factors'],['i. Repair and regeneration of tissues','ii. HCl and pepsinogen','iii. RBC formation']],
    ['statement',H,'Which of the following is/are correct?\n(i) The GI tract secretes four major peptide hormones\n(ii) ANF raises blood pressure\n(iii) Erythropoietin is a peptide hormone',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'ANF lowers BP.']
  ],
  'mechanism': [
    ['recall',M,'Receptors present inside the target cell are mostly:',['Nuclear receptors','Membrane-bound','Mitochondrial','Lysosomal'],'NCERT.'],
    ['recall',M,'Which is a second messenger?',['Cyclic AMP','Cortisol','Insulin','Estradiol'],'NCERT.'],
    ['recall',M,'Epinephrine is classed as an:',['Amino-acid derivative','Steroid','Iodothyronine','Peptide'],'NCERT.'],
    ['recall',H,'Steroid hormones act mainly by:',['Regulating gene expression via an intracellular hormone-receptor complex','Generating cAMP','Opening ion channels','Binding to blood cells'],'NCERT Fig. 19.5b.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT.',['A. Insulin','B. Cortisol','C. Thyroxine'],['i. Iodothyronine','ii. Peptide hormone','iii. Steroid']],
    ['statement',H,'Which of the following is/are correct?\n(i) Each receptor is specific to one hormone\n(ii) Protein hormones normally enter the nucleus\n(iii) IP<sub>3</sub> is a second messenger',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Protein hormones do not enter the target cell.'],
    ['diagram',M,'In NCERT Fig. 19.5 (a) (protein hormone), the step marked ?',['Generation of second messenger (cyclic AMP or Ca<sup>++</sup>)','Formation of mRNA','Entry of hormone into nucleus','Synthesis of proteins'],'Membrane-bound receptor action.'],
    ['diagram',H,'In NCERT Fig. 19.5 (b) (steroid hormone), the structure marked ? formed inside the cell',['Hormone-receptor complex','Second messenger','Cyclic AMP','Ion channel'],'It acts on the genome.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'endo': [
    [1,E,'Define hormone (current definition).','Hormones are non-nutrient chemicals which act as intercellular messengers and are produced in trace amounts.'],
    [1,E,'Why are endocrine glands called ductless glands?','Because they lack ducts; their secretions (hormones) are released into the blood.'],
    [2,M,'Define exocrine and endocrine glands.','Exocrine gland: a gland that pours its secretion through a duct. Endocrine gland: a ductless gland whose secretion (hormone) is released into the blood.'],
    [2,M,'Why do we need chemical coordination in addition to neural coordination?','Neural coordination is fast but short-lived; nerve fibres do not innervate all cells, yet cellular functions need continuous regulation. Hormones provide this coordination.'],
    [2,M,'Name the organised endocrine glands of the human body.','Pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas and gonads (testis in males, ovary in females).'],
    [3,M,'Distinguish between neural and hormonal coordination (any three points).','(i) Messenger: nerve impulse vs hormone. (ii) Carried by nerve fibres vs blood. (iii) Neural is fast but short-lived; hormonal is slower and longer lasting. (iv) Neural reaches only innervated cells; hormones reach all cells with receptors.'],
    [3,M,'Compare the classical and the current definitions of a hormone.','Classical: a chemical produced by endocrine glands, released into blood and carried to a distant target organ. Current: non-nutrient chemicals acting as intercellular messengers, produced in trace amounts. The new definition also covers many molecules besides those of organised endocrine glands.'],
    [5,H,'Diagrammatically indicate the location of the various endocrine glands in our body.','Draw NCERT Fig. 19.1 and label: hypothalamus, pituitary (base of brain), pineal (dorsal forebrain), thyroid and parathyroid (neck, around trachea), thymus (behind sternum), adrenal (above kidneys), pancreas (below stomach), testis (in male, scrotum), ovary (in female, abdomen).']
  ],
  'hypo': [
    [1,E,'Where is the pituitary gland located?','In a bony cavity called the sella tursica, attached to the hypothalamus by a stalk.'],
    [1,E,'Name the hormone secreted by the pars intermedia.','Melanocyte stimulating hormone (MSH).'],
    [2,M,'What are releasing and inhibiting hormones? Give one example each.','Hypothalamic hormones that stimulate (releasing, e.g. GnRH) or inhibit (inhibiting, e.g. somatostatin, which inhibits GH release) pituitary secretion.'],
    [2,M,'Distinguish between gigantism and acromegaly.','Gigantism: over-secretion of GH in childhood causing abnormal growth of the body. Acromegaly: excess GH in adults, especially middle age, causing severe disfigurement, especially of the face.'],
    [2,M,'What is diabetes insipidus?','A condition of water loss and dehydration due to impaired synthesis or release of ADH, which reduces the ability of the kidney to conserve water.'],
    [3,M,'How does the hypothalamus control the pituitary?','Hypothalamic neurons release hormones from their nerve endings; these reach the anterior pituitary through a portal circulatory system and regulate it. The posterior pituitary is under direct neural regulation: oxytocin and vasopressin made in the hypothalamus are carried axonally to it.'],
    [3,H,'Write the functions of LH and FSH in males and females.','Males: LH stimulates androgen secretion from testis; FSH and androgens regulate spermatogenesis. Females: LH induces ovulation of graafian follicles and maintains the corpus luteum; FSH stimulates growth and development of ovarian follicles.'],
    [5,H,'List the hormones of the pituitary gland and give the function of each.','Pars distalis: GH (growth), PRL (mammary growth, milk formation), TSH (thyroid hormones), ACTH (glucocorticoids from adrenal cortex), LH and FSH (gonadal activity). Pars intermedia: MSH (skin pigmentation). Neurohypophysis stores and releases oxytocin (uterine contraction at birth, milk ejection) and vasopressin/ADH (water and electrolyte resorption in distal tubules).']
  ],
  'thyroid': [
    [1,E,'Name the hormone of the pineal gland.','Melatonin.'],
    [1,E,'What is the isthmus?','A thin flap of connective tissue that joins the two lobes of the thyroid gland.'],
    [2,M,'What is goitre? Give its cause.','Enlargement of the thyroid gland with hypothyroidism, caused by deficiency of iodine in the diet.'],
    [2,M,'What is cretinism?','Hypothyroidism during pregnancy causes defective development of the baby: stunted growth, mental retardation, low IQ, abnormal skin and deaf-mutism.'],
    [2,M,'Write any two roles of melatonin.','Regulates the 24-hour (diurnal) rhythm such as the sleep-wake cycle and body temperature; also influences metabolism, pigmentation, the menstrual cycle and defense capability.'],
    [3,M,'Write a short note on the functions of thyroid hormones.','Regulate the basal metabolic rate; support RBC formation; control metabolism of carbohydrates, proteins and fats; influence water and electrolyte balance. TCT regulates blood calcium.'],
    [3,M,'Write a short note on parathyroid hormone.','Four parathyroids secrete PTH, a peptide hormone regulated by blood '+CA+'. PTH increases blood '+CA+' by bone resorption, renal reabsorption of '+CA+' and absorption from digested food; it is hypercalcemic and, with TCT, maintains calcium balance.'],
    [5,H,'Describe the structure of the thyroid gland and the disorders due to its hypo- and hyper-secretion.','Two lobes on either side of the trachea joined by the isthmus; follicles and stroma; follicular cells make T4 and T3; iodine needed. Hypo: goitre (iodine deficiency), cretinism (in pregnancy), irregular menstrual cycle in women. Hyper: due to cancer or nodules; exophthalmic goitre (Graves&rsquo; disease) with enlarged thyroid, protruding eyeballs, high BMR, weight loss.']
  ],
  'adrenal': [
    [1,E,'Name the hormones secreted by the thymus.','Thymosins.'],
    [1,E,'Which hormones are called emergency hormones?','Adrenaline (epinephrine) and noradrenaline (norepinephrine).'],
    [2,M,'Why do old persons have weak immune responses?','The thymus degenerates in old individuals, so less thymosin is produced; thymosins are needed for T-lymphocyte differentiation and antibody production.'],
    [2,M,'Distinguish between glucocorticoids and mineralocorticoids.','Glucocorticoids (cortisol): carbohydrate metabolism, gluconeogenesis, anti-inflammatory. Mineralocorticoids (aldosterone): water and electrolyte balance, '+NA+' and water reabsorption, '+K+' excretion.'],
    [2,M,'What is Addison&rsquo;s disease?','A disease due to underproduction of adrenal cortex hormones that alters carbohydrate metabolism, causing acute weakness and fatigue.'],
    [3,M,'Write a short note on thymosins.','Peptide hormones of the thymus (between lungs, behind sternum). They help differentiation of T-lymphocytes (cell-mediated immunity) and promote antibody production (humoral immunity). The thymus degenerates in old age, weakening immunity.'],
    [3,H,'Write the effects of adrenaline and noradrenaline.','Increase alertness, pupillary dilation, piloerection, sweating, heart beat, strength of heart contraction and rate of respiration; stimulate glycogen breakdown (raising blood glucose) and breakdown of lipids and proteins.'],
    [5,H,'Describe the structure of the adrenal gland and the functions of its hormones.','One pair, above the kidneys; central medulla, outer cortex. Medulla: adrenaline and noradrenaline (Fight or Flight effects). Cortex: three layers (zona reticularis inner, fasciculata middle, glomerulosa outer); glucocorticoids (cortisol: gluconeogenesis, lipolysis, proteolysis, anti-inflammatory, RBC production); mineralocorticoids (aldosterone: '+NA+' and water reabsorption, '+K+' and phosphate excretion, BP); small amounts of androgens (axial, pubic, facial hair).']
  ],
  'pancreas': [
    [1,E,'Name the endocrine part of the pancreas.','Islets of Langerhans.'],
    [1,E,'Give one example of a hypoglycemic hormone.','Insulin.'],
    [2,M,'Why is the pancreas called a composite gland?','It acts as both an exocrine gland and an endocrine gland (Islets of Langerhans).'],
    [2,M,'Distinguish between glycogenesis and glycogenolysis.','Glycogenesis: conversion of glucose to glycogen (stimulated by insulin). Glycogenolysis: breakdown of glycogen to glucose (stimulated by glucagon).'],
    [2,M,'What is diabetes mellitus?','A complex disorder due to prolonged hyperglycemia, with loss of glucose through urine and formation of harmful ketone bodies; treated by insulin therapy.'],
    [3,M,'How does glucagon raise blood sugar?','Glucagon (from &alpha;-cells) acts on hepatocytes: it stimulates glycogenolysis and gluconeogenesis and reduces cellular glucose uptake and utilisation, so blood sugar rises (hyperglycemia).'],
    [3,M,'How does insulin lower blood sugar?','Insulin (from &beta;-cells) acts on hepatocytes and adipocytes: it enhances cellular glucose uptake and utilisation and stimulates glycogenesis, so glucose moves rapidly out of blood (hypoglycemia).'],
    [5,H,'Write a note on the endocrine pancreas and the role of insulin and glucagon in glucose homeostasis.','Islets of Langerhans (1-2 million; 1-2% of pancreas) with &alpha;-cells (glucagon) and &beta;-cells (insulin), both peptides. Glucagon: hepatocytes, glycogenolysis, gluconeogenesis, less glucose uptake: hyperglycemic. Insulin: hepatocytes and adipocytes, more glucose uptake and use, glycogenesis: hypoglycemic. Both jointly keep glucose homeostasis. Prolonged hyperglycemia: diabetes mellitus (glucose in urine, ketone bodies), treated with insulin.']
  ],
  'gonads': [
    [1,E,'Name the cells that secrete androgens.','Leydig (interstitial) cells.'],
    [1,E,'Name the progestational hormone.','Progesterone.'],
    [2,M,'Write any four functions of androgens.','Regulate development and functions of male accessory sex organs; muscular growth, facial and axillary hair, low pitch of voice; stimulate spermatogenesis; influence libido; anabolic effects on protein and carbohydrate metabolism.'],
    [2,M,'Write the functions of progesterone.','Supports pregnancy; acts on mammary glands to stimulate formation of alveoli (sac-like milk-storing structures) and milk secretion.'],
    [2,M,'Give examples of androgens and estrogens.','Androgen: testosterone. Estrogen: estradiol (estrogens).'],
    [3,M,'Write a short note on the functions of estrogens.','Stimulate growth and activities of female secondary sex organs; development of growing ovarian follicles; appearance of female secondary sex characters (e.g. high pitch of voice); mammary gland development; regulate female sexual behaviour.'],
    [3,M,'Describe the testis as an endocrine gland.','A pair in the scrotal sac; primary sex organ and endocrine gland; seminiferous tubules and interstitial tissue; Leydig cells in the intertubular spaces secrete androgens, mainly testosterone.'],
    [5,H,'Describe the endocrine functions of the testis and the ovary.','Testis: Leydig cells secrete androgens (testosterone): accessory sex organs (epididymis, vas deferens, seminal vesicles, prostate, urethra), secondary sex characters, spermatogenesis, libido, anabolic effects. Ovary: one ovum per cycle; estrogen from growing follicles (female sex organs, follicles, secondary characters, mammary glands, behaviour); progesterone from the corpus luteum (supports pregnancy, alveoli, milk secretion).']
  ],
  'nonendo': [
    [1,E,'Name the hormone secreted by the atrial wall of the heart.','Atrial natriuretic factor (ANF).'],
    [1,E,'Give an example of a blood pressure lowering hormone.','Atrial natriuretic factor (ANF).'],
    [2,M,'How does ANF reduce blood pressure?','When blood pressure rises, the atrial wall secretes ANF, which dilates the blood vessels and so reduces blood pressure.'],
    [2,M,'Name the source and function of erythropoietin.','Juxtaglomerular cells of the kidney; stimulates erythropoiesis (formation of RBC).'],
    [2,M,'What are growth factors?','Hormones secreted by several non-endocrine tissues, essential for normal growth of tissues and their repair/regeneration.'],
    [3,M,'Name the four major GI tract hormones with one function each.','Gastrin: HCl and pepsinogen from gastric glands. Secretin: water and bicarbonate from the exocrine pancreas. CCK: pancreatic enzymes and bile. GIP: inhibits gastric secretion and motility.'],
    [3,M,'List the hormones secreted by the atrium, kidney and GI tract.','Atrium: ANF. Kidney: erythropoietin. GI tract: gastrin, secretin, cholecystokinin and gastric inhibitory peptide.'],
    [5,H,'Write a note on the hormones of the heart, kidney and gastrointestinal tract.','Non-endocrine tissues also secrete hormones. Heart: atrial wall secretes ANF (peptide) when BP rises; dilates vessels, lowers BP. Kidney: juxtaglomerular cells secrete erythropoietin (peptide), stimulates erythropoiesis. GI tract: four peptides: gastrin (HCl, pepsinogen), secretin (water, bicarbonate), CCK (pancreatic enzymes, bile), GIP (inhibits gastric secretion and motility). Growth factors aid growth and repair.']
  ],
  'mechanism': [
    [1,E,'What are hormone receptors?','Specific proteins in the target tissues to which hormones bind.'],
    [1,E,'Name any one second messenger.','Cyclic AMP (also IP<sub>3</sub>, Ca<sup>++</sup>).'],
    [2,M,'Distinguish between membrane-bound and intracellular receptors.','Membrane-bound: on the cell membrane; hormones do not enter, they generate second messengers. Intracellular: inside the cell, mostly nuclear; the hormone-receptor complex regulates gene expression.'],
    [2,M,'Classify hormones on the basis of chemical nature with examples.','(i) Peptide/protein: insulin, glucagon, pituitary and hypothalamic hormones. (ii) Steroids: cortisol, testosterone, estradiol, progesterone. (iii) Iodothyronines: thyroid hormones. (iv) Amino-acid derivatives: epinephrine.'],
    [2,M,'Why are hormone receptors said to be specific?','Each receptor is specific to one hormone only, so a hormone acts only on target cells that have its receptor.'],
    [3,M,'Briefly mention the mechanism of action of FSH.','FSH is a protein hormone: it binds membrane-bound receptors on ovarian cells, forming a hormone-receptor complex without entering the cell; this generates a second messenger (cyclic AMP), which causes biochemical and physiological responses (e.g. ovarian growth).'],
    [3,M,'Explain the action of steroid hormones.','Steroids (e.g. estrogen) enter the cell and bind intracellular (nuclear) receptors; the hormone-receptor complex interacts with the genome, regulating gene expression (mRNA, proteins), leading to physiological responses such as tissue growth and differentiation.'],
    [5,H,'Describe the mechanism of hormone action with neat labelled diagrams.','Receptors are specific proteins in target tissues; binding forms a hormone-receptor complex. (a) Protein hormones (e.g. FSH): membrane-bound receptor, no entry, second messenger (cAMP, IP<sub>3</sub>, Ca<sup>++</sup>), biochemical then physiological responses (Fig. 19.5a). (b) Steroid hormones (e.g. estrogen): enter cell, intracellular/nuclear receptor, complex acts on genome, mRNA, proteins, tissue growth and differentiation (Fig. 19.5b).']
  ]
};

/* ---------- Board Important ---------- */
const board = {
  intro:'Chapter 19 carries <b>6 marks</b> in the 2026-27 I PUC blueprint: <b>one 1-mark</b> and <b>one 5-mark</b> question. Most frequent areas: <b>hormones of the pituitary</b> with functions, <b>disorders</b> (goitre, cretinism, Graves&rsquo; disease, gigantism, acromegaly, dwarfism, diabetes insipidus and mellitus, Addison&rsquo;s disease), <b>insulin vs glucagon</b>, the <b>adrenal gland</b>, the <b>GI hormones</b> and the <b>mechanism of hormone action</b> (diagram).',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Define hormone.', a:'Non-nutrient chemicals acting as intercellular messengers, produced in trace amounts.'},
      {q:'Where is the pituitary located?', a:'In the sella tursica.'},
      {q:'Name the hormone of the pineal gland.', a:'Melatonin.'},
      {q:'Name a hypercalcemic hormone.', a:'Parathyroid hormone (PTH).'},
      {q:'Name a blood pressure lowering hormone.', a:'Atrial natriuretic factor (ANF).'},
      {q:'Name a hyperglycemic hormone.', a:'Glucagon.'},
      {q:'Which hormone deficiency causes diabetes mellitus?', a:'Insulin.'},
      {q:'Which deficiency causes goitre?', a:'Iodine (hypothyroidism).'},
      {q:'Name the emergency hormones.', a:'Adrenaline and noradrenaline.'},
      {q:'What are gonadotrophins?', a:'LH and FSH.'},
      {q:'Name a second messenger.', a:'Cyclic AMP.'},
      {q:'Name the progestational hormone.', a:'Progesterone.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between exocrine and endocrine glands.', a:'Exocrine: with duct. Endocrine: ductless, hormones into blood.'},
      {q:'Distinguish between gigantism and acromegaly.', a:'Excess GH in childhood vs in middle-aged adults (facial disfigurement).'},
      {q:'What is diabetes insipidus?', a:'Water loss and dehydration due to impaired ADH synthesis/release.'},
      {q:'What is cretinism?', a:'Hypothyroidism in pregnancy: stunted growth, mental retardation, deaf-mutism in the baby.'},
      {q:'Give the functions of ANF and erythropoietin.', a:'ANF lowers BP (vasodilation); erythropoietin stimulates RBC formation.'},
      {q:'Distinguish between glucocorticoids and mineralocorticoids.', a:'Cortisol (carbohydrate metabolism) vs aldosterone (water and electrolytes).'},
      {q:'Fill in the target glands: TSH, ACTH, LH/FSH, MSH.', a:'Thyroid; adrenal cortex; gonads; melanocytes.'}
    ]},
    {label:'Short Answer II / Explanatory (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Write the functions of PTH.', a:'Bone resorption, renal '+CA+' reabsorption, '+CA+' absorption from food: hypercalcemic.'},
      {q:'Write the functions of thyroid hormones.', a:'BMR, RBC formation, metabolism of carbohydrates, proteins, fats, water-electrolyte balance.'},
      {q:'Write a note on thymosins.', a:'T-lymphocyte differentiation, antibody production; thymus degenerates in old age.'},
      {q:'Write the functions of the GI tract hormones.', a:'Gastrin, secretin, CCK, GIP.'},
      {q:'Explain the role of insulin and glucagon.', a:'Glucagon: glycogenolysis, gluconeogenesis; insulin: glucose uptake, glycogenesis.'},
      {q:'Mention the mechanism of action of FSH.', a:'Membrane receptor, second messenger (cAMP), response.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'List the hormones of the pituitary gland with their functions.', a:'GH, PRL, TSH, ACTH, LH, FSH, MSH, oxytocin, vasopressin.'},
      {q:'Describe the adrenal gland and the functions of its hormones.', a:'Medulla (catecholamines), cortex: 3 zones, glucocorticoids, mineralocorticoids, androgens.'},
      {q:'Describe the mechanism of hormone action with diagrams.', a:'Protein hormones via membrane receptors and second messengers; steroids via intracellular receptors and the genome.'},
      {q:'Draw a diagram to show the location of endocrine glands in the human body.', a:'NCERT Fig. 19.1 with ten labels.'},
      {q:'Write a note on the endocrine pancreas and diabetes mellitus.', a:'Islets, &alpha;/&beta;-cells, glucagon, insulin, glucose homeostasis, diabetes.'}
    ]}
  ],
  diagrams:[
    {title:'Location of Endocrine Glands', labels:'Hypothalamus, Pituitary, Pineal, Thyroid and Parathyroid, Thymus, Adrenal, Pancreas, Ovary (in female), Testis (in male)'},
    {title:'Mechanism of Hormone Action', labels:'(a) Protein hormone: Hormone, Receptor, Cell membrane, Second messenger (cAMP or Ca<sup>++</sup>), Biochemical and physiological responses. (b) Steroid hormone: Hormone, Hormone-receptor complex, Nucleus, Genome, mRNA, Proteins, Physiological responses'},
    {title:'Pituitary and its Relationship with the Hypothalamus', labels:'Hypothalamus, Hypothalamic neurons, Portal circulation, Anterior pituitary, Posterior pituitary'},
    {title:'Thyroid, Parathyroid and Adrenal Glands', labels:'Thyroid, Trachea, Parathyroid glands (dorsal view); Adrenal gland, Adrenal cortex, Adrenal medulla, Kidney'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Hormone','Non-nutrient chemical that acts as an intercellular messenger and is produced in trace amounts.'],
  ['Endocrine gland','Ductless gland that releases its secretion (hormone) into the blood.'],
  ['Exocrine gland','Gland that pours its secretion through a duct.'],
  ['Endocrine system','Endocrine glands plus hormone-producing diffused tissues and cells.'],
  ['Hypothalamus','Basal part of the diencephalon; its neurosecretory nuclei make releasing and inhibiting hormones.'],
  ['Releasing hormones','Hypothalamic hormones that stimulate pituitary secretion, e.g. GnRH.'],
  ['Inhibiting hormones','Hypothalamic hormones that inhibit pituitary secretion, e.g. somatostatin.'],
  ['GnRH','Gonadotrophin releasing hormone; stimulates release of gonadotrophins.'],
  ['Somatostatin','Hypothalamic hormone that inhibits release of growth hormone.'],
  ['Portal circulation','Blood vessels carrying hypothalamic hormones to the anterior pituitary.'],
  ['Sella tursica','Bony cavity in which the pituitary lies.'],
  ['Adenohypophysis','Pars distalis and pars intermedia of the pituitary.'],
  ['Neurohypophysis','Pars nervosa (posterior pituitary); stores and releases oxytocin and vasopressin.'],
  ['Pars distalis','Anterior pituitary; secretes GH, PRL, TSH, ACTH, LH and FSH.'],
  ['Pars intermedia','Part of the pituitary that secretes only MSH.'],
  ['Gonadotrophins','LH and FSH, which stimulate gonadal activity.'],
  ['Gigantism','Abnormal body growth due to over-secretion of GH.'],
  ['Pituitary dwarfism','Stunted growth due to low secretion of GH.'],
  ['Acromegaly','Severe disfigurement, especially of the face, due to excess GH in adults.'],
  ['Oxytocin','Contracts smooth muscles: uterus at child birth and milk ejection.'],
  ['Vasopressin (ADH)','Stimulates resorption of water and electrolytes in distal tubules; reduces diuresis.'],
  ['Diabetes insipidus','Water loss and dehydration due to impaired ADH synthesis or release.'],
  ['Melatonin','Pineal hormone regulating the 24-hour (diurnal) rhythm.'],
  ['Isthmus','Thin flap of connective tissue joining the two thyroid lobes.'],
  ['Thyroxine (T4)','Tetraiodothyronine, a thyroid hormone; T3 is triiodothyronine.'],
  ['Goitre','Enlarged thyroid with hypothyroidism due to iodine deficiency.'],
  ['Cretinism','Stunted growth, mental retardation, deaf-mutism due to hypothyroidism in pregnancy.'],
  ['Graves&rsquo; disease','Exophthalmic goitre: hyperthyroidism with protruding eyeballs, high BMR, weight loss.'],
  ['Thyrocalcitonin (TCT)','Protein hormone of the thyroid that regulates (lowers) blood calcium.'],
  ['Parathyroid hormone (PTH)','Peptide hormone of the parathyroids; hypercalcemic.'],
  ['Thymosins','Peptide hormones of the thymus; T-lymphocyte differentiation and antibody production.'],
  ['Adrenal medulla','Central tissue of the adrenal gland; secretes catecholamines.'],
  ['Catecholamines','Adrenaline and noradrenaline; emergency (Fight or Flight) hormones.'],
  ['Piloerection','Raising of hairs, an effect of catecholamines.'],
  ['Adrenal cortex','Outer part of the adrenal gland with three zones; secretes corticoids.'],
  ['Glucocorticoids','Corticoids of carbohydrate metabolism; main one is cortisol.'],
  ['Mineralocorticoids','Corticoids of water and electrolyte balance; main one is aldosterone.'],
  ['Addison&rsquo;s disease','Weakness and fatigue due to underproduction of adrenal cortex hormones.'],
  ['Islets of Langerhans','Endocrine part of the pancreas with &alpha;- and &beta;-cells.'],
  ['Glucagon','Hyperglycemic peptide hormone of &alpha;-cells.'],
  ['Insulin','Hypoglycemic peptide hormone of &beta;-cells.'],
  ['Glycogenolysis','Breakdown of glycogen to glucose.'],
  ['Glycogenesis','Conversion of glucose to glycogen.'],
  ['Gluconeogenesis','Formation of glucose from non-carbohydrate sources.'],
  ['Diabetes mellitus','Prolonged hyperglycemia with glucose in urine and ketone bodies.'],
  ['Leydig cells','Interstitial cells of the testis that secrete androgens.'],
  ['Androgens','Male sex hormones, mainly testosterone.'],
  ['Estrogen','Ovarian steroid from growing follicles; female sex characters.'],
  ['Corpus luteum','Ruptured follicle after ovulation; secretes mainly progesterone.'],
  ['Progesterone','Ovarian steroid that supports pregnancy.'],
  ['ANF','Atrial natriuretic factor; atrial peptide that lowers blood pressure.'],
  ['Erythropoietin','Kidney (juxtaglomerular) peptide that stimulates RBC formation.'],
  ['Gastrin','GI hormone stimulating HCl and pepsinogen secretion.'],
  ['Secretin','GI hormone stimulating water and bicarbonate secretion by the pancreas.'],
  ['Cholecystokinin (CCK)','GI hormone stimulating pancreatic enzymes and bile.'],
  ['GIP','Gastric inhibitory peptide; inhibits gastric secretion and motility.'],
  ['Growth factors','Hormones of non-endocrine tissues for growth and repair.'],
  ['Hormone receptor','Specific protein in target tissue to which a hormone binds.'],
  ['Second messenger','Molecule such as cAMP, IP<sub>3</sub> or Ca<sup>++</sup> generated by membrane-receptor hormones.'],
  ['Iodothyronines','Thyroid hormones as a chemical group.']
];

/* ---------- Tree ---------- */
const tree = [
  {kingdom:'Endocrine Glands & Hormones', groups:[
    {name:'Why hormones?', detail:'Neural control is <b>fast but short-lived</b>; nerves do not reach every cell.'},
    {name:'Definition', detail:'<b>Non-nutrient</b> intercellular messengers in <b>trace amounts</b>.'},
    {name:'Glands', detail:'Pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, <b>gonads</b>.'}]},
  {kingdom:'Hypothalamus & Pituitary', groups:[
    {name:'Hypothalamus', detail:'<b>Releasing</b> (GnRH) and <b>inhibiting</b> (somatostatin) hormones; <b>portal circulation</b>.'},
    {name:'Adenohypophysis', detail:'Pars distalis: <b>GH, PRL, TSH, ACTH, LH, FSH</b>; pars intermedia: <b>MSH</b>.'},
    {name:'Neurohypophysis', detail:'Releases <b>oxytocin</b> and <b>vasopressin (ADH)</b>.'}]},
  {kingdom:'Pineal, Thyroid & Parathyroid', groups:[
    {name:'Pineal', detail:'<b>Melatonin</b>: 24-hour (diurnal) rhythm.'},
    {name:'Thyroid', detail:'<b>T4, T3</b> (BMR) and <b>TCT</b>; goitre, cretinism, Graves&rsquo;.'},
    {name:'Parathyroid', detail:'<b>PTH</b>: hypercalcemic.'}]},
  {kingdom:'Thymus & Adrenal', groups:[
    {name:'Thymus', detail:'<b>Thymosins</b>: T-lymphocytes, antibodies.'},
    {name:'Medulla', detail:'<b>Adrenaline, noradrenaline</b>: Fight or Flight.'},
    {name:'Cortex', detail:'<b>Cortisol</b> (glucocorticoid), <b>aldosterone</b> (mineralocorticoid).'}]},
  {kingdom:'Pancreas', groups:[
    {name:'Islets', detail:'<b>&alpha;-cells</b> glucagon, <b>&beta;-cells</b> insulin.'},
    {name:'Glucagon', detail:'Glycogenolysis, gluconeogenesis: <b>hyperglycemic</b>.'},
    {name:'Insulin', detail:'Glucose uptake, glycogenesis: <b>hypoglycemic</b>.'}]},
  {kingdom:'Testis & Ovary', groups:[
    {name:'Testis', detail:'<b>Leydig cells</b>: androgens (testosterone).'},
    {name:'Ovary', detail:'<b>Estrogen</b> from growing follicles.'},
    {name:'Corpus luteum', detail:'<b>Progesterone</b>: supports pregnancy.'}]},
  {kingdom:'Heart, Kidney & GI Tract', groups:[
    {name:'Heart', detail:'<b>ANF</b> lowers blood pressure.'},
    {name:'Kidney', detail:'<b>Erythropoietin</b>: RBC formation.'},
    {name:'GI tract', detail:'<b>Gastrin, secretin, CCK, GIP</b>.'}]},
  {kingdom:'Mechanism of Hormone Action', groups:[
    {name:'Receptors', detail:'Specific proteins: <b>membrane-bound</b> or <b>intracellular</b>.'},
    {name:'Protein hormones', detail:'Do not enter; <b>second messengers</b> (cAMP, IP<sub>3</sub>, Ca<sup>++</sup>).'},
    {name:'Steroid hormones', detail:'Hormone-receptor complex acts on the <b>genome</b>.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Hypothalamus', organ:'Base of diencephalon', purpose:'Controls the pituitary', structuralChange:'Neurosecretory nuclei', keyFeature:'GnRH, somatostatin', example:'GnRH releases gonadotrophins'},
  {name:'Anterior pituitary', organ:'Pars distalis', purpose:'Trophic control of other glands', structuralChange:'Portal circulation from hypothalamus', keyFeature:'GH, PRL, TSH, ACTH, LH, FSH', example:'Excess GH: gigantism'},
  {name:'Posterior pituitary', organ:'Pars nervosa', purpose:'Stores and releases two hormones', structuralChange:'Direct neural link to hypothalamus', keyFeature:'Oxytocin, vasopressin', example:'Low ADH: diabetes insipidus'},
  {name:'Pineal', organ:'Dorsal forebrain', purpose:'Diurnal rhythm', structuralChange:'Small gland on the forebrain', keyFeature:'Melatonin', example:'Sleep-wake cycle'},
  {name:'Thyroid', organ:'Neck, around trachea', purpose:'Basal metabolic rate', structuralChange:'Two lobes + isthmus; follicles', keyFeature:'T4, T3, TCT', example:'Iodine deficiency: goitre'},
  {name:'Parathyroid', organ:'Back of thyroid (4)', purpose:'Raise blood calcium', structuralChange:'One pair in each thyroid lobe', keyFeature:'PTH (hypercalcemic)', example:'Bone resorption'},
  {name:'Thymus', organ:'Behind sternum', purpose:'Immunity', structuralChange:'Lobular; degenerates with age', keyFeature:'Thymosins', example:'T-lymphocyte differentiation'},
  {name:'Adrenal medulla', organ:'Centre of adrenal', purpose:'Emergency response', structuralChange:'Central tissue', keyFeature:'Adrenaline, noradrenaline', example:'Fight or Flight'},
  {name:'Adrenal cortex', organ:'Outer adrenal', purpose:'Metabolism, salt-water balance', structuralChange:'Three zones', keyFeature:'Cortisol, aldosterone', example:'Low output: Addison&rsquo;s disease'},
  {name:'Pancreas (islets)', organ:'Composite gland', purpose:'Glucose homeostasis', structuralChange:'1-2 million islets', keyFeature:'Glucagon (&alpha;), insulin (&beta;)', example:'Diabetes mellitus'},
  {name:'Testis', organ:'Scrotal sac', purpose:'Male sex hormones', structuralChange:'Leydig cells between tubules', keyFeature:'Testosterone', example:'Low pitch of voice'},
  {name:'Ovary', organ:'Abdomen', purpose:'Female sex hormones', structuralChange:'Follicles, corpus luteum', keyFeature:'Estrogen, progesterone', example:'Supports pregnancy'},
  {name:'Heart, kidney, GI tract', organ:'Non-endocrine organs', purpose:'BP, RBC, digestion', structuralChange:'Scattered endocrine cells', keyFeature:'ANF, erythropoietin, GI peptides', example:'ANF lowers BP'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Chemical Coordination and Integration',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Make one master table with four columns: <b>gland, location, hormone, function</b>. Add a fifth column for <b>disorders</b>. Almost the whole chapter fits into this table.',
    'Draw NCERT <b>Fig. 19.1</b> (location of endocrine glands) from memory with all labels. It is the most likely 5-mark diagram, together with <b>Fig. 19.5</b> (mechanism of hormone action).',
    'For the pituitary, learn the order <b>GH, PRL, TSH, ACTH, LH, FSH</b> (pars distalis), then <b>MSH</b> (pars intermedia), then <b>oxytocin and vasopressin</b> (released by the neurohypophysis but made in the hypothalamus).',
    'Learn hormone pairs that act opposite each other: <b>insulin vs glucagon</b> (blood sugar), <b>PTH vs TCT</b> (blood calcium), <b>gastrin vs GIP</b> (gastric secretion).',
    'Practise the NCERT exercises: list the hormones of each gland, fill the target-gland table (TSH, ACTH, LH/FSH, MSH) and give examples (hyperglycemic, hypercalcemic, gonadotrophic, progestational, BP-lowering).'
  ],
  neet:[
    'Source traps: <b>oxytocin and ADH</b> are made in the <b>hypothalamus</b>, not the posterior pituitary; <b>progesterone</b> comes from the <b>corpus luteum</b>, estrogen from <b>growing follicles</b>; <b>erythropoietin</b> from <b>juxtaglomerular cells</b>; <b>ANF</b> from the <b>atrial wall</b>.',
    'Disorder traps: excess GH in children <b>gigantism</b>, in adults <b>acromegaly</b>; low GH <b>dwarfism</b>; low ADH <b>diabetes insipidus</b>; low insulin <b>diabetes mellitus</b>; iodine deficiency <b>goitre</b>; hypothyroidism in pregnancy <b>cretinism</b>; hyperthyroidism <b>Graves&rsquo; disease</b>; low adrenal cortex <b>Addison&rsquo;s disease</b>.',
    'Order traps: adrenal cortex from inside: <b>reticularis, fasciculata, glomerulosa</b>; <b>four</b> parathyroids; <b>1-2 million</b> islets forming <b>1-2 per cent</b> of the pancreas; <b>four</b> GI hormones.',
    'Chemical nature: <b>peptides</b> (insulin, glucagon, PTH, ANF, GI hormones, pituitary and hypothalamic hormones), <b>steroids</b> (cortisol, testosterone, estradiol, progesterone), <b>iodothyronines</b> (thyroid), <b>amino-acid derivative</b> (epinephrine). Peptides use <b>second messengers</b>; steroids act on the <b>genome</b>.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch19-assets/ncert-fig-19-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Location of Endocrine Glands', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Hypothalamus, Pituitary, Pineal, Thyroid and Parathyroid, Thymus, Adrenal, Pancreas, Ovary (in female), Testis (in male)', src:'ncert-fig-19-1.jpg', ncert:'Fig. 19.1'},
  {key:'tier1', fig:'Mechanism of Protein Hormone Action', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Hormone (e.g. FSH), Receptor, Cell membrane, Generation of second messenger (cyclic AMP or Ca<sup>++</sup>), Biochemical responses, Physiological responses (e.g. ovarian growth)', src:'ncert-fig-19-5a.jpg', ncert:'Fig. 19.5 (a)'},
  {key:'tier1', fig:'Mechanism of Steroid Hormone Action', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Hormone (e.g. estrogen), Cell membrane, Hormone-receptor complex, Nucleus, Genome, mRNA, Proteins, Physiological responses (tissue growth and differentiation)', src:'ncert-fig-19-5b.jpg', ncert:'Fig. 19.5 (b)'},
  {key:'tier2', fig:'Pituitary and its Relationship with Hypothalamus', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Hypothalamus, Hypothalamic neurons, Portal circulation, Anterior pituitary, Posterior pituitary', src:'ncert-fig-19-2.jpg', ncert:'Fig. 19.2'},
  {key:'tier2', fig:'Position of Thyroid and Parathyroid', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'(a) Ventral side: Thyroid, Trachea; (b) Dorsal side: Parathyroid glands', src:'ncert-fig-19-3.jpg', ncert:'Fig. 19.3'},
  {key:'tier2', fig:'Adrenal Gland', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'(a) Adrenal gland above kidney; (b) Adrenal cortex, Adrenal medulla', src:'ncert-fig-19-4.jpg', ncert:'Fig. 19.4'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
