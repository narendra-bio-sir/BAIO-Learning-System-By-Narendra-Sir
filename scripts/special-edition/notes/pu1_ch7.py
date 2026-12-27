# I PUC Ch 7 Structural Organisation in Animals: Special Edition notes, keyed by NCERT page number.
# NCERT 2026-27 keeps only "Organ and organ system" and the frog; PYQs on animal tissues, earthworm and cockroach sit on the first page with a note.
SKIP = []
NOPYQ = []
MOVE = {q: 79 for q in ['k2016-31', 'k2021-51', 'a2015-65', 'n2016a-49', 'n2016b-74', 'n2016b-73', 'a2014-41', 'n2016a-8', 'k2017-6', 'k2018-12', 'n2013-9', 'a2014-71']}
SEC = {79: 'Introduction · 7.1 Organ and organ system', 80: '7.2 Frogs · 7.2.1 Morphology (Figure 7.1)', 81: '7.2.1 Morphology · 7.2.2 Anatomy: digestive system (Figure 7.2)',
       82: '7.2.2 Respiration, circulation, excretion', 83: '7.2.2 Nervous system, sense organs, reproduction (Figures 7.3, 7.4)', 84: '7.2.2 Reproduction · Uses · Summary'}
NOTES = {
 79: [{'h': 'Levels of organisation', 'c': 't', 'b': ['Cells → <b>tissues</b> → organs → organ systems', 'Only four basic tissues in complex animals: epithelial, connective, muscular, neural']},
      {'warn': 'PYQs below on animal tissues, earthworm and cockroach are from topics no longer in NCERT 2026-27. Keep them for NEET/KCET revision.'}],
 80: [{'h': 'Organ systems', 'c': 't', 'b': ['Organs of one or more tissues; systems divide work', 'Evolutionary trend: increasing complexity']},
      {'h': 'Frog (<i>Rana tigrina</i>)', 'c': 'p', 'b': ['Class Amphibia: land and fresh water', '<b>Cold-blooded</b> (poikilotherm)', '<b>Aestivation</b> (summer) and <b>hibernation</b> (winter) sleep', 'Colour change for camouflage = <b>mimicry</b>']},
      {'h': 'External features (Fig 7.1)', 'c': 'o', 'b': ['Skin smooth, slippery (mucus); always moist', 'Absorbs water through skin, does not drink', 'Body: head + trunk; <b>no neck, no tail</b>', 'Eyes with nictitating membrane; <b>tympanum</b> for sound']}],
 81: [{'h': 'Limbs', 'c': 't', 'b': ['Forelimbs 4 digits; hind limbs 5 digits, larger, webbed', 'Male: vocal sacs and copulatory pad on first digit of forelimb']},
      {'h': 'Digestive system (Fig 7.2)', 'c': 'p', 'b': ['Short alimentary canal: <b>carnivore</b>', 'Mouth → buccal cavity → pharynx → oesophagus → stomach → intestine → rectum → <b>cloaca</b>', 'Liver secretes bile (stored in gall bladder); pancreas secretes pancreatic juice']}],
 82: [{'h': 'Digestion', 'c': 't', 'b': ['Bilobed tongue captures food', 'Digestion by HCl and gastric juice in stomach → <b>chyme</b>', 'Bile emulsifies fat; absorption by villi and microvilli']},
      {'h': 'Respiration', 'c': 'p', 'tb': [['In water', 'skin = <b>cutaneous respiration</b>'], ['On land', 'buccal cavity, skin, lungs (<b>pulmonary</b>)']], 'tip': 'During aestivation and hibernation: only through skin'},
      {'h': 'Circulation', 'c': 'o', 'b': ['Closed; <b>3-chambered heart</b>: 2 atria + 1 ventricle', 'Sinus venosus (right atrium); conus arteriosus (ventricle)', '<b>Hepatic portal</b> (liver) and <b>renal portal</b> (kidney) systems', 'RBCs nucleated; red pigment haemoglobin']},
      {'h': 'Excretion', 'c': 'b', 'b': ['Pair of kidneys, ureters, cloaca, urinary bladder', 'In males ureters = urinogenital ducts']}],
 83: [{'h': 'Excretion', 'c': 't', 'b': ['Frog excretes <b>urea</b> → <b>ureotelic</b>']},
      {'h': 'Control and coordination', 'c': 'p', 'b': ['Neural + endocrine', 'Glands: pituitary, thyroid, parathyroid, thymus, pineal, pancreatic islets, adrenals, gonads', 'Brain in cranium: fore-, mid-, hind-brain', '<b>10 pairs</b> of cranial nerves']},
      {'h': 'Sense organs', 'c': 'o', 'tb': [['Touch', 'sensory papillae'], ['Taste', 'taste buds'], ['Smell', 'nasal epithelium'], ['Vision', 'simple eyes'], ['Hearing', 'tympanum with internal ears']]},
      {'h': 'Male reproductive system (Fig 7.3)', 'c': 'b', 'b': ['Pair of yellowish ovoid testes, attached to kidneys by mesorchium', '10–12 vasa efferentia → Bidder\'s canal → urinogenital duct → cloaca']}],
 84: [{'h': 'Female reproductive system (Fig 7.4)', 'c': 't', 'b': ['Pair of ovaries, no functional link with kidneys', 'Oviducts open separately into cloaca', '2500–3000 ova at a time', '<b>External</b> fertilisation in water; tadpole → metamorphosis']},
      {'h': 'Uses', 'c': 'p', 'b': ['Eat insects, protect crops', 'Keep ecological balance (food chain link)', 'Muscular legs eaten in some countries']},
      {'h': 'Summary', 'c': 'o', 'b': ['Frog: amphibian, ureotelic, 3-chambered heart, external fertilisation']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2019-b104': 79, 'n2020-b39': 79, 'n2020-b57': 79, 'n2019o-b162': 79, 'a2015r-b137': 79})
