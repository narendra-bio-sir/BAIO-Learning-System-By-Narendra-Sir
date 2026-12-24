# II PUC Ch 12 Ecosystem: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [214, 215]
MOVE = {'k2019-6': 207, 'n2016a-44': 205, 'k2018-54': 207, 'a2014-10': 211, 'k2015-14': 211, 'n2013-84': 210, 'k2020-52': 210}
SEC = {205: 'Introduction: ecosystem as a functional unit', 206: '12.1 Ecosystem: structure and function · 12.2 Productivity', 207: '12.2 GPP, NPP · 12.3 Decomposition',
       208: '12.3 Humification and mineralisation', 209: '12.4 Energy flow', 210: '12.4 Food chains, food web, trophic levels', 211: '12.4 Energy transfer · 12.5 Ecological pyramids',
       212: '12.5 Pyramids of number and biomass', 213: '12.5 Pyramid of energy · Limitations', 214: 'Summary', 215: 'Exercises'}
NOTES = {
 205: [{'h': 'Ecosystem', 'c': 't', 'b': ['Functional unit of nature: living + physical environment interact', 'Size: small pond to large forest or sea'], 'tip': 'Whole biosphere = global ecosystem'},
       {'h': 'Two types', 'c': 'p', 'tb': [['Terrestrial', 'forest, grassland, desert'], ['Aquatic', 'pond, lake, wetland, river, estuary']], 'warn': 'Crop fields & aquarium = man-made ecosystems'}],
 206: [{'h': 'Structure', 'c': 't', 'b': ['Species composition + <b>stratification</b> (vertical layers)', 'Trees top, shrubs, herbs & grasses bottom']},
       {'h': 'Functions (4)', 'c': 'p', 'ck': ['Productivity', 'Decomposition', 'Energy flow', 'Nutrient cycling']},
       {'h': 'Pond as an example', 'c': 'o', 'b': ['Abiotic: water, soil, sunlight', 'Producers: phytoplankton, algae', 'Consumers: zooplankton, fish', 'Decomposers: fungi, bacteria, flagellates']}],
 207: [{'h': 'Productivity', 'c': 't', 'tb': [['Primary production', 'biomass made by plants per area in a time'], ['GPP', 'total organic matter made'], ['NPP', '<b>GPP – R</b>: available to herbivores'], ['Secondary', 'new organic matter by consumers']]},
       {'h': 'Global NPP', 'c': 'p', 'b': ['Biosphere: ~<b>170 billion t</b>/year (dry weight)', 'Oceans: only ~55 billion t (70% of surface!)'], 'tip': 'Units: g⁻² yr⁻¹ or kcal m⁻² yr⁻¹'},
       {'h': 'Decomposition', 'c': 'o', 'b': ['Detritus → CO₂, water, nutrients', 'Steps: fragmentation (earthworm) → leaching → catabolism']}],
 208: [{'h': 'Next steps', 'c': 't', 'tb': [['Humification', '<b>humus</b>: dark, resistant, colloidal; reservoir of nutrients'], ['Mineralisation', 'humus → inorganic nutrients']]},
       {'h': 'Rate of decomposition', 'c': 'p', 'b': ['<b>Fast</b>: nitrogen-rich, sugar-rich detritus; warm, moist', '<b>Slow</b>: lignin, chitin; low temperature, anaerobic'], 'tip': 'Fig 12.1: decomposition cycle'}],
 209: [{'h': 'Energy source', 'c': 't', 'b': ['Sun is the only source (except deep-sea hydrothermal vents)', '<b>&lt;50%</b> of sunlight is PAR', 'Plants capture only <b>2–10%</b> of PAR']},
       {'h': 'Unidirectional flow', 'c': 'p', 'b': ['Sun → producers → consumers', 'Second law of thermodynamics: energy lost as heat']},
       {'h': 'Consumers', 'c': 'o', 'tb': [['Herbivores', 'primary consumers'], ['Primary carnivores', 'secondary consumers'], ['Secondary carnivores', 'tertiary consumers']]}],
 210: [{'h': 'Food chains', 'c': 't', 'tb': [['GFC (grazing)', 'grass → goat → man'], ['DFC (detritus)', 'dead matter → decomposers (saprotrophs)']], 'tip': 'Aquatic: GFC is the main conduit; terrestrial: more energy via DFC'},
       {'h': 'Food web', 'c': 'p', 'b': ['Interlinked food chains']},
       {'h': 'Trophic levels', 'c': 'o', 'b': ['Producers 1st, herbivores 2nd, carnivores 3rd, top carnivores 4th']}],
 211: [{'h': '10% law', 'c': 't', 'b': ['Only ~<b>10%</b> of energy passes to the next level', 'Energy decreases at each level'], 'tip': 'Lindeman\'s 10% law'},
       {'h': 'Standing crop', 'c': 'p', 'b': ['Mass of living material at a trophic level at a time', 'Measured as biomass or number per area']},
       {'h': 'Ecological pyramids', 'c': 'o', 'b': ['Base = producers; apex = top carnivores', 'Number, biomass, energy']}],
 212: [{'h': 'Pyramid of numbers (grassland)', 'c': 't', 'tb': [['Producers', '5,842,424'], ['Primary consumers', '708,624'], ['Secondary', '354,904'], ['Tertiary', '3']]},
       {'h': 'Pyramid of biomass', 'c': 'p', 'b': ['Upright on land', '<b>Inverted in sea</b>: small standing crop of phytoplankton']}],
 213: [{'h': 'Pyramid of energy', 'c': 't', 'b': ['<b>Always upright</b>: energy lost at every level']},
       {'h': 'Inverted pyramids', 'c': 'p', 'tb': [['Numbers', 'one big tree with many insects'], ['Biomass', 'sea: phytoplankton vs fish']]},
       {'h': 'Limitations', 'c': 'o', 'ck': ['No place for one species at 2+ trophic levels', 'Simple food chain assumed, not food webs', 'Saprophytes not included']}],
 214: [{'h': 'Remember', 'c': 't', 'tb': [['NPP', 'GPP – R'], ['PAR', '&lt;50% of sunlight'], ['Plants capture', '2–10% of PAR'], ['Transfer', '10% to next level'], ['Always upright', 'pyramid of energy']]}],
 215: [{'h': 'Board favourites', 'c': 'p', 'b': ['5M: Decomposition steps', '3M: GFC vs DFC', '3M: Ecological pyramids (with diagrams)', '2M: GPP vs NPP']}],
}
