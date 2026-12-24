# II PUC Ch 13 Biodiversity and Conservation: Special Edition notes, keyed by NCERT page number.
SKIP = [228]             # blank last page
NOPYQ = [226, 227]
MOVE = {'n2013-90': 221, 'a2014-11': 221, 'n2016b-21': 221, 'a2014-28': 218, 'k2015-37': 218, 'k2017-58': 217}
SEC = {216: 'Introduction · 13.1 Biodiversity', 217: '13.1 Genetic, species, ecological diversity · 13.1.1 How many species?', 218: '13.1.1 Global species (Figure 13.1)',
       219: '13.1.1 India · 13.1.2 Patterns of biodiversity', 220: '13.1.2 Why tropics? · Species–area relationship', 221: '13.1.3 Species diversity and ecosystems · 13.1.4 Loss of biodiversity',
       222: '13.1.4 Extinctions · Causes of biodiversity losses', 223: '13.1.4 Alien species, co-extinction · 13.2 Conservation · 13.2.1 Why conserve?',
       224: '13.2.1 Why conserve · 13.2.2 How to conserve: in situ', 225: '13.2.2 Hotspots, sacred groves · Ex situ conservation', 226: 'Summary', 227: 'Exercises'}
NOTES = {
 216: [{'h': 'Biodiversity', 'c': 't', 'b': ['Diversity at all levels: macromolecules → biomes', 'Term popularised by <b>Edward Wilson</b>']},
       {'tip': '20,000+ species of ants, 3,00,000 beetles, 28,000 fishes, 20,000 orchids'}],
 217: [{'h': '3 levels', 'c': 't', 'tb': [['Genetic', '<b>Rauwolfia vomitoria</b> (reserpine), 50,000+ rice & 1,000 mango varieties'], ['Species', 'Western Ghats amphibians > Eastern Ghats'], ['Ecological', 'India: deserts, forests, mangroves, coral reefs, wetlands']]},
       {'h': 'How many species?', 'c': 'p', 'b': ['IUCN (2004): ~<b>1.5 million</b> described', '<b>Robert May</b>: ~<b>7 million</b> in all'], 'tip': '>70% of described species are animals'}],
 218: [{'h': 'Fig 13.1', 'c': 't', 'b': ['Insects are the biggest group (>70% of animals)', 'Plants (algae, fungi, bryophytes, gymnosperms, angiosperms) ≥ 22%']},
       {'warn': 'Prokaryote numbers are not known: cannot be identified by morphology'}],
 219: [{'h': 'India', 'c': 't', 'b': ['<b>2.4%</b> of world land, <b>8.1%</b> of species', 'One of <b>12 mega-diversity</b> countries', '~45,000 plant & twice as many animal species']},
       {'h': 'Latitudinal gradient', 'c': 'p', 'b': ['Diversity ↓ from equator to poles', 'Colombia ~1,400 bird species; New York 105; Greenland 56; India 1,200+'], 'tip': 'Amazon rain forest: greatest biodiversity on earth'}],
 220: [{'h': 'Why tropics are rich', 'c': 't', 'ck': ['Long evolutionary time, undisturbed', 'Less seasonal, more constant', 'More solar energy → more productivity']},
       {'h': 'Species–area (Humboldt)', 'c': 'p', 'b': ['Richness ↑ with area, up to a limit', '<b>log S = log C + Z log A</b>'], 'tb': [['Z (small areas)', '0.1–0.2'], ['Z (whole continents)', '0.6–1.2']]}],
 221: [{'h': 'Stability', 'c': 't', 'b': ['<b>David Tilman</b>: more species → less variation in biomass, more productivity'], 'tip': 'Paul Ehrlich: <b>rivet popper</b> hypothesis'},
       {'h': 'Loss of biodiversity', 'c': 'p', 'b': ['IUCN Red List (2004): <b>784</b> extinctions in 500 years', 'Dodo (Mauritius), Quagga (Africa), Thylacine (Australia), Steller\'s sea cow (Russia), 3 tiger subspecies']}],
 222: [{'h': 'Extinction facts', 'c': 'p', 'b': ['Last 20 years: 27 species gone', '>15,500 species threatened', '12% birds, 23% mammals, 32% amphibians, 31% gymnosperms'], 'tip': '6th extinction now: 100–1,000 times faster, due to humans'},
       {'h': 'Evil quartet (causes)', 'c': 't', 'ck': ['<b>Habitat loss & fragmentation</b> (main cause): rain forests 14% → 6%', 'Over-exploitation', 'Alien species invasions', 'Co-extinctions']}],
 223: [{'h': 'Alien species', 'c': 't', 'tb': [['Nile perch', 'Lake Victoria: 200+ cichlid species lost'], ['Weeds', 'Parthenium, Lantana, water hyacinth (Eichhornia)'], ['African catfish', 'Clarias gariepinus: threat to native catfish']]},
       {'h': 'Co-extinction', 'c': 'p', 'b': ['Host extinct → its parasites too', 'Plant–pollinator mutualism']},
       {'h': 'Why conserve?', 'c': 'o', 'tb': [['Narrowly utilitarian', 'food, fibre, medicine; <b>bioprospecting</b>'], ['Broadly utilitarian', 'ecosystem services: O₂, pollination'], ['Ethical', 'every species has intrinsic value']]}],
 224: [{'h': 'Facts', 'c': 't', 'b': ['>25% of drugs from plants', 'Amazon forest: <b>~20% of earth\'s O₂</b> by photosynthesis']},
       {'h': 'In situ (on site)', 'c': 'p', 'b': ['Protect the whole ecosystem', '<b>Biodiversity hotspots</b>: high richness + high <b>endemism</b>'], 'tip': 'Hotspots: 25 earlier, now <b>34</b>; cover <b>&lt;2%</b> of land'}],
 225: [{'h': 'India\'s hotspots', 'c': 't', 'b': ['<b>Western Ghats & Sri Lanka</b>, <b>Indo-Burma</b>, <b>Himalaya</b>']},
       {'h': 'Protected areas', 'c': 'p', 'b': ['14 biosphere reserves, 90 national parks, 448 wildlife sanctuaries', 'Sacred groves: Khasi & Jaintia hills (Meghalaya), Aravalli hills, Western Ghats, Sarguja, Chanda, Bastar']},
       {'h': 'Ex situ (off site)', 'c': 'o', 'b': ['Zoos, botanical gardens, wildlife safari parks', 'Cryopreservation of gametes, seed banks'], 'tip': 'Earth Summit (Rio, <b>1992</b>); World Summit (Johannesburg, <b>2002</b>)'}],
 226: [{'h': 'Remember', 'c': 't', 'tb': [['Described species', '~1.5 million'], ['Total (May)', '~7 million'], ['India', '2.4% land, 8.1% species'], ['Hotspots', '34 (3 in India)'], ['Species–area', 'log S = log C + Z log A']]}],
 227: [{'h': 'Board favourites', 'c': 'p', 'b': ['5M: Causes of biodiversity loss (evil quartet)', '3M: In situ vs ex situ', '3M: Why tropics are richer', '2M: Rivet popper hypothesis']}],
}
