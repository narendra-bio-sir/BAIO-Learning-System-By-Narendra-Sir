window.CAROUSELS['pu1-ch14'] = {
  ch: 14, title: 'BREATHING AND EXCHANGE OF GASES',
  slides: [
    { type: 'cover', a: 'BREATHING &<br>EXCHANGE OF GASES', b: 'AIR IN, AIR OUT',
      list: ['Respiratory organs', 'Human respiratory system', 'Mechanism & volumes', 'Exchange & transport', 'Regulation & disorders'] },

    { h: 'Respiratory Organs', k: 'Different animals, different ways',
      table: [['Organ', 'Animals'],
              ['Body surface (diffusion)', 'Sponges, coelenterates, flatworms'], ['Moist skin', 'Earthworm'], ['Tracheal tubes', 'Insects'],
              ['Gills', 'Aquatic arthropods, molluscs, fishes'], ['Lungs', 'Reptiles, birds, mammals'], ['Lungs + skin', 'Amphibians (frog)']] },

    { h: 'Human Respiratory System', k: 'The path of air',
      fig: { flow: [['Nostrils → nasal chamber', ''], ['Pharynx → larynx', 'sound box; **epiglottis** stops food entering'], ['Trachea', 'divides at the **5th thoracic vertebra**'], ['Bronchi → bronchioles', 'held open by **incomplete cartilage rings**'], ['Alveoli', 'thin, vascular sacs: gas exchange']], v: 1 },
      box: ['tip', 'Lungs are covered by a double-layered **pleura** with **pleural fluid** to reduce friction.'] },

    { h: 'Mechanism of Breathing', k: 'Pressure changes move air',
      fig: { vs: [['Inspiration', '#0F8A76', ['**Diaphragm contracts** (flattens)', '**External intercostal** muscles lift ribs and sternum', 'Lung volume up, pressure down → **air in**']],
                  ['Expiration', '#C2185B', ['Diaphragm and intercostals **relax**', 'Lung volume down, pressure up → **air out**', '**Abdominal muscles** help in forced breathing']]] },
      box: ['tip', 'A healthy person breathes **12–16 times a minute**. Volumes are measured with a **spirometer**.'] },

    { h: 'Respiratory Volumes', k: 'In millilitres',
      table: [['Volume', 'Value'],
              ['Tidal volume (TV)', '~500 mL'], ['Inspiratory reserve (IRV)', '2500–3000 mL'], ['Expiratory reserve (ERV)', '1000–1100 mL'], ['Residual volume (RV)', '1100–1200 mL']],
      rows: [['Vital capacity', '**ERV + TV + IRV**', '#5B2EE0'], ['Functional residual', '**ERV + RV**', '#0F8A76'], ['Total lung capacity', '**VC + RV**', '#D2691E']] },

    { h: 'Exchange of Gases', k: 'By diffusion, down pressure gradients',
      table: [['Gas', 'Alveoli', 'Deoxygenated blood', 'Oxygenated blood', 'Tissues'],
              ['pO₂ (mm Hg)', '104', '40', '95', '40'], ['pCO₂ (mm Hg)', '40', '45', '40', '45']],
      pts: ['CO₂ is **20–25 times more soluble** than O₂',
            'Diffusion membrane has **3 layers**: alveolar epithelium, capillary endothelium, basement substance'] },

    { h: 'Transport of Gases', k: 'O₂ and CO₂ in the blood',
      fig: { vs: [['Oxygen', '#C2185B', ['**97%** by RBCs as **oxyhaemoglobin**', '**3%** dissolved in plasma', 'Each Hb carries up to **4 O₂**', '100 mL blood gives **~5 mL O₂** to tissues']],
                  ['Carbon dioxide', '#2C6BD6', ['**70%** as **bicarbonate**', '**20–25%** as **carbamino-haemoglobin**', '**7%** dissolved in plasma', '100 mL blood gives **~4 mL CO₂** to alveoli']]] },
      box: ['trap', 'O₂ binds Hb when **pO₂ is high, pCO₂ low, H⁺ low, temperature low** (alveoli). The O₂ dissociation curve is **sigmoid**.'] },

    { h: 'Regulation of Breathing', k: 'Control from the brain',
      rows: [['Rhythm centre', 'in the **medulla**: sets the breathing rhythm', '#5B2EE0'],
             ['Pneumo&shy;taxic centre', 'in the **pons**: shortens inspiration, changes the rate', '#0F8A76'],
             ['Chemo&shy;sensitive area', 'next to the rhythm centre: senses **CO₂ and H⁺**', '#D2691E'],
             ['Receptors', 'in the **aortic arch** and **carotid artery** also sense CO₂ and H⁺', '#C2185B']],
      box: ['trap', 'The role of **oxygen** in regulating breathing is **insignificant**.'] },

    { h: 'Disorders', k: 'Breathing problems',
      fig: { cards: [['😮‍💨', 'Asthma', 'inflamed **bronchi and bronchioles**; wheezing, hard to breathe'], ['🚬', 'Emphysema', 'alveolar walls damaged; chronic; mainly **cigarette smoking**'],
                     ['🏭', 'Occupational', 'dust in **stone-breaking, grinding** industries → **fibrosis** of lungs; wear masks']], cols: 1 } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Flap over the larynx', 'Epiglottis'], ['Trachea divides at', '5th thoracic vertebra'], ['Tidal volume', '~500 mL'],
              ['Vital capacity', 'ERV + TV + IRV'], ['pO₂ in alveoli', '104 mm Hg'], ['O₂ carried by RBCs', '97%'],
              ['CO₂ as bicarbonate', '70%'], ['Rhythm centre', 'Medulla'], ['Smoking damages alveoli', 'Emphysema']] }
  ]
};
