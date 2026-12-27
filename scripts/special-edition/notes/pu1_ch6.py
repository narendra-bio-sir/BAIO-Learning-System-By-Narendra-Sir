# I PUC Ch 6 Anatomy of Flowering Plants: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [78]
MOVE = {'n2013-50': 73, 'a2014-39': 73, 'k2016-9': 74, 'a2014-76': 74}
SEC = {71: 'Introduction · 6.1 The tissue system · 6.1.1 Epidermal tissue system', 72: '6.1.1 Stomata, hairs (Figure 6.1) · 6.1.2 Ground tissue system',
       73: '6.1.3 Vascular tissue system (Figure 6.2) · 6.2 Anatomy of dicot and monocot plants', 74: '6.2.1 Dicot root · 6.2.2 Monocot root · 6.2.3 Dicot stem',
       75: '6.2.3 Dicot stem (Figure 6.4)', 76: '6.2.4 Monocot stem · 6.2.5 Dorsiventral (dicot) leaf', 77: '6.2.6 Isobilateral (monocot) leaf · Summary', 78: 'Exercises'}
NOTES = {
 71: [{'h': 'Anatomy', 'c': 't', 'b': ['Study of internal structure of plants', 'Three tissue systems: epidermal, ground, vascular']},
      {'h': 'Epidermal tissue system', 'c': 'p', 'b': ['Outermost covering', 'Epidermal cells, stomata, hairs (trichomes, root hairs)']}],
 72: [{'h': 'Epidermis', 'c': 't', 'b': ['Usually single layer; parenchyma with large vacuole', 'Outside: waxy <b>cuticle</b> (absent in roots)']},
      {'h': 'Stomata (Fig 6.1)', 'c': 'p', 'b': ['Regulate <b>transpiration</b> and gas exchange', 'Two guard cells: bean-shaped (dicot), <b>dumb-bell</b> (grasses)', 'Guard cells have chloroplasts; outer walls thin, inner thick', 'Special cells around guard cells = <b>subsidiary cells</b>'], 'tip': 'Stomatal pore + guard cells + subsidiary cells = stomatal apparatus'},
      {'h': 'Hairs', 'c': 'o', 'tb': [['Root hairs', 'unicellular; absorb water and minerals'], ['Trichomes', 'on stem; multicellular; prevent water loss; may be secretory']]},
      {'h': 'Ground tissue', 'c': 'b', 'b': ['All except epidermis and vascular bundles', 'Parenchyma, collenchyma, sclerenchyma', 'In leaves: thin-walled chloroplast cells = <b>mesophyll</b>']}],
 73: [{'h': 'Vascular bundles (Fig 6.2)', 'c': 't', 'tb': [['Open', 'cambium present: <b>dicot stems</b>; forms secondary tissues'], ['Closed', 'no cambium: <b>monocots</b>'], ['Radial', 'xylem and phloem on different radii: <b>roots</b>'], ['Conjoint', 'xylem and phloem on same radius: stems, leaves']], 'tip': 'Conjoint bundles: phloem usually on the outer side of xylem'},
      {'h': 'Dicot root (Fig 6.3 a)', 'c': 'p', 'b': ['Sunflower root', 'Outermost <b>epiblema</b> with unicellular root hairs', '<b>Cortex</b>: thin-walled parenchyma with spaces']}],
 74: [{'h': 'Dicot root: inner layers', 'c': 't', 'b': ['<b>Endodermis</b>: barrel cells; <b>casparian strips</b> of suberin', '<b>Pericycle</b>: thick-walled; gives <b>lateral roots</b> and vascular cambium', '2–4 xylem and phloem patches', 'Parenchyma between xylem and phloem = <b>conjunctive tissue</b>'], 'tip': 'Pericycle + vascular bundles + pith = <b>stele</b>'},
      {'h': 'Monocot root (Fig 6.3 b)', 'c': 'p', 'b': ['More than six xylem bundles (<b>polyarch</b>)', 'Large, well-developed pith', 'No secondary growth']},
      {'h': 'Dicot stem begins', 'c': 'o', 'b': ['Epidermis with cuticle; may have trichomes and stomata']}],
 75: [{'h': 'Dicot stem (Fig 6.4 a)', 'c': 't', 'tb': [['Hypodermis', 'collenchyma: mechanical strength to young stem'], ['Cortical layers', 'parenchyma with spaces'], ['Endodermis', 'innermost cortex; rich in starch = <b>starch sheath</b>'], ['Pericycle', 'semi-lunar sclerenchyma patches']]},
      {'h': 'Draw and compare', 'c': 'p', 'b': ['T.S. dicot stem vs monocot stem']}],
 76: [{'h': 'Dicot stem: centre', 'c': 't', 'b': ['Vascular bundles in a <b>ring</b>', 'Conjoint, open, endarch protoxylem', 'Large <b>pith</b>; medullary rays between bundles']},
      {'h': 'Monocot stem (Fig 6.4 b)', 'c': 'p', 'b': ['Sclerenchymatous hypodermis', '<b>Scattered</b> vascular bundles, each with sclerenchymatous bundle sheath', 'Conjoint, closed; peripheral bundles smaller', '<b>Water-containing cavities</b> in bundles; no phloem parenchyma']},
      {'h': 'Dorsiventral (dicot) leaf (Fig 6.5 a)', 'c': 'o', 'b': ['Epidermis on both sides; adaxial (upper) and abaxial (lower)', 'More stomata on lower epidermis', 'Mesophyll: <b>palisade</b> (adaxial, elongated) + <b>spongy</b> (abaxial, loose)']}],
 77: [{'h': 'Leaf vascular system', 'c': 't', 'b': ['Bundles in veins and midrib', 'Surrounded by thick-walled <b>bundle sheath cells</b>', 'Size of bundles depends on size of veins']},
      {'h': 'Isobilateral (monocot) leaf (Fig 6.5 b)', 'c': 'p', 'b': ['Stomata on both surfaces', 'Mesophyll not differentiated into palisade and spongy', 'Near-similar sized bundles (parallel venation)'], 'tip': '<b>Bulliform cells</b>: large, empty cells along veins in grasses; when flaccid, leaves roll inward to reduce water loss'},
      {'h': 'Summary', 'c': 'o', 'b': ['Three tissue systems: epidermal, ground, vascular', 'Dicots vs monocots: root, stem, leaf anatomy']}],
 78: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Differences: dicot vs monocot root, stem, leaf', 'Identify a section from given features', 'Casparian strips, bulliform cells, conjunctive tissue']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2019o-b106': 71})
