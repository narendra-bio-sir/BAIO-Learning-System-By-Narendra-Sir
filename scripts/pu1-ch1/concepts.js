/* PU-I Ch1 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 1 (rationalised, reprint 2026-27). */
module.exports = {
  'diversity': {
    hook:'A shark in the ocean, a lichen on a cold rock and bacteria in a hot spring are all alive. With more than 1.7 million known kinds, how do scientists even begin to study them?',
    chain:[
      'Living organisms occupy extraordinary habitats: cold mountains, forests, oceans, lakes, deserts and hot springs.',
      'Each different kind of plant, animal or organism is a species.',
      'About 1.7-1.8 million species are known and described; this number and types of organisms is biodiversity.',
      'New organisms are still being identified, in new areas and even in old ones.',
      'Such huge diversity needs systems of identification, nomenclature and classification.'
    ],
    misconceptions:[
      {wrong:'All species on earth have already been discovered.', right:'New organisms are continuously being identified as we explore new areas and even old ones.'},
      {wrong:'Biology tries to answer the purpose of life.', right:'Scientists answer only the technical question of what is living; the purpose of life is a philosophical question.'},
      {wrong:'Biodiversity means only the number of animals.', right:'Biodiversity is the number and types of all organisms present on earth.'}
    ],
    analogy:'The living world is like a library with 1.7 million books and new ones arriving every day; without a catalogue nobody could ever find a book.',
    analytical:[
      {q:'Why does the number of kinds of organisms you see increase when you visit a dense forest?', a:'A larger and richer area holds more species, so the range and variety of organisms observed increases.'},
      {q:'Why is Ernst Mayr called the "Darwin of the 20th century"?', a:'He made the origin of species diversity the central question of evolutionary biology and pioneered the accepted definition of a biological species.'}
    ]
  },
  'naming': {
    hook:'The same plant may have a different local name in every district of Karnataka. How can a scientist in Japan know exactly which plant you mean?',
    chain:[
      'Local names vary from place to place, even within a country, causing confusion.',
      'So names must be standardised so one organism has one name all over the world: nomenclature.',
      'A name can be attached only after the organism is described correctly: identification.',
      'Plants are named by the ICBN; animals by the ICZN.',
      'Scientific names ensure one name per organism, the same name everywhere, and no reuse for another organism.'
    ],
    misconceptions:[
      {wrong:'Nomenclature comes before identification.', right:'An organism must first be described correctly (identification); only then can a name be given.'},
      {wrong:'The same code is used to name plants and animals.', right:'Plants follow the ICBN and animals follow the ICZN.'},
      {wrong:'One organism can have two valid scientific names.', right:'Scientific names ensure that each organism has only one name.'}
    ],
    analogy:'A scientific name is like an Aadhaar number: local nicknames vary, but one unique number identifies one person everywhere.',
    analytical:[
      {q:'Why are local names not suitable for scientific communication?', a:'They vary from place to place, even within a country, so the same organism may have many names and cause confusion.'},
      {q:'What do scientific names ensure?', a:'Each organism has only one name, people anywhere arrive at the same name from its description, and the name is not used for any other organism.'}
    ]
  },
  'binomial': {
    hook:'Mango is written as Mangifera indica Linn. Why two words in italics, one capital letter, and who is "Linn."?',
    chain:[
      'Every scientific name has two parts: the generic name and the specific epithet.',
      'This two-word system is binomial nomenclature, given by Carolus Linnaeus.',
      'In Mangifera indica, Mangifera is the genus and indica the specific epithet.',
      'Names are Latin or Latinised, italicised in print, and each word is underlined separately when handwritten.',
      'The genus starts with a capital, the epithet with a small letter, and the abbreviated author name comes at the end.'
    ],
    misconceptions:[
      {wrong:'Both words of a scientific name start with a capital letter.', right:'Only the genus starts with a capital; the specific epithet starts with a small letter (Mangifera indica).'},
      {wrong:'A handwritten scientific name is underlined with one continuous line.', right:'Both words are separately underlined when handwritten.'},
      {wrong:'The author\'s name is written before the genus.', right:'The author\'s name appears at the end, after the specific epithet, in abbreviated form (Linn.).'}
    ],
    analogy:'A binomial name is like your surname and first name: the surname (genus) is shared by the family, the first name (epithet) picks out one member.',
    analytical:[
      {q:'Which is correctly written: Mangifera Indica or Mangifera indica? Why?', a:'Mangifera indica, because the specific epithet must start with a small letter.'},
      {q:'What does "Linn." in Mangifera indica Linn. indicate?', a:'That the species was first described by Linnaeus; the author\'s name is written in abbreviated form at the end.'}
    ]
  },
  'classification': {
    hook:'When someone says "mammal", you picture an animal with ears and hair, not a fish. How does one word carry so much information?',
    chain:[
      'Studying every organism separately is nearly impossible.',
      'So we group organisms into convenient categories using easily observable characters: classification.',
      'Each category brings a set of characters to mind, e.g., mammals have external ears and body hair.',
      'These categories (plants, animals, mammals, dogs, wheat) are called taxa.',
      'Taxa exist at different levels: dogs are mammals, and mammals are animals.'
    ],
    misconceptions:[
      {wrong:'Taxa are only the highest groups like plants and animals.', right:'Taxa can be at very different levels: plants and wheat are both taxa, as are animals, mammals and dogs.'},
      {wrong:'Classification is based on hidden molecular characters only.', right:'NCERT defines classification as grouping into convenient categories based on easily observable characters.'},
      {wrong:'Dogs, mammals and animals are taxa of the same level.', right:'They are taxa at different levels, since a dog is a mammal and mammals are animals.'}
    ],
    analogy:'Classification is like arranging a supermarket: groceries, then dairy, then milk, then one brand of milk, each shelf label a taxon at a different level.',
    analytical:[
      {q:'Why do we classify living organisms?', a:'Because it is nearly impossible to study all organisms individually; grouping them into categories makes their study possible and convenient.'},
      {q:'Give an example of taxa at three different levels.', a:'Animals, mammals and dogs: a dog is a mammal and mammals are animals.'}
    ]
  },
  'taxonomy': {
    hook:'Early humans sorted plants as "food", "medicine" or "poison". Modern scientists sort them by cells, development and evolution. What changed?',
    chain:[
      'Classifying organisms into different taxa based on characteristics is taxonomy.',
      'Modern taxonomy uses external and internal structure, cell structure, development process and ecological information.',
      'Characterisation, identification, classification and nomenclature are the basic processes of taxonomy.',
      'The earliest classifications were based on the uses of organisms for food, clothing and shelter.',
      'Systematics studies the relationships among organisms, including evolutionary relationships.'
    ],
    misconceptions:[
      {wrong:'Taxonomy is a new science.', right:'Taxonomy is not new; humans have always classified organisms, first on the basis of their uses.'},
      {wrong:'Taxonomy and systematics mean exactly the same thing.', right:'Systematics also takes into account the relationships, including evolutionary relationships, among organisms.'},
      {wrong:'Modern taxonomy uses only external appearance.', right:'It uses external and internal structure, cell structure, development process and ecological information.'}
    ],
    analogy:'Taxonomy is sorting a family photo album by who looks alike; systematics also draws the family tree showing who is related to whom.',
    analytical:[
      {q:'Name the four processes basic to taxonomy.', a:'Characterisation, identification, classification and nomenclature.'},
      {q:'From which word is "systematics" derived and what does it mean?', a:'From the Latin "systema", meaning systematic arrangement of organisms; Linnaeus titled his book Systema Naturae.'}
    ]
  },
  'hierarchy': {
    hook:'Your address goes from house number to street, city, state and country. Living organisms also have such an address. What are its levels?',
    chain:[
      'Classification is a hierarchy of steps; each step is a rank or taxonomic category.',
      'All categories together make the taxonomic hierarchy; each unit is a taxon.',
      'The common categories are kingdom, phylum/division, class, order, family, genus and species.',
      'Species is the lowest category; kingdom is the highest.',
      'Going up the hierarchy, common characters decrease and classification becomes more complex.'
    ],
    misconceptions:[
      {wrong:'Members of a higher category share more characters.', right:'Lower the taxon, more the shared characters; higher categories share fewer characters.'},
      {wrong:'Plants have a phylum just like animals.', right:'In plants the category equivalent to phylum is called Division.'},
      {wrong:'Taxonomic groups are just morphological aggregates.', right:'NCERT says they are distinct biological entities and not merely morphological aggregates.'}
    ],
    analogy:'The hierarchy is like a postal address: the country (kingdom) holds millions of people with little in common, the house (species) holds a few who share almost everything.',
    analytical:[
      {q:'Identify the correct sequence: (a) Species-Order-Phylum-Kingdom (b) Genus-Species-Order-Kingdom (c) Species-Genus-Order-Phylum.', a:'(a) and (c) are in correct ascending order; (b) is wrong because genus is placed below species.'},
      {q:'Why does classification become more complex at higher levels?', a:'Higher categories share fewer characters, so it is harder to determine their relationship to other taxa at the same level.'}
    ]
  },
  'lower': {
    hook:'Potato and brinjal look nothing alike on your plate, yet scientists put them in the same genus. Why?',
    chain:[
      'A species is a group of individuals with fundamental similarities, separated from related species by distinct morphological differences.',
      'A genus is a group of related species sharing more characters than with species of other genera.',
      'Potato (Solanum tuberosum) and brinjal (Solanum melongena) are species of genus Solanum.',
      'A family is a group of related genera, characterised by vegetative and reproductive features in plants.',
      'Solanum, Petunia and Datura are in Solanaceae; Panthera and Felis are in Felidae; dogs are in Canidae.'
    ],
    misconceptions:[
      {wrong:'Lion, tiger and cat belong to the same genus.', right:'Lion, tiger and leopard are in genus Panthera; cats are in genus Felis. Both genera are in family Felidae.'},
      {wrong:'Cat and dog belong to the same family.', right:'Cat belongs to Felidae and dog to Canidae, though both are in order Carnivora.'},
      {wrong:'A genus always has only one species.', right:'A genus may have one or more specific epithets, e.g., Panthera leo, P. pardus and P. tigris.'}
    ],
    analogy:'Species, genus and family are like siblings, cousins and the extended family: closest relatives share the most features.',
    analytical:[
      {q:'Why are potato and brinjal placed in the same genus?', a:'They are different species but share more characters with each other than with species of other genera, so both are in Solanum.'},
      {q:'On what basis are plant families characterised?', a:'On both vegetative and reproductive features of plant species.'}
    ]
  },
  'higher': {
    hook:'Tiger, cat and dog are in the same order, and a human is in the same class as all three. What decides these bigger groups?',
    chain:[
      'Order and higher categories are identified using aggregates of characters.',
      'Order: families with a few similar characters; Polymoniales has Convolvulaceae and Solanaceae; Carnivora has Felidae and Canidae.',
      'Class: related orders; Primata and Carnivora are in class Mammalia.',
      'Phylum: classes with notochord and dorsal hollow neural system form Chordata; plants have Division instead.',
      'Kingdom: the highest category, Animalia or Plantae.'
    ],
    misconceptions:[
      {wrong:'Order Polymoniales is decided by leaf characters.', right:'Convolvulaceae and Solanaceae are placed in Polymoniales mainly based on floral characters.'},
      {wrong:'Housefly belongs to class Mammalia.', right:'Housefly (Musca domestica) belongs to class Insecta, phylum Arthropoda.'},
      {wrong:'Mango and wheat are in the same class.', right:'Mango is in Dicotyledonae and wheat in Monocotyledonae, though both are in Angiospermae.'}
    ],
    analogy:'Higher taxa are like a school: sections (families) form a class (order), classes form a wing (class), wings form the school (phylum) under one board (kingdom).',
    analytical:[
      {q:'Which features place fishes, amphibians, reptiles, birds and mammals in one phylum?', a:'The presence of notochord and dorsal hollow neural system, which places them in phylum Chordata.'},
      {q:'Give the family and order of mango and wheat from Table 1.1.', a:'Mango: Anacardiaceae, Sapindales; wheat: Poaceae, Poales.'}
    ]
  }
};
