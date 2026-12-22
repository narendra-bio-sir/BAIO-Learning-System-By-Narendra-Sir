window.CAROUSELS['pu1-ch10'] = {
  ch: 10, title: 'CELL CYCLE AND CELL DIVISION',
  slides: [
    { type: 'cover', a: 'CELL CYCLE &<br>CELL DIVISION', b: 'ONE CELL BECOMES TWO',
      list: ['Phases of the cell cycle', 'Mitosis', 'Cytokinesis', 'Meiosis I & II', 'Significance'] },

    { h: 'The Cell Cycle', k: 'Interphase + M phase',
      fig: { stats: [['24 h', 'human cell cycle in culture'], ['90 min', 'yeast cell cycle'], ['> 95%', 'of the cycle is interphase']] },
      pts: ['M phase (actual division) lasts only about **1 hour** in a human cell',
            'Interphase is a busy **preparation** phase, not a resting phase'] },

    { h: 'Interphase', k: 'G1 → S → G2',
      fig: { flow: [['G1', 'cell grows; **no DNA replication**'], ['S', 'DNA **doubles**; chromosome number stays the same; centriole duplicates (animals)'], ['G2', 'proteins made; cell grows more']], v: 1 },
      box: ['trap', 'Cells that stop dividing enter **G0 (quiescent stage)**, e.g. **heart cells**. They stay active in metabolism.'] },

    { h: 'Mitosis: Prophase & Metaphase', k: 'Equational division',
      fig: { vs: [['Prophase', '#5B2EE0', ['Chromatin **condenses** into chromosomes', 'Centrioles move to the poles; spindle starts', '**Golgi, ER, nucleolus, nuclear envelope** disappear']],
                  ['Metaphase', '#0F8A76', ['Chromosomes line up on the **metaphase plate**', 'Spindle fibres attach to **kinetochores**', 'Best stage to **study chromosome shape**']]] } },

    { h: 'Anaphase, Telophase & Cytokinesis', k: 'Separating and splitting',
      fig: { vs: [['Anaphase', '#C2185B', ['**Centromeres split**', 'Chromatids move to **opposite poles**']],
                  ['Telophase', '#D2691E', ['Nuclear envelope, nucleolus, Golgi, ER **re-form**', 'Chromosomes decondense']]] },
      rows: [['Animal cell', 'a **furrow** in the membrane deepens and splits the cell', '#2C6BD6'],
             ['Plant cell', 'a **cell plate** (future **middle lamella**) grows from the **centre outwards**', '#0F8A76']],
      box: ['tip', 'Nuclear division without cytokinesis = **syncytium**: liquid **endosperm of coconut**.'] },

    { h: 'Significance of Mitosis', k: 'Why cells divide equally',
      fig: { cards: [['🧬', 'Same genes', 'daughter cells get the **same chromosome number**'], ['🌱', 'Growth', 'more cells in multicellular bodies; **meristems** in plants'],
                     ['🩹', 'Repair', 'replaces cells of the **gut lining**, skin and **blood**'], ['⚖️', 'Balance', 'keeps the nucleus-to-cytoplasm ratio']] } },

    { h: 'Meiosis', k: 'Reductional division',
      fig: { stats: [['2', 'nuclear divisions'], ['1', 'round of DNA replication'], ['4', 'haploid daughter cells']] },
      pts: ['Happens during **gamete formation** in sexually reproducing organisms',
            'Meiosis I **halves** the chromosome number; meiosis II is like mitosis'] },

    { h: 'Prophase I', k: 'Five sub-stages',
      fig: { flow: [['Leptotene', 'chromosomes become visible'], ['Zygotene', '**synapsis**; **synaptonemal complex**; bivalent (tetrad)'], ['Pachytene', '**crossing over** by **recombinase**; recombination nodules'],
                    ['Diplotene', 'complex dissolves; **chiasmata** seen; can last **months or years** in oocytes'], ['Diakinesis', '**terminalisation** of chiasmata; nuclear envelope breaks']], v: 1 } },

    { h: 'Rest of Meiosis', k: 'Meiosis I and II',
      rows: [['Metaphase I', '**bivalents** line up on the plate', '#5B2EE0'],
             ['Anaphase I', '**homologous chromosomes** separate; sister chromatids stay together', '#C2185B'],
             ['Interkinesis', 'short gap; **no DNA replication**', '#D2691E'],
             ['Anaphase II', '**centromeres split**; sister chromatids separate', '#0F8A76']],
      box: ['trap', 'Meiosis keeps the **chromosome number constant** from generation to generation and creates **variation**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['DNA replicates in', 'S phase'], ['Inactive stage', 'G0 (quiescent)'], ['Best stage for chromosome study', 'Metaphase'],
              ['Centromeres split', 'Anaphase (mitosis), anaphase II'], ['Plant cytokinesis', 'Cell plate, centre outwards'], ['Synapsis', 'Zygotene'],
              ['Crossing over', 'Pachytene'], ['Chiasmata seen', 'Diplotene'], ['Terminalisation', 'Diakinesis']] }
  ]
};
