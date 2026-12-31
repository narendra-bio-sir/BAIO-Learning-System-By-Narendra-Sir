/* PU-I Ch7 — Structural Organisation in Animals: KCET practice, descriptive questions, board important,
   glossary, tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch7.html by the kit builder.
   Facts follow NCERT Class 11 Ch 7 (rationalised, reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'organisation': [
    ['recall',E,'All complex animals consist of:',['Four basic types of tissues','Two basic types of tissues','Six basic types of tissues','Ten basic types of tissues'],'NCERT 7 intro.'],
    ['recall',M,'The heart consists of:',['All four types of tissues','Only muscular tissue','Only connective tissue','Epithelial and neural only'],'NCERT 7.1.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 7.1.',['A. Tissue','B. Organ','C. Organ system'],['i. Digestive system','ii. Similar cells with intercellular substances','iii. Kidney']],
    ['statement',H,'Which of the following is/are correct?\n(i) Organ systems show division of labour\n(ii) Anatomy is the study of external features\n(iii) Morphology refers to externally visible features',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Anatomy refers to internal organs.'],
    ['recall',M,'The discernable trend in complexity of organ systems is called:',['Evolutionary trend','Division of labour','Metamorphosis','Homeostasis'],'NCERT 7.1.'],
    ['recall',H,'Which is NOT an organ?',['Epithelium','Stomach','Lung','Kidney'],'Epithelium is a tissue.']
  ],
  'frog': [
    ['recall',E,'The common Indian frog is:',['Rana tigrina','Bufo bufo','Hyla','Rana esculenta'],'NCERT 7.2.'],
    ['recall',M,'Frogs are called poikilotherms because:',['Body temperature varies with the environment','They are warm blooded','They live in water','They have scales'],'NCERT 7.2.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 7.2.',['A. Aestivation','B. Hibernation','C. Camouflage'],['i. Winter sleep','ii. Colour change to hide','iii. Summer sleep']],
    ['statement',H,'Which of the following is/are correct?\n(i) Frogs belong to class Amphibia\n(ii) Frogs have a constant body temperature\n(iii) Protective coloration in frogs is called mimicry',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Frogs are poikilotherms.'],
    ['recall',M,'Frogs maintain ecological balance as they:',['Serve as a link in food chains and food webs','Fix nitrogen','Pollinate crops','Decompose wood'],'NCERT 7.2.'],
    ['recall',H,'Frogs shelter in deep burrows during:',['Peak summer and winter','Rainy season','Spring','Breeding season'],'NCERT 7.2.']
  ],
  'morphology': [
    ['diagram',M,'In NCERT Fig. 7.1 (external features of frog), the limb marked ? that ends in four digits',['Fore limb','Hind limb','Tympanum','Trunk'],'NCERT 7.2.1, Fig. 7.1.'],
    ['recall',E,'The frog absorbs water through its:',['Skin','Mouth','Lungs','Nostrils'],'NCERT 7.2.1.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 7.2.1.',['A. Nictitating membrane','B. Tympanum','C. Copulatory pad'],['i. First digit of forelimb in male','ii. Protects eyes in water','iii. Receives sound signals']],
    ['statement',H,'Which of the following is/are correct?\n(i) Neck and tail are absent in frog\n(ii) Hind limbs end in four digits\n(iii) Male frogs have vocal sacs',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Hind limbs end in five digits.'],
    ['recall',M,'The ventral side of frog skin is:',['Uniformly pale yellow','Olive green with dark spots','Black','Red'],'NCERT 7.2.1.'],
    ['recall',H,'Sexual dimorphism in frogs is seen as:',['Vocal sacs and copulatory pad in males','Webbed feet in females','Tympanum only in males','Nictitating membrane only in females'],'NCERT 7.2.1.']
  ],
  'digestion': [
    ['diagram',M,'In NCERT Fig. 7.2 (internal organs of frog showing complete digestive system), the structure marked ? that stores bile',['Gall bladder','Urinary bladder','Stomach','Lung'],'NCERT 7.2.2, Fig. 7.2.'],
    ['recall',E,'Food in frog is captured by the:',['Bilobed tongue','Teeth','Nictitating membrane','Lips'],'NCERT 7.2.2.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 7.2.2.',['A. Bile','B. Pancreatic juice','C. Villi'],['i. Carbohydrates and proteins','ii. Absorption','iii. Emulsifies fat']],
    ['statement',H,'Which of the following is/are correct?\n(i) Alimentary canal of frog is short\n(ii) Bile is secreted by the gall bladder\n(iii) Chyme passes to the duodenum',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Bile is secreted by the liver.'],
    ['recall',M,'Bile and pancreatic juice enter the duodenum through:',['Common bile duct','Ureter','Oesophagus','Cloaca'],'NCERT 7.2.2.'],
    ['recall',H,'Undigested solid waste in frog passes out through:',['Cloaca','Mouth','Urinary bladder','Ureter'],'NCERT 7.2.2.']
  ],
  'respcirc': [
    ['diagram',M,'In NCERT Fig. 7.2 (internal organs of frog showing complete digestive system), the pink sac-like organ marked ? used in pulmonary respiration',['Lung','Liver','Kidney','Fat bodies'],'NCERT 7.2.2, Fig. 7.2.'],
    ['recall',E,'Respiration through skin is called:',['Cutaneous respiration','Pulmonary respiration','Buccal respiration','Gill respiration'],'NCERT 7.2.2.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 7.2.2.',['A. Sinus venosus','B. Conus arteriosus','C. Renal portal system'],['i. Kidney and lower body','ii. Joins right atrium','iii. Ventral side of heart']],
    ['statement',H,'Which of the following is/are correct?\n(i) Frog heart has three chambers\n(ii) Frog RBCs are enucleated\n(iii) Lymph lacks RBCs and a few proteins',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Frog RBCs are nucleated.'],
    ['recall',M,'During hibernation, frog respires through:',['Skin','Lungs','Buccal cavity','Gills'],'NCERT 7.2.2.'],
    ['recall',H,'The hepatic portal system connects:',['Liver and intestine','Kidney and lower body','Heart and lungs','Skin and lungs'],'NCERT 7.2.2.']
  ],
  'excretion': [
    ['diagram',M,'In NCERT Fig. 7.2 (internal organs of frog showing complete digestive system), the compact, dark red, bean-like organ marked ?',['Kidney','Liver','Lung','Stomach'],'NCERT 7.2.2, Fig. 7.2.'],
    ['recall',E,'Frog is:',['Ureotelic','Uricotelic','Ammonotelic','Guanotelic'],'NCERT 7.2.2.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 7.2.2.',['A. Nephrons','B. Male ureter','C. Urinary bladder'],['i. Urinogenital duct','ii. Ventral to rectum','iii. Uriniferous tubules']],
    ['statement',H,'Which of the following is/are correct?\n(i) Kidneys lie on both sides of the vertebral column\n(ii) In females, ureters and oviducts open together\n(iii) Urinary bladder opens into the cloaca',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'In females they open separately.'],
    ['recall',M,'In male frogs, the ureter carries:',['Urine and sperms','Only urine','Only sperms','Bile'],'NCERT 7.2.2.'],
    ['recall',H,'The structural and functional units of frog kidney are:',['Uriniferous tubules','Malpighian tubules','Flame cells','Nephridia'],'NCERT 7.2.2.']
  ],
  'coordination': [
    ['diagram',M,'In NCERT Fig. 7.3 (male reproductive system of frog), the endocrine gland marked ? lying on the kidney',['Adrenal gland','Testis','Fat bodies','Pituitary'],'NCERT 7.2.2, Fig. 7.3.'],
    ['recall',E,'Number of pairs of cranial nerves in frog:',['Ten','Twelve','Eight','Thirty one'],'NCERT 7.2.2.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 7.2.2.',['A. Forebrain','B. Midbrain','C. Hindbrain'],['i. Cerebellum and medulla oblongata','ii. Olfactory lobes and cerebral hemispheres','iii. Optic lobes']],
    ['statement',H,'Which of the following is/are correct?\n(i) Eyes of frog are simple eyes\n(ii) Frog has an external ear\n(iii) Ear of frog helps in balancing',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'External ear is absent.'],
    ['recall',M,'Organ of taste in frog:',['Taste buds','Sensory papillae','Nasal epithelium','Tympanum'],'NCERT 7.2.2.'],
    ['recall',H,'The medulla oblongata continues into the spinal cord after passing through:',['Foramen magnum','Cloaca','Orbit','Tympanum'],'NCERT 7.2.2.']
  ],
  'reproduction': [
    ['diagram',M,'In NCERT Fig. 7.3 (male reproductive system of frog), the 10-12 fine ducts marked ? that arise from the testis',['Vasa efferentia','Ureters','Oviducts','Urinogenital duct'],'NCERT 7.2.2, Fig. 7.3.'],
    ['diagram',M,'In NCERT Fig. 7.4 (female reproductive system of frog), the coiled duct marked ? that opens separately into the cloaca',['Oviduct','Ureter','Vasa efferentia','Bidder\'s canal'],'NCERT 7.2.2, Fig. 7.4.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 7.2.2.',['A. Mesorchium','B. Bidder\'s canal','C. Tadpole'],['i. Receives vasa efferentia','ii. Larva','iii. Holds testes to kidneys']],
    ['statement',H,'Which of the following is/are correct?\n(i) Female frog lays 2500-3000 ova at a time\n(ii) Fertilisation in frog is internal\n(iii) Tadpole undergoes metamorphosis',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Fertilisation is external.'],
    ['recall',E,'Testes of frog are:',['Yellowish and ovoid','Dark red and bean-like','Pink and sac-like','Black'],'NCERT 7.2.2.'],
    ['recall',H,'Ovaries of frog have:',['No functional connection with kidneys','A duct to the kidney','Bidder\'s canal','Vasa efferentia'],'NCERT 7.2.2.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'organisation': [
    [1,E,'What is a tissue?','A group of similar cells with intercellular substances performing a specific function.'],
    [1,E,'How many basic tissue types are found in complex animals?','Four.'],
    [2,M,'Distinguish between morphology and anatomy.','Morphology: study of external form or visible features; anatomy: study of the morphology of internal organs in animals.'],
    [2,M,'Why is the heart called an organ? Name its tissues.','It is formed of different tissues in a specific pattern for one function: epithelial, connective, muscular and neural.'],
    [3,H,'Explain tissue, organ, organ system and division of labour.','Tissue: similar cells + intercellular substances; organ: tissues in proportion and pattern (stomach); organ system: organs with a common function (digestive); split of work = division of labour for survival.']
  ],
  'frog': [
    [1,E,'Write the scientific name of the Indian bullfrog.','Rana tigrina.'],
    [1,E,'What is aestivation?','Summer sleep of frogs in deep burrows to escape extreme heat.'],
    [2,M,'Why are frogs called poikilotherms?','Their body temperature is not constant and varies with the temperature of the environment.'],
    [2,M,'Distinguish between aestivation and hibernation.','Aestivation: summer sleep against extreme heat; hibernation: winter sleep against extreme cold; both in deep burrows.'],
    [3,H,'Mention the economic and ecological importance of frogs.','They eat insects and protect crops; they are an important link in food chains and food webs; their muscular legs are eaten in some countries.']
  ],
  'morphology': [
    [1,E,'How does a frog take in water?','It absorbs water through the skin; it never drinks water.'],
    [1,E,'What is the function of the nictitating membrane?','Protects the eyes while in water.'],
    [2,M,'How will you distinguish a male frog from a female?','Male has sound producing vocal sacs and a copulatory pad on the first digit of the forelimbs; both absent in female.'],
    [2,M,'Describe the limbs of a frog.','Forelimbs end in four digits; hind limbs end in five webbed digits, are larger and muscular; used for swimming, walking, leaping and burrowing.'],
    [3,H,'Describe the external features of frog.','Moist slippery skin (mucus), olive green dorsal with spots, pale yellow ventral; head and trunk, no neck/tail; nostrils, bulged eyes with nictitating membrane, tympanum; limbs; Fig. 7.1.']
  ],
  'digestion': [
    [1,E,'Where is bile stored in frog?','Gall bladder.'],
    [1,E,'What is chyme?','Partially digested food passed from stomach to duodenum.'],
    [2,M,'Why is the alimentary canal of frog short?','Frogs are carnivores, so the length of the intestine is reduced.'],
    [2,M,'What are the roles of bile and pancreatic juice?','Bile emulsifies fat; pancreatic juice digests carbohydrates and proteins; both enter the duodenum via the common bile duct.'],
    [3,H,'Draw a neat diagram of the digestive system of frog (NCERT Exercise 1).','Fig. 7.2: oesophagus, stomach, intestine, rectum, cloaca, liver, gall bladder, (pancreas); food path and digestion steps.']
  ],
  'respcirc': [
    [1,E,'What is cutaneous respiration?','Respiration through the moist skin, by diffusion, in water.'],
    [1,E,'How many chambers does the frog heart have?','Three: two atria and one ventricle.'],
    [2,M,'Name the respiratory organs of frog on land and in water.','Water: skin (cutaneous); land: buccal cavity, skin and lungs (pulmonary).'],
    [2,M,'What are the hepatic and renal portal systems?','Hepatic portal: venous link between liver and intestine; renal portal: between kidney and lower parts of the body.'],
    [3,H,'Describe the heart and blood of frog.','Three chambers, pericardium; sinus venosus joins right atrium, receives vena cava; conus arteriosus ventral; blood: plasma, nucleated RBCs with haemoglobin, WBCs, platelets; closed, single circulation.']
  ],
  'excretion': [
    [1,E,'What is the main excretory product of frog?','Urea (ureotelic).'],
    [1,E,'Name the units of frog kidney.','Uriniferous tubules or nephrons.'],
    [2,M,'Mention the function of ureters in frog (NCERT Exercise 2).','Carry urine from kidneys to the cloaca; in males they act as urinogenital duct carrying sperms also.'],
    [2,M,'How do ureters differ in male and female frogs?','Male: ureters are urinogenital ducts; female: ureters and oviducts open separately into the cloaca.'],
    [3,H,'Describe the excretory system of frog.','Pair of compact, dark red, bean-like kidneys beside vertebral column with nephrons; ureters; thin-walled urinary bladder ventral to rectum; cloaca; ureotelic.']
  ],
  'coordination': [
    [1,E,'How many pairs of cranial nerves are present in frog?','Ten pairs.'],
    [1,E,'Name the parts of the hindbrain of frog.','Cerebellum and medulla oblongata.'],
    [2,M,'Name the endocrine glands of frog.','Pituitary, thyroid, parathyroid, thymus, pineal body, pancreatic islets, adrenals and gonads.'],
    [2,M,'Name the sense organs of frog with the sense.','Touch: sensory papillae; taste: taste buds; smell: nasal epithelium; vision: eyes; hearing: tympanum with internal ears.'],
    [3,H,'Describe the nervous system of frog.','CNS (brain, spinal cord), PNS (10 pairs cranial + spinal nerves), ANS (sympathetic, parasympathetic); brain: forebrain, midbrain (optic lobes), hindbrain; medulla through foramen magnum.']
  ],
  'reproduction': [
    [1,E,'What is mesorchium?','A double fold of peritoneum holding the testes to the upper part of kidneys.'],
    [1,E,'Name the larval stage of frog.','Tadpole.'],
    [2,M,'Trace the path of sperms in a male frog.','Testis → vasa efferentia (10-12) → Bidder\'s canal in kidney → urinogenital duct → cloaca.'],
    [2,M,'Describe the female reproductive system of frog.','Pair of ovaries near kidneys (no functional connection); pair of oviducts opening separately into cloaca; 2500-3000 ova at a time.'],
    [3,H,'Describe the male reproductive system of frog with a diagram.','Fig. 7.3: yellowish ovoid testes, mesorchium, 10-12 vasa efferentia, Bidder\'s canal, urinogenital duct, cloaca; fertilisation external, tadpole, metamorphosis.']
  ]
};

/* ---------- Board important ---------- */
const board = {
  intro:'Chapter 7 carries <b>3 marks</b> in the 2026-27 I PUC blueprint: <b>one 3-mark</b> question. Most frequent areas: the labelled diagram of the <b>digestive system of frog</b> (Fig. 7.2, NCERT Exercise 1), the <b>male</b> and <b>female reproductive systems</b> (Figs. 7.3, 7.4), the <b>function of ureters</b>, <b>respiration and circulation</b>, the <b>brain and sense organs</b>, and <b>morphology</b> including sexual dimorphism.',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Name the common Indian frog.', a:'Rana tigrina.'},
      {q:'What is hibernation?', a:'Winter sleep of frogs in deep burrows.'},
      {q:'What protects the eyes of frog in water?', a:'Nictitating membrane.'},
      {q:'Where is bile stored?', a:'Gall bladder.'},
      {q:'What is pulmonary respiration?', a:'Respiration through lungs.'},
      {q:'How many chambers are there in frog heart?', a:'Three.'},
      {q:'Why is frog called ureotelic?', a:'It excretes urea.'},
      {q:'How many pairs of cranial nerves are there in frog?', a:'Ten.'},
      {q:'What is mesorchium?', a:'Double fold of peritoneum attaching testes to kidneys.'},
      {q:'How many ova does a female frog lay at a time?', a:'2500-3000.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Mention the function of ureters in frog.', a:'Carry urine to cloaca; in males they are urinogenital ducts carrying sperms also.'},
      {q:'Distinguish between aestivation and hibernation.', a:'Aestivation: summer sleep; hibernation: winter sleep; both in deep burrows.'},
      {q:'How is a male frog distinguished from a female?', a:'Male: vocal sacs and copulatory pad on first digit of forelimb.'},
      {q:'Differentiate cutaneous and pulmonary respiration.', a:'Cutaneous: by skin, in water and during aestivation/hibernation; pulmonary: by lungs, on land.'},
      {q:'What are the hepatic and renal portal systems?', a:'Hepatic: liver-intestine; renal: kidney-lower body venous connections.'},
      {q:'Name the parts of the frog brain.', a:'Forebrain (olfactory lobes, cerebral hemispheres, diencephalon), midbrain (optic lobes), hindbrain (cerebellum, medulla).'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Draw a neat labelled diagram of the digestive system of frog.', a:'Fig. 7.2: oesophagus, liver, gall bladder, stomach, intestine, rectum, cloaca, cloacal aperture.'},
      {q:'Draw a labelled diagram of the male reproductive system of frog.', a:'Fig. 7.3: testis, vasa efferentia, fat bodies, kidney, adrenal gland, urinogenital duct, rectum, cloaca, urinary bladder.'},
      {q:'Draw a labelled diagram of the female reproductive system of frog.', a:'Fig. 7.4: ovary, ova, oviduct, ureter, cloaca, cloacal aperture, urinary bladder.'},
      {q:'Describe digestion in frog.', a:'Bilobed tongue; HCl and gastric juice; chyme; duodenum receives bile and pancreatic juice by common bile duct; bile emulsifies fat; villi absorb; waste out via cloaca.'},
      {q:'Describe the sense organs of frog.', a:'Sensory papillae, taste buds, nasal epithelium, simple eyes, tympanum with internal ears; eyes and internal ears well organised; external ear absent.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Describe the morphology and anatomy of frog.', a:'External features (Fig. 7.1); digestive, respiratory, circulatory, excretory, nervous and reproductive systems in brief.'},
      {q:'Describe the circulatory and respiratory systems of frog.', a:'Cutaneous and pulmonary respiration; closed system, lymphatic system, 3-chambered heart, sinus venosus, conus arteriosus, portal systems, nucleated RBCs.'},
      {q:'Describe the reproductive systems and development of frog.', a:'Figs. 7.3, 7.4: testes, mesorchium, vasa efferentia, Bidder\'s canal; ovaries, oviducts; 2500-3000 ova; external fertilisation; tadpole; metamorphosis.'}
    ]}
  ],
  diagrams:[
    {title:'Internal organs of frog showing complete digestive system (Fig. 7.2)', labels:'Heart, Oesophagus, Liver, Gall bladder, Lung, Stomach, Fat bodies, Kidney, Ureter, Intestine, Urinary bladder, Rectum, Cloaca, Cloacal aperture'},
    {title:'Male reproductive system of frog (Fig. 7.3)', labels:'Vasa efferentia, Fat bodies, Testis, Kidney, Adrenal gland, Urinogenital duct, Rectum, Cloaca, Urinary bladder, Cloacal aperture'},
    {title:'Female reproductive system of frog (Fig. 7.4)', labels:'Oviduct, Ovary, Ova, Ureter, Cloaca, Cloacal aperture, Urinary bladder'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Tissue','Group of similar cells with intercellular substances performing a specific function.'],
  ['Organ','Tissues organised in specific proportion and pattern, e.g., heart, kidney.'],
  ['Organ system','Two or more organs performing a common function.'],
  ['Division of labour','Splitting of work among cells, tissues, organs and organ systems.'],
  ['Evolutionary trend','Discernable trend in complexity of organs and organ systems.'],
  ['Morphology','Study of form or externally visible features.'],
  ['Anatomy','Study of the morphology of internal organs in animals.'],
  ['Amphibia','Class of frogs; live on land and in freshwater.'],
  ['Rana tigrina','Indian bullfrog; most common frog in India.'],
  ['Poikilotherm','Cold blooded animal; body temperature varies with surroundings.'],
  ['Camouflage','Colour change to hide from enemies.'],
  ['Mimicry','NCERT term for the protective coloration of frogs.'],
  ['Aestivation','Summer sleep in deep burrows.'],
  ['Hibernation','Winter sleep in deep burrows.'],
  ['Mucus','Makes frog skin smooth, slippery and moist.'],
  ['Head and trunk','The two body divisions of frog; neck and tail absent.'],
  ['Nostrils','Paired openings above the mouth.'],
  ['Nictitating membrane','Covers and protects bulged eyes in water.'],
  ['Tympanum','Membranous ear on either side of eyes; receives sound.'],
  ['Forelimb','Ends in four digits.'],
  ['Hind limb','Ends in five webbed digits; larger and muscular.'],
  ['Webbed digits','Help in swimming.'],
  ['Sexual dimorphism','Distinct features in male and female.'],
  ['Vocal sacs','Sound producing sacs in male frogs.'],
  ['Copulatory pad','Pad on first digit of forelimb in males.'],
  ['Alimentary canal','Short in frogs because they are carnivores.'],
  ['Buccal cavity','Leads from mouth to pharynx; also respiratory on land.'],
  ['Pharynx','Connects buccal cavity to oesophagus.'],
  ['Oesophagus','Short tube opening into the stomach.'],
  ['Bilobed tongue','Captures food.'],
  ['Liver','Secretes bile.'],
  ['Gall bladder','Stores bile.'],
  ['Pancreas','Produces pancreatic juice with digestive enzymes.'],
  ['Chyme','Partially digested food from stomach.'],
  ['Duodenum','First part of the small intestine.'],
  ['Common bile duct','Carries bile and pancreatic juice to duodenum.'],
  ['Bile','Emulsifies fat.'],
  ['Villi','Finger-like folds of intestine wall for absorption.'],
  ['Microvilli','Minute folds that increase absorption.'],
  ['Rectum','Receives undigested waste.'],
  ['Cloaca','Small median chamber passing faeces, urine and sperms out.'],
  ['Cutaneous respiration','Respiration through skin.'],
  ['Pulmonary respiration','Respiration through lungs.'],
  ['Lungs','Pair of elongated, pink, sac-like structures in thorax.'],
  ['Closed vascular system','Blood flows inside vessels; well developed in frog.'],
  ['Lymphatic system','Lymph, lymph channels and lymph nodes.'],
  ['Pericardium','Membrane covering the heart.'],
  ['Atria','Two upper chambers of frog heart.'],
  ['Ventricle','Single lower chamber of frog heart.'],
  ['Sinus venosus','Triangular structure joining right atrium; receives vena cava.'],
  ['Vena cava','Major veins bringing blood to sinus venosus.'],
  ['Conus arteriosus','Sac-like structure on ventral side receiving blood from ventricle.'],
  ['Hepatic portal system','Venous connection between liver and intestine.'],
  ['Renal portal system','Venous connection between kidney and lower body.'],
  ['Erythrocytes','Nucleated RBCs with haemoglobin.'],
  ['Lymph','Lacks RBCs and a few proteins.'],
  ['Kidney','Compact, dark red, bean-like excretory organ.'],
  ['Nephron','Uriniferous tubule; unit of kidney.'],
  ['Ureter','Carries urine; urinogenital duct in males.'],
  ['Urinogenital duct','Duct carrying urine and sperms in male frogs.'],
  ['Urinary bladder','Thin-walled; ventral to rectum.'],
  ['Ureotelic','Excreting urea.'],
  ['Endocrine glands','Secrete hormones for chemical coordination.'],
  ['CNS','Brain and spinal cord.'],
  ['PNS','Cranial and spinal nerves.'],
  ['ANS','Sympathetic and parasympathetic systems.'],
  ['Cranium','Bony brain box.'],
  ['Optic lobes','Pair of lobes of the midbrain.'],
  ['Medulla oblongata','Part of hindbrain; passes through foramen magnum.'],
  ['Foramen magnum','Opening through which medulla continues into spinal cord.'],
  ['Sensory papillae','Organs of touch.'],
  ['Simple eye','Eye with only one unit.'],
  ['Testes','Pair of yellowish ovoid male gonads.'],
  ['Mesorchium','Double fold of peritoneum holding testes to kidneys.'],
  ['Vasa efferentia','10-12 ducts from testes entering kidneys.'],
  ["Bidder's canal",'Canal in kidney receiving vasa efferentia.'],
  ['Ovaries','Female gonads near kidneys; no functional connection.'],
  ['Oviduct','Carries ova; opens separately into cloaca.'],
  ['Tadpole','Larval stage of frog.'],
  ['Metamorphosis','Change of tadpole into adult frog.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Organ and Organ System', groups:[
    {name:'Tissue', detail:'Similar cells; <b>four</b> basic types.'},
    {name:'Organ', detail:'Heart has <b>all four</b> tissues.'},
    {name:'Organ system', detail:'<b>Division of labour</b>.'}]},
  {kingdom:'Frog: Habit', groups:[
    {name:'Identity', detail:'<i>Rana tigrina</i>; <b>Amphibia</b>, Chordata.'},
    {name:'Poikilotherm', detail:'Cold blooded; <b>camouflage</b> (mimicry).'},
    {name:'Sleep', detail:'<b>Aestivation</b> summer; <b>hibernation</b> winter.'}]},
  {kingdom:'External Morphology', groups:[
    {name:'Skin', detail:'Mucus, moist; <b>absorbs water</b>.'},
    {name:'Body', detail:'Head + trunk; <b>nictitating membrane</b>, tympanum.'},
    {name:'Limbs', detail:'Fore <b>4</b>, hind <b>5</b> webbed; male vocal sacs.'}]},
  {kingdom:'Digestive System', groups:[
    {name:'Canal', detail:'<b>Short</b> (carnivore); ends in cloaca.'},
    {name:'Glands', detail:'Liver → bile → <b>gall bladder</b>; pancreas.'},
    {name:'Digestion', detail:'Chyme; <b>common bile duct</b>; villi.'}]},
  {kingdom:'Respiration & Circulation', groups:[
    {name:'Respiration', detail:'<b>Cutaneous</b> in water; pulmonary on land.'},
    {name:'Heart', detail:'<b>3 chambers</b>; sinus venosus, conus arteriosus.'},
    {name:'Blood', detail:'<b>Nucleated RBCs</b>; hepatic and renal portal.'}]},
  {kingdom:'Excretory System', groups:[
    {name:'Kidneys', detail:'Dark red, bean-like; <b>nephrons</b>.'},
    {name:'Ureters', detail:'<b>Urinogenital duct</b> in males.'},
    {name:'Waste', detail:'Urea: <b>ureotelic</b>.'}]},
  {kingdom:'Coordination & Senses', groups:[
    {name:'Endocrine', detail:'Pituitary, thyroid, <b>adrenals</b>, gonads.'},
    {name:'Nervous', detail:'<b>10 pairs</b> cranial nerves; optic lobes in midbrain.'},
    {name:'Senses', detail:'<b>Eyes, internal ears</b> well organised.'}]},
  {kingdom:'Reproduction', groups:[
    {name:'Male', detail:'Testes, <b>mesorchium</b>, vasa efferentia 10-12.'},
    {name:'Female', detail:'Ovaries; oviducts open <b>separately</b>.'},
    {name:'Development', detail:'<b>External</b>; 2500-3000 ova; tadpole.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Tissue', organ:'Level of organisation', purpose:'One specific function', structuralChange:'Similar cells + intercellular substances', keyFeature:'Four basic types', example:'Epithelial tissue'},
  {name:'Organ', organ:'Level of organisation', purpose:'Specific job', structuralChange:'Tissues in proportion and pattern', keyFeature:'One or more tissues', example:'Heart'},
  {name:'Organ system', organ:'Level of organisation', purpose:'Common function', structuralChange:'Two or more organs', keyFeature:'Division of labour', example:'Digestive system'},
  {name:'Aestivation', organ:'Deep burrows', purpose:'Escape extreme heat', structuralChange:'Summer sleep', keyFeature:'Skin respiration', example:'Peak summer'},
  {name:'Hibernation', organ:'Deep burrows', purpose:'Escape extreme cold', structuralChange:'Winter sleep', keyFeature:'Skin respiration', example:'Peak winter'},
  {name:'Forelimb', organ:'Front of trunk', purpose:'Walking, leaping, burrowing', structuralChange:'Four digits', keyFeature:'Copulatory pad in male', example:'Fig. 7.1'},
  {name:'Hind limb', organ:'Rear of trunk', purpose:'Leaping, swimming', structuralChange:'Five webbed digits', keyFeature:'Larger, muscular', example:'Fig. 7.1'},
  {name:'Liver', organ:'Digestive gland', purpose:'Secretes bile', structuralChange:'Bile stored in gall bladder', keyFeature:'Bile emulsifies fat', example:'Fig. 7.2'},
  {name:'Pancreas', organ:'Digestive gland', purpose:'Pancreatic juice', structuralChange:'Digestive enzymes', keyFeature:'Carbohydrates and proteins', example:'Common bile duct'},
  {name:'Cutaneous respiration', organ:'Skin', purpose:'Gas exchange in water', structuralChange:'Diffusion', keyFeature:'Also in aestivation, hibernation', example:'Underwater frog'},
  {name:'Pulmonary respiration', organ:'Lungs', purpose:'Gas exchange on land', structuralChange:'Pink sac-like lungs', keyFeature:'Air via nostrils', example:'Frog on land'},
  {name:'Hepatic portal system', organ:'Liver-intestine', purpose:'Special venous link', structuralChange:'Veins', keyFeature:'Venous system', example:'Frog'},
  {name:'Renal portal system', organ:'Kidney-lower body', purpose:'Special venous link', structuralChange:'Veins', keyFeature:'Venous system', example:'Frog'},
  {name:'Male reproductive system', organ:'Testes', purpose:'Sperms', structuralChange:'Mesorchium, vasa efferentia 10-12', keyFeature:"Bidder's canal → urinogenital duct", example:'Fig. 7.3'},
  {name:'Female reproductive system', organ:'Ovaries', purpose:'Ova (2500-3000)', structuralChange:'No connection with kidneys', keyFeature:'Oviducts open separately', example:'Fig. 7.4'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Structural Organisation in Animals',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Practise NCERT <b>Fig. 7.2</b> (digestive system of frog) until you can label it in 5 minutes; it is NCERT Exercise 1 and the most likely 3-mark question.',
    'Draw the <b>male (Fig. 7.3)</b> and <b>female (Fig. 7.4)</b> reproductive systems side by side and write the sperm path below the male one.',
    'Make one <b>system-wise table</b>: digestive, respiratory, circulatory, excretory, nervous, reproductive, with two key facts each.',
    'Write a short answer for the NCERT Exercise <b>"function of ureters"</b>: carry urine; in males also sperms (urinogenital duct).',
    'Learn the <b>numbers</b> in one line: 4 tissues, 4 and 5 digits, 3 heart chambers, 10 pairs of cranial nerves, 10-12 vasa efferentia, 2500-3000 ova.'
  ],
  neet:[
    'Habit traps: <b>aestivation = summer</b>, <b>hibernation = winter</b>; <b>poikilotherm</b>; protective coloration is called <b>mimicry</b> in NCERT.',
    'Body traps: <b>neck and tail absent</b>; forelimb <b>4</b>, hind limb <b>5</b> digits; copulatory pad on <b>first digit of forelimb</b> in males.',
    'System traps: bile <b>made by liver</b>, stored in gall bladder; heart <b>3 chambers</b>; <b>RBCs nucleated</b>; sinus venosus → <b>right atrium</b>; conus arteriosus <b>ventral</b>.',
    'Ducts traps: male ureter = <b>urinogenital duct</b>; female ureter and oviduct open <b>separately</b>; vasa efferentia → <b>Bidder\'s canal</b>; ovaries have <b>no functional connection</b> with kidneys; frog is <b>ureotelic</b>.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch7-assets/ncert-fig-7-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Digestive System of Frog', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Heart, Oesophagus, Liver, Gall bladder, Lung, Stomach, Fat bodies, Kidney, Ureter, Intestine, Urinary bladder, Rectum, Cloaca, Cloacal aperture', src:'ncert-fig-7-2.jpg', ncert:'Fig. 7.2'},
  {key:'tier1', fig:'Male Reproductive System of Frog', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Vasa efferentia, Fat bodies, Testis, Kidney, Adrenal gland, Urinogenital duct, Rectum, Cloaca, Urinary bladder, Cloacal aperture', src:'ncert-fig-7-3.jpg', ncert:'Fig. 7.3'},
  {key:'tier2', fig:'Female Reproductive System of Frog', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Oviduct, Ovary, Ova, Ureter, Cloaca, Cloacal aperture, Urinary bladder', src:'ncert-fig-7-4.jpg', ncert:'Fig. 7.4'},
  {key:'tier2', fig:'External Features of Frog', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Head, Trunk, Eye, Fore limb, Hind limb', src:'ncert-fig-7-1.jpg', ncert:'Fig. 7.1'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
