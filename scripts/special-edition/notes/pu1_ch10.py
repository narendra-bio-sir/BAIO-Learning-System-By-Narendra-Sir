# I PUC Ch 10 Cell Cycle and Cell Division: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [129, 130]
MOVE = {'n2016b-78': 121}
SEC = {120: 'Introduction · 10.1 Cell cycle', 121: '10.1.1 Phases of cell cycle (Figure 10.1)', 122: '10.1.1 G0 · 10.2 M phase · 10.2.1 Prophase',
       123: '10.2.2 Metaphase · 10.2.3 Anaphase (Figure 10.2 a, b)', 124: '10.2.4 Telophase · 10.2.5 Cytokinesis (Figure 10.2 c–e)', 125: '10.3 Significance of mitosis · 10.4 Meiosis',
       126: '10.4 Meiosis I: Prophase I', 127: '10.4 Metaphase I to Anaphase II (Figure 10.3)', 128: '10.4 Telophase II (Figure 10.4) · 10.5 Significance of meiosis · Summary',
       129: 'Summary · Exercises', 130: 'Exercises'}
NOTES = {
 120: [{'h': 'Cell cycle', 'c': 't', 'b': ['Sequence of events by which a cell duplicates its genome, synthesises constituents and divides', 'DNA synthesis: only in one stage', 'Events are under genetic control']}],
 121: [{'h': 'Duration', 'c': 't', 'b': ['Human cells in culture: ~<b>24 hours</b>', 'Yeast: ~90 minutes'], 'tip': 'M phase lasts only ~1 hour; interphase > 95% of the cycle'},
       {'h': 'Phases (Fig 10.1)', 'c': 'p', 'tb': [['Interphase', 'preparation: G1 → S → G2'], ['M phase', 'karyokinesis + cytokinesis']]},
       {'h': 'Interphase', 'c': 'o', 'tb': [['G1', 'metabolically active, grows; no DNA replication'], ['S', '<b>DNA doubles</b> (2C → 4C); chromosome number same (2n)'], ['G2', 'proteins made for mitosis; growth continues']], 'tip': 'Animal cells: centriole duplicates in the cytoplasm during S phase'}],
 122: [{'h': 'Quiescent stage (G0)', 'c': 't', 'b': ['Cells exit G1 → metabolically active but do not divide', 'e.g. heart cells', 'Divide only when needed (injury, cell death)']},
       {'h': 'Where mitosis occurs', 'c': 'p', 'b': ['Animals: only diploid somatic cells', 'Plants: haploid and diploid cells'], 'tip': 'Mitosis = <b>equational division</b>: same chromosome number'},
       {'h': 'Prophase', 'c': 'o', 'ck': ['Chromatin condenses → chromosomes of 2 chromatids', 'Centrosomes move to opposite poles; asters + spindle fibres form', 'No Golgi, ER, nucleolus, nuclear envelope at the end']}],
 123: [{'h': 'Metaphase', 'c': 't', 'b': ['Nuclear envelope fully disintegrates', 'Best stage to study <b>morphology</b> of chromosomes', 'Spindle fibres attach to <b>kinetochores</b> (on centromeres)', 'Chromosomes line up at the <b>metaphase plate</b>']},
       {'h': 'Anaphase', 'c': 'p', 'b': ['Centromeres split; chromatids separate = daughter chromosomes', 'Move to opposite poles, centromere leading, arms trailing']},
       {'h': 'Figure 10.2: draw', 'c': 'o', 'b': ['Late prophase, metaphase, anaphase, telophase, cytokinesis']}],
 124: [{'h': 'Telophase', 'c': 't', 'ck': ['Chromosomes at poles; lose individuality', 'Nuclear envelope forms around each group', 'Nucleolus, Golgi, ER reappear']},
       {'h': 'Cytokinesis', 'c': 'p', 'tb': [['Animal cells', '<b>furrow</b> in plasma membrane deepens'], ['Plant cells', '<b>cell-plate</b> from centre outward → middle lamella']], 'tip': 'Karyokinesis without cytokinesis → <b>syncytium</b> (multinucleate): free-nuclear endosperm of coconut'}],
 125: [{'h': 'Significance of mitosis', 'c': 't', 'ck': ['Diploid daughter cells with identical genetic complement', 'Growth of multicellular organisms', 'Restores nucleo-cytoplasmic ratio', 'Cell repair (epidermis, gut lining, blood cells)', 'Apical and lateral cambium: continuous growth in plants']},
       {'h': 'Meiosis', 'c': 'p', 'b': ['Reduces chromosome number by half → haploid gametes', 'Fertilisation restores diploid number']},
       {'h': 'Key features', 'c': 'o', 'ck': ['Two cycles: <b>meiosis I</b> and <b>meiosis II</b>, one S phase only', 'Pairing of homologous chromosomes + recombination', '4 haploid cells at the end']}],
 126: [{'h': 'Prophase I: 5 stages', 'c': 't', 'tb': [['Leptotene', 'chromosomes become visible; compaction'], ['Zygotene', 'pairing = <b>synapsis</b>; <b>synaptonemal complex</b>; bivalent / tetrad'], ['Pachytene', '<b>crossing over</b> by <b>recombinase</b>; recombination nodules'], ['Diplotene', 'synaptonemal complex dissolves; <b>chiasmata</b> (X shapes)'], ['Diakinesis', 'chiasmata terminalise; nucleolus, envelope disappear; spindle forms']], 'tip': 'Diplotene can last months or years in oocytes of some vertebrates'},
       {'tip': 'Memory: <b>L Z P D D</b>'}],
 127: [{'h': 'Meiosis I', 'c': 't', 'tb': [['Metaphase I', 'bivalents on equatorial plate'], ['Anaphase I', '<b>homologous chromosomes</b> separate; sister chromatids stay together'], ['Telophase I', 'nuclei reform; cytokinesis → <b>dyad</b> of cells']]},
       {'h': 'Interkinesis', 'c': 'p', 'b': ['Short stage between two divisions', '<b>No DNA replication</b>']},
       {'h': 'Meiosis II (like mitosis)', 'c': 'o', 'tb': [['Prophase II', 'nuclear membrane disappears'], ['Metaphase II', 'chromosomes at equator'], ['Anaphase II', '<b>centromeres split</b>; chromatids separate']]}],
 128: [{'h': 'Telophase II', 'c': 't', 'b': ['Nuclear envelope forms; cytokinesis → <b>tetrad</b> of 4 haploid cells']},
       {'h': 'Significance of meiosis', 'c': 'p', 'ck': ['Conserves chromosome number across generations', 'Increases <b>genetic variability</b> → evolution']},
       {'h': 'Figures 10.3 and 10.4: draw', 'c': 'o', 'b': ['Stages of meiosis I and meiosis II']}],
 129: [{'h': 'Summary', 'c': 't', 'tb': [['Mitosis', 'equational; 2 diploid cells'], ['Meiosis', 'reductional; 4 haploid cells']]}],
 130: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Prophase I stages', 'Mitosis vs meiosis', 'Ploidy and DNA content (C) at each phase']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2017-b168': 123})
