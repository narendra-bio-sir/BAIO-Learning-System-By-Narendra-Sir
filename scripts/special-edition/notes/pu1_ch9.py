# I PUC Ch 9 Biomolecules: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [119]
MOVE = {'n2013-89': 112, 'n2016b-34': 112, 'k2019-31': 110, 'k2021-53': 110, 'k2016-40': 110, 'n2016b-76': 112, 'n2016a-39': 106}
SEC = {104: '9.1 How to analyse chemical composition?', 105: '9.1 Elements (Table 9.1) · Amino acids', 106: '9.1 Amino acids · Lipids · Nucleotides',
       107: '9.1 Figure 9.1: small molecular weight organic compounds', 108: '9.2 Primary and secondary metabolites · 9.3 Biomacromolecules',
       109: '9.3 Biomacromolecules (Table 9.4) · 9.4 Proteins', 110: '9.4 Proteins (Table 9.5) · 9.5 Polysaccharides', 111: '9.5 Polysaccharides · 9.6 Nucleic acids · 9.7 Structure of proteins',
       112: '9.7 Structure of proteins (Figure 9.3) · 9.8 Enzymes', 113: '9.8.1 Chemical reactions', 114: '9.8.2 How do enzymes bring about high rates?',
       115: '9.8.2 Activation energy (Figure 9.4) · 9.8.3 Nature of enzyme action', 116: '9.8.4 Factors affecting enzyme activity (Figure 9.5)',
       117: '9.8.4 Inhibitors · 9.8.5 Classification of enzymes', 118: '9.8.6 Co-factors · Summary', 119: 'Summary · Exercises'}
NOTES = {
 104: [{'h': 'Chemical analysis', 'c': 't', 'b': ['Grind tissue in <b>trichloroacetic acid</b> (Cl₃CCOOH)', 'Filtrate = acid-soluble; retentate = acid-insoluble'], 'tip': 'Thousands of organic compounds in the acid-soluble pool'}],
 105: [{'h': 'Wet weight and ash', 'c': 't', 'b': ['Weigh fresh tissue = <b>wet weight</b>; dry it = dry weight', 'Burn it → ash: inorganic elements']},
       {'h': 'Table 9.1', 'c': 'p', 'b': ['<b>Oxygen</b> highest in both earth\'s crust (46.6%) and human body (65%)', 'Carbon: 0.03% in crust vs 18.5% in body']},
       {'h': 'Amino acids', 'c': 'o', 'b': ['Amino group + acidic (carboxyl) group on the same α-carbon', 'So called <b>α-amino acids</b>; substituted methanes', 'R group varies → 20 types']}],
 106: [{'h': 'Amino acid R groups', 'c': 't', 'tb': [['Glycine', 'R = H'], ['Alanine', 'R = CH₃'], ['Serine', 'R = CH₂OH']], 'tip': 'Acidic (glutamic acid), basic (lysine), neutral (valine); aromatic: tyrosine, phenylalanine, tryptophan'},
       {'h': 'Zwitterion', 'c': 'p', 'b': ['Ionisable –NH₂ and –COOH → structure changes with pH']},
       {'h': 'Lipids', 'c': 'o', 'b': ['Water insoluble; fatty acid = carboxyl + R group (1–19 C)', 'Saturated (no double bond) / unsaturated', 'Glycerol = trihydroxy propane', '<b>Fat = glycerol + 3 fatty acids</b> (triglyceride)', 'Lecithin: phospholipid in membranes']},
       {'h': 'Nucleotides', 'c': 'b', 'tb': [['Nucleoside', 'base + sugar (adenosine, guanosine, thymidine, uridine, cytidine)'], ['Nucleotide', '+ phosphate (adenylic acid etc.)']]}],
 107: [{'h': 'Figure 9.1: learn the structures', 'c': 't', 'b': ['Sugars: glucose, ribose', 'Fatty acid, glycerol, triglyceride, lecithin', 'Bases: adenine, guanine, cytosine, uracil, thymine', 'Cholesterol (steroid)']}],
 108: [{'h': 'Metabolites', 'c': 't', 'tb': [['Primary', 'known functions: amino acids, sugars'], ['Secondary', 'pigments, alkaloids, terpenoids, essential oils, toxins, lectins, drugs, polymers']], 'tip': 'Table 9.3: carotenoids, morphine, codeine, vinblastine, curcumin, rubber, gums, cellulose'},
       {'h': 'Biomacromolecules', 'c': 'p', 'b': ['Acid-soluble: MW 18–~800 Da (micromolecules)', 'Acid-insoluble: MW > 10,000 Da (macromolecules)', 'Proteins, nucleic acids, polysaccharides, (lipids)']}],
 109: [{'h': 'Why lipids in insoluble fraction?', 'c': 't', 'b': ['MW below 800 Da, not polymers', 'Grinding breaks membranes into water-insoluble vesicles']},
       {'h': 'Table 9.4: composition', 'c': 'p', 'tb': [['Water', '70–90%'], ['Proteins', '10–15%'], ['Carbohydrates', '3%'], ['Lipids', '2%'], ['Nucleic acids', '5–7%'], ['Ions', '1%']]},
       {'h': 'Proteins', 'c': 'o', 'b': ['Polypeptides: linear chains of amino acids by <b>peptide bonds</b>', '<b>Heteropolymer</b> of 20 amino acids', 'Essential amino acids: from food; non-essential: made in the body']}],
 110: [{'h': 'Table 9.5: protein functions', 'c': 't', 'tb': [['Collagen', 'intercellular ground substance'], ['Trypsin', 'enzyme'], ['Insulin', 'hormone'], ['Antibody', 'fights infectious agents'], ['Receptor', 'sensory reception'], ['<b>GLUT-4</b>', 'glucose transport into cells']], 'tip': '<b>Collagen</b>: most abundant protein in animals; <b>RuBisCO</b>: in the whole biosphere'},
       {'h': 'Polysaccharides', 'c': 'p', 'b': ['Chains of monosaccharides by <b>glycosidic bonds</b>', 'Cellulose: homopolymer of glucose', 'Starch: energy store in plants; <b>glycogen</b> in animals', 'Inulin: polymer of fructose'], 'tip': 'Right end = reducing end; left end = non-reducing end (Fig 9.2 glycogen)'}],
 111: [{'h': 'More polysaccharides', 'c': 't', 'b': ['Starch: helical; holds I₂ → <b>blue</b>', 'Cellulose: no complex helices → no colour with I₂', 'Exoskeleton of arthropods: <b>chitin</b> (amino sugars)']},
       {'h': 'Nucleic acids', 'c': 'p', 'b': ['Polynucleotides: base + sugar + phosphate', 'Purines: adenine, guanine; pyrimidines: cytosine, uracil, thymine', 'Ribose → RNA; deoxyribose → DNA']},
       {'h': 'Primary structure', 'c': 'o', 'b': ['Sequence of amino acids', 'Left end = N-terminal; right end = C-terminal']}],
 112: [{'h': 'Levels of protein structure (Fig 9.3)', 'c': 't', 'tb': [['Primary', 'amino acid sequence'], ['Secondary', '<b>right-handed helix</b>; other regions folded'], ['Tertiary', 'long chain folded on itself like a woollen ball: 3-D view'], ['Quaternary', 'arrangement of subunits; <b>haemoglobin</b>: 2 α + 2 β']]},
       {'h': 'Enzymes', 'c': 'p', 'b': ['Almost all are proteins', 'Some nucleic acids act like enzymes = <b>ribozymes</b>', 'Tertiary structure: pockets = <b>active site</b>']}],
 113: [{'h': 'Enzymes vs inorganic catalysts', 'c': 't', 'b': ['Enzymes get damaged at high temperature (> 40 °C)', 'Thermophilic organisms: enzymes stable up to 80–90 °C']},
       {'h': 'Chemical reactions', 'c': 'p', 'tb': [['Physical change', 'shape changes, no bond broken (ice → water)'], ['Chemical reaction', 'bonds broken and new bonds formed']], 'tip': 'Rate doubles or halves for every <b>10 °C</b> change'}],
 114: [{'h': 'Speed-up example', 'c': 't', 'b': ['CO₂ + H₂O → H₂CO₃', 'Without enzyme: ~200 molecules/hour', 'With <b>carbonic anhydrase</b>: ~600,000 per second: about <b>10 million</b> times faster']},
       {'h': 'Metabolic pathway', 'c': 'p', 'b': ['Multistep reactions, each by a different enzyme', 'Glucose → pyruvic acid: 10 enzymatic steps', 'Skeletal muscle (anaerobic) → lactic acid; yeast (fermentation) → ethanol']},
       {'h': 'Substrate and product', 'c': 'o', 'b': ['Substrate binds the active site → <b>ES complex</b> (transient)', 'Transition state structure forms']}],
 115: [{'h': 'Activation energy (Fig 9.4)', 'c': 't', 'b': ['Energy needed to reach the transition state', 'Enzymes <b>lower</b> activation energy', 'Exothermic: product energy lower than substrate']},
       {'h': 'Catalytic cycle', 'c': 'p', 'ck': ['Substrate binds active site', 'Enzyme shape changes, fits tighter (induced fit)', 'Bonds of substrate broken', 'Products released, enzyme free again']}],
 116: [{'h': 'Factors (Fig 9.5)', 'c': 't', 'tb': [['Temperature', 'optimum; low = inactive (temporary); high = <b>denatured</b>'], ['pH', 'optimum pH; activity falls on either side'], ['Substrate', 'velocity rises to <b>Vmax</b>, then no further rise']], 'tip': 'Vmax: all enzyme molecules are saturated'},
       {'h': 'Inhibitors', 'c': 'p', 'b': ['Specific chemicals bind enzyme and shut off activity']}],
 117: [{'h': 'Competitive inhibition', 'c': 't', 'b': ['Inhibitor resembles substrate; competes for active site', '<b>Malonate</b> inhibits succinic dehydrogenase (resembles succinate)', 'Used to control bacterial pathogens'], 'tip': 'Adding more substrate can overcome competitive inhibition'},
       {'h': 'Six classes', 'c': 'p', 'tb': [['Oxidoreductases / dehydrogenases', 'oxidation-reduction'], ['Transferases', 'transfer of a group (not H)'], ['Hydrolases', 'hydrolysis of ester, ether, peptide, glycosidic bonds'], ['Lyases', 'remove groups, leave double bonds'], ['Isomerases', 'inter-conversion of isomers'], ['Ligases', 'link 2 compounds (C–O, C–S, C–N, P–O)']]}],
 118: [{'h': 'Co-factors', 'c': 't', 'b': ['Protein part = <b>apoenzyme</b>; non-protein = co-factor'], 'tb': [['Prosthetic group', 'tightly bound; <b>haem</b> in peroxidase, catalase'], ['Co-enzyme', 'transient; NAD, NADP (contain niacin)'], ['Metal ions', 'Zn²⁺ for carboxypeptidase']], 'tip': 'Removing the co-factor → catalytic activity lost'},
       {'h': 'Summary', 'c': 'p', 'b': ['Same chemicals in all organisms', 'Proteins, nucleic acids, polysaccharides: the only macromolecules', 'Lipids in membranes']}],
 119: [{'h': 'Revise', 'c': 'b', 'ck': ['4 levels of protein structure', 'Enzyme classes and co-factors', 'Effect of temperature, pH, substrate']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2020-b70': 108})
