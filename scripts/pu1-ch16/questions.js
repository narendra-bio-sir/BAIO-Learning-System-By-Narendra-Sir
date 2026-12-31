/* PU-I Ch16 question banks: flashcards and MCQ (15 per topic); NEET questions are in neet.js.
   Options are written correct-first; the builder shuffles them with a balanced answer key.
   Facts follow NCERT Class 11 Ch 16 Excretory Products and their Elimination (reprint 2026-27; sections 16.1-16.8). */
const E='Easy', M='Medium', H='Hard';
const OSM='mOsmol L<sup>&minus;1</sup>';

/* ---------- FLASHCARDS: [front, back] ---------- */
const flashcards = {
  'wastes': [
    ['Name the three major nitrogenous wastes.','Ammonia, urea and uric acid.'],
    ['Which nitrogenous waste is the most toxic?','Ammonia; it needs a large amount of water for elimination.'],
    ['Which nitrogenous waste is the least toxic?','Uric acid; it is removed with minimum loss of water.'],
    ['What is ammonotelism? Give examples.','Excretion of ammonia; many bony fishes, aquatic amphibians and aquatic insects.'],
    ['How is ammonia excreted?','By diffusion across body surfaces or gill surfaces as ammonium ions; kidneys play no significant role.'],
    ['Name ureotelic animals.','Mammals, many terrestrial amphibians and marine fishes.'],
    ['Where is urea formed?','In the liver, from ammonia.'],
    ['Name uricotelic animals.','Reptiles, birds, land snails and insects.'],
    ['Excretory structures of flatworms?','Protonephridia or flame cells; mainly for osmoregulation.'],
    ['Excretory structures of earthworm, cockroach and prawn?','Nephridia; Malpighian tubules; antennal (green) glands.']
  ],
  'system': [
    ['Organs of the human excretory system?','A pair of kidneys, a pair of ureters, a urinary bladder and a urethra.'],
    ['Position of the kidneys?','Between the last thoracic and third lumbar vertebrae, close to the dorsal inner wall of the abdominal cavity.'],
    ['Size and weight of a kidney?','10-12 cm long, 5-7 cm wide, 2-3 cm thick; 120-170 g.'],
    ['What is the hilum?','A notch on the inner concave surface through which the ureter, blood vessels and nerves enter.'],
    ['What is the renal pelvis?','A broad funnel shaped space inner to the hilum, with projections called calyces.'],
    ['Two zones inside the kidney?','An outer cortex and an inner medulla.'],
    ['What are medullary pyramids?','Conical masses of the medulla projecting into the calyces.'],
    ['What are columns of Bertini?','Extensions of the cortex between the medullary pyramids.'],
    ['How many nephrons does a kidney have?','Nearly one million.'],
    ['What is the functional unit of the kidney?','The nephron.']
  ],
  'nephron': [
    ['Two parts of a nephron?','The glomerulus and the renal tubule.'],
    ['What is the glomerulus?','A tuft of capillaries formed by the afferent arteriole, a branch of the renal artery.'],
    ['Which vessel carries blood away from the glomerulus?','The efferent arteriole.'],
    ['What is Bowman\'s capsule?','A double walled cup-like structure at the start of the renal tubule, enclosing the glomerulus.'],
    ['What is the Malpighian body?','The glomerulus with Bowman\'s capsule; also called renal corpuscle.'],
    ['Order of tubule parts?','PCT → Henle\'s loop (descending, ascending limb) → DCT → collecting duct.'],
    ['Which parts of the nephron lie in the cortex?','Malpighian corpuscle, PCT and DCT.'],
    ['What are cortical nephrons?','Most nephrons; their loop of Henle is short and extends very little into the medulla.'],
    ['What are juxta medullary nephrons?','Nephrons with very long loops of Henle running deep into the medulla.'],
    ['What are peritubular capillaries?','A capillary network around the renal tubule formed by the efferent arteriole.'],
    ['What is vasa recta?','A U-shaped vessel parallel to Henle\'s loop; absent or reduced in cortical nephrons.']
  ],
  'formation': [
    ['Three processes of urine formation?','Glomerular filtration, reabsorption and secretion.'],
    ['How much blood do the kidneys filter per minute?','1100-1200 ml, about 1/5th of the blood pumped by each ventricle per minute.'],
    ['Three layers of the filtration membrane?','Endothelium of glomerular vessels, basement membrane, epithelium of Bowman\'s capsule.'],
    ['What are podocytes?','Epithelial cells of Bowman\'s capsule that leave filtration slits (slit pores).'],
    ['Why is it called ultra filtration?','Almost all plasma constituents except proteins pass into Bowman\'s capsule.'],
    ['What is GFR? Give its value.','Filtrate formed per minute; about 125 ml/min, i.e., 180 litres per day.'],
    ['What is the JGA?','A sensitive region formed by modified cells of the DCT and afferent arteriole at their contact.'],
    ['What does the JGA release when GFR falls?','Renin.'],
    ['What percentage of filtrate is reabsorbed?','Nearly 99 per cent.'],
    ['Which substances are reabsorbed actively?','Glucose, amino acids and Na<sup>+</sup>.'],
    ['What is secreted into the filtrate?','H<sup>+</sup>, K<sup>+</sup> and ammonia.']
  ],
  'tubules': [
    ['Epithelium of PCT?','Simple cuboidal brush border epithelium.'],
    ['What does the PCT reabsorb?','Nearly all essential nutrients and 70-80% of electrolytes and water; also HCO<sub>3</sub><sup>&minus;</sup>.'],
    ['What does the PCT secrete?','Hydrogen ions and ammonia.'],
    ['Permeability of the descending limb?','Permeable to water, almost impermeable to electrolytes.'],
    ['Permeability of the ascending limb?','Impermeable to water; transports electrolytes actively or passively.'],
    ['What happens to filtrate in the descending limb?','It becomes concentrated.'],
    ['What happens to filtrate in the ascending limb?','It becomes diluted.'],
    ['What is special about reabsorption in the DCT?','Conditional reabsorption of Na<sup>+</sup> and water.'],
    ['What does the DCT secrete?','H<sup>+</sup>, K<sup>+</sup> and NH<sub>3</sub>.'],
    ['Role of the collecting duct?','Reabsorbs large amounts of water for concentrated urine; passes urea to medulla; secretes H<sup>+</sup> and K<sup>+</sup>.']
  ],
  'concentration': [
    ['Which structures help concentrate urine?','Henle\'s loop and vasa recta.'],
    ['Why is it called counter current?','Filtrate in the two limbs of Henle\'s loop, and blood in the two limbs of vasa recta, flow in opposite directions.'],
    ['Range of medullary osmolarity?','From 300 mOsmol L<sup>&minus;1</sup> in the cortex to about 1200 in the inner medulla.'],
    ['What mainly causes the medullary gradient?','NaCl and urea.'],
    ['Which limb transports NaCl into the interstitium?','The ascending limb of Henle\'s loop.'],
    ['How does vasa recta handle NaCl?','Descending limb takes it up; ascending portion returns it to the interstitium.'],
    ['How does urea reach the interstitium?','It enters the thin ascending limb and is returned by the collecting tubule.'],
    ['How is urine finally concentrated?','Water passes easily out of the collecting tubule into the salty medulla.'],
    ['How concentrated can human urine be?','Nearly four times as concentrated as the initial filtrate.'],
    ['Which animals can produce concentrated urine?','Mammals.']
  ],
  'regulation': [
    ['Which organs regulate kidney function?','Hypothalamus, JGA and to an extent the heart, by hormonal feedback.'],
    ['What activates osmoreceptors?','Changes in blood volume, body fluid volume and ionic concentration.'],
    ['Where is ADH released from?','The neurohypophysis, under the hypothalamus.'],
    ['What does ADH do?','Increases water reabsorption from latter parts of the tubule; prevents diuresis; constricts vessels.'],
    ['What switches off ADH release?','An increase in body fluid volume.'],
    ['What does renin do?','Converts angiotensinogen to angiotensin I.'],
    ['Effects of angiotensin II?','Powerful vasoconstrictor (raises GFR) and stimulates aldosterone release.'],
    ['Source and role of aldosterone?','Adrenal cortex; reabsorption of Na<sup>+</sup> and water from distal tubule.'],
    ['What is ANF?','Atrial natriuretic factor from the atria; causes vasodilation and lowers BP.'],
    ['How does ANF relate to renin-angiotensin?','It acts as a check on the renin-angiotensin mechanism.']
  ],
  'micturition': [
    ['What is micturition?','The release of urine from the bladder.'],
    ['What starts the micturition reflex?','Stretching of the bladder; stretch receptors signal the CNS.'],
    ['What happens during micturition?','Bladder smooth muscles contract and the urethral sphincter relaxes.'],
    ['Daily urine output and urea?','1-1.5 litres of urine; 25-30 g urea per day.'],
    ['pH of urine?','Slightly acidic, about 6.0.'],
    ['What do glycosuria and ketonuria indicate?','Diabetes mellitus.'],
    ['How much CO<sub>2</sub> do lungs remove?','About 200 mL per minute.'],
    ['What does sebum remove?','Sterols, hydrocarbons and waxes.'],
    ['What is uremia?','Accumulation of urea in blood due to kidney malfunction.'],
    ['What is haemodialysis?','Removal of urea from blood using an artificial kidney with a cellophane tube and dialysing fluid.'],
    ['What are renal calculi?','Stones of crystallised salts (oxalates) in the kidney.'],
    ['What is glomerulonephritis?','Inflammation of the glomeruli of the kidney.']
  ]
};

/* ---------- MCQ: [difficulty, question, options (correct first), explanation] ---------- */
const mcq = {
  'wastes': [
    [E,'The most toxic nitrogenous waste is:',['Ammonia','Urea','Uric acid','Creatinine'],'NCERT 16 intro.'],
    [E,'The least toxic nitrogenous waste is:',['Uric acid','Ammonia','Urea','Ammonium ion'],'NCERT.'],
    [M,'Ammonotelic animals include:',['Bony fishes and aquatic insects','Birds and reptiles','Mammals','Land snails'],'NCERT.'],
    [M,'Ureotelic animals include:',['Mammals and marine fishes','Birds','Bony fishes','Insects'],'NCERT.'],
    [M,'Uricotelic animals include:',['Reptiles, birds and insects','Mammals and amphibians','Bony fishes','Marine fishes'],'NCERT.'],
    [M,'Urea is produced in the:',['Liver','Kidney','Lungs','Spleen'],'NCERT.'],
    [M,'Ammonia in fishes is excreted mainly through:',['Body surface and gills','Kidneys','Liver','Skin glands'],'Diffusion as ammonium ions.'],
    [M,'Flame cells are the excretory structures of:',['Planaria','Earthworm','Cockroach','Prawn'],'Protonephridia.'],
    [M,'Malpighian tubules are found in:',['Cockroach','Earthworm','Planaria','Prawn'],'NCERT.'],
    [M,'Green glands are the excretory organs of:',['Prawn','Cockroach','Earthworm','Amphioxus'],'Antennal glands in crustaceans.'],
    [M,'Nephridia are found in:',['Earthworm','Cockroach','Prawn','Planaria'],'NCERT.'],
    [H,'Protonephridia are primarily concerned with:',['Osmoregulation','Excretion of uric acid','Digestion','Respiration'],'Ionic and fluid volume regulation.'],
    [H,'The cephalochordate with protonephridia is:',['Amphioxus','Balanoglossus','Herdmania','Petromyzon'],'NCERT.'],
    [H,'Uric acid is excreted as:',['Pellet or paste','Dilute solution','Gas','Ammonium ions'],'Minimum water loss.'],
    [H,'The type of nitrogenous waste depends mainly on:',['Availability of water in the habitat','Body size only','Diet only','Body colour'],'NCERT summary.']
  ],
  'system': [
    [E,'The human excretory system includes all EXCEPT:',['Liver','Kidneys','Ureters','Urethra'],'Kidneys, ureters, bladder, urethra.'],
    [E,'Kidneys are:',['Reddish brown and bean shaped','White and oval','Yellow and round','Black and flat'],'NCERT 16.1.'],
    [M,'Kidneys lie between the levels of:',['Last thoracic and third lumbar vertebrae','First and fifth lumbar vertebrae','Cervical and thoracic vertebrae','Sacral vertebrae'],'NCERT.'],
    [M,'The length of an adult human kidney is:',['10-12 cm','5-7 cm','2-3 cm','20-25 cm'],'NCERT.'],
    [M,'The average weight of a kidney is:',['120-170 g','50-70 g','300-400 g','10-20 g'],'NCERT.'],
    [M,'The notch on the inner concave surface of the kidney is the:',['Hilum','Calyx','Pelvis','Cortex'],'NCERT.'],
    [M,'Projections of the renal pelvis are called:',['Calyces','Pyramids','Columns of Bertini','Papillae'],'NCERT.'],
    [M,'Conical masses of the medulla are:',['Medullary pyramids','Calyces','Renal columns','Nephrons'],'NCERT.'],
    [M,'Columns of Bertini are extensions of the:',['Cortex between pyramids','Medulla into cortex','Pelvis','Capsule'],'NCERT.'],
    [E,'The functional unit of the kidney is the:',['Nephron','Neuron','Alveolus','Hilum'],'NCERT.'],
    [M,'Each kidney has about:',['One million nephrons','One thousand nephrons','Ten million nephrons','One hundred nephrons'],'NCERT.'],
    [H,'Structures entering through the hilum are:',['Ureter, blood vessels and nerves','Ureter only','Urethra and nerves','Lymph vessels only'],'NCERT.'],
    [H,'The outer layer of the kidney is a:',['Tough capsule','Thin mucous membrane','Bony plate','Muscle sheet'],'NCERT.'],
    [M,'Kidneys lie close to the:',['Dorsal inner wall of the abdominal cavity','Ventral wall of the thorax','Diaphragm only','Pelvic girdle'],'NCERT.'],
    [H,'Urine leaves the body through the:',['Urethra','Ureter','Renal pelvis','Collecting duct'],'NCERT.']
  ],
  'nephron': [
    [E,'The glomerulus is a tuft of:',['Capillaries','Tubules','Nerves','Lymph vessels'],'NCERT.'],
    [M,'The glomerulus is formed by the:',['Afferent arteriole','Efferent arteriole','Renal vein','Vasa recta'],'NCERT.'],
    [M,'Blood is carried away from the glomerulus by the:',['Efferent arteriole','Afferent arteriole','Renal vein','Venule'],'NCERT.'],
    [M,'The renal tubule begins with:',['Bowman\'s capsule','PCT','Henle\'s loop','Collecting duct'],'NCERT.'],
    [M,'Malpighian body consists of:',['Glomerulus and Bowman\'s capsule','PCT and DCT','Henle\'s loop and vasa recta','Collecting duct and pelvis'],'NCERT.'],
    [M,'The hairpin shaped part of the nephron is:',['Henle\'s loop','PCT','DCT','Bowman\'s capsule'],'NCERT.'],
    [M,'DCTs of many nephrons open into the:',['Collecting duct','PCT','Ureter directly','Bowman\'s capsule'],'NCERT.'],
    [M,'Which part of the nephron dips into the medulla?',['Loop of Henle','PCT','DCT','Malpighian corpuscle'],'NCERT.'],
    [M,'In cortical nephrons, the loop of Henle is:',['Too short','Very long','Absent','Branched'],'NCERT.'],
    [M,'Nephrons with very long loops of Henle are:',['Juxta medullary nephrons','Cortical nephrons','Protonephridia','Nephridia'],'NCERT.'],
    [M,'Peritubular capillaries are formed by the:',['Efferent arteriole','Afferent arteriole','Renal vein','Renal artery directly'],'NCERT.'],
    [H,'The U-shaped vessel parallel to Henle\'s loop is:',['Vasa recta','Efferent arteriole','Glomerulus','Renal vein'],'NCERT.'],
    [H,'Vasa recta is absent or highly reduced in:',['Cortical nephrons','Juxta medullary nephrons','All nephrons','Collecting ducts'],'NCERT.'],
    [H,'The correct sequence of the renal tubule is:',['PCT → Henle\'s loop → DCT → collecting duct','DCT → PCT → Henle\'s loop','Henle\'s loop → PCT → DCT','Collecting duct → DCT → PCT'],'NCERT.'],
    [E,'The majority of nephrons are:',['Cortical','Juxta medullary','Medullary only','Absent loops'],'NCERT.']
  ],
  'formation': [
    [E,'The first step in urine formation is:',['Glomerular filtration','Reabsorption','Secretion','Micturition'],'NCERT 16.2.'],
    [M,'The kidneys filter how much blood per minute?',['1100-1200 ml','125 ml','5000 ml','180 L'],'NCERT.'],
    [M,'GFR in a healthy person is about:',['125 ml/minute','1200 ml/minute','1.5 L/minute','25 ml/minute'],'NCERT.'],
    [M,'Daily filtrate formed is about:',['180 litres','1.5 litres','18 litres','1800 litres'],'NCERT.'],
    [M,'Podocytes are cells of the:',['Epithelium of Bowman\'s capsule','Endothelium of glomerulus','PCT','Collecting duct'],'NCERT.'],
    [M,'Glomerular filtration is called ultra filtration because:',['All plasma constituents except proteins are filtered','Only water is filtered','Blood cells are filtered','Proteins alone are filtered'],'NCERT.'],
    [M,'The force causing glomerular filtration is:',['Glomerular capillary blood pressure','Osmotic pressure of urine','Muscle contraction of tubule','Gravity'],'NCERT.'],
    [M,'JGA is formed by modified cells of the:',['DCT and afferent arteriole','PCT and efferent arteriole','Henle\'s loop and vasa recta','Collecting duct and pelvis'],'NCERT.'],
    [M,'A fall in GFR causes JG cells to release:',['Renin','ADH','ANF','Aldosterone'],'NCERT.'],
    [M,'Nearly what percentage of filtrate is reabsorbed?',['99%','50%','75%','10%'],'NCERT.'],
    [M,'Glucose and amino acids are reabsorbed by:',['Active transport','Passive transport','Filtration','Secretion'],'NCERT.'],
    [M,'Nitrogenous wastes are reabsorbed by:',['Passive transport','Active transport','Phagocytosis','Pinocytosis'],'NCERT.'],
    [H,'Substances secreted into the filtrate include:',['H<sup>+</sup>, K<sup>+</sup> and ammonia','Glucose and amino acids','Proteins','RBCs'],'NCERT.'],
    [H,'Tubular secretion helps to maintain:',['Ionic and acid-base balance','Blood glucose','Body temperature','Blood clotting'],'NCERT.'],
    [H,'The amount of blood filtered per minute is roughly what fraction of the output of each ventricle?',['1/5th','1/2','1/10th','Equal'],'NCERT.']
  ],
  'tubules': [
    [E,'PCT is lined by:',['Simple cuboidal brush border epithelium','Stratified squamous epithelium','Ciliated columnar epithelium','Transitional epithelium'],'NCERT 16.3.'],
    [M,'Maximum reabsorption of nutrients occurs in the:',['PCT','DCT','Collecting duct','Ascending limb'],'NCERT.'],
    [M,'PCT reabsorbs what share of electrolytes and water?',['70-80%','10-20%','30-40%','99%'],'NCERT.'],
    [M,'The descending limb of Henle\'s loop is:',['Permeable to water, almost impermeable to electrolytes','Impermeable to water','Permeable only to urea','Impermeable to everything'],'NCERT.'],
    [M,'The ascending limb of Henle\'s loop is:',['Impermeable to water','Permeable to water','Impermeable to electrolytes','Permeable only to glucose'],'NCERT.'],
    [M,'As filtrate moves up the ascending limb, it becomes:',['Diluted','Concentrated','Acidic only','Protein rich'],'NCERT.'],
    [M,'Reabsorption is minimum in the:',['Ascending limb of Henle\'s loop','PCT','Collecting duct','DCT'],'NCERT.'],
    [M,'Conditional reabsorption of Na<sup>+</sup> and water occurs in the:',['DCT','PCT','Descending limb','Bowman\'s capsule'],'NCERT.'],
    [M,'The DCT secretes:',['H<sup>+</sup>, K<sup>+</sup> and NH<sub>3</sub>','Glucose','Proteins','Amino acids'],'NCERT.'],
    [M,'Large amounts of water are reabsorbed to form concentrated urine in the:',['Collecting duct','PCT','Ascending limb','Bowman\'s capsule'],'NCERT.'],
    [H,'The collecting duct allows small amounts of urea into the medulla to:',['Keep up the osmolarity','Remove urea completely','Make glucose','Raise blood pressure'],'NCERT.'],
    [H,'PCT maintains pH by:',['Secreting H<sup>+</sup> and ammonia and absorbing HCO<sub>3</sub><sup>&minus;</sup>','Secreting glucose','Absorbing proteins','Secreting HCO<sub>3</sub><sup>&minus;</sup>'],'NCERT.'],
    [H,'The collecting duct extends from the:',['Cortex to the inner medulla','Medulla to the cortex only','Pelvis to the ureter','Bowman\'s capsule to PCT'],'NCERT.'],
    [M,'The region that maintains high osmolarity of the medullary interstitial fluid is the:',['Henle\'s loop','PCT','Bowman\'s capsule','Glomerulus'],'NCERT.'],
    [H,'The brush border of the PCT helps by:',['Increasing surface area for reabsorption','Filtering proteins','Secreting enzymes','Moving urine by cilia'],'NCERT.']
  ],
  'concentration': [
    [E,'Concentrated urine is produced mainly with the help of:',['Henle\'s loop and vasa recta','Glomerulus and PCT','Bladder and urethra','Ureter and pelvis'],'NCERT 16.4.'],
    [M,'The flow of filtrate in the two limbs of Henle\'s loop is:',['In opposite directions (counter current)','In the same direction','Stationary','Random'],'NCERT.'],
    [M,'Osmolarity of the cortex interstitium is about:',['300 '+OSM,'1200 '+OSM,'600 '+OSM,'100 '+OSM],'NCERT Fig. 16.6.'],
    [M,'Osmolarity of the inner medulla is about:',['1200 '+OSM,'300 '+OSM,'900 '+OSM,'3000 '+OSM],'NCERT.'],
    [M,'The medullary gradient is mainly due to:',['NaCl and urea','Glucose and amino acids','Proteins','K<sup>+</sup> and HCO<sub>3</sub><sup>&minus;</sup>'],'NCERT.'],
    [M,'NaCl is transported to the interstitium by the:',['Ascending limb of Henle\'s loop','Descending limb of Henle\'s loop','PCT','Glomerulus'],'NCERT.'],
    [M,'NaCl from the interstitium is taken up by the:',['Descending limb of vasa recta','Ascending limb of Henle\'s loop','Collecting duct','PCT'],'NCERT.'],
    [M,'Urea enters the:',['Thin segment of the ascending limb','PCT','DCT','Glomerulus'],'NCERT.'],
    [M,'Urea is returned to the interstitium by the:',['Collecting tubule','PCT','Bowman\'s capsule','Afferent arteriole'],'NCERT.'],
    [M,'Human urine can be nearly how many times more concentrated than the filtrate?',['Four','Ten','Two','Hundred'],'NCERT.'],
    [H,'The medullary gradient helps concentrate urine by:',['Easy passage of water from the collecting tubule','Active secretion of water','Filtering more blood','Adding glucose'],'NCERT.'],
    [H,'Blood in the vasa recta flows:',['In a counter current pattern','In one direction only','Not at all','Into the collecting duct'],'NCERT.'],
    [H,'The special arrangement of Henle\'s loop and vasa recta is called the:',['Counter current mechanism','Renin-angiotensin mechanism','Micturition reflex','Ultra filtration'],'NCERT.'],
    [M,'Which animals can produce a concentrated urine?',['Mammals','All fishes','Flatworms','Earthworms'],'NCERT.'],
    [H,'NaCl is returned to the interstitium by the:',['Ascending portion of vasa recta','Descending limb of Henle\'s loop','Glomerulus','Ureter'],'NCERT.']
  ],
  'regulation': [
    [E,'ADH is also called:',['Vasopressin','Renin','Aldosterone','ANF'],'NCERT 16.5.'],
    [M,'ADH is released from the:',['Neurohypophysis','Adenohypophysis','Adrenal cortex','Atria'],'NCERT.'],
    [M,'ADH acts by:',['Increasing water reabsorption from latter parts of the tubule','Increasing filtration of proteins','Secreting Na<sup>+</sup>','Dilating vessels'],'NCERT.'],
    [M,'Osmoreceptors are activated by changes in:',['Blood volume, body fluid volume and ionic concentration','Body temperature only','Light','Blood glucose only'],'NCERT.'],
    [M,'Renin converts angiotensinogen into:',['Angiotensin I','Angiotensin II','Aldosterone','ADH'],'NCERT.'],
    [M,'Angiotensin II is a powerful:',['Vasoconstrictor','Vasodilator','Diuretic','Anticoagulant'],'NCERT.'],
    [M,'Angiotensin II stimulates release of aldosterone from the:',['Adrenal cortex','Adrenal medulla','Hypothalamus','Kidney medulla'],'NCERT.'],
    [M,'Aldosterone causes reabsorption of:',['Na<sup>+</sup> and water from distal tubule','Glucose from PCT','Proteins','Urea'],'NCERT.'],
    [M,'ANF is released when there is:',['Increased blood flow to the atria','Fall in GFR','Dehydration','Low blood glucose'],'NCERT.'],
    [M,'ANF causes:',['Vasodilation and fall in BP','Vasoconstriction','Rise in BP','More renin release'],'NCERT.'],
    [H,'ANF acts as a check on the:',['Renin-angiotensin mechanism','Micturition reflex','Counter current mechanism','Ultra filtration'],'NCERT.'],
    [H,'An increase in body fluid volume:',['Switches off osmoreceptors and suppresses ADH','Increases ADH release','Releases renin','Releases aldosterone'],'NCERT.'],
    [H,'ADH increases blood pressure because of its:',['Constrictory effect on blood vessels','Dilatory effect on vessels','Effect on the heart rate only','Effect on bladder'],'NCERT.'],
    [M,'Kidney function is regulated by hormonal feedback involving:',['Hypothalamus, JGA and heart','Pancreas and liver','Thyroid and parathyroid','Spleen and lymph nodes'],'NCERT.'],
    [H,'ADH prevents:',['Diuresis','Filtration','Micturition reflex','Renin release'],'NCERT.']
  ],
  'micturition': [
    [E,'The release of urine is called:',['Micturition','Ultra filtration','Diuresis','Defaecation'],'NCERT 16.6.'],
    [M,'The micturition reflex starts with:',['Stretching of the urinary bladder','Fall in GFR','Release of ADH','Contraction of ureter'],'NCERT.'],
    [M,'During micturition the urethral sphincter:',['Relaxes','Contracts','Closes tightly','Is removed'],'NCERT.'],
    [M,'An adult excretes how much urine per day?',['1-1.5 litres','180 litres','5 litres','100 ml'],'NCERT.'],
    [M,'Urine is slightly acidic with pH about:',['6.0','8.0','7.4','4.0'],'NCERT.'],
    [M,'Urea excreted per day is about:',['25-30 g','2-3 g','100 g','250 g'],'NCERT.'],
    [M,'Glycosuria and ketonuria indicate:',['Diabetes mellitus','Uremia','Renal calculi','Glomerulonephritis'],'NCERT.'],
    [M,'Lungs remove CO<sub>2</sub> at about:',['200 mL/minute','20 mL/minute','2 L/minute','2000 mL/minute'],'NCERT 16.7.'],
    [M,'Sebum eliminates:',['Sterols, hydrocarbons and waxes','Urea and uric acid','Bilirubin','CO<sub>2</sub>'],'NCERT.'],
    [M,'The liver secretes bile containing:',['Bilirubin, biliverdin and cholesterol','Urea and NaCl','Sterols and waxes','Ammonia'],'NCERT.'],
    [M,'Accumulation of urea in blood is called:',['Uremia','Glycosuria','Ketonuria','Renal calculi'],'NCERT 16.8.'],
    [H,'In haemodialysis, the anticoagulant added is:',['Heparin','Thrombin','Fibrinogen','Vitamin K'],'NCERT.'],
    [H,'The dialysing fluid has the same composition as plasma except:',['Nitrogenous wastes','Water','Salts','Glucose'],'NCERT.'],
    [H,'Renal calculi are:',['Stones of crystallised salts like oxalates','Inflammation of glomeruli','Urea in blood','Glucose in urine'],'NCERT.'],
    [H,'Glomerulonephritis is:',['Inflammation of glomeruli','Kidney stones','Urea in blood','Ketones in urine'],'NCERT.']
  ]
};

const AR = ['Both A and R are true and R is the correct explanation of A','Both A and R are true but R is NOT the correct explanation of A','A is true but R is false','A is false but R is true'];
module.exports = {flashcards, mcq, neet: require('./neet.js'), AR};
