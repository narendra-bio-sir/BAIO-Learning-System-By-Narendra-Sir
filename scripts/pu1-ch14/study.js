/* PU-I Chapter 14 — Breathing and Exchange of Gases: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 14 (reprint 2026-27, sections 14.1-14.6) + Narendra Sir's BAIO notes.
   Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const O2 = 'O<sub>2</sub>', CO2 = 'CO<sub>2</sub>', PO2 = 'pO<sub>2</sub>', PCO2 = 'pCO<sub>2</sub>', H = 'H<sup>+</sup>', HCO3 = 'HCO<sub>3</sub><sup>&minus;</sup>';
const topics = [
  {id:'organs', name:'Respiratory Organs in Animals'},
  {id:'human', name:'Human Respiratory System'},
  {id:'steps', name:'Parts & Steps of Respiration'},
  {id:'mechanism', name:'Mechanism of Breathing'},
  {id:'volumes', name:'Respiratory Volumes & Capacities'},
  {id:'exchange', name:'Exchange of Gases'},
  {id:'transport', name:'Transport of Gases'},
  {id:'regulation', name:'Regulation & Disorders'}
];

const study = {
  'organs': {
    recap: [
      `Cells use <b>${O2}</b> to break down glucose, amino acids and fatty acids for energy, and release harmful <b>${CO2}</b>`,
      `<b>Breathing</b> (commonly called respiration) is the exchange of atmospheric ${O2} with ${CO2} produced by the cells`,
      `Sponges, coelenterates and flatworms exchange gases by <b>simple diffusion</b> over the whole body surface`,
      `Earthworm: <b>moist cuticle</b>; insects: <b>tracheal tubes</b>; aquatic arthropods and molluscs: <b>gills</b>`,
      `Fishes use <b>gills</b>; amphibians, reptiles, birds and mammals use <b>lungs</b>; frogs also use <b>moist skin</b>`
    ],
    sections: [
      {h:'Why Do We Breathe?', body:`Organisms use oxygen (${O2}) to <b>indirectly break down</b> simple molecules like <b>glucose, amino acids and fatty acids</b> to get energy for their activities. Carbon dioxide (${CO2}), which is <b>harmful</b>, is released during these catabolic reactions. So ${O2} must be <b>continuously provided</b> to the cells and the ${CO2} produced must be <b>released out</b>. This exchange of ${O2} from the atmosphere with ${CO2} produced by the cells is called <b>breathing</b>, commonly known as <b>respiration</b>.`},
      {h:'Respiration in Invertebrates', body:`Mechanisms of breathing vary with the <b>habitat</b> and the <b>level of organisation</b> of the animal. Lower invertebrates like <b>sponges, coelenterates and flatworms</b> exchange ${O2} with ${CO2} by <b>simple diffusion</b> over their entire body surface. <b>Earthworms</b> use their <b>moist cuticle</b>, and <b>insects</b> have a network of tubes called <b>tracheal tubes</b> to carry atmospheric air within the body.`},
      {h:'Gills and Lungs', body:`Special vascularised structures called <b>gills</b> are used by most <b>aquatic arthropods and molluscs</b>; this is <b>branchial respiration</b>. Vascularised bags called <b>lungs</b> are used by <b>terrestrial</b> forms; this is <b>pulmonary respiration</b>.`},
      {h:'Respiration in Vertebrates', body:`Among vertebrates, <b>fishes</b> use <b>gills</b>, whereas <b>amphibians, reptiles, birds and mammals</b> respire through <b>lungs</b>. Amphibians like <b>frogs</b> can also respire through their <b>moist skin</b>; this is <b>cutaneous respiration</b>.`}
    ],
    table: {title:'Respiratory Organs in Animals', headers:['Animal group','Respiratory organ / surface','Type'], rows:[
      ['Sponges, coelenterates, flatworms','Entire body surface','Simple diffusion'],
      ['Earthworm','Moist cuticle','Cutaneous (body surface)'],
      ['Insects','Tracheal tubes','Tracheal respiration'],
      ['Aquatic arthropods, molluscs, fishes','Gills','Branchial respiration'],
      ['Reptiles, birds, mammals','Lungs','Pulmonary respiration'],
      ['Frog (amphibian)','Lungs + moist skin','Pulmonary + cutaneous']
    ]},
    keyList: {title:'Remember: Respiratory Organs', items:[
      'Breathing = exchange of atmospheric O<sub>2</sub> with CO<sub>2</sub> from cells',
      'Lower invertebrates: simple diffusion over the whole body',
      'Insects: tracheal tubes; earthworm: moist cuticle',
      'Gills = branchial, lungs = pulmonary, skin = cutaneous respiration'
    ]}
  },
  'human': {
    recap: [
      `Path of air: <b>external nostrils → nasal passage → nasal chamber → pharynx → larynx → trachea</b>`,
      `<b>Pharynx</b> is the common passage for food and air; <b>larynx</b> is the cartilaginous <b>sound box</b>`,
      `<b>Epiglottis</b> covers the glottis during swallowing so that food does not enter the larynx`,
      `Trachea divides at the level of the <b>5th thoracic vertebra</b> into right and left <b>primary bronchi</b>`,
      `Terminal bronchioles end in thin, vascularised <b>alveoli</b>; two lungs are covered by a double-layered <b>pleura</b>`
    ],
    sections: [
      {h:'Nose to Trachea', body:`We have a pair of <b>external nostrils</b> opening out above the upper lips. They lead to a <b>nasal chamber</b> through the <b>nasal passage</b>. The nasal chamber opens into the <b>pharynx</b>, a portion of which is the <b>common passage for food and air</b>. The pharynx opens through the <b>larynx</b> region into the <b>trachea</b>.`},
      {h:'Larynx and Epiglottis', body:`The <b>larynx</b> is a <b>cartilaginous box</b> which helps in <b>sound production</b>, and so it is called the <b>sound box</b>. During <b>swallowing</b>, the glottis can be covered by a thin elastic cartilaginous flap called the <b>epiglottis</b>, which prevents the entry of food into the larynx.`},
      {h:'Trachea, Bronchi and Alveoli', body:`The <b>trachea</b> is a straight tube extending up to the <b>mid-thoracic cavity</b>. It divides at the level of the <b>5th thoracic vertebra</b> into a right and a left <b>primary bronchus</b>. Each bronchus divides repeatedly to form the <b>secondary and tertiary bronchi</b> and <b>bronchioles</b>, ending in very thin <b>terminal bronchioles</b>. The trachea, the primary, secondary and tertiary bronchi and the initial bronchioles are supported by <b>incomplete cartilaginous rings</b>. Each terminal bronchiole gives rise to many very thin, irregular-walled, vascularised bag-like structures called <b>alveoli</b>.`},
      {h:'Lungs and Pleura', body:`The branching network of <b>bronchi, bronchioles and alveoli</b> forms the <b>lungs</b> (NCERT Fig. 14.1). We have <b>two lungs</b>, covered by a <b>double-layered pleura</b> with <b>pleural fluid</b> between the layers. The pleural fluid <b>reduces friction</b> on the lung surface. The <b>outer pleural membrane</b> is in close contact with the <b>thoracic lining</b>, and the <b>inner pleural membrane</b> is in contact with the <b>lung surface</b>.`}
    ],
    table: {title:'Parts of the Human Respiratory Tract', headers:['Part','Feature','Function'], rows:[
      ['External nostrils','Open above the upper lips','Let air into the nasal passage'],
      ['Pharynx','Common passage for food and air','Leads to the larynx'],
      ['Larynx','Cartilaginous box','Sound production (sound box)'],
      ['Epiglottis','Thin elastic cartilaginous flap','Stops food entering the larynx'],
      ['Trachea','Straight tube; incomplete cartilaginous rings','Divides at 5th thoracic vertebra into bronchi'],
      ['Alveoli','Thin, irregular-walled, vascularised bags','Site of gas exchange'],
      ['Pleura','Double layer with pleural fluid','Reduces friction on the lungs']
    ]},
    keyList: {title:'Remember: Respiratory Tract', items:[
      'Pharynx is common to food and air; larynx = sound box',
      'Epiglottis closes the glottis during swallowing',
      'Trachea → primary bronchi at the 5th thoracic vertebra',
      'Incomplete cartilaginous rings keep the airways open'
    ]}
  },
  'steps': {
    recap: [
      `<b>Conducting part</b>: external nostrils up to the <b>terminal bronchioles</b>; <b>exchange part</b>: <b>alveoli and their ducts</b>`,
      `The conducting part transports air, <b>clears foreign particles</b>, <b>humidifies</b> it and brings it to <b>body temperature</b>`,
      `Lungs lie in the <b>air-tight thoracic chamber</b>: vertebral column (dorsal), sternum (ventral), ribs (lateral), <b>diaphragm</b> (below)`,
      `Any change in thoracic volume is reflected in the <b>pulmonary</b> (lung) cavity`,
      `Five steps: <b>breathing, diffusion at alveoli, transport by blood, diffusion at tissues, cellular respiration</b>`
    ],
    sections: [
      {h:'Conducting and Respiratory Parts', body:`The part starting with the <b>external nostrils up to the terminal bronchioles</b> forms the <b>conducting part</b>, whereas the <b>alveoli and their ducts</b> form the <b>respiratory or exchange part</b> of the respiratory system. The conducting part <b>transports atmospheric air</b> to the alveoli, <b>clears it from foreign particles</b>, <b>humidifies</b> it and brings it to <b>body temperature</b>. The exchange part is the site of <b>actual diffusion</b> of ${O2} and ${CO2} between blood and atmospheric air.`},
      {h:'The Thoracic Chamber', body:`The lungs are situated in the <b>thoracic chamber</b>, which is anatomically an <b>air-tight chamber</b>. It is formed <b>dorsally</b> by the <b>vertebral column</b>, <b>ventrally</b> by the <b>sternum</b>, <b>laterally</b> by the <b>ribs</b> and on the lower side by the <b>dome-shaped diaphragm</b>.`},
      {h:'Why This Setup Matters', body:`The lungs are placed in the thorax in such a way that <b>any change in the volume of the thoracic cavity</b> is reflected in the <b>lung (pulmonary) cavity</b>. This arrangement is essential for breathing, because we <b>cannot directly alter the pulmonary volume</b>.`},
      {h:'Steps of Respiration', body:`Respiration involves five steps. (i) <b>Breathing or pulmonary ventilation</b>: atmospheric air is drawn in and ${CO2}-rich alveolar air is released out. (ii) <b>Diffusion</b> of ${O2} and ${CO2} across the <b>alveolar membrane</b>. (iii) <b>Transport of gases</b> by the blood. (iv) <b>Diffusion</b> of ${O2} and ${CO2} between <b>blood and tissues</b>. (v) <b>Utilisation of ${O2}</b> by the cells for catabolic reactions and release of ${CO2}; this is <b>cellular respiration</b> (Chapter 12).`}
    ],
    table: {title:'Conducting Part vs Exchange Part', headers:['Feature','Conducting part','Exchange (respiratory) part'], rows:[
      ['Extent','External nostrils to terminal bronchioles','Alveoli and their ducts'],
      ['Gas exchange','Does not occur','Actual diffusion of O<sub>2</sub> and CO<sub>2</sub>'],
      ['Main role','Transports, cleans, humidifies, warms air','Exchange between blood and air'],
      ['Walls','Thicker, cartilage-supported','Very thin, vascularised']
    ]},
    keyList: {title:'Remember: Steps of Respiration', items:[
      'Conducting part: nostrils to terminal bronchioles',
      'Exchange part: alveoli and their ducts',
      'Thoracic chamber is air-tight; diaphragm is its floor',
      'Breathing → alveolar diffusion → transport → tissue diffusion → cellular respiration'
    ]}
  },
  'mechanism': {
    recap: [
      `Breathing has two stages: <b>inspiration</b> (air drawn in) and <b>expiration</b> (alveolar air released out)`,
      `Air moves by a <b>pressure gradient</b> between the lungs and the atmosphere`,
      `Inspiration: <b>diaphragm</b> and <b>external intercostal muscles</b> contract; thoracic and pulmonary volumes increase`,
      `Intra-pulmonary pressure falls <b>below atmospheric pressure</b>, so air rushes into the lungs`,
      `Expiration: muscles <b>relax</b>, volumes decrease, pressure rises slightly <b>above atmospheric</b>; a healthy human breathes <b>12-16 times/minute</b>`
    ],
    sections: [
      {h:'Pressure Gradient', body:`Breathing involves two stages: <b>inspiration</b>, during which atmospheric air is drawn in, and <b>expiration</b>, by which the alveolar air is released out. Air moves into and out of the lungs by creating a <b>pressure gradient</b> between the lungs and the atmosphere. <b>Inspiration</b> occurs when the pressure within the lungs (<b>intra-pulmonary pressure</b>) is <b>less than the atmospheric pressure</b>, that is, there is a <b>negative pressure</b> in the lungs. <b>Expiration</b> occurs when the intra-pulmonary pressure is <b>higher</b> than the atmospheric pressure.`},
      {h:'Muscles of Breathing', body:`The <b>diaphragm</b> and a specialised set of muscles, the <b>external and internal intercostals</b> between the ribs, help to generate these pressure gradients.`},
      {h:'Inspiration', body:`Inspiration starts with the <b>contraction of the diaphragm</b>, which increases the volume of the thoracic chamber in the <b>antero-posterior axis</b>. Contraction of the <b>external intercostal muscles</b> lifts up the <b>ribs and the sternum</b>, increasing the thoracic volume in the <b>dorso-ventral axis</b>. The overall increase in thoracic volume causes a similar <b>increase in pulmonary volume</b>. This <b>decreases the intra-pulmonary pressure</b> to less than the atmospheric pressure, which forces air from outside into the lungs (NCERT Fig. 14.2a).`},
      {h:'Expiration', body:`<b>Relaxation</b> of the diaphragm and the intercostal muscles returns the diaphragm and sternum to their normal positions and <b>reduces the thoracic volume</b> and so the pulmonary volume. The intra-pulmonary pressure <b>rises slightly above</b> the atmospheric pressure and air is expelled from the lungs (NCERT Fig. 14.2b). We can increase the strength of inspiration and expiration with the help of <b>additional muscles in the abdomen</b>. On average, a healthy human breathes <b>12-16 times per minute</b>.`}
    ],
    table: {title:'Inspiration vs Expiration', headers:['Feature','Inspiration','Expiration'], rows:[
      ['Diaphragm','Contracts (flattens)','Relaxes (arches upwards)'],
      ['External intercostals','Contract; ribs and sternum raised','Relax; ribs return to position'],
      ['Thoracic volume','Increases','Decreases'],
      ['Intra-pulmonary pressure','Below atmospheric (negative)','Slightly above atmospheric'],
      ['Air movement','Air enters the lungs','Air leaves the lungs']
    ]},
    keyList: {title:'Remember: Breathing Mechanism', items:[
      'Inspiration: diaphragm + external intercostals contract',
      'Diaphragm: antero-posterior axis; intercostals: dorso-ventral axis',
      'Lung pressure below atmosphere → air enters',
      'Normal rate: 12-16 breaths per minute'
    ]}
  },
  'volumes': {
    recap: [
      `A <b>spirometer</b> measures the volumes of air in breathing; it helps in the clinical assessment of pulmonary functions`,
      `<b>Tidal volume (TV)</b> ≈ <b>500 mL</b>; so a healthy man breathes about <b>6000-8000 mL</b> of air per minute`,
      `<b>IRV 2500-3000 mL</b>, <b>ERV 1000-1100 mL</b>, <b>RV 1100-1200 mL</b>`,
      `Capacities: <b>IC = TV + IRV</b>, <b>EC = TV + ERV</b>, <b>FRC = ERV + RV</b>`,
      `<b>VC = ERV + TV + IRV</b>; <b>TLC = RV + ERV + TV + IRV</b> = VC + RV`
    ],
    sections: [
      {h:'Spirometer and Tidal Volume', body:`The volume of air involved in breathing movements can be estimated with a <b>spirometer</b>, which helps in the <b>clinical assessment of pulmonary functions</b>. <b>Tidal Volume (TV)</b> is the volume of air inspired or expired during a <b>normal respiration</b>. It is about <b>500 mL</b>, so a healthy man can inspire or expire about <b>6000 to 8000 mL of air per minute</b>.`},
      {h:'Reserve Volumes', body:`<b>Inspiratory Reserve Volume (IRV)</b> is the additional volume of air a person can inspire by a <b>forcible inspiration</b>; it averages <b>2500 mL to 3000 mL</b>. <b>Expiratory Reserve Volume (ERV)</b> is the additional volume of air a person can expire by a <b>forcible expiration</b>; it averages <b>1000 mL to 1100 mL</b>.`},
      {h:'Residual Volume', body:`<b>Residual Volume (RV)</b> is the volume of air <b>remaining in the lungs even after a forcible expiration</b>. It averages <b>1100 mL to 1200 mL</b>. By adding up a few respiratory volumes, we get the <b>pulmonary capacities</b>, which are used in <b>clinical diagnosis</b>.`},
      {h:'Pulmonary Capacities', body:`<b>Inspiratory Capacity (IC)</b>: total air a person can inspire after a normal expiration, <b>TV + IRV</b>. <b>Expiratory Capacity (EC)</b>: total air a person can expire after a normal inspiration, <b>TV + ERV</b>. <b>Functional Residual Capacity (FRC)</b>: air that remains in the lungs after a normal expiration, <b>ERV + RV</b>. <b>Vital Capacity (VC)</b>: the maximum air a person can breathe in after a forced expiration, or breathe out after a forced inspiration, <b>ERV + TV + IRV</b>. <b>Total Lung Capacity (TLC)</b>: total air in the lungs at the end of a forced inspiration, <b>RV + ERV + TV + IRV</b>, or <b>VC + RV</b>.`}
    ],
    table: {title:'Respiratory Volumes and Capacities', headers:['Term','Meaning','Value / formula'], rows:[
      ['Tidal volume (TV)','Air in or out in a normal breath','≈ 500 mL'],
      ['IRV','Extra air by forcible inspiration','2500-3000 mL'],
      ['ERV','Extra air by forcible expiration','1000-1100 mL'],
      ['Residual volume (RV)','Air left after forcible expiration','1100-1200 mL'],
      ['Inspiratory capacity (IC)','Inspire after normal expiration','TV + IRV'],
      ['Expiratory capacity (EC)','Expire after normal inspiration','TV + ERV'],
      ['FRC','Left after normal expiration','ERV + RV'],
      ['Vital capacity (VC)','Maximum breathed in/out','ERV + TV + IRV'],
      ['Total lung capacity (TLC)','Air after forced inspiration','VC + RV']
    ]},
    keyList: {title:'Remember: Lung Volumes', items:[
      'TV 500 mL · IRV 2500-3000 · ERV 1000-1100 · RV 1100-1200 mL',
      'FRC = ERV + RV (air left after normal expiration)',
      'VC = ERV + TV + IRV; TLC = VC + RV',
      'RV cannot be breathed out, so it is not part of VC'
    ]}
  },
  'exchange': {
    recap: [
      `<b>Alveoli</b> are the primary sites of gas exchange; exchange also occurs between <b>blood and tissues</b>`,
      `Gases move by <b>simple diffusion</b> down the <b>pressure/concentration gradient</b>`,
      `Rate of diffusion also depends on the <b>solubility</b> of the gases and the <b>thickness</b> of the membranes`,
      `<b>Partial pressure</b>: pressure of one gas in a mixture (${PO2}, ${PCO2}); ${CO2} is <b>20-25 times more soluble</b> than ${O2}`,
      `Diffusion membrane: <b>3 layers</b> (alveolar squamous epithelium, capillary endothelium, basement substance); total thickness <b>much less than a millimetre</b>`
    ],
    sections: [
      {h:'Sites and Factors of Diffusion', body:`<b>Alveoli</b> are the primary sites of exchange of gases. Exchange of gases also occurs between <b>blood and tissues</b>. ${O2} and ${CO2} are exchanged at these sites by <b>simple diffusion</b>, mainly based on the <b>pressure/concentration gradient</b>. The <b>solubility</b> of the gases and the <b>thickness of the membranes</b> involved also affect the rate of diffusion.`},
      {h:'Partial Pressure Gradients', body:`The pressure contributed by an individual gas in a mixture of gases is called its <b>partial pressure</b>: ${PO2} for oxygen and ${PCO2} for carbon dioxide (NCERT Table 14.1, Fig. 14.3). There is a concentration gradient for <b>oxygen from alveoli to blood and from blood to tissues</b>. For <b>${CO2}</b> the gradient is in the <b>opposite direction</b>: from tissues to blood and from blood to alveoli.`},
      {h:'Solubility of CO₂', body:`The <b>solubility of ${CO2} is 20-25 times higher</b> than that of ${O2}. So the amount of ${CO2} that can diffuse through the diffusion membrane per unit difference in partial pressure is <b>much higher</b> than that of ${O2}.`},
      {h:'The Diffusion Membrane', body:`The diffusion membrane is made of <b>three major layers</b> (NCERT Fig. 14.4): the thin <b>squamous epithelium of the alveoli</b>, the <b>endothelium of the alveolar capillaries</b>, and the <b>basement substance</b> between them (a thin basement membrane supporting the squamous epithelium and the basement membrane around the single-layered endothelial cells of the capillaries). Its total thickness is <b>much less than a millimetre</b>. So all the factors in our body favour diffusion of <b>${O2} from alveoli to tissues</b> and of <b>${CO2} from tissues to alveoli</b>.`}
    ],
    table: {title:'Partial Pressures in mm Hg (NCERT Table 14.1)', headers:['Site','pO<sub>2</sub>','pCO<sub>2</sub>'], rows:[
      ['Atmospheric air','159','0.3'],
      ['Alveoli','104','40'],
      ['Blood (deoxygenated)','40','45'],
      ['Blood (oxygenated)','95','40'],
      ['Tissues','40','45']
    ]},
    keyList: {title:'Remember: Gas Exchange', items:[
      'Simple diffusion down partial pressure gradients',
      'O<sub>2</sub>: alveoli → blood → tissues; CO<sub>2</sub>: the reverse',
      'CO<sub>2</sub> is 20-25 times more soluble than O<sub>2</sub>',
      'Membrane: 3 layers, total less than 1 mm thick'
    ]}
  },
  'transport': {
    recap: [
      `Blood carries the gases: <b>97%</b> of ${O2} by RBCs, <b>3%</b> dissolved in plasma`,
      `${CO2}: <b>20-25%</b> by RBCs (carbamino-haemoglobin), <b>70%</b> as <b>bicarbonate</b>, about <b>7%</b> dissolved in plasma`,
      `Each haemoglobin carries up to <b>4 molecules of ${O2}</b> as <b>oxyhaemoglobin</b>; the <b>oxygen dissociation curve</b> is <b>sigmoid</b>`,
      `Lungs (high ${PO2}, low ${PCO2}, less ${H}, lower temperature) favour binding; tissues favour dissociation`,
      `<b>Carbonic anhydrase</b> in RBCs: ${CO2} + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ ${HCO3} + ${H}; 100 ml blood gives <b>5 ml ${O2}</b> to tissues and <b>4 ml ${CO2}</b> to alveoli`
    ],
    sections: [
      {h:'Blood as the Carrier', body:`Blood is the medium of transport for ${O2} and ${CO2}. About <b>97 per cent of ${O2}</b> is transported by <b>RBCs</b>, and the remaining <b>3 per cent</b> is carried <b>dissolved in plasma</b>. Nearly <b>20-25 per cent of ${CO2}</b> is transported by <b>RBCs</b>, <b>70 per cent</b> is carried as <b>bicarbonate</b>, and about <b>7 per cent</b> is carried <b>dissolved in plasma</b>.`},
      {h:'Transport of Oxygen', body:`<b>Haemoglobin</b> is a red, <b>iron-containing pigment</b> in the RBCs. ${O2} binds with haemoglobin in a <b>reversible</b> manner to form <b>oxyhaemoglobin</b>. Each haemoglobin molecule can carry a <b>maximum of four molecules of ${O2}</b>. This binding depends mainly on ${PO2}; ${PCO2}, <b>hydrogen ion concentration</b> and <b>temperature</b> can also interfere with it.`},
      {h:'Oxygen Dissociation Curve', body:`A <b>sigmoid curve</b> is obtained when the <b>percentage saturation of haemoglobin with ${O2}</b> is plotted against ${PO2}. This is the <b>oxygen dissociation curve</b> (NCERT Fig. 14.5), used to study the effect of ${PCO2}, ${H} concentration and other factors. In the <b>alveoli</b> (high ${PO2}, low ${PCO2}, less ${H}, lower temperature) conditions favour <b>formation of oxyhaemoglobin</b>. In the <b>tissues</b> (low ${PO2}, high ${PCO2}, high ${H}, higher temperature) conditions favour <b>dissociation</b> of ${O2}. Every <b>100 ml of oxygenated blood</b> delivers about <b>5 ml of ${O2}</b> to the tissues.`},
      {h:'Transport of Carbon Dioxide', body:`About <b>20-25 per cent of ${CO2}</b> is carried by haemoglobin as <b>carbamino-haemoglobin</b>. This binding depends on ${PCO2}, and ${PO2} is a major factor affecting it: in the <b>tissues</b> (high ${PCO2}, low ${PO2}) more ${CO2} binds; in the <b>alveoli</b> (low ${PCO2}, high ${PO2}) it dissociates. RBCs have a very high concentration of the enzyme <b>carbonic anhydrase</b> (a little is present in plasma too), which drives ${CO2} + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ ${HCO3} + ${H} in both directions. At the tissues ${CO2} forms ${HCO3} and ${H}; at the alveoli the reaction reverses and ${CO2} is released. Every <b>100 ml of deoxygenated blood</b> delivers about <b>4 ml of ${CO2}</b> to the alveoli.`}
    ],
    table: {title:'Transport of O<sub>2</sub> vs CO<sub>2</sub>', headers:['Feature','Oxygen','Carbon dioxide'], rows:[
      ['Main form','Oxyhaemoglobin (97% by RBCs)','Bicarbonate (70%)'],
      ['Carried by Hb','97%','20-25% as carbamino-haemoglobin'],
      ['Dissolved in plasma','3%','About 7%'],
      ['Binds at','Alveoli (high pO<sub>2</sub>)','Tissues (high pCO<sub>2</sub>)'],
      ['Released at','Tissues','Alveoli'],
      ['Delivered per 100 ml blood','About 5 ml','About 4 ml']
    ]},
    keyList: {title:'Remember: Gas Transport', items:[
      'O<sub>2</sub>: 97% as oxyhaemoglobin, 3% in plasma',
      'CO<sub>2</sub>: 70% bicarbonate, 20-25% carbamino-Hb, 7% plasma',
      'One Hb carries up to 4 O<sub>2</sub>; ODC is sigmoid',
      'Carbonic anhydrase is very high in RBCs'
    ]}
  },
  'regulation': {
    recap: [
      `Respiratory rhythm is regulated by the <b>neural system</b>`,
      `<b>Respiratory rhythm centre</b> in the <b>medulla</b> is primarily responsible; the <b>pneumotaxic centre</b> in the <b>pons</b> moderates it`,
      `A <b>chemosensitive area</b> next to the rhythm centre is highly sensitive to <b>${CO2} and ${H}</b>; receptors in the <b>aortic arch and carotid artery</b> also sense them`,
      `The role of <b>oxygen</b> in regulating the respiratory rhythm is <b>quite insignificant</b>`,
      `Disorders: <b>asthma</b>, <b>emphysema</b> (cigarette smoking) and <b>occupational respiratory disorders</b> (fibrosis)`
    ],
    sections: [
      {h:'Respiratory Centres', body:`Human beings can <b>maintain and moderate the respiratory rhythm</b> to suit the demands of the body tissues. This is done by the <b>neural system</b>. A specialised centre in the <b>medulla</b> region of the brain, the <b>respiratory rhythm centre</b>, is primarily responsible. Another centre in the <b>pons</b>, the <b>pneumotaxic centre</b>, can moderate the rhythm centre. A neural signal from it can <b>reduce the duration of inspiration</b> and thereby alter the <b>respiratory rate</b>.`},
      {h:'Chemical Control', body:`A <b>chemosensitive area</b> next to the rhythm centre is highly sensitive to <b>${CO2} and hydrogen ions</b>. An increase in these activates this centre, which signals the rhythm centre to adjust breathing so that these substances are eliminated. <b>Receptors</b> associated with the <b>aortic arch</b> and the <b>carotid artery</b> also recognise changes in ${CO2} and ${H} concentration and send signals to the rhythm centre. The role of <b>oxygen</b> in regulating the respiratory rhythm is <b>quite insignificant</b>.`},
      {h:'Asthma and Emphysema', body:`<b>Asthma</b> is a difficulty in breathing causing <b>wheezing</b>, due to <b>inflammation of the bronchi and bronchioles</b>. <b>Emphysema</b> is a <b>chronic</b> disorder in which the <b>alveolar walls are damaged</b>, so the <b>respiratory surface is decreased</b>. One of its major causes is <b>cigarette smoking</b>.`},
      {h:'Occupational Respiratory Disorders', body:`In industries involving <b>grinding or stone-breaking</b>, so much <b>dust</b> is produced that the body's defence mechanism cannot fully cope. Long exposure causes <b>inflammation leading to fibrosis</b> (proliferation of fibrous tissue) and serious <b>lung damage</b>. Workers in such industries should wear <b>protective masks</b>.`}
    ],
    table: {title:'Disorders of the Respiratory System', headers:['Disorder','Cause','Effect'], rows:[
      ['Asthma','Inflammation of bronchi and bronchioles','Difficult breathing with wheezing'],
      ['Emphysema','Mainly cigarette smoking','Alveolar walls damaged; respiratory surface decreased'],
      ['Occupational disorder','Long exposure to dust (grinding, stone-breaking)','Inflammation, fibrosis, lung damage']
    ]},
    keyList: {title:'Remember: Regulation', items:[
      'Rhythm centre: medulla; pneumotaxic centre: pons',
      'Pneumotaxic signal shortens inspiration',
      'CO<sub>2</sub> and H<sup>+</sup> drive breathing; O<sub>2</sub> role is insignificant',
      'Emphysema: damaged alveoli, mainly from smoking'
    ]}
  }
};

module.exports = { topics, study };
