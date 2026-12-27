/* Biological Classification. Facts from NCERT Class XI Ch 2 (2026-27 reprint). */
window.CAROUSELS['pu1-ch2'] = {
  ch: 2, title: 'BIOLOGICAL CLASSIFICATION',
  slides: [
    { type: 'cover', a: 'BIOLOGICAL<br>CLASSIFICATION', b: 'FIVE KINGDOMS', pill: 'FULL CHAPTER',
      list: ['Two to five kingdoms', 'Monera: bacteria', 'Protista', 'Fungi & its classes', 'Viruses, viroids, prions, lichens'] },

    { h: 'How Classification Changed', k: 'Aristotle to Whittaker', fig: 'c2-history',
      pts: ['The **two-kingdom** system put bacteria, blue-green algae, fungi, mosses, ferns, gymnosperms and angiosperms all under “Plants”, because all had a **cell wall**'],
      boxes: [['trap', 'Two kingdoms could **not** separate **prokaryotes from eukaryotes**, **unicellular from multicellular**, or **photosynthetic** (green algae) from **non-photosynthetic** (fungi) organisms.']] },

    { h: 'The Five Kingdoms', k: 'NCERT Table 2.1',
      table: [['', 'Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'],
              ['Cell type', 'Prokaryotic', 'Eukaryotic', 'Eukaryotic', 'Eukaryotic', 'Eukaryotic'],
              ['Cell wall', 'Non-cellulosic', 'In some', 'Chitin', 'Cellulose', 'Absent'],
              ['Nuclear membrane', 'Absent', 'Present', 'Present', 'Present', 'Present'],
              ['Body', 'Cellular', 'Cellular', 'Multicellular / loose tissue', 'Tissue / organ', 'Organ system'],
              ['Nutrition', 'Auto + hetero', 'Auto + hetero', 'Saprophytic / parasitic', 'Photosynthetic', 'Holozoic etc.']],
      boxes: [['samjho', 'Fungi aur plants dono ki wall hai, par fungi mein **chitin**, plants mein **cellulose**. Isliye fungi ko **alag kingdom** mila.'],
              ['trap', 'Protista brought together **Chlamydomonas, Chlorella** (with walls) and **Paramoecium, Amoeba** (without walls): the **criteria** changed.']] },

    { h: 'Kingdom Monera', k: 'Bacteria of different shapes', fig: 'c2-shapes',
      pts: ['Bacteria are the **sole members** and the **most abundant** micro-organisms: soil, hot springs, deserts, snow, deep oceans',
            'Simple structure but the **most extensive metabolic diversity**: photosynthetic or chemosynthetic autotrophs, but the **vast majority are heterotrophs**'],
      boxes: [['yaad', 'Shapes: **Coccus** (sphere), **Bacillus** (rod), **Vibrium** (comma), **Spirillum** (spiral).']] },

    { h: 'Archaebacteria', k: 'Life in the harshest places',
      fig: { cards: [['🧂', 'Halophiles', 'extreme **salty** areas'], ['♨️', 'Thermoacidophiles', '**hot springs**'], ['🐄', 'Methanogens', '**marshy** areas and the **gut of ruminants** (cows, buffaloes)']], cols: 3 },
      pts: ['A **different cell wall structure** lets them survive extreme conditions',
            'Methanogens make **methane (biogas)** from the dung of cows and buffaloes'],
      boxes: [['samjho', 'Jahan koi zinda nahi reh sakta (namak, garam paani, daldal), wahan bhi **archaebacteria** mast rehte hain: unki **wall alag** hai.']] },

    { h: 'Eubacteria', k: '“True bacteria”', fig: 'c2-nostoc',
      pts: ['**Cyanobacteria** (blue-green algae) have **chlorophyll a**; colonies in a gelatinous sheath; form **blooms** in polluted water',
            '**Chemosynthetic** bacteria oxidise nitrates, nitrites, ammonia; recycle N, P, Fe, S',
            '**Heterotrophic** bacteria: most abundant, mostly **decomposers**; curd, antibiotics, N₂ fixation in legumes; diseases: cholera, typhoid, tetanus, citrus canker'],
      boxes: [['trap', '**Mycoplasma** completely **lack a cell wall**, are the **smallest living cells** and can live **without oxygen**. Bacteria reproduce mainly by **fission**.']] },

    { h: 'Kingdom Protista', k: 'Single-celled eukaryotes',
      fig: { cards: [['🫧', 'Chrysophytes', '**diatoms** & golden algae (desmids); walls like a **soap box**, with **silica**; chief producers of oceans'],
                     ['🔴', 'Dinoflagellates', 'marine; **cellulose plates**; 2 flagella; **Gonyaulax** causes **red tides**'],
                     ['🟢', 'Euglenoids', '**pellicle** instead of a wall; photosynthetic in light, **heterotroph** in dark: **Euglena**'],
                     ['🟡', 'Slime moulds', 'saprophytic; **plasmodium** spreads over feet; spores with true walls, spread by air']] },
      boxes: [['trap', 'Diatom walls are **indestructible**: their deposits form **diatomaceous earth**, used in polishing and filtering oils and syrups.']] },

    { h: 'Protozoans', k: 'Heterotrophs: predators or parasites',
      fig: { cards: [['🦠', 'Amoeboid', '**pseudopodia**: Amoeba; parasite **Entamoeba**'], ['〰️', 'Flagellated', 'flagella; **Trypanosoma**: sleeping sickness'],
                     ['🧹', 'Ciliated', 'thousands of **cilia** push food into the **gullet**: **Paramoecium**'], ['🦟', 'Sporozoans', 'infectious spore-like stage: **Plasmodium**, malaria']] },
      pts: ['Protozoans are believed to be **primitive relatives of animals**'],
      boxes: [['samjho', 'Protozoa ko **chalne ke tareeke** se yaad karo: pseudopodia, flagella, cilia, aur sporozoans ka spore-like stage.']] },

    { h: 'Kingdom Fungi', k: 'Hyphae, mycelium, sexual cycle', fig: 'c2-hyphae',
      pts: ['Filamentous (except **yeast**, unicellular); network of hyphae = **mycelium**; walls of **chitin** and polysaccharides',
            'Mostly **saprophytes**; some **parasites**; symbionts as **lichens** (with algae) and **mycorrhiza** (with roots)'],
      boxes: [['trap', 'In **ascomycetes and basidiomycetes** a **dikaryon** (n + n, two nuclei per cell) comes between plasmogamy and karyogamy.']] },

    { h: 'Classes of Fungi', k: 'Based on mycelium, spores, fruiting body',
      table: [['Class', 'Mycelium', 'Asexual', 'Sexual', 'Examples'],
              ['Phycomycetes', 'Aseptate, coenocytic', 'Zoospores, aplanospores', 'Zygospore', 'Mucor, Rhizopus, Albugo'],
              ['Ascomycetes (sac fungi)', 'Branched, septate', 'Conidia', 'Ascospores in asci', 'Penicillium, yeast, Aspergillus, Neurospora'],
              ['Basidiomycetes', 'Branched, septate', 'Not found', 'Basidiospores (4)', 'Agaricus, Ustilago, Puccinia'],
              ['Deuteromycetes (imperfect)', 'Septate, branched', 'Conidia only', 'Not known', 'Alternaria, Colletotrichum, Trichoderma']],
      boxes: [['trap', '**Neurospora** is used in genetic work. **Basidiomycetes** have **no sex organs**: two somatic cells fuse. Ascospores are **endogenous**, basidiospores **exogenous**.']] },

    { h: 'Plantae & Animalia', k: 'The two remaining kingdoms',
      fig: { vs: [['Plantae', '#0F8A76', ['Eukaryotic, **chlorophyll**, **cellulose** wall', 'Algae to angiosperms', '**Alternation of generations**: diploid sporophyte and haploid gametophyte']],
                  ['Animalia', '#D2691E', ['Multicellular, **no cell wall**', '**Holozoic**: food by ingestion; stores **glycogen** or fat', 'Definite growth; most move; sex by copulation']]] },
      boxes: [['trap', 'Some plants are **partially heterotrophic**: insectivorous **Bladderwort** and **Venus fly trap**, and the parasite **Cuscuta**.']] },

    { h: 'Viruses', k: 'Not in any kingdom', fig: 'c2-virus',
      pts: ['**Ivanowsky (1892)**: tobacco mosaic agent passes bacteria-proof filters · **Beijerinck (1898)**: “virus”, __Contagium vivum fluidum__ · **Stanley (1935)**: viruses can be **crystallised**',
            'Capsid of **capsomeres** (helical or polyhedral); diseases: mumps, small pox, herpes, influenza, **AIDS**'],
      boxes: [['trap', 'A virus has **RNA or DNA, never both**. Plant viruses: **ss RNA**; bacteriophages: usually **ds DNA**.']] },

    { h: 'Viroids, Prions, Lichens', k: 'Also outside the five kingdoms',
      fig: { cards: [['🥔', 'Viroids', '**T.O. Diener (1971)**: free **RNA**, no protein coat; **potato spindle tuber** disease'],
                     ['🐄', 'Prions', 'abnormally folded **protein**; **BSE** (mad cow) and **CJD** in humans'],
                     ['🪨', 'Lichens', 'algae (**phycobiont**, autotroph) + fungi (**mycobiont**, heterotroph); **pollution indicators**']], cols: 3 },
      boxes: [['samjho', 'Lichen mein **alga khana banata** hai aur **fungus ghar, paani aur minerals** deta hai. Polluted jagah par lichen **nahi ugte**.']] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Five kingdoms', 'R.H. Whittaker (1969)'], ['Biogas from dung', 'Methanogens'], ['N₂-fixing cells', 'Heterocysts (Nostoc, Anabaena)'],
              ['Smallest living cells', 'Mycoplasma'], ['Red tides', 'Gonyaulax'], ['Pellicle', 'Euglenoids'], ['Malaria', 'Plasmodium'],
              ['Imperfect fungi', 'Deuteromycetes'], ['Contagium vivum fluidum', 'Beijerinck'], ['Viroid discovered by', 'T.O. Diener (1971)']] }
  ]
};
