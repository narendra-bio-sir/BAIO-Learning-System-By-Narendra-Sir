# II PUC Ch 8 Microbes in Human Welfare: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [158, 159, 160]
MOVE = {'a2015-86': 154, 'k2017-47': 154, 'k2016-22': 151}
SEC = {149: 'Introduction: microbes everywhere', 150: 'Figures 8.1–8.3: bacteria, viruses, fungi', 151: '8.1 Microbes in household products · 8.2 Industrial products',
       152: '8.2.1 Fermented beverages · 8.2.2 Antibiotics', 153: '8.2.3 Chemicals, enzymes, bioactive molecules · 8.3 Sewage treatment', 154: '8.3 Primary and secondary treatment',
       155: '8.3 Action plans · 8.4 Microbes in production of biogas', 156: '8.4 Biogas plant · 8.5 Microbes as biocontrol agents', 157: '8.5 Biocontrol · 8.6 Microbes as biofertilisers',
       158: '8.6 Biofertilisers · Summary', 159: 'Summary · Exercises', 160: 'Exercises'}
NOTES = {
 149: [{'h': 'Microbes', 'c': 't', 'b': ['Bacteria, fungi, protozoa, microscopic algae, viruses, viroids, prions', 'Found in hot springs, deep soil, snow, acidic places']},
       {'tip': 'Bacteria & fungi grow as colonies on nutrient media'}],
 150: [{'h': 'Look at the figures', 'c': 'b', 'b': ['Fig 8.1: rod & spherical bacteria', 'Fig 8.2: viruses (bacteriophage, TMV, adenovirus)', 'Fig 8.3: fungal colonies']}],
 151: [{'h': 'Household products', 'c': 't', 'tb': [['Curd', '<b>Lactobacillus</b> (LAB): ↑ vitamin B₁₂; checks harmful microbes'], ['Dough (dosa, idli)', 'bacteria → CO₂ (puffed up)'], ['Bread', 'baker\'s yeast <b>Saccharomyces cerevisiae</b>'], ['Toddy', 'palm sap fermented'], ['Swiss cheese', '<b>Propionibacterium sharmanii</b>: big holes'], ['Roquefort cheese', 'fungi for flavour']]},
       {'h': 'Fermentors', 'c': 'p', 'b': ['Large vessels for industrial growth of microbes']}],
 152: [{'h': 'Beverages', 'c': 't', 'b': ['<b>Brewer\'s yeast (S. cerevisiae)</b> ferments malted cereals & fruit juice → ethanol'], 'tb': [['Without distillation', 'wine, beer'], ['With distillation', 'whisky, brandy, rum']]},
       {'h': 'Antibiotics', 'c': 'p', 'b': ['Penicillin: first, by <b>Alexander Fleming</b>', 'Mould <b>Penicillium notatum</b> stopped Staphylococci'], 'tip': 'Chain & Florey: full potential; Nobel 1945'}],
 153: [{'h': 'Bioactive products', 'c': 't', 'tb': [['Citric acid', 'Aspergillus niger'], ['Acetic acid', 'Acetobacter aceti'], ['Butyric acid', 'Clostridium butylicum'], ['Lactic acid', 'Lactobacillus'], ['Lipases', 'detergents (oil stains)'], ['Pectinases, proteases', 'clear bottled juices'], ['Streptokinase', '<b>Streptococcus</b>: clot buster'], ['Cyclosporin A', '<b>Trichoderma polysporum</b>: immunosuppressant'], ['Statins', '<b>Monascus purpureus</b>: lower cholesterol']]},
       {'h': 'Sewage', 'c': 'p', 'b': ['Municipal waste-water with organic matter & microbes', 'Treated in STPs']}],
 154: [{'h': 'Primary treatment', 'c': 't', 'b': ['<b>Physical</b>: filtration + sedimentation', 'Settled solids = primary sludge; liquid = effluent']},
       {'h': 'Secondary (biological)', 'c': 'p', 'b': ['Aeration tanks: aerobic microbes form <b>flocs</b>', 'BOD falls a lot', 'Part of <b>activated sludge</b> → back to aeration tank'], 'tip': 'Rest of sludge → anaerobic digesters → biogas (CH₄, H₂S, CO₂)'},
       {'h': 'BOD', 'c': 'o', 'b': ['O₂ used by bacteria to oxidise organic matter in 1 L water', '<b>High BOD = more polluted</b>']}],
 155: [{'h': 'Action plans', 'c': 't', 'b': ['Ministry of Environment & Forests: <b>Ganga Action Plan</b>, <b>Yamuna Action Plan</b>']},
       {'h': 'Biogas', 'c': 'p', 'b': ['Mostly <b>methane</b> + CO₂, H₂', '<b>Methanogens</b>: e.g. <b>Methanobacterium</b>'], 'tip': 'Found in cattle rumen: help digest cellulose; dung (gobar) is rich in them'}],
 156: [{'h': 'Biogas plant', 'c': 't', 'b': ['Concrete tank 10–15 feet deep', 'Floating cover rises as gas forms', 'Spent slurry = fertiliser'], 'tip': 'Developed by <b>IARI</b> and KVIC'},
       {'h': 'Biocontrol', 'c': 'p', 'b': ['Biological methods for pests & diseases', 'Organic farming: pests kept at a manageable level']},
       {'h': 'Examples', 'c': 'o', 'tb': [['Ladybird', 'aphids'], ['Dragonflies', 'mosquitoes'], ['<b>Bacillus thuringiensis</b> (Bt)', 'butterfly caterpillars']]}],
 157: [{'h': 'More biocontrol agents', 'c': 't', 'tb': [['Trichoderma', 'fungus: root ecosystem, plant pathogens'], ['Baculoviruses (<b>Nucleopolyhedrovirus</b>)', 'insects & arthropods; species-specific']], 'tip': 'Ideal for IPM (integrated pest management); no harm to non-targets'},
       {'h': 'Bt-cotton', 'c': 'p', 'b': ['Bt toxin genes put in plants → pest resistant']},
       {'h': 'Biofertilisers', 'c': 'o', 'b': ['Organisms that enrich soil nutrients', 'Bacteria, fungi, cyanobacteria']}],
 158: [{'h': 'Biofertilisers', 'c': 't', 'tb': [['Rhizobium', 'root nodules of legumes: fix N₂'], ['Azotobacter, Azospirillum', 'free-living N₂ fixers'], ['Mycorrhiza (Glomus)', 'absorbs phosphorus; resists root pathogens, salinity, drought'], ['Cyanobacteria (Anabaena, Nostoc, Oscillatoria)', 'fix N₂ in paddy fields']]}],
 159: [{'h': 'Microbe → product', 'c': 't', 'tb': [['Lactobacillus', 'curd'], ['S. cerevisiae', 'bread, beverages'], ['Penicillium notatum', 'penicillin'], ['Aspergillus niger', 'citric acid'], ['Streptococcus', 'streptokinase'], ['Trichoderma polysporum', 'cyclosporin A'], ['Monascus purpureus', 'statins'], ['Methanobacterium', 'biogas']]}],
 160: [{'h': 'Board favourites', 'c': 'p', 'b': ['3M: Primary vs secondary sewage treatment', '3M: Biogas production', '2M: Biocontrol agents', '2M: Biofertilisers']}],
}
