/* PU-I Ch16 — Excretory Products and their Elimination: KCET practice, descriptive questions, board important,
   glossary, tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch16.html by the kit builder.
   Facts follow NCERT Class 11 Ch 16 (reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';
const OSM='mOsmol L<sup>&minus;1</sup>';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'wastes': [
    ['recall',E,'Animals excreting ammonia are called:',['Ammonotelic','Ureotelic','Uricotelic','Aminotelic'],'NCERT 16 intro.'],
    ['recall',M,'Which group is uricotelic?',['Birds','Mammals','Bony fishes','Marine fishes'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'Flame cells in flatworms, nephridia in earthworm, Malpighian tubules in insects.',['A. Planaria','B. Earthworm','C. Cockroach'],['i. Malpighian tubules','ii. Flame cells','iii. Nephridia']],
    ['statement',H,'Which of the following is/are correct?\n(i) Ammonia is the most toxic nitrogenous waste\n(ii) Marine fishes are ammonotelic\n(iii) Urea is formed in the liver',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Marine fishes are ureotelic.'],
    ['recall',M,'Green glands are the excretory organs of:',['Prawn','Earthworm','Cockroach','Planaria'],'NCERT.'],
    ['recall',H,'Protonephridia are primarily concerned with:',['Ionic and fluid volume regulation','Excretion of uric acid','Respiration','Digestion'],'Osmoregulation.']
  ],
  'system': [
    ['diagram',M,'In NCERT Fig. 16.2 (L.S. of kidney), the cortical extensions marked ? between the medullary pyramids are',['Columns of Bertini','Calyces','Renal pelvis','Nephrons'],'Renal columns.'],
    ['diagram',E,'In NCERT Fig. 16.1 (human urinary system), the tube marked ? that carries urine from the kidney to the urinary bladder',['Ureter','Urethra','Renal vein','Dorsal aorta'],'NCERT 16.1.'],
    ['recall',M,'Human kidneys lie between the levels of:',['Last thoracic and third lumbar vertebrae','First and third thoracic vertebrae','Third and fifth lumbar vertebrae','Cervical vertebrae'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 16.1.',['A. Hilum','B. Calyces','C. Medullary pyramids'],['i. Projections of renal pelvis','ii. Conical masses of medulla','iii. Notch on the concave surface']],
    ['statement',H,'Which of the following is/are correct?\n(i) Each kidney weighs 120-170 g\n(ii) Each kidney has about one lakh nephrons\n(iii) The outer layer of the kidney is a tough capsule',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Nearly one million nephrons.'],
    ['recall',E,'The functional unit of the kidney is:',['Nephron','Neuron','Hilum','Ureter'],'NCERT.']
  ],
  'nephron': [
    ['diagram',M,'In NCERT Fig. 16.3 (nephron with blood vessels), the straight tube marked ? into which the DCTs of many nephrons open',['Collecting duct','Vasa recta','Henle\'s loop','Efferent arteriole'],'NCERT 16.1.'],
    ['diagram',M,'In NCERT Fig. 16.4 (Malpighian body), the double walled cup marked ? enclosing the glomerulus',['Bowman\'s capsule','Proximal convoluted tubule','Efferent arteriole','Renal pelvis'],'NCERT.'],
    ['recall',M,'Malpighian body is formed by:',['Glomerulus and Bowman\'s capsule','PCT and DCT','Loop of Henle and vasa recta','Collecting duct and pelvis'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 16.1.',['A. Afferent arteriole','B. Efferent arteriole','C. Vasa recta'],['i. Parallel to Henle\'s loop','ii. Forms glomerulus','iii. Forms peritubular capillaries']],
    ['statement',H,'Which of the following is/are correct?\n(i) Most nephrons are cortical\n(ii) Juxta medullary nephrons have short loops of Henle\n(iii) Vasa recta is reduced in cortical nephrons',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Juxta medullary nephrons have long loops.'],
    ['recall',H,'The parts of the nephron situated in the cortex are:',['Malpighian corpuscle, PCT and DCT','Loop of Henle only','Collecting duct only','Loop of Henle and vasa recta'],'NCERT.']
  ],
  'formation': [
    ['recall',E,'GFR in a healthy individual is about:',['125 ml/min','1200 ml/min','180 ml/min','25 ml/min'],'NCERT 16.2.'],
    ['recall',M,'Filtration slits are found between:',['Podocytes','Endothelial cells','PCT cells','JG cells'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 16.2.',['A. GFR','B. Filtrate per day','C. Urine per day'],['i. 180 litres','ii. About 1.5 litres','iii. 125 ml/minute']],
    ['statement',H,'Which of the following is/are correct?\n(i) Proteins are not filtered into Bowman\'s capsule\n(ii) Nitrogenous wastes are reabsorbed actively\n(iii) Nearly 99% of the filtrate is reabsorbed',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Nitrogenous wastes are reabsorbed passively.'],
    ['recall',M,'JGA is a sensitive region formed by modified cells of:',['DCT and afferent arteriole','PCT and efferent arteriole','Collecting duct and vasa recta','Henle\'s loop and glomerulus'],'NCERT.'],
    ['recall',H,'Tubular cells secrete into the filtrate:',['H<sup>+</sup>, K<sup>+</sup> and ammonia','Glucose and amino acids','Proteins','Na<sup>+</sup> and HCO<sub>3</sub><sup>&minus;</sup>'],'NCERT.']
  ],
  'tubules': [
    ['diagram',M,'In NCERT Fig. 16.5 (reabsorption and secretion), the segment marked ? that reabsorbs nutrients and NaCl and secretes H<sup>+</sup> and NH<sub>3</sub>',['Proximal convoluted tubule','Distal convoluted tubule','Collecting duct','Thin ascending limb'],'NCERT 16.3.'],
    ['recall',M,'The segment impermeable to water is:',['Ascending limb of Henle\'s loop','Descending limb of Henle\'s loop','PCT','Collecting duct'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 16.3.',['A. PCT','B. Descending limb','C. DCT'],['i. Conditional reabsorption of Na<sup>+</sup>','ii. Brush border epithelium','iii. Permeable to water only']],
    ['statement',H,'Which of the following is/are correct?\n(i) PCT reabsorbs 70-80% of electrolytes and water\n(ii) Filtrate gets concentrated in the ascending limb\n(iii) Collecting duct can reabsorb large amounts of water',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Filtrate gets diluted in the ascending limb.'],
    ['recall',E,'The PCT is lined by:',['Simple cuboidal brush border epithelium','Stratified squamous epithelium','Ciliated columnar epithelium','Transitional epithelium'],'NCERT.'],
    ['recall',H,'Small amounts of urea pass into the medullary interstitium from the:',['Collecting duct','PCT','Bowman\'s capsule','DCT'],'NCERT.']
  ],
  'concentration': [
    ['diagram',M,'In NCERT Fig. 16.6 (counter current mechanism), the U-shaped vessel marked ? whose blood flows in a counter current beside Henle\'s loop',['Vasa recta','Collecting duct','Afferent arteriole','Ureter'],'NCERT 16.4.'],
    ['recall',M,'The osmolarity gradient of the medulla is mainly due to:',['NaCl and urea','Glucose and proteins','K<sup>+</sup> and H<sup>+</sup>','Amino acids'],'NCERT 16.4.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 16.4.',['A. Ascending limb','B. Collecting tubule','C. Ascending vasa recta'],['i. Returns urea to interstitium','ii. Returns NaCl to interstitium','iii. Transports NaCl out']],
    ['statement',H,'Which of the following is/are correct?\n(i) Filtrate flows in opposite directions in the two limbs of Henle\'s loop\n(ii) The cortex has an osmolarity of 1200 '+OSM+'\n(iii) Human urine can be about four times as concentrated as the filtrate',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Cortex is about 300.'],
    ['recall',M,'Concentrated urine is formed with the help of:',['Henle\'s loop and vasa recta','Glomerulus and PCT','Bladder and urethra','Hilum and ureter'],'NCERT.'],
    ['recall',H,'NaCl transported by the ascending limb is exchanged with the:',['Descending limb of vasa recta','Collecting duct','PCT','Afferent arteriole'],'NCERT.']
  ],
  'regulation': [
    ['recall',E,'ADH is released from the:',['Neurohypophysis','Adrenal cortex','Adenohypophysis','Kidney'],'NCERT 16.5.'],
    ['recall',M,'A fall in GFR causes the JG cells to release:',['Renin','ANF','ADH','Insulin'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 16.5.',['A. Aldosterone','B. ANF','C. Angiotensin II'],['i. Powerful vasoconstrictor','ii. Na<sup>+</sup> and water reabsorption','iii. Vasodilation']],
    ['statement',H,'Which of the following is/are correct?\n(i) ADH prevents diuresis\n(ii) ANF increases blood pressure\n(iii) Angiotensin II stimulates the adrenal cortex',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'ANF decreases blood pressure.'],
    ['recall',M,'Renin converts angiotensinogen into:',['Angiotensin I','Angiotensin II','Aldosterone','Vasopressin'],'NCERT.'],
    ['recall',H,'ANF acts as a check on:',['Renin-angiotensin mechanism','Micturition reflex','Counter current mechanism','Glomerular filtration'],'NCERT.']
  ],
  'micturition': [
    ['recall',E,'The process of release of urine is:',['Micturition','Diuresis','Filtration','Ultra filtration'],'NCERT 16.6.'],
    ['recall',M,'Urine is slightly acidic with a pH of about:',['6.0','7.4','8.5','4.5'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 16.7-16.8.',['A. Uremia','B. Renal calculi','C. Glycosuria'],['i. Crystallised salt stones','ii. Glucose in urine','iii. Urea in blood']],
    ['statement',H,'Which of the following is/are correct?\n(i) Heparin is added before haemodialysis\n(ii) Dialysing fluid contains nitrogenous wastes\n(iii) Lungs remove about 200 mL CO<sub>2</sub> per minute',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Dialysing fluid lacks nitrogenous wastes.'],
    ['recall',M,'Sebaceous glands eliminate through sebum:',['Sterols, hydrocarbons and waxes','Urea and NaCl','Bilirubin and biliverdin','Ammonia'],'NCERT 16.7.'],
    ['recall',H,'An adult human excretes urea per day about:',['25-30 g','2-3 g','100 g','250 g'],'NCERT.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'wastes': [
    [1,E,'Which is the most toxic nitrogenous waste?','Ammonia.'],
    [1,E,'Name the excretory structures of cockroach.','Malpighian tubules.'],
    [2,M,'Define ammonotelism and give two examples.','Excretion of ammonia; many bony fishes, aquatic amphibians and aquatic insects.'],
    [2,M,'Why are birds and reptiles uricotelic?','Uric acid is the least toxic and can be excreted as pellet or paste with minimum water loss, conserving water on land.'],
    [3,M,'Name the excretory structures of Planaria, earthworm, cockroach and prawn and give their role.','Planaria: protonephridia (flame cells), mainly osmoregulation; earthworm: nephridia, remove nitrogenous wastes and keep fluid and ionic balance; cockroach: Malpighian tubules, nitrogenous wastes and osmoregulation; prawn: antennal (green) glands.']
  ],
  'system': [
    [1,E,'Where are the kidneys located?','Between the last thoracic and third lumbar vertebrae, close to the dorsal inner wall of the abdominal cavity.'],
    [1,E,'What are columns of Bertini?','Extensions of the cortex between the medullary pyramids.'],
    [2,M,'Give the size and weight of an adult human kidney.','10-12 cm long, 5-7 cm wide, 2-3 cm thick; 120-170 g.'],
    [2,M,'Name the parts of the human excretory system.','A pair of kidneys, a pair of ureters, a urinary bladder and a urethra.'],
    [5,H,'Draw a labelled diagram of the L.S. of the human kidney and describe its structure.','Draw NCERT Fig. 16.2 with medullary pyramid, renal column, calyx, cortex, renal capsule, renal pelvis, renal artery, renal vein, ureter. Bean shaped, 10-12 cm; hilum on the inner concave surface; renal pelvis with calyces; tough outer capsule; outer cortex and inner medulla; medullary pyramids project into calyces; cortex extends as columns of Bertini; about one million nephrons per kidney.']
  ],
  'nephron': [
    [1,E,'What is the Malpighian body?','The glomerulus together with Bowman\'s capsule.'],
    [1,E,'What is vasa recta?','A U-shaped vessel of the peritubular network running parallel to Henle\'s loop.'],
    [2,M,'Distinguish between cortical and juxta medullary nephrons.','Cortical: majority, short loop of Henle, vasa recta absent or reduced; juxta medullary: very long loop deep into the medulla, vasa recta present.'],
    [3,M,'Describe the blood supply of a nephron.','Afferent arteriole (branch of renal artery) forms the glomerulus; blood leaves by the efferent arteriole, which forms peritubular capillaries around the tubule; a vessel of this network forms the U-shaped vasa recta parallel to Henle\'s loop.'],
    [5,H,'Draw a labelled diagram of a nephron showing blood vessels, duct and tubule, and describe its parts.','Draw NCERT Fig. 16.3 with afferent arteriole, efferent arteriole, glomerulus, Bowman\'s capsule, PCT, DCT, descending and ascending limbs of Henle\'s loop, collecting duct, vasa recta. Glomerulus + Bowman\'s capsule = Malpighian body; PCT → Henle\'s loop → DCT → collecting duct → renal pelvis; corpuscle, PCT and DCT in cortex, loop in medulla; cortical and juxta medullary nephrons.']
  ],
  'formation': [
    [1,E,'What is GFR?','The amount of filtrate formed by the kidneys per minute; about 125 ml/min.'],
    [1,E,'What are podocytes?','Epithelial cells of Bowman\'s capsule arranged to leave filtration slits.'],
    [2,M,'Why is glomerular filtration called ultra filtration?','Blood is filtered so finely through three layers that all plasma constituents except proteins pass into Bowman\'s capsule.'],
    [3,M,'What is JGA? How does it regulate GFR?','A sensitive region formed by modified cells of the DCT and afferent arteriole at their contact; a fall in GFR activates JG cells to release renin, which stimulates glomerular blood flow and brings GFR back to normal.'],
    [5,H,'Describe the process of urine formation.','Glomerular filtration: 1100-1200 ml blood/min filtered by glomerular blood pressure through endothelium, basement membrane and Bowman\'s epithelium (podocytes, slit pores); ultra filtration; GFR 125 ml/min = 180 L/day; JGA regulates GFR. Reabsorption: about 99% reabsorbed; glucose, amino acids, Na<sup>+</sup> actively, nitrogenous wastes and water passively. Secretion: H<sup>+</sup>, K<sup>+</sup>, ammonia secreted; maintains ionic and acid-base balance.']
  ],
  'tubules': [
    [1,E,'Which part of the nephron has a brush border?','Proximal convoluted tubule (PCT).'],
    [1,E,'Which limb of Henle\'s loop is impermeable to water?','The ascending limb.'],
    [2,M,'Differentiate between the descending and ascending limbs of Henle\'s loop.','Descending: permeable to water, almost impermeable to electrolytes, filtrate concentrated; ascending: impermeable to water, transports electrolytes, filtrate diluted.'],
    [3,M,'Explain the role of the PCT.','Simple cuboidal brush border epithelium increases surface area; reabsorbs nearly all nutrients and 70-80% of electrolytes and water; maintains pH and ionic balance by secreting H<sup>+</sup> and ammonia and absorbing HCO<sub>3</sub><sup>&minus;</sup>.'],
    [3,M,'Describe the functions of the DCT and the collecting duct.','DCT: conditional reabsorption of Na<sup>+</sup> and water, reabsorbs HCO<sub>3</sub><sup>&minus;</sup>, secretes H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub>. Collecting duct: reabsorbs large amounts of water for concentrated urine, passes small amounts of urea into the medulla, secretes H<sup>+</sup> and K<sup>+</sup>.']
  ],
  'concentration': [
    [1,E,'Which two structures form the counter current?','Henle\'s loop and vasa recta.'],
    [1,E,'What is the osmolarity of the inner medulla?','About 1200 '+OSM+'.'],
    [2,M,'Why is it called a counter current?','Filtrate in the two limbs of Henle\'s loop, and blood in the two limbs of vasa recta, flow in opposite directions.'],
    [3,M,'How does urea help in the counter current mechanism?','Small amounts of urea enter the thin segment of the ascending limb and are transported back to the interstitium by the collecting tubule, adding to the medullary osmotic gradient.'],
    [5,H,'Explain the counter current mechanism with a diagram.','Draw NCERT Fig. 16.6. Henle\'s loop and vasa recta flow in opposite directions; gradient from 300 '+OSM+' (cortex) to 1200 '+OSM+' (inner medulla) by NaCl and urea; ascending limb transports NaCl, exchanged with descending vasa recta, returned by ascending vasa recta; urea returned by collecting tubule; water passes out of the collecting tubule, concentrating urine nearly four times.']
  ],
  'regulation': [
    [1,E,'What is the other name of ADH?','Vasopressin.'],
    [1,E,'Where is ANF released from?','The atria of the heart.'],
    [2,M,'How does ADH regulate kidney function?','On fluid loss osmoreceptors stimulate the hypothalamus to release ADH from the neurohypophysis; it increases water reabsorption from latter parts of the tubule, preventing diuresis; it also constricts vessels and raises BP.'],
    [3,M,'Explain the role of ANF.','Increased blood flow to the atria releases ANF; it causes vasodilation and decreases blood pressure, acting as a check on the renin-angiotensin mechanism.'],
    [5,H,'Explain the regulation of kidney function by hormonal feedback mechanisms.','Osmoreceptors → hypothalamus → ADH (neurohypophysis) → water reabsorption, vasoconstriction. Fall in GFR → JG cells → renin → angiotensinogen → angiotensin I → angiotensin II (vasoconstrictor, raises GFR) → adrenal cortex → aldosterone → Na<sup>+</sup> and water reabsorption from distal tubule (renin-angiotensin mechanism). ANF from atria: vasodilation, lower BP, checks renin-angiotensin.']
  ],
  'micturition': [
    [1,E,'What is uremia?','Accumulation of urea in blood.'],
    [1,E,'Name the anticoagulant used in haemodialysis.','Heparin.'],
    [2,M,'What are renal calculi and glomerulonephritis?','Renal calculi: stones of crystallised salts (oxalates) in the kidney; glomerulonephritis: inflammation of the glomeruli.'],
    [3,M,'Explain the micturition reflex.','Bladder fills and stretches; stretch receptors signal the CNS; CNS sends motor messages to contract bladder smooth muscles and relax the urethral sphincter; urine is released.'],
    [5,H,'Describe haemodialysis and the role of other organs in excretion.','Blood from an artery with heparin is pumped into an artificial kidney with a coiled cellophane tube in dialysing fluid (like plasma but no nitrogenous wastes); wastes move out by concentration gradient; anti-heparin added and blood returned through a vein. Lungs remove CO<sub>2</sub> (about 200 mL/min) and water; liver secretes bile (bilirubin, biliverdin, cholesterol, steroid hormones, vitamins, drugs); sweat (NaCl, urea, lactic acid); sebum (sterols, hydrocarbons, waxes); saliva.']
  ]
};

/* ---------- Board important ---------- */
const board = {
  intro:'Chapter 16 carries <b>6 marks</b> in the 2026-27 I PUC blueprint: <b>one 1-mark</b> and <b>one 5-mark</b> question. Most frequent areas: <b>ammonotelism, ureotelism, uricotelism</b>, the <b>structure of the kidney and nephron</b>, <b>urine formation</b>, <b>functions of the tubules</b>, the <b>counter current mechanism</b> and <b>regulation by ADH, renin-angiotensin and ANF</b>. The labelled diagram of the <b>nephron with blood vessels</b> (Fig. 16.3) is the most likely diagram, followed by the <b>L.S. of the kidney</b> (Fig. 16.2).',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Name the most toxic nitrogenous waste.', a:'Ammonia.'},
      {q:'Name the excretory organs of insects.', a:'Malpighian tubules.'},
      {q:'What is the functional unit of the kidney?', a:'Nephron.'},
      {q:'What is GFR in a healthy person?', a:'About 125 ml/minute (180 litres per day).'},
      {q:'What are podocytes?', a:'Epithelial cells of Bowman\'s capsule that leave filtration slits.'},
      {q:'Which part of the nephron has a brush border?', a:'PCT.'},
      {q:'What is the other name of ADH?', a:'Vasopressin.'},
      {q:'What is uremia?', a:'Accumulation of urea in blood.'},
      {q:'What does glycosuria indicate?', a:'Diabetes mellitus.'},
      {q:'What are renal calculi?', a:'Stones of crystallised salts (oxalates) in the kidney.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between ammonotelism and uricotelism.', a:'Ammonotelism: ammonia excreted (bony fishes, aquatic amphibians); uricotelism: uric acid excreted with minimum water loss (reptiles, birds, land snails, insects).'},
      {q:'What is the Malpighian body?', a:'Glomerulus with Bowman\'s capsule; also called renal corpuscle.'},
      {q:'Distinguish between cortical and juxta medullary nephrons.', a:'Cortical: short loop, vasa recta reduced; juxta medullary: long loop deep into the medulla.'},
      {q:'What is JGA? Give its role.', a:'Region of modified DCT and afferent arteriole cells; releases renin when GFR falls.'},
      {q:'What is the role of ANF?', a:'Causes vasodilation, lowers BP; checks the renin-angiotensin mechanism.'},
      {q:'Explain the micturition reflex.', a:'Stretch receptors → CNS → bladder contracts and urethral sphincter relaxes → urine released.'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Describe the functions of PCT, Henle\'s loop and DCT.', a:'PCT: nutrients and 70-80% electrolytes and water reabsorbed, H<sup>+</sup>, NH<sub>3</sub> secreted; Henle\'s loop: descending permeable to water, ascending to electrolytes; DCT: conditional Na<sup>+</sup> and water reabsorption, secretes H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub>.'},
      {q:'Explain glomerular filtration.', a:'Glomerular blood pressure filters blood through 3 layers; podocytes leave slit pores; all except proteins pass (ultra filtration); GFR 125 ml/min.'},
      {q:'Explain the renin-angiotensin mechanism.', a:'Fall in GFR → renin → angiotensinogen → angiotensin I → II (vasoconstrictor) → aldosterone → Na<sup>+</sup> and water reabsorption → BP and GFR rise.'},
      {q:'Describe haemodialysis.', a:'Artificial kidney with cellophane tube in dialysing fluid; heparin before, anti-heparin after; wastes leave by concentration gradient.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Draw a labelled diagram of a nephron with blood vessels and explain urine formation.', a:'Fig. 16.3; filtration, reabsorption, secretion; GFR 125 ml/min, 99% reabsorbed.'},
      {q:'Draw a labelled diagram of the L.S. of the kidney and describe it.', a:'Fig. 16.2; hilum, pelvis, calyces, capsule, cortex, medulla, pyramids, columns of Bertini.'},
      {q:'Explain the counter current mechanism.', a:'Fig. 16.6; Henle\'s loop and vasa recta; 300 → 1200 '+OSM+' by NaCl and urea; urine four times concentrated.'}
    ]}
  ],
  diagrams:[
    {title:'Diagrammatic representation of a nephron showing blood vessels, duct and tubule (Fig. 16.3)', labels:'Afferent arteriole, efferent arteriole, glomerulus, Bowman\'s capsule, proximal convoluted tubule, distal convoluted tubule, descending limb of loop of Henle, ascending limb of loop of Henle, Henle\'s loop, collecting duct, vasa recta'},
    {title:'Longitudinal section (diagrammatic) of kidney (Fig. 16.2)', labels:'Medullary pyramid, renal column, calyx, renal artery, renal vein, cortex, renal pelvis, renal capsule, ureter'},
    {title:'Diagrammatic representation of the counter current mechanism (Fig. 16.6)', labels:'Bowman\'s capsule, afferent arteriole, glomerulus, efferent arteriole, cortex, outer medulla, inner medulla, vasa recta, nephron, 300-1200 mOsmol L<sup>&minus;1</sup>'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Excretion','Removal of metabolic wastes such as ammonia, urea, uric acid, CO<sub>2</sub> and excess ions.'],
  ['Ammonotelism','Excretion of ammonia; bony fishes, aquatic amphibians, aquatic insects.'],
  ['Ureotelism','Excretion of urea; mammals, terrestrial amphibians, marine fishes.'],
  ['Uricotelism','Excretion of uric acid as pellet or paste; reptiles, birds, land snails, insects.'],
  ['Protonephridia','Flame cells; excretory and osmoregulatory structures of Platyhelminthes, rotifers, some annelids and Amphioxus.'],
  ['Nephridia','Tubular excretory structures of earthworms and other annelids.'],
  ['Malpighian tubules','Excretory structures of most insects including cockroaches.'],
  ['Green glands','Antennal glands; excretory structures of crustaceans like prawns.'],
  ['Osmoregulation','Regulation of ionic and fluid volume of the body.'],
  ['Kidney','Reddish brown, bean shaped excretory organ; 10-12 cm long, 120-170 g.'],
  ['Hilum','Notch on the inner concave surface of the kidney; ureter, vessels and nerves enter.'],
  ['Renal pelvis','Broad funnel shaped space inner to the hilum.'],
  ['Calyces','Projections of the renal pelvis into which medullary pyramids project.'],
  ['Cortex','Outer zone of the kidney.'],
  ['Medulla','Inner zone of the kidney, divided into medullary pyramids.'],
  ['Medullary pyramids','Conical masses of the medulla projecting into the calyces.'],
  ['Columns of Bertini','Renal columns; extensions of the cortex between medullary pyramids.'],
  ['Nephron','Functional unit of the kidney; about one million per kidney.'],
  ['Glomerulus','Tuft of capillaries formed by the afferent arteriole.'],
  ['Afferent arteriole','Branch of the renal artery that forms the glomerulus.'],
  ['Efferent arteriole','Vessel that carries blood away from the glomerulus.'],
  ['Bowman\'s capsule','Double walled cup at the start of the renal tubule enclosing the glomerulus.'],
  ['Malpighian body','Renal corpuscle; glomerulus with Bowman\'s capsule.'],
  ['PCT','Proximal convoluted tubule; highly coiled, brush border, major reabsorption.'],
  ['Henle\'s loop','Hairpin shaped part of the tubule with descending and ascending limbs.'],
  ['DCT','Distal convoluted tubule; conditional reabsorption of Na<sup>+</sup> and water.'],
  ['Collecting duct','Straight duct receiving DCTs of many nephrons; opens into the renal pelvis.'],
  ['Cortical nephron','Nephron with a short loop of Henle extending only a little into the medulla.'],
  ['Juxta medullary nephron','Nephron with a very long loop of Henle running deep into the medulla.'],
  ['Peritubular capillaries','Capillary network around the renal tubule formed by the efferent arteriole.'],
  ['Vasa recta','U-shaped vessel running parallel to Henle\'s loop.'],
  ['Glomerular filtration','Filtration of blood by the glomerulus into Bowman\'s capsule.'],
  ['Podocytes','Epithelial cells of Bowman\'s capsule that leave filtration slits.'],
  ['Slit pores','Minute filtration slits between podocytes.'],
  ['Ultra filtration','Fine filtration in which all plasma constituents except proteins pass.'],
  ['GFR','Glomerular filtration rate; about 125 ml/minute, 180 L/day.'],
  ['JGA','Juxta glomerular apparatus; modified cells of DCT and afferent arteriole; releases renin.'],
  ['Reabsorption','Return of useful substances from the filtrate into blood; about 99%.'],
  ['Tubular secretion','Secretion of H<sup>+</sup>, K<sup>+</sup> and ammonia into the filtrate.'],
  ['Brush border','Microvilli on PCT cells that increase surface area for reabsorption.'],
  ['Counter current','Flow in opposite directions in the two limbs of Henle\'s loop and of vasa recta.'],
  ['Counter current mechanism','Arrangement of Henle\'s loop and vasa recta that keeps the medullary gradient.'],
  ['Osmolarity gradient','Rise from 300 to 1200 mOsmol L<sup>&minus;1</sup> from cortex to inner medulla.'],
  ['Osmoreceptors','Receptors activated by changes in blood volume, body fluid volume and ionic concentration.'],
  ['ADH','Antidiuretic hormone (vasopressin) from the neurohypophysis; water reabsorption.'],
  ['Diuresis','Production of large amounts of dilute urine; prevented by ADH.'],
  ['Renin','Enzyme from JG cells that converts angiotensinogen to angiotensin I.'],
  ['Angiotensin II','Powerful vasoconstrictor; stimulates aldosterone release.'],
  ['Aldosterone','Adrenal cortex hormone; Na<sup>+</sup> and water reabsorption from distal tubule.'],
  ['Renin-angiotensin mechanism','Hormonal mechanism that raises BP and GFR when they fall.'],
  ['ANF','Atrial natriuretic factor; vasodilator; checks the renin-angiotensin mechanism.'],
  ['Micturition','Release of urine from the urinary bladder.'],
  ['Micturition reflex','Neural mechanism causing micturition, started by bladder stretch receptors.'],
  ['Urethral sphincter','Muscle ring that relaxes to release urine.'],
  ['Glycosuria','Presence of glucose in urine; indicates diabetes mellitus.'],
  ['Ketonuria','Presence of ketone bodies in urine; indicates diabetes mellitus.'],
  ['Sebum','Secretion of sebaceous glands carrying sterols, hydrocarbons and waxes.'],
  ['Uremia','Accumulation of urea in blood due to kidney malfunction.'],
  ['Haemodialysis','Removal of urea from blood by an artificial kidney.'],
  ['Dialysing fluid','Fluid like plasma but without nitrogenous wastes.'],
  ['Heparin','Anticoagulant added to blood before dialysis.'],
  ['Kidney transplantation','Transfer of a functioning kidney from a donor; ultimate correction of acute renal failure.'],
  ['Renal calculi','Stones of crystallised salts (oxalates) within the kidney.'],
  ['Glomerulonephritis','Inflammation of the glomeruli of the kidney.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Nitrogenous Wastes', groups:[
    {name:'Ammonotelic', detail:'<b>Ammonia</b>, most toxic; bony fishes, aquatic amphibians.'},
    {name:'Ureotelic', detail:'<b>Urea</b> made in liver; mammals, marine fishes.'},
    {name:'Uricotelic', detail:'<b>Uric acid</b> paste; reptiles, birds, insects.'}]},
  {kingdom:'Excretory Organs', groups:[
    {name:'Flame cells', detail:'<b>Planaria</b>, rotifers, Amphioxus.'},
    {name:'Nephridia, tubules', detail:'<b>Earthworm</b>; <b>Malpighian tubules</b> in insects.'},
    {name:'Green glands', detail:'<b>Prawn</b>; vertebrates have <b>kidneys</b>.'}]},
  {kingdom:'Human Kidney', groups:[
    {name:'Position', detail:'<b>Last thoracic to 3rd lumbar</b>; 10-12 cm, 120-170 g.'},
    {name:'Outside', detail:'<b>Hilum</b>, renal pelvis, <b>calyces</b>, capsule.'},
    {name:'Inside', detail:'<b>Cortex</b>, medulla, pyramids, <b>columns of Bertini</b>.'}]},
  {kingdom:'Nephron', groups:[
    {name:'Malpighian body', detail:'<b>Glomerulus + Bowman\'s capsule</b>.'},
    {name:'Tubule', detail:'<b>PCT → Henle\'s loop → DCT</b> → collecting duct.'},
    {name:'Vessels', detail:'Peritubular capillaries, <b>vasa recta</b>.'}]},
  {kingdom:'Urine Formation', groups:[
    {name:'Filtration', detail:'<b>GFR 125 ml/min</b> = 180 L/day; podocytes.'},
    {name:'Reabsorption', detail:'<b>99%</b>; glucose, amino acids, Na<sup>+</sup> active.'},
    {name:'Secretion', detail:'<b>H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub></b>; acid-base balance.'}]},
  {kingdom:'Tubule Functions', groups:[
    {name:'PCT', detail:'Brush border; <b>70-80%</b> electrolytes and water.'},
    {name:'Henle\'s loop', detail:'Descending <b>water out</b>; ascending <b>salt out</b>.'},
    {name:'DCT & duct', detail:'<b>Conditional</b> Na<sup>+</sup>; duct makes <b>concentrated urine</b>.'}]},
  {kingdom:'Counter Current & Regulation', groups:[
    {name:'Counter current', detail:'Loop + vasa recta; <b>300 → 1200</b> mOsmol L<sup>&minus;1</sup>.'},
    {name:'ADH', detail:'<b>Vasopressin</b>; prevents diuresis.'},
    {name:'RAAS & ANF', detail:'<b>Renin → angiotensin II → aldosterone</b>; ANF checks it.'}]},
  {kingdom:'Micturition & Disorders', groups:[
    {name:'Urine', detail:'<b>1-1.5 L</b>/day, pH 6.0, 25-30 g urea.'},
    {name:'Other organs', detail:'<b>Lungs</b>, liver, skin, saliva.'},
    {name:'Disorders', detail:'<b>Uremia</b>, dialysis, <b>calculi</b>, glomerulonephritis.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Ammonia', organ:'Body surface, gills', purpose:'Nitrogenous waste of ammonotelic animals', structuralChange:'Readily soluble', keyFeature:'Most toxic; needs much water', example:'Bony fishes'},
  {name:'Urea', organ:'Made in liver, excreted by kidneys', purpose:'Nitrogenous waste of ureotelic animals', structuralChange:'Less toxic than ammonia', keyFeature:'25-30 g/day in humans', example:'Mammals, marine fishes'},
  {name:'Uric acid', organ:'Excreted as pellet or paste', purpose:'Nitrogenous waste of uricotelic animals', structuralChange:'Least toxic', keyFeature:'Minimum water loss', example:'Birds, reptiles, insects'},
  {name:'Glomerulus', organ:'Malpighian body (cortex)', purpose:'Filtration of blood', structuralChange:'Tuft of capillaries', keyFeature:'Afferent in, efferent out', example:'GFR 125 ml/min'},
  {name:'Bowman\'s capsule', organ:'Start of renal tubule', purpose:'Receives filtrate', structuralChange:'Double walled cup, podocytes', keyFeature:'Slit pores', example:'Ultra filtration'},
  {name:'PCT', organ:'Cortex', purpose:'Major reabsorption', structuralChange:'Brush border cuboidal epithelium', keyFeature:'70-80% electrolytes and water', example:'Secretes H<sup>+</sup>, NH<sub>3</sub>'},
  {name:'Descending limb', organ:'Medulla', purpose:'Concentrates filtrate', structuralChange:'Permeable to water', keyFeature:'Almost impermeable to electrolytes', example:'Water leaves'},
  {name:'Ascending limb', organ:'Medulla', purpose:'Dilutes filtrate', structuralChange:'Impermeable to water', keyFeature:'Transports electrolytes', example:'Builds medullary gradient'},
  {name:'DCT', organ:'Cortex', purpose:'Conditional reabsorption', structuralChange:'Highly coiled', keyFeature:'Na<sup>+</sup> and water as needed', example:'Secretes H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub>'},
  {name:'Collecting duct', organ:'Cortex to inner medulla', purpose:'Concentrated urine', structuralChange:'Long straight duct', keyFeature:'Large water reabsorption', example:'Passes urea to medulla'},
  {name:'Vasa recta', organ:'Parallel to Henle\'s loop', purpose:'Keeps medullary gradient', structuralChange:'U-shaped vessel', keyFeature:'Counter current blood flow', example:'Reduced in cortical nephrons'},
  {name:'ADH', organ:'Neurohypophysis', purpose:'Water reabsorption', structuralChange:'Hormone (vasopressin)', keyFeature:'Prevents diuresis', example:'Released on fluid loss'},
  {name:'Aldosterone', organ:'Adrenal cortex', purpose:'Na<sup>+</sup> and water reabsorption', structuralChange:'Steroid hormone', keyFeature:'Triggered by angiotensin II', example:'Raises BP and GFR'},
  {name:'ANF', organ:'Atria of heart', purpose:'Lowers blood pressure', structuralChange:'Vasodilator factor', keyFeature:'Checks renin-angiotensin', example:'Released on atrial stretch'},
  {name:'Haemodialysis', organ:'Artificial kidney', purpose:'Removes urea in uremia', structuralChange:'Cellophane tube in dialysing fluid', keyFeature:'Heparin, anti-heparin', example:'Kidney failure patients'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Excretory Products and their Elimination',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Draw NCERT <b>Fig. 16.3</b> (nephron with blood vessels) from memory with all labels and trace the filtrate in one colour and blood in another. It is the most likely 5-mark diagram.',
    'Make a 3-row table of <b>ammonotelic, ureotelic, uricotelic</b> animals and a 4-row table of <b>flame cells, nephridia, Malpighian tubules, green glands</b> with their animals.',
    'Learn <b>one line per segment</b>: PCT (brush border, 70-80%), descending limb (water), ascending limb (salts), DCT (conditional), collecting duct (concentrated urine).',
    'Draw the <b>counter current</b> sketch (Fig. 16.6) with 300, 600, 900 and 1200 mOsmol L<sup>&minus;1</sup> and arrows for NaCl and urea.',
    'Write the <b>renin-angiotensin</b> chain as a flow chart and put <b>ADH</b> and <b>ANF</b> beside it with arrows showing raise or lower BP.'
  ],
  neet:[
    'Number traps: GFR <b>125 ml/min</b> = <b>180 L/day</b>, blood filtered <b>1100-1200 ml/min</b> (1/5 of output), <b>99%</b> reabsorbed, urine <b>1-1.5 L</b>, pH <b>6.0</b>, urea <b>25-30 g</b>, CO<sub>2</sub> <b>200 mL/min</b>.',
    'Permeability traps: <b>descending limb = water</b>, <b>ascending limb = salts, no water</b>; PCT reabsorbs most; DCT reabsorption is <b>conditional</b>.',
    'Animal traps: <b>marine fishes are ureotelic</b>, aquatic insects are ammonotelic, <b>land snails are uricotelic</b>, flame cells also in <b>Amphioxus</b>.',
    'Hormone traps: ADH from <b>neurohypophysis</b>, aldosterone from <b>adrenal cortex</b>, renin from <b>JG cells</b>, ANF from <b>atria</b>; ANF <b>lowers</b> BP.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch16-assets/ncert-fig-16-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Nephron Showing Blood Vessels, Duct and Tubule', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Afferent arteriole, Efferent arteriole, Glomerulus, Bowman\'s capsule, Proximal convoluted tubule, Distal convoluted tubule, Descending limb of loop of Henle, Ascending limb of loop of Henle, Henle\'s loop, Collecting duct, Vasa recta', src:'ncert-fig-16-3.jpg', ncert:'Fig. 16.3'},
  {key:'tier1', fig:'Longitudinal Section of Kidney', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Medullary pyramid, Renal column, Calyx, Renal artery, Renal vein, Cortex, Renal pelvis, Renal capsule, Ureter', src:'ncert-fig-16-2.jpg', ncert:'Fig. 16.2'},
  {key:'tier2', fig:'Counter Current Mechanism', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Bowman\'s capsule, Afferent arteriole, Glomerulus, Efferent arteriole, Cortex, Outer medulla, Inner medulla, Vasa recta, Nephron, 300 / 600 / 900 / 1200 mOsmol L<sup>&minus;1</sup>', src:'ncert-fig-16-6.jpg', ncert:'Fig. 16.6'},
  {key:'tier2', fig:'Human Urinary System', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Adrenal gland, Renal artery, Renal vein, Inferior vena cava, Dorsal aorta, Kidney (cortex, medulla, pelvis), Ureter, Urinary bladder, Urethra', src:'ncert-fig-16-1.jpg', ncert:'Fig. 16.1'},
  {key:'tier2', fig:'Malpighian Body (Renal Corpuscle)', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Afferent arteriole, Efferent arteriole, Bowman\'s capsule, Glomerulus, Proximal convoluted tubule', src:'ncert-fig-16-4.jpg', ncert:'Fig. 16.4'},
  {key:'tier2', fig:'Reabsorption and Secretion in the Nephron', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Proximal convoluted tubule, Distal convoluted tubule, Descending limb, Thin and thick segments of ascending limb, Collecting duct, Cortex, Medulla, NaCl, Nutrients, H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub>, HCO<sub>3</sub><sup>&minus;</sup>, H<sub>2</sub>O, Urea', src:'ncert-fig-16-5.jpg', ncert:'Fig. 16.5'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
