window.CAROUSELS['pu1-ch15'] = {
  ch: 15, title: 'BODY FLUIDS AND CIRCULATION',
  slides: [
    { type: 'cover', a: 'BODY FLUIDS &<br>CIRCULATION', b: 'BLOOD AND THE HEART',
      list: ['Blood & its cells', 'Blood groups & clotting', 'The human heart', 'Cardiac cycle & ECG', 'Disorders'] },

    { h: 'Blood', k: 'A fluid connective tissue',
      fig: { vs: [['Plasma (55%)', '#D2691E', ['**90–92%** water; proteins **6–8%**', '**Fibrinogen**: clotting', '**Globulins**: defence', '**Albumins**: osmotic balance']],
                  ['Formed elements (45%)', '#C2185B', ['**RBCs**: 5–5.5 million/mm³', '**WBCs**: 6,000–8,000/mm³', '**Platelets**: 1.5–3.5 lakh/mm³']]] },
      box: ['tip', 'Plasma without clotting factors = **serum**.'] },

    { h: 'Red Blood Cells', k: 'Erythrocytes',
      fig: { stats: [['120', 'days lifespan'], ['12–16 g', 'Hb per 100 mL'], ['No', 'nucleus (most mammals)']] },
      pts: ['Made in **red bone marrow**; **biconcave** shape',
            'Destroyed in the **spleen**, the **graveyard of RBCs**'] },

    { h: 'White Blood Cells & Platelets', k: 'Defence and clotting',
      table: [['Cell', 'Share of WBCs', 'Job'],
              ['Neutrophils', '60–65%', 'Phagocytes'], ['Lymphocytes', '20–25%', 'B and T cells: immunity'], ['Monocytes', '6–8%', 'Phagocytes'],
              ['Eosinophils', '2–3%', 'Allergy, infections'], ['Basophils', '0.5–1%', 'Histamine, serotonin, heparin']],
      box: ['tip', '**Platelets** come from **megakaryocytes** in bone marrow and release clotting factors.'] },

    { h: 'Blood Groups', k: 'ABO and Rh',
      table: [['Group', 'Antigen on RBC', 'Antibody in plasma', 'Can receive from'],
              ['A', 'A', 'anti-B', 'A, O'], ['B', 'B', 'anti-A', 'B, O'], ['AB', 'A, B', 'none', 'All (universal recipient)'], ['O', 'none', 'anti-A, anti-B', 'O (universal donor)']],
      box: ['trap', '**Erythroblastosis foetalis**: Rh⁻ mother, Rh⁺ baby, harms the **second** baby. Prevented by giving **anti-Rh antibodies** to the mother after the first delivery.'] },

    { h: 'Clotting & Lymph', k: 'Stopping blood loss',
      fig: { flow: [['Injury', 'platelets and tissues release factors'], ['Thrombokinase', 'enzyme complex forms'], ['Prothrombin → thrombin', ''], ['Fibrinogen → fibrin', 'threads trap blood cells: a **clot**']], v: 1 },
      pts: ['**Calcium ions** are needed for clotting',
            '**Lymph**: colourless tissue fluid with lymphocytes; **lacteals** in villi absorb **fats**'] },

    { h: 'Circulatory Patterns', k: 'Open, closed, single, double',
      table: [['Animal', 'Heart chambers', 'Circulation'],
              ['Fishes', '2', 'Single'], ['Amphibians, most reptiles', '3', 'Incomplete double'], ['Crocodiles, birds, mammals', '4', 'Double']],
      box: ['tip', '**Open** system: arthropods, molluscs. **Closed**: annelids, chordates.'] },

    { h: 'The Human Heart', k: 'Valves and the conducting system',
      rows: [['Valves', '**tricuspid** (right AV), **bicuspid / mitral** (left AV), **semilunar** at the aorta and pulmonary artery', '#5B2EE0'],
             ['SA node', 'right upper corner of the right atrium: the **pacemaker**, **70–75 beats/min**', '#C2185B'],
             ['AV node', 'lower left corner of the right atrium, near the AV septum', '#D2691E'],
             ['Conducting fibres', '**bundle of His** → right and left bundle branches → **Purkinje fibres**', '#0F8A76']],
      box: ['tip', 'The heart is **mesodermal**, protected by a double-walled **pericardium**.'] },

    { h: 'Cardiac Cycle & ECG', k: 'One beat = 0.8 seconds',
      fig: { stats: [['0.8 s', 'one cardiac cycle'], ['~70 mL', 'stroke volume'], ['~5 L', 'cardiac output per minute']] },
      table: [['ECG part', 'Shows'], ['P wave', 'Atrial depolarisation'], ['QRS complex', 'Ventricular depolarisation'], ['T wave', 'Ventricular repolarisation']],
      box: ['trap', '**Lub**: AV valves close. **Dub**: semilunar valves close. Count the **QRS** complexes to get the heart rate.'] },

    { h: 'Regulation & Disorders', k: 'Control and problems',
      pts: ['Nodal tissue is **auto-excitable**; the **medulla** adjusts it: sympathetic speeds it up, parasympathetic slows it',
            '**Adrenal medulla** hormones raise cardiac output'],
      fig: { cards: [['🩺', 'Hypertension', 'above **140/90** mm Hg (normal 120/80)'], ['🫀', 'CAD (atherosclerosis)', 'deposits of calcium, fat, cholesterol narrow the arteries'],
                     ['💢', 'Angina', 'chest pain: not enough **O₂** to the heart muscle'], ['⚠️', 'Heart failure', 'heart cannot pump enough blood; not the same as cardiac arrest']] } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Graveyard of RBCs', 'Spleen'], ['Most abundant WBC', 'Neutrophils'], ['Universal donor', 'O'],
              ['Universal recipient', 'AB'], ['Pacemaker', 'SA node'], ['Left AV valve', 'Bicuspid (mitral)'],
              ['Cardiac cycle', '0.8 s'], ['QRS complex', 'Ventricular depolarisation'], ['Normal BP', '120/80 mm Hg']] }
  ]
};
