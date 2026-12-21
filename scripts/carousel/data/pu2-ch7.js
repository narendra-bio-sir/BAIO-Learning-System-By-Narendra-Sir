window.CAROUSELS['pu2-ch7'] = {
  ch: 7, title: 'HUMAN HEALTH AND DISEASE',
  slides: [
    { type: 'cover', a: 'HUMAN HEALTH<br>& DISEASE', b: 'GERMS, IMMUNITY, AIDS, CANCER',
      list: ['Common diseases', 'Malaria life cycle', 'Immunity & antibodies', 'AIDS & cancer', 'Drugs & alcohol'] },

    { h: 'Common Diseases', k: 'Pathogen and disease',
      table: [['Pathogen', 'Disease'],
              ['Salmonella typhi', 'Typhoid (Widal test)'], ['Streptococcus pneumoniae, Haemophilus influenzae', 'Pneumonia'], ['Rhino viruses', 'Common cold'],
              ['Plasmodium', 'Malaria'], ['Entamoeba histolytica', 'Amoebiasis'], ['Ascaris', 'Ascariasis'], ['Wuchereria', 'Filariasis (elephantiasis)'],
              ['Microsporum, Trichophyton, Epidermophyton', 'Ringworm']],
      box: ['trap', 'Houseflies are **mechanical carriers** of amoebiasis. **Female Anopheles** spreads malaria; **Culex** spreads filariasis.'] },

    { h: 'Life Cycle of Plasmodium', k: 'Two hosts: human and mosquito',
      fig: { flow: [['Sporozoites enter', 'bite of an infected female Anopheles'], ['Liver cells', 'parasites multiply'], ['Red blood cells', 'burst, release haemozoin: chill and high fever every 3–4 days'],
                    ['Gametocytes in blood', 'taken up by a mosquito'], ['Mosquito gut', 'fertilisation; sporozoites move to the salivary glands']], v: 1 },
      box: ['tip', 'Haemozoin causes the fever. **Plasmodium falciparum** causes malignant malaria, the most serious kind.'] },

    { h: 'Innate vs Acquired Immunity', k: 'Two lines of defence',
      fig: { vs: [['Innate (by birth)', '#0F8A76', ['Physical: **skin, mucus**', 'Physiological: **HCl, saliva, tears**', 'Cellular: **neutrophils, monocytes, NK cells, macrophages**', 'Cytokine: **interferons**']],
                  ['Acquired', '#5B2EE0', ['Pathogen-specific with **memory**', 'Weak **primary**, strong **secondary** response', '**B cells**: antibodies (humoral)', '**T cells**: cell-mediated (graft rejection)']]] } },

    { h: 'Antibody', k: 'H₂L₂ · made by B cells', fig: 'antibody',
      pts: ['Types: **IgA, IgM, IgE, IgG**', '**Active** immunity: body makes antibodies (vaccine). **Passive**: ready-made antibodies given'],
      box: ['trap', '**Colostrum** (IgA) and anti-tetanus serum give **passive** immunity. Hepatitis B vaccine is made in **yeast**.'] },

    { h: 'Allergy & Lymphoid Organs', k: 'When immunity misfires',
      fig: { cards: [['🤧', 'Allergy', '**IgE** + mast cells → **histamine, serotonin**; drugs: antihistamine, adrenalin, steroids'], ['⚠️', 'Autoimmunity', 'body attacks its own cells, e.g. **rheumatoid arthritis**'],
                     ['🦴', 'Primary organs', '**bone marrow** and **thymus**: lymphocytes form and mature'], ['🫘', 'Secondary organs', '**spleen, lymph nodes, tonsils, Peyer\u2019s patches, appendix**']] },
      box: ['tip', '**MALT** (mucosa-associated lymphoid tissue) is about **50%** of all lymphoid tissue in the body.'] },

    { h: 'AIDS', k: 'Acquired Immuno Deficiency Syndrome',
      fig: { flow: [['HIV enters macrophages', 'RNA → DNA by reverse transcriptase'], ['Viral DNA joins host DNA', 'macrophages become "HIV factories"'], ['Enters helper T cells (TH)', 'TH count falls'], ['Opportunistic infections', 'Mycobacterium, viruses, fungi, Toxoplasma']], v: 1 },
      pts: ['Spread: unprotected sex, infected blood, shared needles, mother to baby; test: **ELISA**'],
      box: ['trap', 'HIV is a **retrovirus**. Antiretroviral drugs only **prolong life**; there is no cure.'] },

    { h: 'Cancer', k: 'Uncontrolled cell division',
      fig: { cards: [['🔬', 'Tumours', '**benign** stay in place; **malignant** spread = **metastasis**'], ['☢️', 'Carcinogens', 'X-rays, gamma rays, **UV**; chemicals in **tobacco smoke**'],
                     ['🧬', 'Oncogenes', '**proto-oncogenes (c-onc)** turn into oncogenes; oncogenic viruses'], ['🏥', 'Diagnosis & treatment', 'biopsy, CT, MRI · surgery, radiotherapy, chemotherapy, **α-interferon**']] },
      box: ['trap', 'Normal cells show **contact inhibition**; cancer cells **lose** it and keep dividing.'] },

    { h: 'Drugs & Alcohol', k: 'Source and effect',
      table: [['Drug', 'Source', 'Effect'],
              ['Opioids (heroin / smack)', 'Morphine from poppy (Papaver somniferum)', 'Depressant, slows body functions'],
              ['Cannabinoids', 'Cannabis sativa: marijuana, hashish, charas, ganja', 'Heart and blood circulation'],
              ['Cocaine (coke, crack)', 'Erythroxylum coca', 'Blocks dopamine transport; stimulant'],
              ['Hallucinogens', 'Atropa belladonna, Datura', 'Hallucinations']],
      box: ['tip', 'Tobacco: **nicotine** raises adrenaline and BP; **CO** lowers oxygen-carrying haemoglobin.'] },

    { h: 'Prevention', k: 'Adolescents · 12–18 years',
      fig: { cards: [['🙅', 'No undue peer pressure', 'let children choose their own interests'], ['📚', 'Education & counselling', 'learn to face problems and stress'],
                     ['👪', 'Help from parents & peers', 'talk to elders and close friends'], ['🚩', 'Danger signs', 'drop in grades, mood swings, withdrawal'], ['🩺', 'Professional help', 'psychologists, de-addiction programmes']], cols: 2 } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Typhoid test', 'Widal test'], ['Malaria fever toxin', 'Haemozoin'], ['Antibody structure', 'H₂L₂'],
              ['Antibody in allergy', 'IgE'], ['Passive immunity in milk', 'IgA (colostrum)'], ['Primary lymphoid organs', 'Bone marrow, thymus'],
              ['HIV test', 'ELISA'], ['Cancer spread', 'Metastasis'], ['Heroin is made from', 'Morphine']] }
  ]
};
