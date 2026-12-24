# II PUC Ch 10 Biotechnology and its Applications: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [186, 187]
MOVE = {'n2016a-25': 180, 'k2021-35': 180, 'n2013-37': 182, 'k2017-52': 184}
SEC = {177: 'Introduction · 10.1 Biotechnological applications in agriculture', 178: '10.1 Green Revolution · Tissue culture', 179: '10.1 Somatic hybrids · GM plants · Bt cotton',
       180: '10.1 Bt toxin · Pest-resistant plants (RNAi)', 181: '10.2 Applications in medicine · 10.2.1 Genetically engineered insulin', 182: '10.2.1 Insulin · 10.2.2 Gene therapy · 10.2.3 Molecular diagnosis',
       183: '10.2.3 Molecular diagnosis · 10.3 Transgenic animals', 184: '10.3 Uses of transgenic animals · 10.4 Ethical issues', 185: '10.4 Patents · Biopiracy', 186: 'Summary · Exercises', 187: 'Exercises'}
NOTES = {
 177: [{'h': 'Biotech areas', 'c': 't', 'b': ['Therapeutics, diagnostics, GM crops, processed food, bioremediation, waste treatment, energy']},
       {'h': 'Three critical areas', 'c': 'p', 'ck': ['Best catalyst (organism / enzyme)', 'Optimum conditions', 'Downstream processing']},
       {'h': '3 ways to more food', 'c': 'o', 'b': ['Agro-chemical based', 'Organic', '<b>GM crop</b> based']}],
 178: [{'h': 'Green Revolution', 'c': 't', 'b': ['Tripled food supply; still not enough', 'Agrochemicals too costly & harmful']},
       {'h': 'Tissue culture', 'c': 'p', 'b': ['<b>Explant</b>: any part of a plant', '<b>Totipotency</b>: any cell → whole plant', '<b>Micro-propagation</b>: thousands of plants quickly'], 'tip': 'Clones = <b>somaclones</b>; tomato, banana, apple'},
       {'h': 'Virus-free plants', 'c': 'o', 'b': ['<b>Meristem</b> (apical/axillary) is virus-free', 'Banana, sugarcane, potato']}],
 179: [{'h': 'Somatic hybridisation', 'c': 't', 'b': ['Protoplasts (walls digested) of 2 varieties fused', 'Tomato + potato → <b>pomato</b>']},
       {'h': 'GMO advantages', 'c': 'p', 'ck': ['Tolerant to cold, drought, salt, heat', 'Less use of chemical pesticides', 'Less post-harvest loss', 'Better mineral use', '↑ nutrition: <b>Golden rice</b> (vitamin A)']},
       {'h': 'Bt cotton', 'c': 'o', 'b': ['<b>Bacillus thuringiensis</b> makes insecticidal protein']}],
 180: [{'h': 'Bt toxin', 'c': 't', 'b': ['Inactive <b>protoxin</b> in bacteria', 'Alkaline gut pH of insect → active toxin', 'Binds midgut cells → pores → insect dies'], 'tip': 'Bacteria are not killed by their own toxin'},
       {'h': 'cry genes', 'c': 'p', 'tb': [['cryIAc, cryIIAb', 'cotton bollworms'], ['cryIAb', 'corn borer']]},
       {'h': 'RNA interference (RNAi)', 'c': 'o', 'b': ['Nematode <b>Meloidogyne incognita</b> attacks tobacco roots', 'dsRNA silences parasite mRNA', 'Transfer via <b>Agrobacterium</b>'], 'tip': 'Sense + anti-sense RNA → dsRNA'}],
 181: [{'h': 'Medicine', 'c': 't', 'b': ['~30 recombinant drugs approved worldwide; 12 in India']},
       {'h': 'Insulin', 'c': 'p', 'b': ['Earlier from slaughtered cattle & pigs → allergies', 'Insulin = 2 chains <b>A and B</b> joined by disulphide bridges']}],
 182: [{'h': 'Making insulin', 'c': 't', 'b': ['Pro-insulin has extra <b>C peptide</b> (removed)', '<b>Eli Lilly</b> (1983): A & B chains made separately in E. coli, then joined'], 'tip': 'Product name: Humulin'},
       {'h': 'Gene therapy', 'c': 'p', 'b': ['Correct a gene defect in a child or embryo', 'First: <b>1990</b>, 4-year-old girl with <b>ADA deficiency</b>'], 'tb': [['Periodic', 'lymphocytes + functional ADA cDNA (retroviral vector)'], ['Permanent', 'ADA gene into early-embryo bone marrow cells']]},
       {'h': 'Molecular diagnosis', 'c': 'o', 'b': ['Early detection: PCR, ELISA, rDNA']}],
 183: [{'h': 'Diagnostic tools', 'c': 't', 'tb': [['PCR', 'tiny amounts: HIV in suspected AIDS; gene mutations in cancer'], ['Probe + autoradiography', 'radioactive ssDNA/RNA finds mutated gene'], ['ELISA', 'antigen–antibody reaction']]},
       {'h': 'Transgenic animals', 'c': 'p', 'b': ['Have foreign gene; >95% are <b>mice</b>', 'Also rats, rabbits, pigs, sheep, cows, fish']},
       {'h': 'Uses', 'c': 'o', 'ck': ['Normal physiology & development', 'Study of disease (models for cancer, Alzheimer\'s)']}],
 184: [{'h': 'More uses', 'c': 't', 'ck': ['Biological products: α-1-antitrypsin (emphysema)', 'Vaccine safety (polio tested on mice)', 'Chemical safety (toxicity) testing']},
       {'h': 'Rosie (1997)', 'c': 'p', 'b': ['First transgenic cow', 'Milk with human <b>α-lactalbumin</b>: 2.4 g/L, better for babies']},
       {'h': 'GEAC', 'c': 'o', 'b': ['Genetic Engineering Approval Committee', 'Decides validity & safety of GM research and release']}],
 185: [{'h': 'Patents & biopiracy', 'c': 't', 'b': ['US company got patent on <b>Basmati rice</b> (1997)', '27 varieties of Basmati in India'], 'tip': 'Also turmeric, neem attempts'},
       {'h': 'Biopiracy', 'c': 'p', 'b': ['Use of bio-resources by companies without authorisation or compensation']},
       {'h': 'Indian Patents Bill', 'c': 'o', 'b': ['Second amendment: covers patent terms, emergency provisions, R&D']}],
 186: [{'h': 'Key examples', 'c': 't', 'tb': [['Bt cotton', 'cry genes'], ['RNAi tobacco', 'Meloidogyne'], ['Humulin', 'Eli Lilly 1983'], ['ADA gene therapy', '1990'], ['Rosie', '1997'], ['Golden rice', 'vitamin A']]}],
 187: [{'h': 'Board favourites', 'c': 'p', 'b': ['5M: Bt cotton mechanism', '3M: RNAi', '3M: Genetically engineered insulin', '3M: Gene therapy for ADA', '2M: Biopiracy, GEAC']}],
}
