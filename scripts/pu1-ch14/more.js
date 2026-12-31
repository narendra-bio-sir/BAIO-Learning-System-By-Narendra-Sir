/* PU-I Ch14 — Breathing and Exchange of Gases: KCET practice, descriptive questions, board important, glossary,
   tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch14.html by the kit builder.
   Facts follow NCERT Class 11 Ch 14 (reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'organs': [
    ['recall',E,'Cutaneous respiration is seen in:',['Frog','Fish','Cockroach','Pigeon'],'Moist skin.'],
    ['recall',M,'Respiratory organs of most aquatic arthropods are:',['Gills','Lungs','Trachea','Skin'],'NCERT 14.1.'],
    ['recall',M,'Exchange of gases by simple diffusion over the body surface occurs in:',['Coelenterates','Insects','Mammals','Birds'],'Lower invertebrates.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'Earthworm moist cuticle, insect tracheae, fish gills.',['A. Earthworm','B. Insect','C. Fish'],['i. Gills','ii. Moist cuticle','iii. Tracheal tubes']],
    ['statement',H,'Which of the following is/are correct?\n(i) Birds respire through lungs\n(ii) Flatworms use gills\n(iii) Mammals show pulmonary respiration',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Flatworms use diffusion.'],
    ['recall',M,'Breathing involves the exchange of:',['O<sub>2</sub> from the atmosphere with CO<sub>2</sub> produced by cells','N<sub>2</sub> with O<sub>2</sub>','CO<sub>2</sub> with water','Glucose with O<sub>2</sub>'],'NCERT definition.']
  ],
  'human': [
    ['recall',E,'Which structure prevents food from entering the larynx?',['Epiglottis','Glottis','Uvula','Pharynx'],'NCERT 14.1.1.'],
    ['recall',M,'The trachea divides at the level of the:',['5th thoracic vertebra','4th cervical vertebra','2nd lumbar vertebra','8th thoracic vertebra'],'NCERT.'],
    ['recall',M,'The lungs are covered by a double-layered:',['Pleura','Pericardium','Peritoneum','Perichondrium'],'NCERT.'],
    ['statement',H,'Which of the following is/are correct?\n(i) The pharynx is the common passage for food and air\n(ii) The larynx is the sound box\n(iii) Alveoli have cartilaginous rings',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Alveoli have no rings.'],
    ['diagram',M,'In NCERT Fig. 14.1 (human respiratory system), the part marked ? that branches from the trachea',['Bronchus','Larynx','Pleural membranes','Diaphragm'],'The trachea divides into right and left primary bronchi.'],
    ['diagram',H,'In NCERT Fig. 14.1, the dome-shaped muscular structure marked ? below the lungs',['Diaphragm','Pleura','Epiglottis','Rib'],'The diaphragm forms the floor of the thorax.']
  ],
  'steps': [
    ['recall',E,'The conducting part of the respiratory system ends at the:',['Terminal bronchioles','Alveoli','Pharynx','Larynx'],'NCERT.'],
    ['recall',M,'Which of these does the conducting part NOT do?',['Exchange gases','Humidify air','Warm air to body temperature','Clear foreign particles'],'Exchange happens in alveoli.'],
    ['recall',M,'The thoracic chamber is closed on the lower side by the:',['Diaphragm','Sternum','Vertebral column','Ribs'],'NCERT.'],
    ['matching',M,'Match the wall of the thoracic chamber with the structure forming it:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-ii, C-i','A-ii, B-i, C-iii'],'Dorsal vertebral column, ventral sternum, lateral ribs.',['A. Dorsal','B. Ventral','C. Lateral'],['i. Ribs','ii. Vertebral column','iii. Sternum']],
    ['statement',H,'Which of the following steps are part of respiration?\n(i) Pulmonary ventilation\n(ii) Transport of gases by blood\n(iii) Utilisation of O<sub>2</sub> by cells',['(i), (ii) and (iii)','(i) only','(ii) and (iii) only','(i) and (iii) only'],'All five steps.'],
    ['recall',M,'Utilisation of O<sub>2</sub> by cells for catabolic reactions is:',['Cellular respiration','Breathing','Inspiration','Expiration'],'Step (v).']
  ],
  'mechanism': [
    ['recall',E,'Inspiration is initiated by contraction of the:',['Diaphragm','Internal intercostal muscles','Abdominal muscles','Pharyngeal muscles'],'NCERT 14.2.'],
    ['recall',M,'During inspiration the intra-pulmonary pressure is:',['Lower than atmospheric pressure','Higher than atmospheric pressure','Equal to atmospheric pressure','Equal to zero'],'Negative pressure.'],
    ['recall',M,'External intercostal muscles increase thoracic volume in the:',['Dorso-ventral axis','Antero-posterior axis','Lateral axis','Vertical axis'],'NCERT.'],
    ['recall',M,'Average breathing rate of a healthy human per minute is:',['12-16','20-25','30-35','5-8'],'NCERT.'],
    ['diagram',M,'In NCERT Fig. 14.2 (a) (inspiration), the structure marked ? that contracts and flattens',['Diaphragm','Rib','Lung','Sternum'],'Diaphragm contraction increases antero-posterior volume.'],
    ['statement',H,'Which of the following happen during expiration?\n(i) Diaphragm relaxes\n(ii) Thoracic volume decreases\n(iii) Intra-pulmonary pressure falls below atmospheric',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Pressure rises in expiration.']
  ],
  'volumes': [
    ['recall',E,'The volume of air in a normal breath is:',['Tidal volume','Vital capacity','Residual volume','IRV'],'About 500 mL.'],
    ['recall',M,'Functional residual capacity is:',['ERV + RV','TV + IRV','TV + ERV','IRV + ERV'],'NCERT.'],
    ['recall',M,'Vital capacity is:',['ERV + TV + IRV','TV + RV','RV + ERV','TLC + RV'],'NCERT.'],
    ['matching',H,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'TV 500, ERV 1000-1100, IRV 2500-3000 mL.',['A. Tidal volume','B. ERV','C. IRV'],['i. 1000-1100 mL','ii. 2500-3000 mL','iii. About 500 mL']],
    ['recall',H,'If TV = 500 mL, IRV = 3000 mL, ERV = 1100 mL and RV = 1200 mL, vital capacity is:',['4600 mL','5800 mL','3500 mL','2300 mL'],'ERV + TV + IRV.'],
    ['statement',H,'Which of the following is/are correct?\n(i) Residual volume can be breathed out forcibly\n(ii) TLC = VC + RV\n(iii) Inspiratory capacity = TV + IRV',['(ii) and (iii) only','(i) only','(i), (ii) and (iii)','(i) and (ii) only'],'RV stays even after forcible expiration.']
  ],
  'exchange': [
    ['recall',E,'The primary site of exchange of gases in humans is the:',['Alveolus','Bronchus','Trachea','Larynx'],'NCERT 14.3.'],
    ['recall',M,'The pO<sub>2</sub> of alveolar air is (mm Hg):',['104','159','95','40'],'Table 14.1.'],
    ['recall',M,'The pCO<sub>2</sub> of deoxygenated blood is (mm Hg):',['45','40','0.3','95'],'Table 14.1.'],
    ['recall',M,'Solubility of CO<sub>2</sub> compared with O<sub>2</sub> is:',['20-25 times higher','20-25 times lower','Same','10 times lower'],'NCERT.'],
    ['diagram',M,'In NCERT Fig. 14.4 (diffusion membrane), the one-celled thick layer marked ? lining the alveolar cavity',['Squamous epithelium of alveolar wall','Basement substance','Endothelium of blood capillary','Red blood cell'],'The thin squamous epithelium of the alveolus is the first layer of the diffusion membrane.'],
    ['diagram',H,'In NCERT Fig. 14.3 (exchange of gases), the structure marked ? where gases are exchanged with the blood',['Alveolus','Tissues','Systemic artery','Pulmonary vein'],'Gas exchange at the alveolus.']
  ],
  'transport': [
    ['recall',E,'Percentage of O<sub>2</sub> transported by RBCs:',['97','70','3','25'],'NCERT 14.4.'],
    ['recall',M,'Most CO<sub>2</sub> is transported as:',['Bicarbonate','Carbamino-haemoglobin','Dissolved CO<sub>2</sub>','Oxyhaemoglobin'],'70%.'],
    ['recall',M,'The shape of the oxygen dissociation curve is:',['Sigmoid','Linear','Parabolic','Exponential decay'],'Fig. 14.5.'],
    ['recall',M,'The enzyme carbonic anhydrase is present in high concentration in:',['RBCs','Plasma','WBCs','Platelets'],'NCERT.'],
    ['diagram',M,'In NCERT Fig. 14.5, the value plotted on the x-axis marked ?',['Partial pressure of oxygen (mm Hg)','Percentage saturation of haemoglobin','Temperature','pH of blood'],'Saturation is plotted against pO<sub>2</sub>.'],
    ['statement',H,'Which conditions in the tissues favour dissociation of O<sub>2</sub> from oxyhaemoglobin?\n(i) Low pO<sub>2</sub>\n(ii) High pCO<sub>2</sub>\n(iii) Low temperature',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Higher temperature favours dissociation.']
  ],
  'regulation': [
    ['recall',E,'The respiratory rhythm centre is located in the:',['Medulla','Pons','Cerebrum','Cerebellum'],'NCERT 14.5.'],
    ['recall',M,'The pneumotaxic centre is in the:',['Pons','Medulla','Hypothalamus','Thalamus'],'NCERT.'],
    ['recall',M,'The chemosensitive area is highly sensitive to:',['CO<sub>2</sub> and H<sup>+</sup>','O<sub>2</sub> only','N<sub>2</sub>','Glucose'],'NCERT.'],
    ['matching',M,'Match the disorder with its feature:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'Asthma wheezing, emphysema damaged alveoli, occupational fibrosis.',['A. Asthma','B. Emphysema','C. Occupational disorder'],['i. Fibrosis due to dust','ii. Wheezing due to inflamed bronchi','iii. Damaged alveolar walls']],
    ['recall',M,'A major cause of emphysema is:',['Cigarette smoking','Lack of iodine','Excess sugar','Lack of exercise'],'NCERT.'],
    ['statement',H,'Which of the following is/are correct?\n(i) O<sub>2</sub> plays a significant role in regulating respiratory rhythm\n(ii) The pneumotaxic centre can reduce the duration of inspiration\n(iii) Receptors in the aortic arch sense CO<sub>2</sub> and H<sup>+</sup>',['(ii) and (iii) only','(i) only','(i), (ii) and (iii)','(i) and (iii) only'],'O<sub>2</sub> role is insignificant.']
  ]
};

/* ---------- Descriptive (board style): [marks, difficulty, question, answer] ---------- */
const desc = {
  'organs': [
    [1,E,'What is breathing?','The exchange of O<sub>2</sub> from the atmosphere with CO<sub>2</sub> produced by the cells; commonly called respiration.'],
    [1,E,'Name the respiratory organ of insects.','Tracheal tubes.'],
    [2,M,'Distinguish between branchial and pulmonary respiration.','Branchial: through gills (aquatic arthropods, molluscs, fishes). Pulmonary: through lungs (terrestrial forms: reptiles, birds, mammals, amphibians).'],
    [2,M,'Why do lower invertebrates not need respiratory organs?','Sponges, coelenterates and flatworms exchange O<sub>2</sub> and CO<sub>2</sub> by simple diffusion over their entire body surface.'],
    [3,M,'Describe the respiratory organs in different animal groups.','Sponges, coelenterates, flatworms: diffusion over body surface. Earthworm: moist cuticle. Insects: tracheal tubes. Aquatic arthropods, molluscs, fishes: gills (branchial). Reptiles, birds, mammals: lungs (pulmonary). Frogs: lungs and moist skin (cutaneous).']
  ],
  'human': [
    [1,E,'What is the function of the epiglottis?','It covers the glottis during swallowing and prevents food entering the larynx.'],
    [1,E,'Why is the larynx called the sound box?','It is a cartilaginous box that helps in sound production.'],
    [2,M,'What is the pleura? Give its function.','Double-layered membrane covering the lungs with pleural fluid between the layers; the fluid reduces friction on the lung surface.'],
    [3,M,'Trace the path of air from the nostrils to the alveoli.','External nostrils → nasal passage → nasal chamber → pharynx → larynx → trachea → primary bronchi (at 5th thoracic vertebra) → secondary and tertiary bronchi → bronchioles → terminal bronchioles → alveoli.'],
    [5,H,'Describe the human respiratory system with a labelled diagram.','Draw NCERT Fig. 14.1. External nostrils open above the upper lips into the nasal chamber through the nasal passage; nasal chamber opens into the pharynx (common passage for food and air); larynx (sound box) with epiglottis; trachea up to mid-thorax divides at the 5th thoracic vertebra into primary bronchi; repeated branching into secondary, tertiary bronchi, bronchioles and terminal bronchioles; incomplete cartilaginous rings support these; terminal bronchioles end in thin, vascularised alveoli; two lungs covered by double-layered pleura with pleural fluid.']
  ],
  'steps': [
    [1,E,'What forms the exchange part of the respiratory system?','The alveoli and their ducts.'],
    [2,M,'List the functions of the conducting part.','Transports atmospheric air to the alveoli, clears it from foreign particles, humidifies it and brings it to body temperature.'],
    [2,M,'Describe the thoracic chamber.','An air-tight chamber formed dorsally by the vertebral column, ventrally by the sternum, laterally by the ribs and on the lower side by the dome-shaped diaphragm.'],
    [3,M,'What are the steps involved in respiration?','(i) Breathing (pulmonary ventilation); (ii) diffusion of gases across the alveolar membrane; (iii) transport of gases by blood; (iv) diffusion of O<sub>2</sub> and CO<sub>2</sub> between blood and tissues; (v) utilisation of O<sub>2</sub> by cells for catabolic reactions and release of CO<sub>2</sub> (cellular respiration).']
  ],
  'mechanism': [
    [1,E,'Name the muscles that help in breathing.','Diaphragm and the external and internal intercostal muscles.'],
    [2,M,'What is the role of the diaphragm in inspiration?','It contracts and increases the volume of the thoracic chamber in the antero-posterior axis, lowering the lung pressure.'],
    [3,M,'Distinguish between inspiration and expiration.','Inspiration: diaphragm and external intercostals contract, thoracic and pulmonary volume increase, intra-pulmonary pressure falls below atmospheric, air enters. Expiration: muscles relax, volumes decrease, pressure rises slightly above atmospheric, air is expelled.'],
    [5,H,'Explain the mechanism of breathing with a diagram.','Draw NCERT Fig. 14.2 (a) and (b). Air moves due to a pressure gradient. Inspiration: diaphragm contracts (antero-posterior axis), external intercostals lift ribs and sternum (dorso-ventral axis), thoracic and pulmonary volume increase, intra-pulmonary pressure falls below atmospheric, air flows in. Expiration: diaphragm and intercostals relax, volumes decrease, pressure rises slightly above atmospheric, air is expelled. Abdominal muscles can make breathing forceful. Normal rate 12-16 per minute.']
  ],
  'volumes': [
    [1,E,'Define tidal volume.','The volume of air inspired or expired during a normal respiration; about 500 mL.'],
    [1,E,'Define residual volume.','Volume of air remaining in the lungs even after a forcible expiration; 1100-1200 mL.'],
    [2,M,'Define vital capacity. What is its significance?','The maximum volume of air a person can breathe in after a forced expiration (ERV + TV + IRV); it is used in clinical assessment of lung function.'],
    [2,M,'What is functional residual capacity?','The volume of air that remains in the lungs after a normal expiration: ERV + RV.'],
    [5,H,'Explain the respiratory volumes and capacities.','TV about 500 mL; IRV 2500-3000 mL; ERV 1000-1100 mL; RV 1100-1200 mL. IC = TV + IRV; EC = TV + ERV; FRC = ERV + RV; VC = ERV + TV + IRV; TLC = RV + ERV + TV + IRV (= VC + RV). Measured with a spirometer; used in clinical assessment of pulmonary functions.']
  ],
  'exchange': [
    [1,E,'What is partial pressure?','The pressure contributed by an individual gas in a mixture of gases.'],
    [2,M,'Name the three layers of the diffusion membrane.','Thin squamous epithelium of the alveoli, endothelium of the alveolar capillaries, and the basement substance between them.'],
    [2,M,'Why is CO<sub>2</sub> exchanged efficiently despite a small pressure difference?','CO<sub>2</sub> is 20-25 times more soluble than O<sub>2</sub>, so more CO<sub>2</sub> diffuses per unit difference in partial pressure.'],
    [3,M,'What are the factors affecting the rate of diffusion of gases?','Partial pressure (concentration) gradient, solubility of the gases and thickness of the membranes involved.'],
    [5,H,'Explain the exchange of gases at the alveoli and tissues.','Simple diffusion down partial pressure gradients (Table 14.1: alveoli pO<sub>2</sub> 104, pCO<sub>2</sub> 40; deoxygenated blood 40, 45; oxygenated blood 95, 40; tissues 40, 45). O<sub>2</sub> moves alveoli → blood → tissues; CO<sub>2</sub> moves tissues → blood → alveoli. CO<sub>2</sub> is 20-25 times more soluble. Diffusion membrane has 3 layers (alveolar squamous epithelium, capillary endothelium, basement substance) and is much less than 1 mm thick (Fig. 14.3, 14.4).']
  ],
  'transport': [
    [1,E,'What is carbamino-haemoglobin?','CO<sub>2</sub> bound to haemoglobin; carries 20-25% of CO<sub>2</sub>.'],
    [1,E,'What is the shape of the oxygen dissociation curve?','Sigmoid.'],
    [2,M,'How is oxygen transported in blood?','About 97% bound to haemoglobin in RBCs as oxyhaemoglobin (each Hb carries up to 4 O<sub>2</sub>) and 3% dissolved in plasma.'],
    [3,M,'Explain the role of carbonic anhydrase in CO<sub>2</sub> transport.','RBCs have a very high concentration of carbonic anhydrase. At tissues (high pCO<sub>2</sub>): CO<sub>2</sub> + H<sub>2</sub>O → H<sub>2</sub>CO<sub>3</sub> → HCO<sub>3</sub><sup>&minus;</sup> + H<sup>+</sup>. At alveoli (low pCO<sub>2</sub>) the reaction reverses, releasing CO<sub>2</sub> and H<sub>2</sub>O. About 70% of CO<sub>2</sub> travels as bicarbonate.'],
    [5,H,'Describe the transport of O<sub>2</sub> and CO<sub>2</sub> in blood.','O<sub>2</sub>: 97% as oxyhaemoglobin, 3% in plasma; binding depends on pO<sub>2</sub>, affected by pCO<sub>2</sub>, H<sup>+</sup>, temperature; sigmoid ODC (Fig. 14.5); alveoli favour binding, tissues favour dissociation; 100 ml blood gives 5 ml O<sub>2</sub>. CO<sub>2</sub>: 20-25% carbamino-haemoglobin (binds at high pCO<sub>2</sub>, low pO<sub>2</sub>), 70% bicarbonate via carbonic anhydrase, 7% dissolved; 100 ml deoxygenated blood gives 4 ml CO<sub>2</sub> to alveoli.']
  ],
  'regulation': [
    [1,E,'Where is the respiratory rhythm centre located?','In the medulla region of the brain.'],
    [1,E,'What is emphysema?','A chronic disorder in which alveolar walls are damaged and the respiratory surface is decreased.'],
    [2,M,'What is the role of the pneumotaxic centre?','Located in the pons, it moderates the rhythm centre; its signal can reduce the duration of inspiration and alter the respiratory rate.'],
    [3,M,'Explain the chemical regulation of respiration.','A chemosensitive area beside the rhythm centre is highly sensitive to CO<sub>2</sub> and H<sup>+</sup>; their increase activates it to signal the rhythm centre. Receptors in the aortic arch and carotid artery also sense CO<sub>2</sub> and H<sup>+</sup>. The role of O<sub>2</sub> is quite insignificant.'],
    [3,M,'Describe any three disorders of the respiratory system.','Asthma: wheezing due to inflammation of bronchi and bronchioles. Emphysema: damaged alveolar walls, decreased respiratory surface, mainly from smoking. Occupational disorders: dust from grinding/stone-breaking causes inflammation, fibrosis and lung damage; prevent with masks.']
  ]
};

/* ---------- Board Important (I PUC blueprint) ---------- */
const board = {
  intro:'Chapter 14 carries <b>5 marks</b> in the 2026-27 I PUC blueprint: <b>one 2-mark</b> and <b>one 3-mark</b> question. Most frequent areas: <b>respiratory volumes and capacities</b>, <b>mechanism of breathing</b> (inspiration vs expiration), <b>exchange and transport of gases</b> (partial pressures, oxygen dissociation curve, bicarbonate), <b>regulation of respiration</b> and the three <b>disorders</b>. The labelled diagram of the <b>human respiratory system</b> (Fig. 14.1) is the most likely diagram.',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Define vital capacity.', a:'Maximum air breathed in after a forced expiration: ERV + TV + IRV.'},
      {q:'What is tidal volume?', a:'Air inspired or expired in a normal respiration; about 500 mL.'},
      {q:'Name the sound box.', a:'Larynx.'},
      {q:'Where is the respiratory rhythm centre?', a:'Medulla.'},
      {q:'What is the pO<sub>2</sub> of alveolar air?', a:'104 mm Hg.'},
      {q:'Name the enzyme that forms bicarbonate in RBCs.', a:'Carbonic anhydrase.'},
      {q:'What is the shape of the oxygen dissociation curve?', a:'Sigmoid.'},
      {q:'Name the instrument that measures lung volumes.', a:'Spirometer.'},
      {q:'At which vertebra does the trachea divide?', a:'5th thoracic vertebra.'},
      {q:'What is emphysema?', a:'Damage of alveolar walls, decreasing the respiratory surface.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between IRV and ERV.', a:'IRV: extra air by forcible inspiration (2500-3000 mL). ERV: extra air by forcible expiration (1000-1100 mL).'},
      {q:'What is FRC?', a:'Air remaining after a normal expiration: ERV + RV.'},
      {q:'Name the layers of the diffusion membrane.', a:'Alveolar squamous epithelium, basement substance, capillary endothelium.'},
      {q:'What is the role of the pneumotaxic centre?', a:'Reduces the duration of inspiration and alters the respiratory rate.'},
      {q:'Why is CO<sub>2</sub> diffused faster than O<sub>2</sub>?', a:'CO<sub>2</sub> is 20-25 times more soluble.'},
      {q:'What are occupational respiratory disorders?', a:'Dust from grinding/stone-breaking causes inflammation and fibrosis; workers should wear masks.'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Explain the mechanism of inspiration.', a:'Diaphragm contracts (antero-posterior axis); external intercostals lift ribs and sternum (dorso-ventral axis); thoracic and pulmonary volume increase; intra-pulmonary pressure falls below atmospheric; air enters.'},
      {q:'How is CO<sub>2</sub> transported in blood?', a:'70% as bicarbonate (carbonic anhydrase), 20-25% as carbamino-haemoglobin, 7% dissolved in plasma.'},
      {q:'Explain the oxygen dissociation curve.', a:'Sigmoid curve of % saturation of Hb vs pO<sub>2</sub>; high pO<sub>2</sub>, low pCO<sub>2</sub>, less H<sup>+</sup>, lower temperature (alveoli) favour binding; the reverse (tissues) favour dissociation.'},
      {q:'Explain the regulation of respiration.', a:'Rhythm centre in medulla; pneumotaxic centre in pons shortens inspiration; chemosensitive area senses CO<sub>2</sub>, H<sup>+</sup>; aortic arch and carotid receptors; O<sub>2</sub> role insignificant.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Draw a labelled diagram of the human respiratory system and describe its parts.', a:'Fig. 14.1: epiglottis, larynx, trachea, bronchus, bronchiole, alveoli, lungs, pleural membranes and fluid, ribs, diaphragm; describe nostrils, nasal chamber and pharynx too, with the function of each.'},
      {q:'Explain respiratory volumes and capacities.', a:'TV 500; IRV 2500-3000; ERV 1000-1100; RV 1100-1200 mL; IC, EC, FRC, VC, TLC with formulae.'},
      {q:'Describe the transport of gases in blood.', a:'O<sub>2</sub> 97% oxyhaemoglobin, 3% plasma, ODC; CO<sub>2</sub> 70% bicarbonate, 20-25% carbamino-Hb, 7% plasma; carbonic anhydrase reaction; 5 ml O<sub>2</sub> and 4 ml CO<sub>2</sub> per 100 ml blood.'}
    ]}
  ],
  diagrams:[
    {title:'Human respiratory system (Fig. 14.1)', labels:'Epiglottis, larynx, trachea, bronchus, bronchiole, alveoli, lung, pleural membranes, pleural fluid, cut end of rib, diaphragm, heart'},
    {title:'Mechanism of breathing (Fig. 14.2)', labels:'Rib and sternum raised, diaphragm contracted (inspiration); diaphragm relaxed, ribs lowered (expiration); air entering and leaving lungs'},
    {title:'Oxygen dissociation curve (Fig. 14.5)', labels:'Percentage saturation of haemoglobin with O<sub>2</sub> (y-axis), partial pressure of O<sub>2</sub> in mm Hg (x-axis), sigmoid curve'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Breathing','Exchange of atmospheric O<sub>2</sub> with CO<sub>2</sub> produced by cells; commonly called respiration.'],
  ['Branchial respiration','Respiration through gills.'],
  ['Pulmonary respiration','Respiration through lungs.'],
  ['Cutaneous respiration','Respiration through the moist skin, as in frogs.'],
  ['Tracheal tubes','Network of tubes carrying atmospheric air within the body of insects.'],
  ['External nostrils','Pair of openings above the upper lips leading to the nasal chamber.'],
  ['Pharynx','Common passage for food and air.'],
  ['Larynx','Cartilaginous sound box between the pharynx and trachea.'],
  ['Epiglottis','Thin elastic cartilaginous flap covering the glottis during swallowing.'],
  ['Glottis','The opening of the larynx, covered by the epiglottis during swallowing.'],
  ['Trachea','Straight tube from the larynx to the mid-thoracic cavity; divides at the 5th thoracic vertebra.'],
  ['Bronchi','Branches of the trachea (primary, secondary, tertiary) supported by incomplete cartilaginous rings.'],
  ['Bronchioles','Fine branches of the bronchi ending in terminal bronchioles.'],
  ['Alveoli','Thin, irregular-walled, vascularised bags; the sites of gas exchange.'],
  ['Pleura','Double-layered membrane covering the lungs.'],
  ['Pleural fluid','Fluid between the pleural layers that reduces friction on the lungs.'],
  ['Conducting part','Nostrils to terminal bronchioles; transports, cleans, humidifies and warms the air.'],
  ['Exchange part','Alveoli and their ducts; site of actual diffusion of gases.'],
  ['Thoracic chamber','Air-tight chamber formed by the vertebral column, sternum, ribs and diaphragm.'],
  ['Diaphragm','Dome-shaped muscular floor of the thorax; contracts during inspiration.'],
  ['Intercostal muscles','External and internal muscles between the ribs that help in breathing.'],
  ['Pulmonary ventilation','Drawing in atmospheric air and releasing CO<sub>2</sub>-rich alveolar air (breathing).'],
  ['Cellular respiration','Use of O<sub>2</sub> by cells for catabolic reactions with release of CO<sub>2</sub>.'],
  ['Inspiration','Drawing air into the lungs when intra-pulmonary pressure is below atmospheric.'],
  ['Expiration','Releasing alveolar air when intra-pulmonary pressure is above atmospheric.'],
  ['Intra-pulmonary pressure','The pressure within the lungs.'],
  ['Spirometer','Instrument that measures the volumes of air in breathing.'],
  ['Tidal volume','Air inspired or expired in a normal breath; about 500 mL.'],
  ['Inspiratory reserve volume','Extra air inspired by forcible inspiration; 2500-3000 mL.'],
  ['Expiratory reserve volume','Extra air expired by forcible expiration; 1000-1100 mL.'],
  ['Residual volume','Air left in the lungs after forcible expiration; 1100-1200 mL.'],
  ['Inspiratory capacity','TV + IRV.'],
  ['Expiratory capacity','TV + ERV.'],
  ['Functional residual capacity','ERV + RV; air left after a normal expiration.'],
  ['Vital capacity','ERV + TV + IRV; maximum air breathed in after forced expiration.'],
  ['Total lung capacity','RV + ERV + TV + IRV, or VC + RV.'],
  ['Partial pressure','Pressure contributed by one gas in a mixture of gases.'],
  ['Diffusion membrane','Three-layered barrier (alveolar epithelium, basement substance, capillary endothelium) less than 1 mm thick.'],
  ['Squamous epithelium','Thin flat cells lining the alveoli.'],
  ['Basement substance','Layer between the alveolar epithelium and the capillary endothelium.'],
  ['Haemoglobin','Red, iron-containing pigment of RBCs that binds O<sub>2</sub>.'],
  ['Oxyhaemoglobin','Haemoglobin reversibly bound to oxygen.'],
  ['Oxygen dissociation curve','Sigmoid curve of % saturation of haemoglobin against pO<sub>2</sub>.'],
  ['Carbamino-haemoglobin','CO<sub>2</sub> bound to haemoglobin; carries 20-25% of CO<sub>2</sub>.'],
  ['Carbonic anhydrase','Enzyme (very high in RBCs) that interconverts CO<sub>2</sub> + H<sub>2</sub>O and HCO<sub>3</sub><sup>&minus;</sup> + H<sup>+</sup>.'],
  ['Bicarbonate','HCO<sub>3</sub><sup>&minus;</sup>; the form in which about 70% of CO<sub>2</sub> is carried.'],
  ['Respiratory rhythm centre','Centre in the medulla primarily responsible for regulating breathing.'],
  ['Pneumotaxic centre','Centre in the pons that can shorten inspiration and alter the breathing rate.'],
  ['Chemosensitive area','Area next to the rhythm centre, highly sensitive to CO<sub>2</sub> and H<sup>+</sup>.'],
  ['Aortic arch receptors','Receptors in the aortic arch that sense CO<sub>2</sub> and H<sup>+</sup>.'],
  ['Carotid artery receptors','Receptors in the carotid artery that sense CO<sub>2</sub> and H<sup>+</sup>.'],
  ['Asthma','Difficult breathing with wheezing due to inflammation of bronchi and bronchioles.'],
  ['Emphysema','Chronic disorder with damaged alveolar walls and decreased respiratory surface.'],
  ['Fibrosis','Proliferation of fibrous tissue in the lungs after long dust exposure.'],
  ['Occupational respiratory disorder','Lung damage in workers exposed to industrial dust.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Respiratory Organs in Animals', groups:[
    {name:'Simple diffusion', detail:'Sponges, coelenterates, flatworms: <b>whole body surface</b>.'},
    {name:'Special surfaces', detail:'Earthworm <b>moist cuticle</b>; insects <b>tracheal tubes</b>.'},
    {name:'Gills and lungs', detail:'Gills = <b>branchial</b>; lungs = <b>pulmonary</b>; frog skin = <b>cutaneous</b>.'}]},
  {kingdom:'Human Respiratory System', groups:[
    {name:'Upper tract', detail:'Nostrils → nasal chamber → <b>pharynx</b> → <b>larynx</b> (sound box); epiglottis.'},
    {name:'Airways', detail:'Trachea divides at the <b>5th thoracic vertebra</b>; bronchi, bronchioles; <b>incomplete rings</b>.'},
    {name:'Lungs', detail:'<b>Alveoli</b>; double-layered <b>pleura</b> with pleural fluid.'}]},
  {kingdom:'Parts & Steps of Respiration', groups:[
    {name:'Two parts', detail:'<b>Conducting</b> (to terminal bronchioles) and <b>exchange</b> (alveoli).'},
    {name:'Thorax', detail:'Air-tight: vertebral column, sternum, ribs, <b>diaphragm</b>.'},
    {name:'Five steps', detail:'Ventilation → alveolar diffusion → transport → tissue diffusion → <b>cellular respiration</b>.'}]},
  {kingdom:'Mechanism of Breathing', groups:[
    {name:'Pressure gradient', detail:'Inspiration when lung pressure is <b>below atmospheric</b>.'},
    {name:'Inspiration', detail:'<b>Diaphragm</b> + <b>external intercostals</b> contract; volume increases.'},
    {name:'Expiration', detail:'Muscles <b>relax</b>; volume falls; <b>12-16</b> breaths/min.'}]},
  {kingdom:'Respiratory Volumes & Capacities', groups:[
    {name:'Volumes', detail:'TV <b>500</b>, IRV <b>2500-3000</b>, ERV <b>1000-1100</b>, RV <b>1100-1200</b> mL.'},
    {name:'Capacities', detail:'IC = TV+IRV; EC = TV+ERV; <b>FRC = ERV+RV</b>.'},
    {name:'VC and TLC', detail:'<b>VC = ERV+TV+IRV</b>; TLC = VC + RV.'}]},
  {kingdom:'Exchange of Gases', groups:[
    {name:'Diffusion', detail:'Down <b>partial pressure</b> gradients at alveoli and tissues.'},
    {name:'Solubility', detail:'CO<sub>2</sub> is <b>20-25 times</b> more soluble than O<sub>2</sub>.'},
    {name:'Membrane', detail:'<b>3 layers</b>, much less than 1 mm thick.'}]},
  {kingdom:'Transport of Gases', groups:[
    {name:'Oxygen', detail:'<b>97%</b> oxyhaemoglobin, 3% plasma; <b>sigmoid</b> ODC.'},
    {name:'Carbon dioxide', detail:'<b>70% bicarbonate</b>, 20-25% carbamino-Hb, 7% plasma.'},
    {name:'Delivery', detail:'100 ml blood: <b>5 ml O<sub>2</sub></b> to tissues, <b>4 ml CO<sub>2</sub></b> to alveoli.'}]},
  {kingdom:'Regulation & Disorders', groups:[
    {name:'Centres', detail:'Rhythm centre: <b>medulla</b>; pneumotaxic: <b>pons</b>.'},
    {name:'Chemical control', detail:'<b>CO<sub>2</sub> and H<sup>+</sup></b> sensed; O<sub>2</sub> role insignificant.'},
    {name:'Disorders', detail:'<b>Asthma</b>, <b>emphysema</b>, occupational fibrosis.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Nasal chamber', organ:'Behind the external nostrils', purpose:'Leads air to the pharynx', structuralChange:'Opens through the nasal passage', keyFeature:'Part of the conducting part', example:'Air is cleaned and humidified'},
  {name:'Pharynx', organ:'Behind the nasal chamber', purpose:'Common passage for food and air', structuralChange:'Opens into the larynx', keyFeature:'Shared by two systems', example:'Swallowing and breathing'},
  {name:'Larynx', organ:'Between pharynx and trachea', purpose:'Sound production', structuralChange:'Cartilaginous box', keyFeature:'Sound box', example:'Voice'},
  {name:'Epiglottis', organ:'Over the glottis', purpose:'Stops food entering the larynx', structuralChange:'Elastic cartilaginous flap', keyFeature:'Closes during swallowing', example:'Prevents choking'},
  {name:'Trachea', organ:'Neck to mid-thorax', purpose:'Air passage to the bronchi', structuralChange:'Incomplete cartilaginous rings', keyFeature:'Divides at 5th thoracic vertebra', example:'Windpipe'},
  {name:'Bronchi and bronchioles', organ:'Inside the lungs', purpose:'Distribute air', structuralChange:'Repeated branching', keyFeature:'Initial ones have rings', example:'Inflamed in asthma'},
  {name:'Alveoli', organ:'End of terminal bronchioles', purpose:'Gas exchange', structuralChange:'Thin, vascularised bags', keyFeature:'Exchange part', example:'Damaged in emphysema'},
  {name:'Pleura', organ:'Around each lung', purpose:'Reduces friction', structuralChange:'Double layer with fluid', keyFeature:'Outer layer meets thoracic lining', example:'Pleural fluid'},
  {name:'Diaphragm', organ:'Floor of the thorax', purpose:'Changes thoracic volume', structuralChange:'Dome-shaped muscle', keyFeature:'Contracts in inspiration', example:'Antero-posterior expansion'},
  {name:'Medulla (rhythm centre)', organ:'Brain stem', purpose:'Sets the respiratory rhythm', structuralChange:'Neural centre', keyFeature:'Chemosensitive area beside it', example:'Responds to CO<sub>2</sub> and H<sup>+</sup>'},
  {name:'Pons (pneumotaxic centre)', organ:'Brain stem', purpose:'Moderates the rhythm', structuralChange:'Neural centre', keyFeature:'Shortens inspiration', example:'Changes breathing rate'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Breathing and Exchange of Gases',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Draw NCERT <b>Fig. 14.1</b> (human respiratory system) from memory with all labels. It is the most likely 5-mark diagram; also practise <b>Fig. 14.2</b> (inspiration and expiration).',
    'Learn the <b>volumes</b> first (TV 500, IRV 2500-3000, ERV 1000-1100, RV 1100-1200 mL), then build every <b>capacity</b> by adding them. Write the formulae on one card.',
    'For breathing, always link <b>muscle → axis → volume → pressure → air flow</b>: diaphragm (antero-posterior) and external intercostals (dorso-ventral).',
    'Memorise NCERT <b>Table 14.1</b> (partial pressures) as a 5-row grid; most exchange questions are answered from it.',
    'Make a two-column table for <b>O<sub>2</sub> vs CO<sub>2</sub> transport</b> (97/3 and 70/20-25/7 per cent) and learn the carbonic anhydrase reaction in both directions.'
  ],
  neet:[
    'Number traps: trachea divides at the <b>5th thoracic vertebra</b>; <b>12-16</b> breaths/min; CO<sub>2</sub> <b>20-25 times</b> more soluble; <b>5 ml O<sub>2</sub></b> and <b>4 ml CO<sub>2</sub></b> per 100 ml blood; Hb carries up to <b>four</b> O<sub>2</sub>.',
    'Capacity traps: <b>FRC = ERV + RV</b> (not RV alone); <b>VC excludes RV</b>; <b>TLC = VC + RV</b>; EC = TV + ERV.',
    'Centre traps: rhythm centre in the <b>medulla</b>, pneumotaxic centre in the <b>pons</b> (shortens inspiration); <b>CO<sub>2</sub> and H<sup>+</sup></b> drive breathing, the role of <b>O<sub>2</sub> is insignificant</b>.',
    'Curve traps: high pO<sub>2</sub>, low pCO<sub>2</sub>, <b>less H<sup>+</sup>, lower temperature</b> favour oxyhaemoglobin (alveoli); the reverse favours dissociation (tissues). <b>Emphysema</b> = alveolar damage, <b>asthma</b> = inflamed bronchi.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch14-assets/ncert-fig-14-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Human Respiratory System', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Epiglottis, Larynx, Trachea, Bronchus, Bronchiole, Alveoli, Lung, Pleural membranes, Pleural fluid, Cut end of rib, Diaphragm, Heart', src:'ncert-fig-14-1.jpg', ncert:'Fig. 14.1'},
  {key:'tier1', fig:'Mechanism of Breathing (Inspiration and Expiration)', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'(a) Inspiration: air entering lungs, ribs and sternum raised, volume of thorax increased, diaphragm contracted; (b) Expiration: air expelled from lungs, ribs and sternum returned to original position, volume of thorax decreased, diaphragm relaxed and arched upwards', src:'ncert-fig-14-2.jpg', ncert:'Fig. 14.2'},
  {key:'tier2', fig:'Exchange of Gases at the Alveolus and Body Tissues', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Alveolus, Pulmonary artery, Pulmonary vein, Heart, Systemic veins, Systemic arteries, Body tissues, O<sub>2</sub> and CO<sub>2</sub> movement', src:'ncert-fig-14-3.jpg', ncert:'Fig. 14.3'},
  {key:'tier2', fig:'Section of an Alveolus with a Capillary', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Alveolar cavity, Squamous epithelium of alveolar wall (one-celled thick), Basement substance, Endothelium of blood capillary, Blood capillary, Red blood cell', src:'ncert-fig-14-4.jpg', ncert:'Fig. 14.4'},
  {key:'tier2', fig:'Oxygen Dissociation Curve', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Percentage saturation of haemoglobin with oxygen (y-axis), Partial pressure of oxygen in mm Hg (x-axis), Sigmoid curve', src:'ncert-fig-14-5.jpg', ncert:'Fig. 14.5'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
