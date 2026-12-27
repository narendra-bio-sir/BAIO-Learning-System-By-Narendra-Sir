# I PUC Ch 14 Breathing and Exchange of Gases: Special Edition notes, keyed by NCERT page number.
SKIP = [181, 182]
NOPYQ = [192]
MOVE = {'n2016b-89': 187, 'k2017-14': 187, 'n2016b-81': 188}
SEC = {183: 'Introduction · 14.1 Respiratory organs', 184: '14.1.1 Human respiratory system (Figure 14.1)', 185: '14.1.1 Steps of respiration · 14.2 Mechanism of breathing',
       186: '14.2 Inspiration and expiration (Figure 14.2) · 14.2.1 Respiratory volumes', 187: '14.2.1 Respiratory capacities · 14.3 Exchange of gases', 188: '14.3 Partial pressures (Table 14.1, Figures 14.3, 14.4)',
       189: '14.4 Transport of gases · 14.4.1 O₂ · 14.4.2 CO₂ (Figure 14.5)', 190: '14.5 Regulation of respiration · 14.6 Disorders', 191: '14.6 Occupational disorders · Summary', 192: 'Exercises'}
NOTES = {
 183: [{'h': 'Breathing vs respiration', 'c': 't', 'tb': [['Breathing', 'exchange of atmospheric O₂ with CO₂ produced by cells'], ['Respiration', 'breathing + using O₂ in cells to break down food']]},
       {'h': 'Respiratory organs', 'c': 'p', 'tb': [['Sponges, coelenterates, flatworms', 'simple diffusion over body surface'], ['Earthworm', 'moist cuticle'], ['Insects', 'tracheal tubes'], ['Aquatic arthropods, molluscs, fishes', '<b>gills</b> (branchial)'], ['Terrestrial vertebrates', '<b>lungs</b> (pulmonary)']], 'tip': 'Amphibians (frog) also breathe through moist skin (cutaneous)'}],
 184: [{'h': 'Human respiratory system (Fig 14.1)', 'c': 't', 'b': ['External nostrils → nasal chamber → <b>pharynx</b>', 'Larynx = <b>sound box</b>; epiglottis closes glottis while swallowing', '<b>Trachea</b> → right and left primary <b>bronchi</b> (at 5th thoracic vertebra)', '→ secondary, tertiary bronchi → <b>bronchioles</b> → <b>alveoli</b>'], 'tip': 'Trachea, bronchi, initial bronchioles supported by incomplete cartilaginous rings'},
       {'h': 'Lungs', 'c': 'p', 'b': ['Covered by double-layered <b>pleura</b> with pleural fluid (reduces friction)', 'Conducting part: nostrils to terminal bronchioles', 'Exchange part: alveoli and their ducts']}],
 185: [{'h': 'Thoracic chamber', 'c': 't', 'b': ['Air-tight; dorsal: vertebral column; ventral: sternum; lateral: ribs; below: <b>diaphragm</b>', 'Volume change in thorax → change in lung volume']},
       {'h': 'Steps of respiration', 'c': 'p', 'ck': ['Breathing (pulmonary ventilation)', 'Diffusion across alveolar membrane', 'Transport of gases by blood', 'Diffusion between blood and tissues', 'Cellular respiration (use of O₂)']},
       {'h': 'Mechanism', 'c': 'o', 'b': ['<b>Inspiration</b>: intra-pulmonary pressure below atmospheric', '<b>Expiration</b>: intra-pulmonary pressure above atmospheric']}],
 186: [{'h': 'Inspiration and expiration (Fig 14.2)', 'c': 't', 'tb': [['Inspiration', 'diaphragm contracts; <b>external intercostal muscles</b> contract → ribs and sternum lift → volume ↑'], ['Expiration', 'diaphragm and intercostals relax → volume ↓']], 'tip': 'Abdominal muscles help in forceful breathing'},
       {'h': 'Breathing rate', 'c': 'p', 'b': ['Healthy human: <b>12–16 times/minute</b>', 'Measured by <b>spirometer</b>']},
       {'h': 'Volumes', 'c': 'o', 'tb': [['Tidal volume (TV)', '~<b>500 mL</b>; 6000–8000 mL per minute'], ['IRV', '2500–3000 mL'], ['ERV', '1000–1100 mL'], ['Residual volume (RV)', '1100–1200 mL; stays after forcible expiration']]}],
 187: [{'h': 'Capacities', 'c': 't', 'tb': [['Inspiratory capacity (IC)', 'TV + IRV'], ['Expiratory capacity (EC)', 'TV + ERV'], ['Functional residual capacity (FRC)', 'ERV + RV'], ['Vital capacity (VC)', 'ERV + TV + IRV'], ['Total lung capacity (TLC)', 'RV + ERV + TV + IRV = VC + RV']], 'tip': 'RV keeps lungs from collapsing between breaths'},
       {'h': 'Exchange of gases', 'c': 'p', 'b': ['Primary sites: <b>alveoli</b>; also blood and tissues', 'Simple diffusion based on <b>partial pressure</b> gradient', 'Solubility of CO₂ is <b>20–25 times</b> that of O₂']}],
 188: [{'h': 'Table 14.1: partial pressures (mm Hg)', 'c': 't', 'tb': [['Atmospheric air', 'pO₂ 159 · pCO₂ 0.3'], ['Alveoli', 'pO₂ <b>104</b> · pCO₂ <b>40</b>'], ['Deoxygenated blood', 'pO₂ 40 · pCO₂ 45'], ['Oxygenated blood', 'pO₂ 95 · pCO₂ 40'], ['Tissues', 'pO₂ 40 · pCO₂ 45']]},
       {'h': 'Diffusion membrane (Fig 14.4)', 'c': 'p', 'b': ['Three layers: alveolar squamous epithelium, endothelium of capillaries, basement substance', 'Total thickness < 1 mm']}],
 189: [{'h': 'Transport of O₂', 'c': 't', 'b': ['~<b>97%</b> by RBCs as <b>oxyhaemoglobin</b>; 3% dissolved in plasma', 'Each Hb binds up to <b>4 O₂</b>', 'Every 100 mL oxygenated blood delivers ~5 mL O₂ to tissues']},
       {'h': 'O₂ dissociation curve (Fig 14.5)', 'c': 'p', 'b': ['Sigmoid curve: % saturation vs pO₂'], 'tb': [['In alveoli', 'high pO₂, low pCO₂, lower H⁺, lower temperature → oxyHb forms'], ['In tissues', 'low pO₂, high pCO₂, high H⁺, higher temperature → O₂ released']]},
       {'h': 'Transport of CO₂', 'c': 'o', 'tb': [['Carbamino-haemoglobin', '20–25%'], ['Bicarbonate', '~<b>70%</b>'], ['Dissolved', '~7%']]}],
 190: [{'h': 'Carbonic anhydrase', 'c': 't', 'b': ['CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺', 'High in RBCs; small amount in plasma', 'Every 100 mL deoxygenated blood delivers ~4 mL CO₂ to alveoli']},
       {'h': 'Regulation', 'c': 'p', 'b': ['<b>Respiratory rhythm centre</b>: medulla', '<b>Pneumotaxic centre</b>: pons; shortens inspiration → changes rate', '<b>Chemosensitive area</b> near rhythm centre: sensitive to CO₂ and H⁺', 'Receptors on aortic arch and carotid artery'], 'warn': 'O₂ has an insignificant role in regulating respiratory rhythm'},
       {'h': 'Disorders', 'c': 'o', 'tb': [['Asthma', 'difficulty breathing; wheezing; inflammation of bronchi and bronchioles'], ['Emphysema', 'chronic; alveolar walls damaged → less surface; <b>cigarette smoking</b>']]}],
 191: [{'h': 'Occupational respiratory disorders', 'c': 't', 'b': ['Dust in grinding or stone-breaking industries', 'Long exposure → fibrosis (proliferation of fibrous tissue) → lung damage', 'Workers should wear protective masks']},
       {'h': 'Summary', 'c': 'p', 'b': ['Alveoli: site of exchange', 'O₂ as oxyhaemoglobin; CO₂ mostly as bicarbonate', 'Medulla and pons regulate breathing']}],
 192: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Define vital capacity and its significance', 'Factors affecting oxyhaemoglobin formation', 'pO₂ and pCO₂ at alveoli vs tissues']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2018-b149': 191, 'a2015r-b113': 191, 'n2018-b160': 191, 'n2019-b167': 191})
