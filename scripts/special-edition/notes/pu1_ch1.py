# I PUC Ch 1 The Living World: Special Edition notes, keyed by NCERT page number.
SKIP = [1, 2]
NOPYQ = [9]
MOVE = {}
SEC = {3: 'Introduction · 1.1 Diversity in the living world', 4: '1.1 Nomenclature · Binomial nomenclature', 5: '1.1 Rules of naming · Classification and taxonomy',
       6: '1.2 Taxonomic categories · 1.2.1 Species', 7: '1.2.2 Genus to 1.2.6 Phylum', 8: '1.2.7 Kingdom (Figure 1.1, Table 1.1)', 9: 'Summary · Exercises'}
NOTES = {
 3: [{'h': 'Biodiversity', 'c': 't', 'b': ['Number and types of organisms on earth', 'Known and described species: <b>1.7–1.8 million</b>'], 'tip': 'New organisms are still being found every year'},
     {'h': 'Why name and classify?', 'c': 'p', 'b': ['Millions of organisms: impossible to study one by one', 'Local names differ from place to place → confusion']}],
 4: [{'h': 'Key terms', 'c': 't', 'tb': [['Identification', 'correct description so it is recognised'], ['Nomenclature', 'giving a correct scientific name'], ['Binomial', 'two names: genus + specific epithet']]},
     {'h': 'Codes', 'c': 'p', 'tb': [['Plants', '<b>ICBN</b> (International Code for Botanical Nomenclature)'], ['Animals', '<b>ICZN</b> (International Code of Zoological Nomenclature)']]},
     {'h': 'Binomial system', 'c': 'o', 'b': ['Given by <b>Carolus Linnaeus</b>', 'Example: <i>Mangifera indica</i>: Mangifera = genus, indica = specific epithet']}],
 5: [{'h': 'Rules of naming', 'c': 't', 'ck': ['Names in <b>Latin</b>, written in <i>italics</i>', 'First word = genus, second = specific epithet', 'Handwritten: underline each word separately', 'Genus starts with a <b>capital</b> letter; epithet with a small letter', 'Author\'s name at the end, abbreviated: <i>Mangifera indica</i> Linn.']},
     {'h': 'Classification and taxonomy', 'c': 'p', 'b': ['Classification: grouping into convenient categories (taxa)', 'Taxonomy: characterisation, identification, classification and nomenclature', 'Basis: external and internal structure, cell structure, development, ecology']},
     {'h': 'Systematics', 'c': 'o', 'b': ['Word from Latin <i>systema</i> = systematic arrangement', 'Also studies <b>evolutionary relationships</b>']}],
 6: [{'h': 'Systematics', 'c': 't', 'b': ['Linnaeus: <i>Systema Naturae</i>', 'Scope: identification + nomenclature + classification']},
     {'h': 'Taxonomic category', 'c': 'p', 'b': ['Each step (rank) in the hierarchy = a category', 'All categories together = <b>taxonomic hierarchy</b>', 'Each category = a unit of classification = <b>taxon</b>'], 'tip': 'Example: insects = a taxon with jointed legs'},
     {'h': 'Species', 'c': 'o', 'b': ['Group of individuals with <b>fundamental similarities</b>', 'Lowest category'], 'tip': 'Panthera: <i>leo</i> (lion), <i>pardus</i> (leopard), <i>tigris</i> (tiger)'}],
 7: [{'h': 'Ascending categories', 'c': 't', 'tb': [['Genus', 'related species'], ['Family', 'related genera'], ['Order', 'related families'], ['Class', 'related orders'], ['Phylum / Division', 'related classes']]},
     {'h': 'Examples', 'c': 'p', 'tb': [['Genus', 'Panthera (lion, tiger, leopard); Felis (cat)'], ['Family', 'Felidae (cats); Canidae (dogs)'], ['Order', 'Carnivora (Felidae + Canidae)'], ['Class', 'Mammalia (Primata + Carnivora)']]},
     {'warn': 'Phylum for animals; <b>Division</b> for plants'}],
 8: [{'h': 'Kingdom', 'c': 't', 'b': ['Highest category', 'Animalia (animals), Plantae (plants)']},
     {'h': 'Table 1.1: draw it', 'c': 'p', 'tb': [['Man', 'Homo · Hominidae · Primata · Mammalia · Chordata'], ['Housefly', 'Musca · Muscidae · Diptera · Insecta · Arthropoda'], ['Mango', 'Mangifera · Anacardiaceae · Sapindales · Dicotyledonae · Angiospermae'], ['Wheat', 'Triticum · Poaceae · Poales · Monocotyledonae · Angiospermae']]},
     {'h': 'Going up the hierarchy', 'c': 'o', 'b': ['Common characters <b>decrease</b>', 'Number of organisms <b>increases</b>'], 'tip': 'Species → Genus → Family → Order → Class → Phylum → Kingdom'}],
 9: [{'h': 'Summary', 'c': 't', 'b': ['Nomenclature + classification = taxonomy', 'Binomial name: genus + specific epithet', 'Seven obligate categories: kingdom to species']},
     {'h': 'Revise', 'c': 'b', 'ck': ['Rules of binomial nomenclature', 'Table 1.1 hierarchy of man, housefly, mango, wheat']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2017-b164': 7})
