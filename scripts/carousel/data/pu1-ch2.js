window.CAROUSELS['pu1-ch2'] = {
  ch: 2, title: 'BIOLOGICAL CLASSIFICATION',
  slides: [
    { type: 'cover', a: 'BIOLOGICAL<br>CLASSIFICATION', b: 'FIVE KINGDOMS',
      list: ['Whittaker\u2019s five kingdoms', 'Monera & Protista', 'Fungi and its classes', 'Viruses, viroids, prions', 'Lichens'] },

    { h: 'History of Classification', k: 'From two to five kingdoms',
      fig: { flow: [['Aristotle', 'plants: trees, shrubs, herbs; animals: red blood or not', '📜'], ['Linnaeus', '2 kingdoms: Plantae, Animalia', '🌿'], ['R.H. Whittaker, 1969', '5 kingdoms', '🖐️']] },
      pts: ['Whittaker used **cell structure, body organisation, mode of nutrition, reproduction** and **phylogenetic relationships**',
            'Five kingdoms: **Monera, Protista, Fungi, Plantae, Animalia**'] },

    { h: 'The Five Kingdoms', k: 'Compare at a glance',
      table: [['Kingdom', 'Cell type', 'Cell wall', 'Nutrition'],
              ['Monera', 'Prokaryotic', 'Non-cellulosic', 'Autotrophic or heterotrophic'], ['Protista', 'Eukaryotic', 'Present in some', 'Autotrophic or heterotrophic'],
              ['Fungi', 'Eukaryotic', 'Chitin', 'Heterotrophic (saprophytic, parasitic)'], ['Plantae', 'Eukaryotic', 'Cellulose', 'Autotrophic'],
              ['Animalia', 'Eukaryotic', 'Absent', 'Heterotrophic (holozoic)']] },

    { h: 'Kingdom Monera', k: 'Bacteria',
      fig: { cards: [['🔴', 'Coccus', 'spherical'], ['💊', 'Bacillus', 'rod-shaped'], ['〰️', 'Spirillum', 'spiral'], ['❓', 'Vibrio', 'comma-shaped']], cols: 2 },
      rows: [['Archaebacteria', '**halophiles** (salty), **thermoacidophiles** (hot springs), **methanogens** (gut of cattle → biogas)', '#D2691E'],
             ['Cyanobacteria', 'blue-green algae; **Nostoc, Anabaena** fix N₂ in **heterocysts**; form blooms', '#0F8A76'],
             ['Mycoplasma', '**no cell wall**; smallest living cells; live without oxygen', '#C2185B']],
      box: ['trap', 'Archaebacteria survive harsh places because of a **different cell wall** structure.'] },

    { h: 'Eubacteria', k: 'True bacteria',
      pts: ['**Chemosynthetic autotrophs** oxidise nitrates, nitrites, ammonia; recycle N, P, Fe, S',
            '**Heterotrophs**: make curd, antibiotics, fix nitrogen in legume roots',
            'Diseases: **cholera, typhoid, tetanus, citrus canker**',
            'Reproduce by **binary fission**; spores in bad conditions; sexual = DNA transfer'] },

    { h: 'Kingdom Protista', k: 'Single-celled eukaryotes',
      fig: { cards: [['🟡', 'Chrysophytes', '**diatoms, desmids**; silica walls → **diatomaceous earth**; chief producers in oceans'],
                     ['🔴', 'Dinoflagellates', 'marine, 2 flagella; **Gonyaulax** causes **red tides**'],
                     ['🟢', 'Euglenoids', '**Euglena**: pellicle, no wall; photosynthetic in light, heterotroph in dark'],
                     ['🟤', 'Slime moulds', 'saprophytes; form a **plasmodium**; spores with true walls']] } },

    { h: 'Protozoans', k: 'Animal-like protists',
      fig: { cards: [['🫧', 'Amoeboid', '**Amoeba**; **Entamoeba** is a parasite; pseudopodia'], ['🌀', 'Flagellated', '**Trypanosoma**: sleeping sickness'],
                     ['🪶', 'Ciliated', '**Paramoecium**: cilia, gullet'], ['🦟', 'Sporozoans', '**Plasmodium**: malaria']] },
      box: ['tip', 'Protozoans are thought to be **primitive relatives of animals**.'] },

    { h: 'Kingdom Fungi', k: 'Heterotrophs with chitin walls',
      pts: ['Body of thread-like **hyphae**; a network of hyphae = **mycelium**',
            '**Coenocytic** hyphae: many nuclei, no cross walls',
            'Most are **saprophytes**; some parasites (**Puccinia**: wheat rust); **yeast** is unicellular',
            'Symbionts: **lichens** (with algae) and **mycorrhiza** (with roots)'],
      box: ['tip', 'Sexual cycle in order: **plasmogamy → karyogamy → meiosis** (dikaryon stage in ascomycetes, basidiomycetes).'] },

    { h: 'Classes of Fungi', k: 'Spores make the difference',
      table: [['Class', 'Spores', 'Examples'],
              ['Phycomycetes', 'Zoospores, aplanospores; zygospore', 'Mucor, Rhizopus, Albugo'],
              ['Ascomycetes (sac fungi)', 'Conidia; ascospores in asci', 'Aspergillus, Claviceps, Neurospora, yeast'],
              ['Basidiomycetes', 'Basidiospores; no sex organs', 'Agaricus, Ustilago (smut), Puccinia (rust)'],
              ['Deuteromycetes (imperfect)', 'Only conidia (asexual)', 'Alternaria, Colletotrichum, Trichoderma']],
      box: ['trap', '**Neurospora** is used in genetics. **Morels and truffles** (ascomycetes) are edible.'] },

    { h: 'Viruses, Viroids & Prions', k: 'Acellular forms',
      rows: [['Viruses', '**Ivanowsky** (1892) found TMV; **Beijerinck**: contagium vivum fluidum; **Stanley** crystallised it. Nucleoprotein: plant viruses ssRNA, phages dsDNA', '#5B2EE0'],
             ['Viroids', '**T.O. Diener** (1971): free RNA, no protein coat; **potato spindle tuber** disease', '#0F8A76'],
             ['Prions', 'abnormally folded **protein**; **mad cow disease** (BSE), **CJD** in humans', '#C2185B'],
             ['Lichens', '**algae** (phycobiont) + **fungi** (mycobiont); do not grow in polluted areas', '#D2691E']],
      box: ['tip', 'Lichens are **pollution indicators**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Five-kingdom system', 'R.H. Whittaker (1969)'], ['Smallest living cell', 'Mycoplasma'], ['Methane from cattle gut', 'Methanogens'],
              ['Red tide', 'Gonyaulax'], ['Sleeping sickness', 'Trypanosoma'], ['Wheat rust', 'Puccinia'],
              ['Imperfect fungi', 'Deuteromycetes'], ['Discovered TMV', 'Dmitri Ivanowsky'], ['Viroids discovered by', 'T.O. Diener']] }
  ]
};
