/* PU-I Ch1 — The Living World: KCET practice, descriptive questions, board important,
   glossary, tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch1.html by the kit builder.
   Facts follow NCERT Class 11 Ch 1 (rationalised, reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'diversity': [
    ['recall',E,'The number of species that are known and described ranges between:',['1.7-1.8 million','2.7-2.8 million','0.7-0.8 million','10-11 million'],'NCERT 1.1.'],
    ['recall',E,'Biodiversity refers to:',['Number and types of organisms present on earth','Number of plants in a garden','Types of soil','Number of habitats'],'NCERT 1.1.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT unit opener.',['A. Balzan Prize','B. International Prize for Biology','C. Crafoord Prize'],['i. 1999','ii. 1983','iii. 1994']],
    ['statement',H,'Which of the following is/are correct?\n(i) New organisms are continuously being identified\n(ii) Scientists try to answer the purpose of life\n(iii) Each different kind of organism represents a species',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The purpose of life is a philosophical question.'],
    ['recall',M,'Ernst Mayr was born in:',['Germany','England','Sweden','USA'],'Born 5 July 1904, Kempten, Germany.'],
    ['recall',H,'Ernst Mayr pioneered the currently accepted definition of a:',['Biological species','Genus','Family','Taxonomic key'],'NCERT unit opener.']
  ],
  'naming': [
    ['recall',E,'The scientific names of plants are based on the principles provided in:',['ICBN','ICZN','ICNB','ICVN'],'NCERT 1.1.'],
    ['recall',E,'Animal taxonomists follow:',['ICZN','ICBN','IUCN','ICNP'],'NCERT 1.1.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 1.1.',['A. Identification','B. Nomenclature','C. ICZN'],['i. Standardised naming','ii. Code for animals','iii. Correct description of an organism']],
    ['statement',H,'Which of the following is/are correct?\n(i) Local names vary from place to place\n(ii) An organism may have two scientific names\n(iii) Identification precedes nomenclature',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Each organism has only one scientific name.'],
    ['recall',M,'Nomenclature is possible only when the organism is:',['Described correctly','Classified into a kingdom','Given a local name','Kept in a museum'],'NCERT 1.1.'],
    ['recall',H,'Which of these is NOT ensured by a scientific name?',['A different name in each country','Only one name for each organism','The same name from the same description anywhere','No reuse for another organism'],'NCERT 1.1.']
  ],
  'binomial': [
    ['recall',E,'Binomial nomenclature was proposed by:',['Carolus Linnaeus','Ernst Mayr','Charles Darwin','Aristotle'],'NCERT 1.1.'],
    ['recall',M,'Which of the following is correctly written?',['Mangifera indica','Mangifera Indica','mangifera indica','MANGIFERA INDICA'],'NCERT Exercise 5.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 1.1.',['A. Mangifera','B. indica','C. Linn.'],['i. Author','ii. Genus','iii. Specific epithet']],
    ['statement',H,'Which of the following is/are correct?\n(i) Biological names are in Latin\n(ii) The specific epithet starts with a capital letter\n(iii) Handwritten names are separately underlined',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The specific epithet starts with a small letter.'],
    ['recall',M,'The second word in a biological name denotes the:',['Specific epithet','Genus','Family','Author'],'NCERT rule 2.'],
    ['recall',H,'The author\'s name in a biological name is written:',['After the specific epithet in abbreviated form','Before the genus in full','Between the two words','Only in handwritten names'],'NCERT 1.1.']
  ],
  'classification': [
    ['recall',E,'Classification is based on:',['Easily observable characters','Local names','Habitat only','Colour only'],'NCERT 1.1.'],
    ['recall',E,'Convenient categories such as dogs, cats and mammals are scientifically called:',['Taxa','Codes','Keys','Herbaria'],'NCERT 1.1.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 1.1.',['A. Mammals','B. Taxon','C. Classification'],['i. Singular of taxa','ii. Grouping into convenient categories','iii. External ears and body hair']],
    ['statement',H,'Which of the following is/are correct?\n(i) Taxa can indicate categories at very different levels\n(ii) Dogs and mammals are taxa at the same level\n(iii) Plants and wheat are both taxa',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'A dog is a mammal: different levels.'],
    ['recall',M,'We classify organisms because:',['It is nearly impossible to study all organisms individually','Organisms do not have names','Linnaeus asked us to','Organisms are all identical'],'NCERT 1.1.'],
    ['recall',H,'Which shows taxa from the lower to the higher level?',['Dogs - mammals - animals','Animals - mammals - dogs','Mammals - dogs - animals','Animals - dogs - mammals'],'A dog is a mammal and mammals are animals.']
  ],
  'taxonomy': [
    ['recall',E,'The word systematics is derived from the Latin word:',['Systema','Taxis','Nomos','Logos'],'NCERT 1.1.'],
    ['recall',M,'The earliest classifications were based on:',['Uses of organisms','Evolutionary relationships','Cell structure','Chromosomes'],'NCERT 1.1.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 1.1.',['A. Taxonomy','B. Systematics','C. Systema Naturae'],['i. Linnaeus','ii. Classification into taxa','iii. Evolutionary relationships']],
    ['statement',H,'Which of the following is/are correct?\n(i) Characterisation and identification are basic to taxonomy\n(ii) Taxonomy is something new\n(iii) Systematics considers evolutionary relationships',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Taxonomy is not something new.'],
    ['recall',M,'Which is NOT a basis of modern taxonomic studies?',['Local name of the organism','Cell structure','Development process','Ecological information'],'NCERT 1.1.'],
    ['recall',H,'The scope of systematics was later enlarged to include:',['Identification, nomenclature and classification','Only physiology','Only biochemistry','Only ecology'],'NCERT 1.1.']
  ],
  'hierarchy': [
    ['diagram',M,'In NCERT Fig. 1.1 (taxonomic categories showing hierarchical arrangement in ascending order), the category marked ? that lies between family and species',['Genus','Order','Class','Division'],'NCERT Fig. 1.1.'],
    ['recall',E,'The lowest taxonomic category is:',['Species','Genus','Family','Kingdom'],'NCERT 1.2.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 1.2.',['A. Kingdom','B. Division','C. Taxon'],['i. Plant equivalent of phylum','ii. Unit of classification','iii. Highest category']],
    ['statement',H,'Which of the following is/are correct?\n(i) Common characters decrease from species to kingdom\n(ii) Higher categories share more characters\n(iii) Species is the lowest category',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Lower the taxa, more the shared characters.'],
    ['recall',M,'The correct ascending sequence is:',['Species - Genus - Order - Phylum','Genus - Species - Order - Kingdom','Species - Order - Genus - Class','Kingdom - Phylum - Species - Order'],'NCERT Exercise 7.'],
    ['recall',H,'Insects are grouped together because they share:',['Three pairs of jointed legs','Notochord','Body hair','External ears'],'NCERT 1.2.']
  ],
  'lower': [
    ['recall',E,'Potato and brinjal belong to the genus:',['Solanum','Datura','Petunia','Panthera'],'NCERT 1.2.2.'],
    ['recall',M,'Genus Panthera differs from genus Felis, which includes:',['Cats','Lions','Tigers','Leopards'],'NCERT 1.2.2.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 1.2.2.',['A. Panthera leo','B. Panthera pardus','C. Panthera tigris'],['i. Tiger','ii. Lion','iii. Leopard']],
    ['statement',H,'Which of the following is/are correct?\n(i) Solanum, Petunia and Datura are in Solanaceae\n(ii) Cat and dog are in the same family\n(iii) Families are characterised by vegetative and reproductive features',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Cat: Felidae; dog: Canidae.'],
    ['recall',M,'A group of related species with more characters in common than species of other genera is a:',['Genus','Family','Order','Class'],'NCERT 1.2.2.'],
    ['recall',H,'Which is a specific epithet?',['tuberosum','Solanum','Felidae','Mammalia'],'NCERT 1.2.1.']
  ],
  'higher': [
    ['diagram',M,'In NCERT Fig. 1.1 (taxonomic categories showing hierarchical arrangement in ascending order), the category marked ? that lies between family and class',['Order','Genus','Phylum','Species'],'NCERT Fig. 1.1.'],
    ['recall',E,'Order Primata comprises:',['Monkey, gorilla and gibbon','Tiger, cat and dog','Housefly and mosquito','Potato and brinjal'],'NCERT 1.2.5.'],
    ['matching',M,'Match Column I with Column II (Table 1.1):',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT Table 1.1.',['A. Housefly','B. Mango','C. Wheat'],['i. Sapindales','ii. Poales','iii. Diptera']],
    ['statement',H,'Which of the following is/are correct?\n(i) Convolvulaceae and Solanaceae are in Polymoniales\n(ii) Man belongs to family Muscidae\n(iii) Chordata has notochord and dorsal hollow neural system',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Man belongs to Hominidae.'],
    ['recall',M,'The family of wheat is:',['Poaceae','Anacardiaceae','Solanaceae','Muscidae'],'NCERT Table 1.1.'],
    ['recall',H,'The class of housefly is:',['Insecta','Arthropoda','Diptera','Mammalia'],'NCERT Table 1.1.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'diversity': [
    [1,E,'What is biodiversity?','The number and types of organisms present on earth.'],
    [1,E,'How many species are known and described?','About 1.7-1.8 million.'],
    [2,M,'What are the two questions implicit in "what is life"?','Technical: what is living as opposed to non-living; philosophical: the purpose of life. Scientists answer only the first.'],
    [2,M,'Why is Ernst Mayr called the "Darwin of the 20th century"?','He made the origin of species diversity the central question of evolutionary biology and pioneered the accepted definition of a biological species.'],
    [3,H,'Write a note on the diversity of the living world.','Organisms live in cold mountains, forests, oceans, lakes, deserts and hot springs; each kind is a species; 1.7-1.8 million species described (biodiversity); new ones are still identified.']
  ],
  'naming': [
    [1,E,'What is nomenclature?','Standardising names so that an organism is known by the same name all over the world.'],
    [1,E,'Expand ICZN.','International Code of Zoological Nomenclature.'],
    [2,M,'Why are local names not useful for scientists?','They vary from place to place, even within a country, so the same organism may have many names and cause confusion.'],
    [2,M,'Distinguish between identification and nomenclature.','Identification: correct description of an organism; nomenclature: giving it a standardised scientific name. Identification comes first.'],
    [3,H,'What do scientific names ensure?','Each organism has only one name; its description lets anyone in the world arrive at the same name; the name is not used for any other known organism.']
  ],
  'binomial': [
    [1,E,'Who proposed binomial nomenclature?','Carolus Linnaeus.'],
    [1,E,'Write the scientific name of mango.','Mangifera indica.'],
    [2,M,'What is binomial nomenclature? Give an example.','A system of naming with two components, generic name and specific epithet, e.g., Mangifera indica.'],
    [2,M,'What does Linn. in Mangifera indica Linn. indicate?','The author\'s name in abbreviated form: the species was first described by Linnaeus.'],
    [3,H,'List the universal rules of binomial nomenclature.','Names in Latin and italics; first word genus, second specific epithet; separately underlined when handwritten; genus with capital, epithet with small letter; author abbreviated at the end.']
  ],
  'classification': [
    [1,E,'What is a taxon?','A convenient category used to study organisms, e.g., plants, mammals, dogs (pl. taxa).'],
    [1,E,'Define classification.','Grouping anything into convenient categories based on easily observable characters.'],
    [2,M,'Why are living organisms classified?','It is nearly impossible to study all organisms individually; grouping them into categories makes study possible and convenient.'],
    [2,M,'Explain "taxa at different levels" with an example.','Animals, mammals and dogs are all taxa, but a dog is a mammal and mammals are animals, so they are at different levels.'],
    [3,H,'"Using a category name brings a picture to mind." Explain with examples.','Dog makes us picture dogs, not cats; Alsatians a particular dog; mammals: animals with external ears and body hair; wheat: wheat plants, not rice.']
  ],
  'taxonomy': [
    [1,E,'What is taxonomy?','Classification of organisms into different taxa based on characteristics.'],
    [1,E,'From which word is systematics derived?','The Latin word systema, meaning systematic arrangement.'],
    [2,M,'Name the processes basic to taxonomy.','Characterisation, identification, classification and nomenclature.'],
    [2,M,'What was the basis of the earliest classifications? Why?','The uses of organisms, because early humans needed food, clothing and shelter.'],
    [3,H,'Distinguish between taxonomy and systematics.','Taxonomy: classification into taxa based on characters (structure, cells, development, ecology). Systematics (systema): diversity and relationships, including evolutionary relationships; includes identification, nomenclature, classification.']
  ],
  'hierarchy': [
    [1,E,'Name the lowest taxonomic category.','Species.'],
    [1,E,'What is the plant equivalent of phylum?','Division.'],
    [2,M,'What is taxonomic hierarchy?','The arrangement of taxonomic categories (ranks) one above the other from species to kingdom; all categories together.'],
    [2,M,'How do common characters change as we go from species to kingdom?','They decrease; lower taxa share more characters, so classification becomes more complex at higher levels.'],
    [3,H,'With the help of a diagram, show the taxonomic hierarchy.','Fig. 1.1: species → genus → family → order → class → phylum/division → kingdom (ascending); common characters decrease upwards.']
  ],
  'lower': [
    [1,E,'Write the scientific name of human being.','Homo sapiens.'],
    [1,E,'Name the family of Solanum, Petunia and Datura.','Solanaceae.'],
    [2,M,'Define species with an example.','A group of individuals with fundamental similarities, distinct from related species by morphological differences, e.g., Panthera leo.'],
    [2,M,'Why are lion and cat in different genera but the same family?','Lion is in Panthera and cat in Felis (different genera), but both genera share family characters and are placed in Felidae.'],
    [3,H,'Explain genus and family with examples.','Genus: related species, e.g., Solanum (potato, brinjal), Panthera (lion, leopard, tiger). Family: related genera with fewer similarities, e.g., Solanaceae; Felidae; dog in Canidae.']
  ],
  'higher': [
    [1,E,'Name the order of monkey, gorilla and gibbon.','Primata.'],
    [1,E,'Name the family of mango.','Anacardiaceae.'],
    [2,M,'What is an order? Give one plant and one animal example.','An assemblage of families with a few similar characters; Polymoniales (Convolvulaceae, Solanaceae); Carnivora (Felidae, Canidae).'],
    [2,M,'What features place animals in phylum Chordata?','Presence of notochord and dorsal hollow neural system.'],
    [3,H,'Give the taxonomic categories of man from Table 1.1.','Homo sapiens: genus Homo, family Hominidae, order Primata, class Mammalia, phylum Chordata, kingdom Animalia.']
  ]
};

/* ---------- Board important ---------- */
const board = {
  intro:'Chapter 1 carries <b>2 marks</b> in the 2026-27 I PUC blueprint: <b>two 1-mark</b> questions. Most frequent areas: <b>binomial nomenclature</b> and its rules, <b>ICBN / ICZN</b>, <b>taxon</b>, <b>taxonomy and systematics</b>, the <b>taxonomic hierarchy</b> (Fig. 1.1), and the <b>examples</b> of species, genus, family and order. Also learn <b>Table 1.1</b> for KCET and NEET.',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'What is biodiversity?', a:'The number and types of organisms present on earth.'},
      {q:'Expand ICBN.', a:'International Code for Botanical Nomenclature.'},
      {q:'Who proposed binomial nomenclature?', a:'Carolus Linnaeus.'},
      {q:'Write the scientific name of mango correctly.', a:'Mangifera indica.'},
      {q:'What is a taxon?', a:'A unit of classification representing a rank (pl. taxa).'},
      {q:'From which word is systematics derived?', a:'Latin systema (systematic arrangement).'},
      {q:'Name the lowest taxonomic category.', a:'Species.'},
      {q:'What is the plant equivalent of phylum?', a:'Division.'},
      {q:'Name the family of potato.', a:'Solanaceae.'},
      {q:'Name the order to which cat and dog belong.', a:'Carnivora.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'What is binomial nomenclature? Give an example.', a:'Naming with two components, genus and specific epithet; Mangifera indica.'},
      {q:'Distinguish between taxonomy and systematics.', a:'Taxonomy: classification into taxa based on characters; systematics: also studies relationships, including evolutionary relationships.'},
      {q:'Why are scientific names needed?', a:'Local names vary from place to place; scientific names give one name to each organism, the same all over the world.'},
      {q:'What happens to common characters from species to kingdom?', a:'They decrease; lower taxa share more characters and higher categories are harder to classify.'},
      {q:'Define genus with an example.', a:'Group of related species with more common characters, e.g., Panthera (lion, tiger, leopard).'},
      {q:'Name the processes basic to taxonomy.', a:'Characterisation, identification, classification and nomenclature.'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Write the rules of binomial nomenclature.', a:'Latin, italics; genus first, epithet second; separately underlined by hand; capital genus, small epithet; author abbreviated at end (Linn.).'},
      {q:'Draw the taxonomic hierarchy (Fig. 1.1) and explain it.', a:'Species, genus, family, order, class, phylum/division, kingdom in ascending order; common characters decrease upwards.'},
      {q:'Explain species, genus and family with examples.', a:'Species: Panthera leo; genus: Solanum (potato, brinjal); family: Solanaceae (Solanum, Petunia, Datura), Felidae (Panthera, Felis).'},
      {q:'Give the taxonomic categories of man and wheat (Table 1.1).', a:'Man: Homo, Hominidae, Primata, Mammalia, Chordata. Wheat: Triticum, Poaceae, Poales, Monocotyledonae, Angiospermae.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Explain the taxonomic categories from species to kingdom with examples.', a:'Species (leo), genus (Panthera), family (Felidae), order (Carnivora), class (Mammalia), phylum (Chordata), kingdom (Animalia); Fig. 1.1.'},
      {q:'What is nomenclature? Explain binomial nomenclature and its rules.', a:'Standardised naming; ICBN/ICZN; genus + specific epithet (Linnaeus); Latin, italics, separate underlines, capital genus, author at end.'},
      {q:'Explain taxonomy, systematics and classification.', a:'Classification: grouping by observable characters into taxa; taxonomy: characterisation, identification, classification, nomenclature; systematics: relationships, evolution.'}
    ]}
  ],
  diagrams:[
    {title:'Taxonomic categories showing hierarchical arrangement in ascending order (Fig. 1.1)', labels:'Kingdom, Phylum or Division, Class, Order, Family, Genus, Species'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Biodiversity','The number and types of organisms present on earth.'],
  ['Species','A group of individuals with fundamental similarities, distinct from related species by morphological differences.'],
  ['Habitat','Place where an organism lives, e.g., hot springs, deserts, oceans.'],
  ['Technical question','What is living as opposed to non-living.'],
  ['Philosophical question','The purpose of life; not attempted by scientists.'],
  ['Ernst Mayr','Harvard evolutionary biologist; "Darwin of the 20th century"; defined biological species.'],
  ['Balzan Prize','Won by Ernst Mayr in 1983.'],
  ['International Prize for Biology','Won by Ernst Mayr in 1994.'],
  ['Crafoord Prize','Won by Ernst Mayr in 1999.'],
  ['Local name','Name used in an area; varies from place to place.'],
  ['Nomenclature','Standardised naming so an organism has the same name all over the world.'],
  ['Identification','Correct description of an organism so a name can be attached to it.'],
  ['Scientific name','Universally accepted name of an organism given by agreed rules.'],
  ['ICBN','International Code for Botanical Nomenclature; for plants.'],
  ['ICZN','International Code of Zoological Nomenclature; for animals.'],
  ['Binomial nomenclature','Naming system with two components: generic name and specific epithet.'],
  ['Carolus Linnaeus','Gave binomial nomenclature; wrote Systema Naturae.'],
  ['Generic name','First word of a scientific name; the genus.'],
  ['Specific epithet','Second word of a scientific name; denotes the species.'],
  ['Mangifera indica','Scientific name of mango.'],
  ['Latinised','Derived from Latin irrespective of origin.'],
  ['Italics','How scientific names are printed.'],
  ['Underlining','Both words separately underlined when handwritten.'],
  ['Author citation','Abbreviated name of the author at the end, e.g., Linn.'],
  ['Linn.','Abbreviation for Linnaeus as author.'],
  ['Classification','Grouping into convenient categories based on easily observable characters.'],
  ['Taxon','A unit of classification representing a rank (pl. taxa).'],
  ['Taxa','Convenient categories like plants, animals, mammals, dogs.'],
  ['Mammals','Animals with external ears and body hair.'],
  ['Alsatian','A kind of dog; example of a recognisable group.'],
  ['Taxonomy','Classification of organisms into taxa based on characteristics.'],
  ['Characterisation','Describing the characters of an organism; basic to taxonomy.'],
  ['Systematics','Study of diversity and relationships among organisms.'],
  ['Systema','Latin word meaning systematic arrangement.'],
  ['Systema Naturae','Title of the publication of Linnaeus.'],
  ['Evolutionary relationship','Relationship by descent; considered in systematics.'],
  ['Uses','Basis of the earliest classifications (food, clothing, shelter).'],
  ['Bio-resources','Biological resources known through taxonomic studies.'],
  ['Taxonomic category','A rank or step in classification.'],
  ['Taxonomic hierarchy','All taxonomic categories arranged together in ranks.'],
  ['Rank','A level in the taxonomic hierarchy.'],
  ['Insects','Group with three pairs of jointed legs.'],
  ['Biological entity','Taxonomic groups are distinct biological entities, not mere morphological aggregates.'],
  ['Sub-category','Finer category developed by taxonomists for sound placement.'],
  ['Genus','Group of related species with more common characters than species of other genera.'],
  ['Family','Group of related genera with fewer similarities than genus and species.'],
  ['Order','Assemblage of families with a few similar characters.'],
  ['Class','Category including related orders.'],
  ['Phylum','Category of classes, e.g., Chordata.'],
  ['Division','Plant equivalent of phylum.'],
  ['Kingdom','Highest taxonomic category.'],
  ['Animalia','Kingdom of all animals.'],
  ['Plantae','Kingdom of all plants.'],
  ['Homo sapiens','Scientific name of man.'],
  ['Panthera','Genus of lion, tiger and leopard.'],
  ['Panthera leo','Lion.'],
  ['Panthera tigris','Tiger.'],
  ['Panthera pardus','Leopard.'],
  ['Felis','Genus of cats.'],
  ['Solanum','Genus of potato and brinjal.'],
  ['Solanum tuberosum','Potato.'],
  ['Solanum melongena','Brinjal.'],
  ['Solanaceae','Family of Solanum, Petunia and Datura.'],
  ['Felidae','Family of Panthera and Felis.'],
  ['Canidae','Family of dogs.'],
  ['Polymoniales','Order with Convolvulaceae and Solanaceae; based on floral characters.'],
  ['Carnivora','Order with Felidae and Canidae.'],
  ['Primata','Order with monkey, gorilla, gibbon and man.'],
  ['Mammalia','Class with Primata and Carnivora.'],
  ['Chordata','Phylum with notochord and dorsal hollow neural system.'],
  ['Notochord','Rod-like structure that is a feature of Chordata.'],
  ['Hominidae','Family of man.'],
  ['Musca domestica','Housefly; family Muscidae, order Diptera, class Insecta.'],
  ['Triticum aestivum','Wheat; family Poaceae, order Poales, class Monocotyledonae.'],
  ['Anacardiaceae','Family of mango; order Sapindales.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Diversity in the Living World', groups:[
    {name:'Habitats', detail:'Cold mountains, oceans, deserts, <b>hot springs</b>.'},
    {name:'Biodiversity', detail:'<b>1.7-1.8 million</b> species described.'},
    {name:'Ernst Mayr', detail:'"<b>Darwin of the 20th century</b>"; biological species.'}]},
  {kingdom:'Identification & Nomenclature', groups:[
    {name:'Identification', detail:'Correct <b>description</b> first.'},
    {name:'Nomenclature', detail:'Same name <b>all over the world</b>.'},
    {name:'Codes', detail:'<b>ICBN</b> plants; <b>ICZN</b> animals.'}]},
  {kingdom:'Binomial Nomenclature', groups:[
    {name:'Two words', detail:'<b>Genus</b> + <b>specific epithet</b> (Linnaeus).'},
    {name:'Example', detail:'<i>Mangifera indica</i> Linn.'},
    {name:'Rules', detail:'Latin, <b>italics</b>, separate underlines, capital genus.'}]},
  {kingdom:'Classification & Taxa', groups:[
    {name:'Classification', detail:'Grouping by <b>easily observable</b> characters.'},
    {name:'Taxa', detail:'Plants, wheat, mammals, dogs (<b>taxon</b>).'},
    {name:'Levels', detail:'Dog ⊂ mammals ⊂ <b>animals</b>.'}]},
  {kingdom:'Taxonomy & Systematics', groups:[
    {name:'Taxonomy', detail:'Characterisation, identification, classification, <b>nomenclature</b>.'},
    {name:'Earliest basis', detail:'<b>Uses</b>: food, clothing, shelter.'},
    {name:'Systematics', detail:'Latin <b>systema</b>; evolutionary relationships.'}]},
  {kingdom:'Taxonomic Hierarchy', groups:[
    {name:'Seven ranks', detail:'Species → genus → family → order → class → phylum → <b>kingdom</b>.'},
    {name:'Division', detail:'<b>Plant</b> equivalent of phylum.'},
    {name:'Trend', detail:'Common characters <b>decrease</b> upwards.'}]},
  {kingdom:'Species, Genus & Family', groups:[
    {name:'Species', detail:'<i>leo, tigris, pardus</i>; <i>Homo sapiens</i>.'},
    {name:'Genus', detail:'<i>Solanum</i> (potato, brinjal); <i>Panthera</i>; <i>Felis</i>.'},
    {name:'Family', detail:'<b>Solanaceae</b>; Felidae vs <b>Canidae</b>.'}]},
  {kingdom:'Order to Kingdom', groups:[
    {name:'Order', detail:'<b>Polymoniales</b>; Carnivora; Primata.'},
    {name:'Class & Phylum', detail:'<b>Mammalia</b>; Chordata (notochord).'},
    {name:'Kingdom', detail:'<b>Animalia</b> and Plantae; Table 1.1.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Species', organ:'Lowest category', purpose:'Basic unit of classification', structuralChange:'Fundamental similarities', keyFeature:'Distinct morphological differences', example:'<i>Panthera leo</i>'},
  {name:'Genus', organ:'Above species', purpose:'Groups related species', structuralChange:'More characters in common', keyFeature:'Aggregate of closely related species', example:'<i>Solanum</i>, <i>Panthera</i>'},
  {name:'Family', organ:'Above genus', purpose:'Groups related genera', structuralChange:'Fewer similarities than genus', keyFeature:'Vegetative + reproductive features', example:'Solanaceae, Felidae'},
  {name:'Order', organ:'Above family', purpose:'Groups families', structuralChange:'A few similar characters', keyFeature:'Aggregates of characters', example:'Polymoniales, Carnivora'},
  {name:'Class', organ:'Above order', purpose:'Groups related orders', structuralChange:'Fewer common characters', keyFeature:'Includes Primata and Carnivora', example:'Mammalia'},
  {name:'Phylum', organ:'Above class (animals)', purpose:'Groups classes', structuralChange:'Notochord, dorsal hollow neural system', keyFeature:'Called Division in plants', example:'Chordata'},
  {name:'Kingdom', organ:'Highest category', purpose:'Groups phyla or divisions', structuralChange:'Fewest common characters', keyFeature:'Most difficult to relate', example:'Animalia, Plantae'},
  {name:'Taxonomy', organ:'Branch of biology', purpose:'Classification into taxa', structuralChange:'Uses structure, cells, development, ecology', keyFeature:'Four basic processes', example:'Characterisation'},
  {name:'Systematics', organ:'Branch of biology', purpose:'Diversity and relationships', structuralChange:'From Latin systema', keyFeature:'Evolutionary relationships', example:'Systema Naturae'},
  {name:'ICBN', organ:'Code', purpose:'Names plants', structuralChange:'Agreed principles and criteria', keyFeature:'Botanical', example:'<i>Mangifera indica</i>'},
  {name:'ICZN', organ:'Code', purpose:'Names animals', structuralChange:'Evolved by animal taxonomists', keyFeature:'Zoological', example:'<i>Panthera leo</i>'},
  {name:'Man', organ:'Hominidae', purpose:'Order Primata', structuralChange:'Class Mammalia', keyFeature:'Phylum Chordata', example:'<i>Homo sapiens</i>'},
  {name:'Housefly', organ:'Muscidae', purpose:'Order Diptera', structuralChange:'Class Insecta', keyFeature:'Phylum Arthropoda', example:'<i>Musca domestica</i>'},
  {name:'Mango', organ:'Anacardiaceae', purpose:'Order Sapindales', structuralChange:'Class Dicotyledonae', keyFeature:'Division Angiospermae', example:'<i>Mangifera indica</i>'},
  {name:'Wheat', organ:'Poaceae', purpose:'Order Poales', structuralChange:'Class Monocotyledonae', keyFeature:'Division Angiospermae', example:'<i>Triticum aestivum</i>'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; The Living World',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Write the <b>rules of binomial nomenclature</b> as five numbered points with <i>Mangifera indica</i> Linn. as the example; it is the most likely question.',
    'Draw NCERT <b>Fig. 1.1</b> (taxonomic hierarchy) from memory with an arrow showing that common characters decrease upwards.',
    'Make a <b>two-column table</b> of taxonomy vs systematics, and of identification vs nomenclature.',
    'Learn <b>one plant and one animal example</b> for every category: <i>Solanum</i> / <i>Panthera</i>, Solanaceae / Felidae, Polymoniales / Carnivora, Mammalia, Chordata.',
    'Copy <b>Table 1.1</b> (man, housefly, mango, wheat) once by hand; KCET and NEET pick single cells from it.'
  ],
  neet:[
    'Writing traps: <i>Mangifera indica</i> is correct, <i>Mangifera Indica</i> is wrong; genus capital, epithet small; <b>separate</b> underlines; author <b>at the end</b>.',
    'Code traps: <b>ICBN = plants</b>, <b>ICZN = animals</b>; <b>systematics</b> from Latin <b>systema</b>; <b>Systema Naturae</b> by Linnaeus.',
    'Hierarchy traps: <b>species lowest</b>, <b>kingdom highest</b>; plants use <b>Division</b>; common characters <b>decrease</b> upwards; genus never comes before species.',
    'Example traps: cat <b>Felidae</b> vs dog <b>Canidae</b>; potato and brinjal both <b><i>Solanum</i></b>; housefly <b>Diptera, Insecta</b>; mango <b>Sapindales</b>; wheat <b>Poaceae, Poales</b>.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch1-assets/ncert-fig-1-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Taxonomic Hierarchy', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Kingdom, Phylum or Division, Class, Order, Family, Genus, Species', src:'ncert-fig-1-1.jpg', ncert:'Fig. 1.1'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
