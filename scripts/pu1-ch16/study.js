/* PU-I Chapter 16 — Excretory Products and their Elimination: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 16 (reprint 2026-27, sections 16.1-16.8) + Narendra Sir's BAIO notes.
   Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>', H = 'H<sup>+</sup>', HCO3 = 'HCO<sub>3</sub><sup>&minus;</sup>', NH3 = 'NH<sub>3</sub>', CO2 = 'CO<sub>2</sub>';
const OSM = 'mOsmol L<sup>&minus;1</sup>';
const topics = [
  {id:'wastes', name:'Nitrogenous Wastes & Excretory Organs'},
  {id:'system', name:'Human Excretory System'},
  {id:'nephron', name:'The Nephron'},
  {id:'formation', name:'Urine Formation'},
  {id:'tubules', name:'Functions of the Tubules'},
  {id:'concentration', name:'Counter Current Mechanism'},
  {id:'regulation', name:'Regulation of Kidney Function'},
  {id:'micturition', name:'Micturition, Other Organs & Disorders'}
];

const study = {
  'wastes': {
    recap: [
      `Animals accumulate <b>ammonia, urea, uric acid</b>, ${CO2}, water and ions like ${NA}, ${K}, Cl<sup>&minus;</sup>, phosphate and sulphate`,
      `<b>Ammonia</b> is the <b>most toxic</b> and needs much water; <b>uric acid</b> is the <b>least toxic</b> and needs very little`,
      `<b>Ammonotelic</b>: bony fishes, aquatic amphibians, aquatic insects; <b>ureotelic</b>: mammals, terrestrial amphibians, marine fishes`,
      `<b>Uricotelic</b>: reptiles, birds, land snails and insects; uric acid as pellet or paste`,
      `Excretory structures: <b>protonephridia</b> (flame cells), <b>nephridia</b>, <b>Malpighian tubules</b>, <b>green glands</b> and <b>kidneys</b>`
    ],
    sections: [
      {h:'Three Nitrogenous Wastes', body:`Animals accumulate <b>ammonia, urea, uric acid</b>, carbon dioxide, water and ions such as ${NA}, ${K}, Cl<sup>&minus;</sup>, phosphate and sulphate, by metabolism or excess ingestion; these must be removed totally or partially. <b>Ammonia, urea and uric acid</b> are the major nitrogenous wastes. <b>Ammonia</b> is the <b>most toxic</b> and needs a <b>large amount of water</b> for its elimination, whereas <b>uric acid</b>, the <b>least toxic</b>, is removed with a <b>minimum loss of water</b>.`},
      {h:'Ammonotelism', body:`Excreting ammonia is <b>ammonotelism</b>. Many <b>bony fishes, aquatic amphibians and aquatic insects</b> are ammonotelic. Ammonia is <b>readily soluble</b>, so it is excreted by <b>diffusion</b> across body surfaces or through <b>gill surfaces</b> (in fish) as <b>ammonium ions</b>. <b>Kidneys</b> do not play any significant role in its removal.`},
      {h:'Ureotelism and Uricotelism', body:`Terrestrial adaptation needed less toxic wastes to <b>conserve water</b>. <b>Mammals, many terrestrial amphibians and marine fishes</b> mainly excrete <b>urea</b>: they are <b>ureotelic</b>. Ammonia is converted into urea in the <b>liver</b>, released into blood and excreted by the kidneys; some urea may be retained in the <b>kidney matrix</b> to maintain osmolarity. <b>Reptiles, birds, land snails and insects</b> excrete <b>uric acid</b> as <b>pellet or paste</b> with minimum water loss: they are <b>uricotelic</b>.`},
      {h:'Excretory Structures in Animals', body:`Most invertebrates have simple tubular structures, and vertebrates have complex tubular <b>kidneys</b>. <b>Protonephridia or flame cells</b> occur in <b>Platyhelminthes</b> (e.g., Planaria), rotifers, some annelids and <b>Amphioxus</b>; they mainly do <b>osmoregulation</b>. <b>Nephridia</b> are the tubular excretory structures of <b>earthworms</b> and other annelids. <b>Malpighian tubules</b> serve most <b>insects</b> including cockroaches. <b>Antennal glands or green glands</b> serve <b>crustaceans</b> like prawns.`}
    ],
    table: {title:'Excretion in Animals', headers:['Group / structure','Example animals','Main waste / role'], rows:[
      ['Ammonotelic','Bony fishes, aquatic amphibians, aquatic insects','Ammonia (most toxic, much water)'],
      ['Ureotelic','Mammals, terrestrial amphibians, marine fishes','Urea (made in liver)'],
      ['Uricotelic','Reptiles, birds, land snails, insects','Uric acid (least toxic, pellet or paste)'],
      ['Protonephridia (flame cells)','Planaria, rotifers, some annelids, Amphioxus','Osmoregulation'],
      ['Nephridia','Earthworm and other annelids','Nitrogenous wastes, fluid and ionic balance'],
      ['Malpighian tubules','Most insects, cockroach','Nitrogenous wastes, osmoregulation'],
      ['Antennal (green) glands','Prawn and other crustaceans','Excretion']
    ]},
    keyList: {title:'Remember: Wastes & Organs', items:[
      'Toxicity: ammonia > urea > uric acid',
      'Water needed: ammonia most, uric acid least',
      'Urea is made in the liver from ammonia',
      'Flame cells: flatworms; nephridia: earthworm; Malpighian tubules: insects'
    ]}
  },
  'system': {
    recap: [
      `Human excretory system: a pair of <b>kidneys</b>, a pair of <b>ureters</b>, a <b>urinary bladder</b> and a <b>urethra</b>`,
      `Kidneys are <b>reddish brown, bean shaped</b>, between the <b>last thoracic and third lumbar</b> vertebrae`,
      `Each kidney: <b>10-12 cm</b> long, <b>5-7 cm</b> wide, <b>2-3 cm</b> thick, <b>120-170 g</b>`,
      `<b>Hilum</b> → <b>renal pelvis</b> with <b>calyces</b>; outer tough <b>capsule</b>; <b>cortex</b> and <b>medulla</b>`,
      `Medulla has <b>medullary pyramids</b>; cortex extends between them as <b>columns of Bertini</b>`
    ],
    sections: [
      {h:'Organs of the System', body:`In humans the excretory system consists of a pair of <b>kidneys</b>, one pair of <b>ureters</b>, a <b>urinary bladder</b> and a <b>urethra</b> (NCERT Fig. 16.1). Kidneys are <b>reddish brown, bean shaped</b> structures situated between the levels of the <b>last thoracic and third lumbar vertebra</b>, close to the <b>dorsal inner wall</b> of the abdominal cavity.`},
      {h:'Size of the Kidney', body:`Each kidney of an adult human measures <b>10-12 cm</b> in length, <b>5-7 cm</b> in width and <b>2-3 cm</b> in thickness, with an average weight of <b>120-170 g</b>. Towards the centre of the inner <b>concave</b> surface is a notch called the <b>hilum</b>, through which the <b>ureter, blood vessels and nerves</b> enter.`},
      {h:'Internal Structure', body:`Inner to the hilum is a broad funnel shaped space, the <b>renal pelvis</b>, with projections called <b>calyces</b>. The outer layer of the kidney is a tough <b>capsule</b>. Inside are two zones, an outer <b>cortex</b> and an inner <b>medulla</b>. The medulla is divided into a few conical masses, the <b>medullary pyramids</b>, projecting into the calyces. The cortex extends between the pyramids as renal columns called <b>columns of Bertini</b> (NCERT Fig. 16.2).`},
      {h:'Nephrons: the Functional Units', body:`Each kidney has nearly <b>one million</b> complex tubular structures called <b>nephrons</b>, which are the <b>functional units</b> of the kidney (NCERT Fig. 16.3). Urine formed by the nephrons passes through the collecting ducts into the renal pelvis and is carried by the <b>ureter</b> to the <b>urinary bladder</b>, from where it leaves through the <b>urethra</b>.`}
    ],
    table: {title:'Parts of the Human Kidney', headers:['Part','Location','Feature'], rows:[
      ['Hilum','Centre of inner concave surface','Ureter, blood vessels, nerves enter'],
      ['Renal pelvis','Inner to the hilum','Funnel shaped; has calyces'],
      ['Capsule','Outer layer','Tough covering'],
      ['Cortex','Outer zone','Malpighian bodies, PCT, DCT'],
      ['Medulla','Inner zone','Medullary pyramids'],
      ['Columns of Bertini','Between pyramids','Extensions of the cortex'],
      ['Nephrons','Cortex and medulla','About one million per kidney']
    ]},
    keyList: {title:'Remember: Human Kidney', items:[
      'Position: last thoracic to third lumbar vertebra',
      '10-12 cm × 5-7 cm × 2-3 cm, 120-170 g',
      'Hilum → renal pelvis → calyces',
      'Columns of Bertini = cortex between pyramids'
    ]}
  },
  'nephron': {
    recap: [
      `Each nephron has two parts: the <b>glomerulus</b> and the <b>renal tubule</b>`,
      `Glomerulus: a tuft of capillaries from the <b>afferent arteriole</b>; blood leaves by the <b>efferent arteriole</b>`,
      `Bowman's capsule + glomerulus = <b>Malpighian body (renal corpuscle)</b>`,
      `Tubule: <b>PCT → Henle's loop → DCT → collecting duct</b>`,
      `<b>Cortical</b> nephrons have short loops; <b>juxta medullary</b> nephrons have long loops; <b>vasa recta</b> is U-shaped`
    ],
    sections: [
      {h:'Glomerulus and Bowman\'s Capsule', body:`Each nephron has two parts, the <b>glomerulus</b> and the <b>renal tubule</b>. The glomerulus is a <b>tuft of capillaries</b> formed by the <b>afferent arteriole</b>, a fine branch of the <b>renal artery</b>. Blood from the glomerulus is carried away by an <b>efferent arteriole</b>. The renal tubule begins with a <b>double walled cup-like</b> <b>Bowman's capsule</b> enclosing the glomerulus. The glomerulus with Bowman's capsule is the <b>Malpighian body or renal corpuscle</b> (NCERT Fig. 16.4).`},
      {h:'Parts of the Renal Tubule', body:`The tubule continues as a highly coiled <b>proximal convoluted tubule (PCT)</b>, then a <b>hairpin shaped Henle's loop</b> with a <b>descending</b> and an <b>ascending limb</b>. The ascending limb continues as another highly coiled <b>distal convoluted tubule (DCT)</b>. The DCTs of many nephrons open into a straight <b>collecting duct</b>; many collecting ducts converge and open into the <b>renal pelvis</b> through the medullary pyramids in the calyces.`},
      {h:'Cortical and Juxta Medullary Nephrons', body:`The <b>Malpighian corpuscle, PCT and DCT</b> lie in the <b>cortex</b>, whereas the <b>loop of Henle</b> dips into the <b>medulla</b>. In the majority of nephrons the loop is <b>too short</b> and extends only a little into the medulla: these are <b>cortical nephrons</b>. In some nephrons the loop is <b>very long</b> and runs deep into the medulla: these are <b>juxta medullary nephrons</b>.`},
      {h:'Peritubular Capillaries and Vasa Recta', body:`The <b>efferent arteriole</b> forms a fine capillary network around the renal tubule, the <b>peritubular capillaries</b>. A minute vessel of this network runs <b>parallel to Henle's loop</b>, forming a <b>U-shaped vasa recta</b>. Vasa recta is <b>absent or highly reduced</b> in cortical nephrons.`}
    ],
    table: {title:'Cortical vs Juxta Medullary Nephrons', headers:['Feature','Cortical nephron','Juxta medullary nephron'], rows:[
      ['Number','Majority of nephrons','Few nephrons'],
      ['Loop of Henle','Very short','Very long'],
      ['Reach into medulla','Only a little','Deep into the medulla'],
      ['Vasa recta','Absent or highly reduced','Present, well developed'],
      ['Corpuscle, PCT, DCT','In cortex','In cortex']
    ]},
    keyList: {title:'Remember: Nephron', items:[
      'Afferent arteriole → glomerulus → efferent arteriole',
      'Malpighian body = glomerulus + Bowman\'s capsule',
      'PCT → loop of Henle → DCT → collecting duct',
      'Vasa recta runs parallel to Henle\'s loop'
    ]}
  },
  'formation': {
    recap: [
      `Urine formation: <b>glomerular filtration, reabsorption</b> and <b>secretion</b>`,
      `Kidneys filter <b>1100-1200 ml</b> of blood per minute, about <b>1/5th</b> of the cardiac output of each ventricle`,
      `Filtration membrane: <b>endothelium, basement membrane</b> and <b>epithelium of Bowman's capsule (podocytes)</b>; it is <b>ultra filtration</b>`,
      `<b>GFR</b> ≈ <b>125 ml/minute</b> = <b>180 litres per day</b>; regulated by the <b>JGA</b>`,
      `Nearly <b>99%</b> of the filtrate is reabsorbed; only about <b>1.5 litres</b> of urine is released`
    ],
    sections: [
      {h:'Glomerular Filtration', body:`Urine formation involves <b>glomerular filtration, reabsorption and secretion</b>. Filtration of blood by the glomerulus is the first step. On average <b>1100-1200 ml</b> of blood is filtered by the kidneys per minute, roughly <b>1/5th</b> of the blood pumped out by each ventricle per minute. The <b>glomerular capillary blood pressure</b> causes filtration through <b>3 layers</b>: the <b>endothelium</b> of glomerular vessels, the <b>epithelium of Bowman's capsule</b> and a <b>basement membrane</b> between them.`},
      {h:'Ultra Filtration', body:`The epithelial cells of Bowman's capsule, called <b>podocytes</b>, leave minute spaces called <b>filtration slits or slit pores</b>. Blood is filtered so finely that almost all constituents of plasma <b>except the proteins</b> pass into the lumen of Bowman's capsule, so it is called <b>ultra filtration</b>. The amount of filtrate formed per minute is the <b>glomerular filtration rate (GFR)</b>, about <b>125 ml/minute</b>, or <b>180 litres per day</b>.`},
      {h:'Juxta Glomerular Apparatus', body:`The kidneys regulate GFR by built-in mechanisms; one is the <b>juxta glomerular apparatus (JGA)</b>, a special sensitive region formed by cellular modifications in the <b>DCT</b> and the <b>afferent arteriole</b> at their point of contact. A <b>fall in GFR</b> activates the JG cells to release <b>renin</b>, which stimulates glomerular blood flow and brings GFR back to normal.`},
      {h:'Reabsorption and Secretion', body:`Comparing <b>180 litres</b> of filtrate per day with <b>1.5 litres</b> of urine shows that nearly <b>99 per cent</b> of the filtrate is <b>reabsorbed</b>. <b>Glucose, amino acids and ${NA}</b> are reabsorbed <b>actively</b>, while <b>nitrogenous wastes</b> are absorbed <b>passively</b>; water is reabsorbed passively in the initial segments. Tubular cells <b>secrete ${H}, ${K} and ammonia</b> into the filtrate; secretion helps maintain the <b>ionic and acid-base balance</b> of body fluids.`}
    ],
    table: {title:'Steps of Urine Formation', headers:['Step','Where','What happens'], rows:[
      ['Glomerular filtration','Glomerulus → Bowman\'s capsule','Plasma minus proteins filtered (ultra filtration)'],
      ['GFR','Both kidneys','125 ml/min = 180 L/day'],
      ['Reabsorption (active)','Renal tubules','Glucose, amino acids, Na<sup>+</sup>'],
      ['Reabsorption (passive)','Renal tubules','Nitrogenous wastes; water in initial segments'],
      ['Tubular secretion','Renal tubules','H<sup>+</sup>, K<sup>+</sup>, ammonia into filtrate'],
      ['Urine released','—','About 1.5 L/day (99% reabsorbed)']
    ]},
    keyList: {title:'Remember: Urine Formation', items:[
      'Three layers of filtration; podocytes leave slit pores',
      'GFR 125 ml/min = 180 L/day',
      'JGA: DCT + afferent arteriole; releases renin',
      '99% of filtrate reabsorbed'
    ]}
  },
  'tubules': {
    recap: [
      `<b>PCT</b>: simple cuboidal <b>brush border</b> epithelium; reabsorbs nearly all nutrients and <b>70-80%</b> of electrolytes and water`,
      `<b>Descending limb</b>: permeable to <b>water</b>, almost impermeable to electrolytes; filtrate becomes concentrated`,
      `<b>Ascending limb</b>: impermeable to <b>water</b>, transports electrolytes; filtrate becomes dilute`,
      `<b>DCT</b>: <b>conditional</b> reabsorption of ${NA} and water; secretes ${H}, ${K} and ${NH3}`,
      `<b>Collecting duct</b>: large water reabsorption for <b>concentrated urine</b>; passes some urea to the medulla`
    ],
    sections: [
      {h:'Proximal Convoluted Tubule', body:`The <b>PCT</b> is lined by <b>simple cuboidal brush border epithelium</b>, which increases the <b>surface area</b> for reabsorption. Nearly <b>all the essential nutrients</b> and <b>70-80 per cent</b> of electrolytes and water are reabsorbed here. The PCT maintains the <b>pH and ionic balance</b> by selective <b>secretion of ${H} and ammonia</b> and by <b>absorption of ${HCO3}</b> (NCERT Fig. 16.5).`},
      {h:'Henle\'s Loop', body:`Reabsorption is <b>minimum in the ascending limb</b>, but this region maintains the <b>high osmolarity</b> of the medullary interstitial fluid. The <b>descending limb</b> is <b>permeable to water</b> but almost <b>impermeable to electrolytes</b>, so the filtrate becomes <b>concentrated</b> as it moves down. The <b>ascending limb</b> is <b>impermeable to water</b> but transports electrolytes actively or passively, so the filtrate becomes <b>diluted</b> as it moves up.`},
      {h:'Distal Convoluted Tubule', body:`<b>Conditional reabsorption</b> of ${NA} and water takes place in the <b>DCT</b>. It can also reabsorb <b>${HCO3}</b> and selectively secrete <b>hydrogen and potassium ions and ${NH3}</b> to maintain the <b>pH and sodium-potassium balance</b> of blood.`},
      {h:'Collecting Duct', body:`This long duct extends from the <b>cortex</b> to the inner parts of the <b>medulla</b>. <b>Large amounts of water</b> can be reabsorbed here to produce <b>concentrated urine</b>. It allows passage of <b>small amounts of urea</b> into the medullary interstitium to keep up the <b>osmolarity</b>, and helps maintain pH and ionic balance by selective secretion of <b>${H} and ${K}</b>.`}
    ],
    table: {title:'Functions of the Nephron Segments', headers:['Segment','Reabsorption','Secretion / special role'], rows:[
      ['PCT','Nutrients, 70-80% electrolytes and water, HCO<sub>3</sub><sup>&minus;</sup>','H<sup>+</sup>, ammonia; brush border'],
      ['Descending limb','Water only','Concentrates filtrate'],
      ['Ascending limb','Electrolytes (no water)','Dilutes filtrate; medullary osmolarity'],
      ['DCT','Conditional Na<sup>+</sup> and water; HCO<sub>3</sub><sup>&minus;</sup>','H<sup>+</sup>, K<sup>+</sup>, NH<sub>3</sub>'],
      ['Collecting duct','Large amounts of water','Urea to medulla; H<sup>+</sup>, K<sup>+</sup>']
    ]},
    keyList: {title:'Remember: Tubules', items:[
      'PCT does most reabsorption (brush border)',
      'Descending limb: water out; ascending limb: salts out',
      'DCT: conditional Na<sup>+</sup> and water reabsorption',
      'Collecting duct: concentrated urine'
    ]}
  },
  'concentration': {
    recap: [
      `Mammals can produce <b>concentrated urine</b>; <b>Henle's loop and vasa recta</b> play a significant role`,
      `Filtrate in the two limbs of Henle's loop flows in <b>opposite directions</b>: a <b>counter current</b>`,
      `Medullary osmolarity rises from <b>300 ${OSM}</b> in the cortex to about <b>1200 ${OSM}</b> in the inner medulla`,
      `The gradient is caused mainly by <b>NaCl and urea</b>`,
      `Human kidneys can make urine nearly <b>four times</b> more concentrated than the initial filtrate`
    ],
    sections: [
      {h:'Counter Current Flow', body:`Mammals can produce a <b>concentrated urine</b>; the <b>Henle's loop and vasa recta</b> play a significant role. The flow of filtrate in the two limbs of Henle's loop is in <b>opposite directions</b>, forming a <b>counter current</b>. Blood in the two limbs of the <b>vasa recta</b> also flows in a counter current pattern.`},
      {h:'The Osmotic Gradient', body:`The <b>proximity</b> of Henle's loop and vasa recta, and the counter current in them, maintain an <b>increasing osmolarity</b> towards the inner medullary interstitium: from <b>300 ${OSM}</b> in the cortex to about <b>1200 ${OSM}</b> in the inner medulla. This gradient is mainly caused by <b>NaCl and urea</b> (NCERT Fig. 16.6).`},
      {h:'Role of NaCl and Urea', body:`<b>NaCl</b> is transported by the <b>ascending limb</b> of Henle's loop and exchanged with the <b>descending limb of vasa recta</b>; it is returned to the interstitium by the <b>ascending portion of vasa recta</b>. Small amounts of <b>urea</b> enter the <b>thin segment of the ascending limb</b> and are transported back to the interstitium by the <b>collecting tubule</b>. This transport, helped by the special arrangement of Henle's loop and vasa recta, is the <b>counter current mechanism</b>.`},
      {h:'Concentrated Urine', body:`The counter current mechanism maintains a <b>concentration gradient</b> in the medullary interstitium. This gradient helps an easy passage of <b>water from the collecting tubule</b>, concentrating the filtrate (urine). Human kidneys can produce urine nearly <b>four times</b> as concentrated as the initial filtrate.`}
    ],
    table: {title:'Counter Current Mechanism', headers:['Structure','Role','Result'], rows:[
      ['Descending limb of Henle\'s loop','Loses water','Filtrate concentrated'],
      ['Ascending limb of Henle\'s loop','Transports NaCl out','Builds medullary gradient'],
      ['Vasa recta','Exchanges NaCl in counter current','Keeps the gradient'],
      ['Collecting tubule','Passes urea to interstitium; loses water','Concentrated urine'],
      ['Medullary interstitium','300 → 1200 mOsmol L<sup>&minus;1</sup>','Gradient by NaCl and urea']
    ]},
    keyList: {title:'Remember: Counter Current', items:[
      'Henle\'s loop + vasa recta = counter current',
      'Gradient 300 (cortex) → 1200 (inner medulla) mOsmol L<sup>&minus;1</sup>',
      'Gradient made by NaCl and urea',
      'Urine up to four times concentrated'
    ]}
  },
  'regulation': {
    recap: [
      `Kidney function is regulated by <b>hormonal feedback</b> involving the <b>hypothalamus, JGA</b> and, to an extent, the <b>heart</b>`,
      `Fluid loss activates <b>osmoreceptors</b> → hypothalamus → <b>ADH (vasopressin)</b> from the neurohypophysis → water reabsorbed`,
      `Fall in GFR → <b>renin</b> → angiotensinogen → <b>angiotensin I → angiotensin II</b> → BP and GFR rise`,
      `Angiotensin II makes the adrenal cortex release <b>aldosterone</b> → ${NA} and water reabsorbed`,
      `<b>ANF</b> from the atria causes <b>vasodilation</b> and checks the renin-angiotensin mechanism`
    ],
    sections: [
      {h:'ADH and Osmoreceptors', body:`Kidney function is monitored by <b>hormonal feedback</b> involving the <b>hypothalamus, JGA</b> and to a certain extent the <b>heart</b>. <b>Osmoreceptors</b> are activated by changes in blood volume, body fluid volume and ionic concentration. Excessive loss of fluid stimulates the hypothalamus to release <b>antidiuretic hormone (ADH) or vasopressin</b> from the <b>neurohypophysis</b>. ADH facilitates <b>water reabsorption</b> from the latter parts of the tubule, <b>preventing diuresis</b>. An increase in body fluid volume switches off the osmoreceptors and suppresses ADH.`},
      {h:'ADH and Blood Pressure', body:`ADH also has <b>constrictory effects on blood vessels</b>, which <b>increase blood pressure</b>. An increase in blood pressure can increase the <b>glomerular blood flow</b> and thereby the <b>GFR</b>.`},
      {h:'Renin-Angiotensin Mechanism', body:`A <b>fall</b> in glomerular blood flow, glomerular blood pressure or GFR activates the <b>JG cells</b> to release <b>renin</b>, which converts <b>angiotensinogen</b> in blood to <b>angiotensin I</b> and further to <b>angiotensin II</b>. Angiotensin II, a powerful <b>vasoconstrictor</b>, increases glomerular blood pressure and GFR. It also activates the <b>adrenal cortex</b> to release <b>aldosterone</b>, which causes reabsorption of ${NA} and water from the <b>distal parts</b> of the tubule, again raising BP and GFR. This is the <b>renin-angiotensin mechanism</b>.`},
      {h:'Atrial Natriuretic Factor', body:`An increase in blood flow to the <b>atria</b> of the heart causes release of <b>Atrial Natriuretic Factor (ANF)</b>. ANF causes <b>vasodilation</b> (dilation of blood vessels) and <b>decreases blood pressure</b>. The ANF mechanism therefore acts as a <b>check on the renin-angiotensin mechanism</b>.`}
    ],
    table: {title:'Hormones Regulating Kidney Function', headers:['Hormone / factor','Source','Effect'], rows:[
      ['ADH (vasopressin)','Hypothalamus, released from neurohypophysis','Water reabsorption; vasoconstriction'],
      ['Renin','JG cells of JGA','Angiotensinogen → angiotensin I'],
      ['Angiotensin II','Formed in blood','Vasoconstriction; ↑ GFR; aldosterone release'],
      ['Aldosterone','Adrenal cortex','Na<sup>+</sup> and water reabsorption (distal tubule)'],
      ['ANF','Atria of heart','Vasodilation; ↓ BP; checks renin-angiotensin']
    ]},
    keyList: {title:'Remember: Regulation', items:[
      'ADH prevents diuresis (more water reabsorbed)',
      'Renin → angiotensin I → angiotensin II',
      'Angiotensin II → aldosterone from adrenal cortex',
      'ANF: vasodilation, opposes renin-angiotensin'
    ]}
  },
  'micturition': {
    recap: [
      `<b>Micturition</b>: release of urine; the neural mechanism is the <b>micturition reflex</b>`,
      `Adults excrete <b>1-1.5 litres</b> of urine per day; light yellow, slightly acidic (<b>pH 6.0</b>); <b>25-30 g urea</b> per day`,
      `<b>Glycosuria</b> and <b>ketonuria</b> indicate <b>diabetes mellitus</b>`,
      `<b>Lungs</b> (~200 mL ${CO2}/min), <b>liver</b> (bile), <b>skin</b> (sweat, sebum) and <b>saliva</b> also help excretion`,
      `Disorders: <b>uremia</b> (haemodialysis), kidney <b>transplantation</b>, <b>renal calculi</b>, <b>glomerulonephritis</b>`
    ],
    sections: [
      {h:'Micturition Reflex', body:`Urine is stored in the <b>urinary bladder</b> until a voluntary signal is given by the <b>CNS</b>. The signal starts with <b>stretching of the bladder</b> as it fills; <b>stretch receptors</b> on its wall send signals to the CNS. The CNS sends motor messages to <b>contract the smooth muscles of the bladder</b> and simultaneously <b>relax the urethral sphincter</b>, releasing urine. This release is <b>micturition</b>, and the neural mechanism is the <b>micturition reflex</b>.`},
      {h:'Characteristics of Urine', body:`An adult excretes on average <b>1 to 1.5 litres</b> of urine per day. Urine is a <b>light yellow</b>, watery, <b>slightly acidic (pH 6.0)</b> fluid with a characteristic odour. On average <b>25-30 g of urea</b> is excreted per day. Urine analysis helps diagnose metabolic disorders and kidney malfunction; for example, <b>glucose (glycosuria)</b> and <b>ketone bodies (ketonuria)</b> in urine indicate <b>diabetes mellitus</b>.`},
      {h:'Other Excretory Organs', body:`<b>Lungs</b> remove large amounts of ${CO2} (about <b>200 mL/minute</b>) and water. The <b>liver</b>, the largest gland, secretes bile containing <b>bilirubin, biliverdin, cholesterol, degraded steroid hormones, vitamins and drugs</b>, which pass out with digestive wastes. <b>Sweat</b> contains NaCl, small amounts of urea and lactic acid; its main role is <b>cooling</b>. <b>Sebaceous glands</b> eliminate <b>sterols, hydrocarbons and waxes</b> through <b>sebum</b>. Small amounts of nitrogenous wastes are also lost through <b>saliva</b>.`},
      {h:'Disorders of the Excretory System', body:`Kidney malfunction causes accumulation of urea in blood, <b>uremia</b>, which may lead to kidney failure. Urea can be removed by <b>haemodialysis</b>: blood from an artery, with an anticoagulant like <b>heparin</b>, is pumped into an <b>artificial kidney</b> with a coiled <b>cellophane tube</b> in <b>dialysing fluid</b> (like plasma but without nitrogenous wastes); wastes move out by concentration gradient, and the cleared blood returns through a vein after adding <b>anti-heparin</b>. <b>Kidney transplantation</b>, preferably from a close relative, is the ultimate correction of acute renal failure. <b>Renal calculi</b> are stones of crystallised salts (oxalates); <b>glomerulonephritis</b> is inflammation of the glomeruli.`}
    ],
    table: {title:'Excretory Disorders', headers:['Disorder / procedure','Meaning','Note'], rows:[
      ['Uremia','Accumulation of urea in blood','May lead to kidney failure'],
      ['Haemodialysis','Artificial kidney removes urea','Heparin added, anti-heparin before return'],
      ['Kidney transplantation','Functioning kidney from a donor','Close relative to reduce rejection'],
      ['Renal calculi','Stones of crystallised salts (oxalates)','Formed within the kidney'],
      ['Glomerulonephritis','Inflammation of glomeruli','Kidney disorder'],
      ['Glycosuria / ketonuria','Glucose / ketone bodies in urine','Indicate diabetes mellitus']
    ]},
    keyList: {title:'Remember: Micturition & Disorders', items:[
      'Urine: 1-1.5 L/day, pH 6.0, 25-30 g urea/day',
      'Stretch receptors → CNS → bladder contracts, sphincter relaxes',
      'Lungs remove about 200 mL CO<sub>2</sub> per minute',
      'Dialysis: cellophane tube, heparin, anti-heparin'
    ]}
  }
};

module.exports = { topics, study };
