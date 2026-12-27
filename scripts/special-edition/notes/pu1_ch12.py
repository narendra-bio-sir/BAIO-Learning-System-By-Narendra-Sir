# I PUC Ch 12 Respiration in Plants: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [164, 165]
MOVE = {'k2017-12': 156, 'k2015-38': 160, 'n2016b-75': 160, 'k2015-58': 161, 'k2019-35': 163}
SEC = {153: 'Introduction', 154: '12.1 Do plants breathe?', 155: '12.1 Plants and O₂ · 12.2 Glycolysis', 156: '12.2 Glycolysis (Figure 12.1)', 157: '12.2 Glycolysis · 12.3 Fermentation (Figure 12.2)',
       158: '12.3 Fermentation · 12.4 Aerobic respiration · 12.4.1 TCA cycle', 159: '12.4.1 Citric acid cycle (Figure 12.3)', 160: '12.4.2 Electron transport system and oxidative phosphorylation (Figure 12.4)',
       161: '12.4.2 ATP synthase (Figure 12.5) · 12.5 Respiratory balance sheet', 162: '12.5 Balance sheet · 12.6 Amphibolic pathway', 163: '12.6 Amphibolic pathway (Figure 12.6) · 12.7 Respiratory quotient',
       164: 'Summary', 165: 'Exercises'}
NOTES = {
 153: [{'h': 'Why respire?', 'c': 't', 'b': ['All living things need energy for absorption, transport, movement, reproduction, even breathing', 'Energy comes from oxidation of food (macromolecules)']},
       {'h': 'Who makes food?', 'c': 'p', 'b': ['Only green plants and cyanobacteria (photosynthesis)', 'Others depend on them directly or indirectly']}],
 154: [{'h': 'Cellular respiration', 'c': 't', 'b': ['Breakdown of food in the cell to release energy, trapped as <b>ATP</b>', 'C–C bonds oxidised: <b>respiration</b>', 'Compounds oxidised = <b>respiratory substrates</b> (usually carbohydrates; also fats, proteins, organic acids)'], 'tip': 'ATP = energy currency of the cell'},
       {'h': 'Do plants breathe?', 'c': 'p', 'b': ['Yes: take in O₂, give out CO₂ through stomata and lenticels', 'No specialised respiratory organs']}],
 155: [{'h': 'Why plants manage without lungs', 'c': 'p', 'ck': ['Each part takes care of its own gas exchange', 'Low gas-exchange demand (except during photosynthesis)', 'Short diffusion distances; most cells near the surface']},
       {'h': 'Overall equation', 'c': 't', 'b': ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy'], 'tip': 'Earliest cells had no O₂ → anaerobic; all organisms keep glycolysis'},
       {'h': 'Glycolysis', 'c': 'o', 'b': ['Greek: <i>glycos</i> = sugar, <i>lysis</i> = splitting', '<b>EMP pathway</b>: Embden, Meyerhof, Parnas', 'Glucose → 2 pyruvic acid in the <b>cytoplasm</b>', 'Only process in anaerobic organisms']}],
 156: [{'h': 'Steps (Fig 12.1)', 'c': 't', 'ck': ['Glucose → glucose-6-phosphate (hexokinase; <b>1 ATP used</b>)', 'Fructose-6-phosphate → fructose 1,6-bisphosphate (<b>1 ATP used</b>)', 'Split into DHAP + PGAL (3-C)', 'PGAL → BPGA: <b>NADH + H⁺</b> formed', 'BPGA → PGA: <b>ATP</b> formed', 'PEP → pyruvic acid: <b>ATP</b> formed']},
       {'h': 'Net gain per glucose', 'c': 'p', 'b': ['<b>2 ATP</b> used, 4 ATP made → net 2 ATP', '2 NADH + H⁺', '2 pyruvic acid']}],
 157: [{'h': 'Fate of pyruvic acid (Fig 12.2)', 'c': 't', 'tb': [['Lactic acid fermentation', 'muscles in anaerobic conditions; NADH reoxidised'], ['Alcoholic fermentation', 'yeast → ethanol + CO₂'], ['Aerobic respiration', 'O₂ present → CO₂ + H₂O']]},
       {'h': 'Fermentation', 'c': 'p', 'b': ['Pyruvic acid → CO₂ + ethanol', 'Enzymes: <b>pyruvic acid decarboxylase</b> and <b>alcohol dehydrogenase</b>'], 'tip': 'In muscles, lactate dehydrogenase reduces pyruvic acid to lactic acid'}],
 158: [{'h': 'Fermentation drawbacks', 'c': 't', 'b': ['Less than <b>7%</b> of glucose energy released', 'Not all of it trapped as ATP', 'Products hazardous: yeasts die at ~13% alcohol']},
       {'h': 'Aerobic respiration', 'c': 'p', 'b': ['Complete oxidation in <b>mitochondria</b>', 'Krebs cycle in the matrix; ETS on inner membrane']},
       {'h': 'Link reaction', 'c': 'o', 'b': ['Pyruvic acid + CoA + NAD⁺ → <b>acetyl CoA</b> + CO₂ + NADH + H⁺', 'Enzyme: <b>pyruvic dehydrogenase</b>; needs Mg²⁺', 'Oxidative decarboxylation']}],
 159: [{'h': 'TCA / Krebs cycle (Fig 12.3)', 'c': 't', 'b': ['Hans Krebs', 'Acetyl CoA + OAA + water → <b>citric acid</b> (citrate synthase)', 'Citrate → isocitrate → 2 decarboxylations → α-ketoglutaric acid → succinyl CoA', 'Succinyl CoA → succinic acid: <b>GTP</b> (substrate-level phosphorylation)', 'Malic acid → OAA: cycle continues']},
       {'h': 'Per pyruvic acid', 'c': 'p', 'b': ['<b>3 NADH</b>, <b>1 FADH₂</b>, 1 GTP/ATP', 'Plus link reaction: 1 NADH']}],
 160: [{'h': 'ETS (Fig 12.4)', 'c': 't', 'tb': [['Complex I', 'NADH dehydrogenase'], ['Complex II', 'FADH₂ (succinate dehydrogenase)'], ['Ubiquinone', 'mobile carrier'], ['Complex III', 'cytochrome bc₁'], ['Cytochrome c', 'mobile; complex III → IV'], ['Complex IV', 'cytochrome c oxidase (cytochromes a, a₃, Cu)'], ['Complex V', 'ATP synthase']]},
       {'h': 'Oxidative phosphorylation', 'c': 'p', 'b': ['Energy of oxidation–reduction used to make ATP', '<b>Oxygen</b>: final hydrogen acceptor → water'], 'tip': '1 NADH → <b>3 ATP</b>; 1 FADH₂ → <b>2 ATP</b>'}],
 161: [{'h': 'ATP synthase (Fig 12.5)', 'c': 't', 'tb': [['F₁', 'headpiece; peripheral; makes ATP'], ['F₀', 'in membrane; proton channel']], 'tip': 'Each ATP: 2 H⁺ pass from intermembrane space to matrix'},
       {'h': 'Balance sheet assumptions', 'c': 'p', 'ck': ['Sequential, orderly pathway', 'NADH from glycolysis enters mitochondria', 'No intermediates used elsewhere', 'Only glucose is respired']}],
 162: [{'h': 'Net gain', 'c': 't', 'b': ['<b>38 ATP</b> per glucose in aerobic respiration (theoretical)']},
       {'h': 'Fermentation vs aerobic', 'c': 'p', 'tb': [['Fermentation', 'partial breakdown; net 2 ATP; NADH reoxidised slowly'], ['Aerobic', 'complete; up to 38 ATP; NADH reoxidised vigorously']]},
       {'h': 'Amphibolic pathway', 'c': 'o', 'b': ['Fats → glycerol (→ PGAL) + fatty acids (→ acetyl CoA)', 'Proteins → amino acids → pyruvic acid / acetyl CoA / Krebs intermediates', 'Same intermediates used for synthesis → <b>both catabolism and anabolism</b>']}],
 163: [{'h': 'Figure 12.6: draw', 'c': 't', 'b': ['Interrelation of carbohydrates, fats, proteins with respiration', '<b>Acetyl CoA</b>: common link for all three']},
       {'h': 'Respiratory quotient', 'c': 'p', 'b': ['RQ = volume of CO₂ evolved / volume of O₂ consumed'], 'tb': [['Carbohydrates', '<b>1.0</b>'], ['Fats (tripalmitin)', '102 CO₂ / 145 O₂ = <b>0.7</b>'], ['Proteins', '~<b>0.9</b>']], 'tip': 'Anaerobic respiration: RQ is infinite (no O₂ used)'}],
 164: [{'h': 'Summary', 'c': 't', 'tb': [['Glycolysis', 'cytoplasm; net 2 ATP, 2 NADH'], ['Krebs cycle', 'matrix'], ['ETS', 'inner mitochondrial membrane'], ['Fermentation', 'anaerobic; incomplete']]}],
 165: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Aerobic vs anaerobic respiration', 'Why respiratory pathway is amphibolic', 'RQ of fats']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2019-b146': 163, 'n2017-b151': 159})
