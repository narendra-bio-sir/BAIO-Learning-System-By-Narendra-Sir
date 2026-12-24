# II PUC Ch 11 Organisms and Populations: Special Edition notes, keyed by NCERT page number.
SKIP = [188, 189, 190]   # unit opener pages
NOPYQ = [203, 204]
MOVE = {'k2020-51': 192, 'n2013-29': 192, 'k2016-38': 191, 'n2016a-9': 195, 'k2018-53': 195, 'k2020-50': 195,
        # PYQs from the old 'Organism and its environment' section (no longer in NCERT) go on the first page
        'a2015-13': 191, 'k2017-53': 191, 'k2019-18': 191, 'k2020-49': 191, 'k2021-39': 191, 'k2017-54': 191, 'a2014-31': 191, 'k2021-40': 191}
SEC = {191: 'Introduction · 11.1 Populations · 11.1.1 Population attributes', 192: '11.1.1 Age pyramids · 11.1.2 Population growth', 193: '11.1.2 Natality, mortality, migration',
       194: '11.1.2 Growth models: exponential growth', 195: '11.1.2 Logistic growth', 196: '11.1.3 Life history variation · 11.1.4 Population interactions',
       197: '11.1.4 Table 11.1 · Predation', 198: '11.1.4 Predation · Competition', 199: '11.1.4 Competition · Competitive exclusion', 200: '11.1.4 Parasitism',
       201: '11.1.4 Brood parasitism · Commensalism · Mutualism', 202: '11.1.4 Mutualism: plant–animal', 203: 'Summary', 204: 'Exercises'}
NOTES = {
 191: [{'h': 'Ecology', 'c': 't', 'b': ['Levels: organisms → <b>populations</b> → communities → biomes']},
       {'h': 'Population', 'c': 'p', 'b': ['Same species, same area, interbreeding', 'Attributes individuals do not have: <b>birth rate, death rate, sex ratio, age distribution</b>'], 'tip': 'Birth/death rate = per capita (e.g. 8 lotus out of 20 → 0.4)'},
       {'h': 'Old syllabus PYQs', 'c': 'o', 'b': ['Some PYQs listed here (desert plants, migration, body temperature, polar animals) come from "Organism and its environment", now removed from NCERT'], 'warn': 'Check your current board syllabus before studying them'}],
 192: [{'h': 'Age pyramids (Fig 11.1)', 'c': 't', 'tb': [['Triangle', '<b>expanding</b>'], ['Bell', '<b>stable</b>'], ['Urn', '<b>declining</b>']], 'tip': 'Pre-reproductive, reproductive, post-reproductive groups'},
       {'h': 'Population density', 'c': 'p', 'b': ['Number per unit area', 'Sometimes biomass or % cover is better', 'Tiger census: pug marks & faecal pellets']}],
 193: [{'h': '4 factors', 'c': 't', 'tb': [['Natality', 'births: + '], ['Immigration', 'come in: +'], ['Mortality', 'deaths: –'], ['Emigration', 'go out: –']]},
       {'h': 'Equation', 'c': 'p', 'b': ['<b>Nt+1 = Nt + [(B + I) – (D + E)]</b>']}],
 194: [{'h': 'Exponential growth', 'c': 't', 'b': ['Unlimited resources', '<b>dN/dt = rN</b>', 'J-shaped curve'], 'tip': 'r = intrinsic rate of natural increase'},
       {'h': 'r values', 'c': 'p', 'tb': [['Norway rat', '0.015'], ['Flour beetle', '0.12'], ['India (1981)', '0.0205']]},
       {'h': 'Integral form', 'c': 'o', 'b': ['Nt = N₀ e<sup>rt</sup>']}],
 195: [{'h': 'Logistic growth', 'c': 't', 'b': ['Limited resources → <b>carrying capacity (K)</b>', 'Lag → acceleration → deceleration → asymptote', '<b>S-shaped</b> (sigmoid) curve: Verhulst-Pearl'], 'tip': 'dN/dt = rN (K – N)/K'},
       {'warn': 'Logistic model is more realistic than exponential'}],
 196: [{'h': 'Life history', 'c': 't', 'b': ['Maximise reproductive fitness', 'Breed once (Pacific salmon, bamboo) or many times (most birds, mammals)', 'Many small young (oysters) or few large (birds, mammals)']},
       {'h': 'Population interactions', 'c': 'p', 'b': ['Interspecific: + beneficial, – harmful, 0 neutral']}],
 197: [{'h': 'Table 11.1', 'c': 't', 'tb': [['Mutualism', '+ +'], ['Competition', '– –'], ['Predation', '+ –'], ['Parasitism', '+ –'], ['Commensalism', '+ 0'], ['Amensalism', '– 0']]},
       {'h': 'Predation', 'c': 'p', 'b': ['Transfers energy across trophic levels', 'Keeps prey populations under control'], 'tip': 'Prickly pear cactus in Australia controlled by a cactus-eating moth'}],
 198: [{'h': 'Predators also', 'c': 't', 'b': ['Maintain species diversity', 'Starfish <b>Pisaster</b> removed → 10+ invertebrate species extinct']},
       {'h': 'Prey defences', 'c': 'p', 'tb': [['Camouflage', 'insects, frogs'], ['Poisonous', 'Monarch butterfly (from weed eaten as caterpillar)'], ['Thorns', 'Acacia, cactus'], ['Chemicals', 'Calotropis: cardiac glycosides; nicotine, caffeine, quinine']], 'tip': '~25% of insects are phytophagous'}],
 199: [{'h': 'Competition', 'c': 't', 'b': ['Fitness of one ↓ by another', 'Flamingoes & fishes compete for zooplankton', 'Interference competition: one interferes with the other\'s feeding']},
       {'h': 'Examples', 'c': 'p', 'b': ['Abingdon tortoise extinct after goats came (Galapagos)', 'Connell: <b>Balanus</b> excludes <b>Chthamalus</b> (barnacles)']},
       {'h': 'Gause\'s principle', 'c': 'o', 'b': ['Competitive exclusion: inferior one is eliminated'], 'tip': 'Resource partitioning: MacArthur\'s 5 warbler species'}],
 200: [{'h': 'Parasitism', 'c': 't', 'b': ['Host-specific; co-evolve with host', 'Adaptations: lose eyes, suckers, no digestive system, high reproduction']},
       {'h': 'Types', 'c': 'p', 'tb': [['Ectoparasite', 'lice on humans, ticks; <b>Cuscuta</b> on hedge plants'], ['Endoparasite', 'inside: simple body, high reproduction (liver fluke)']]},
       {'h': 'Brood parasitism', 'c': 'o', 'b': ['<b>Cuckoo (koel)</b> lays eggs in crow\'s nest', 'Eggs look like the host\'s eggs']}],
 201: [{'h': 'Commensalism', 'c': 't', 'tb': [['Orchid', 'epiphyte on mango branch'], ['Barnacles', 'on whale back'], ['Cattle egret', 'follows grazing cattle'], ['Clown fish', 'among sea anemone tentacles']]},
       {'h': 'Mutualism', 'c': 'p', 'tb': [['Lichens', 'fungus + algae/cyanobacteria'], ['Mycorrhizae', 'fungi + higher plant roots']]}],
 202: [{'h': 'Plant–animal mutualism', 'c': 't', 'b': ['Fig + <b>wasp</b>: one species pollinates, larvae in fruit', 'Orchid <b>Ophrys</b>: petal looks like female bee → pseudocopulation'], 'tip': 'Co-evolution of plant and pollinator'},
       {'h': 'Fig 11.5', 'c': 'b', 'b': ['Bee as pollinator']}],
 203: [{'h': 'Remember', 'c': 't', 'tb': [['J-curve', 'exponential, dN/dt = rN'], ['S-curve', 'logistic, K'], ['Gause', 'competitive exclusion'], ['Pisaster', 'predator & diversity'], ['Cuckoo', 'brood parasitism'], ['Ophrys', 'sexual deceit']]}],
 204: [{'h': 'Board favourites', 'c': 'p', 'b': ['5M: Population interactions with examples', '3M: Exponential vs logistic growth', '3M: Age pyramids', '2M: Prey defences']}],
}
