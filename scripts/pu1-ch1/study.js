/* PU-I Chapter 1 — The Living World: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 1 (reprint 2026-27, sections 1.1-1.2, Table 1.1, Fig. 1.1, unit opener on Ernst Mayr)
   + Narendra Sir's BAIO notes. Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const topics = [
  {id:'diversity', name:'Diversity in the Living World'},
  {id:'naming', name:'Identification & Nomenclature'},
  {id:'binomial', name:'Binomial Nomenclature'},
  {id:'classification', name:'Classification & Taxa'},
  {id:'taxonomy', name:'Taxonomy & Systematics'},
  {id:'hierarchy', name:'Taxonomic Hierarchy'},
  {id:'lower', name:'Species, Genus & Family'},
  {id:'higher', name:'Order to Kingdom'}
];

const study = {
  'diversity': {
    recap: [
      `The living world shows an amazing <b>diversity</b> of organisms in habitats from cold mountains to <b>hot springs</b>`,
      `Two questions in "what is life?": a <b>technical</b> one (living vs non-living) and a <b>philosophical</b> one (purpose of life)`,
      `Each different kind of plant, animal or organism represents a <b>species</b>`,
      `Known and described species: <b>1.7-1.8 million</b>; this number and types of organisms is <b>biodiversity</b>`,
      `New organisms are <b>continuously being identified</b>, in new areas and even in old ones`
    ],
    sections: [
      {h:'How Wonderful is the Living World', body:`The wide range of living types is amazing. Living organisms are found in extraordinary habitats: <b>cold mountains, deciduous forests, oceans, fresh water lakes, deserts</b> and <b>hot springs</b>. The galloping horse, migrating birds, the valley of flowers or an attacking shark evoke awe. Ecological <b>conflict and cooperation</b> among members of a population and among populations of a community, and even the <b>molecular traffic inside a cell</b>, make us reflect on what life is.`},
      {h:'What is Living?', body:`The question "what indeed is life?" has two implicit questions. The first is <b>technical</b>: what living is as opposed to <b>non-living</b>. The second is <b>philosophical</b>: what the <b>purpose of life</b> is. As scientists, we do not attempt the second question; we reflect only on <b>what is living</b>.`},
      {h:'Species and Biodiversity', body:`A larger area of observation shows a greater range of organisms; a <b>dense forest</b> shows many more kinds than a garden. Each different kind of plant, animal or organism represents a <b>species</b>. The number of species known and described ranges between <b>1.7-1.8 million</b>. This refers to <b>biodiversity</b>, the number and types of organisms present on earth. As we explore new areas, and even old ones, <b>new organisms are continuously being identified</b>.`},
      {h:'Ernst Mayr', body:`<b>Ernst Mayr</b> (born <b>5 July 1904</b>, Kempten, Germany; died <b>2004</b> at the age of 100), the Harvard evolutionary biologist, is called <b>"The Darwin of the 20th century"</b>. He made the <b>origin of species diversity</b> the central question of evolutionary biology and pioneered the currently accepted definition of a <b>biological species</b>. He won the "triple crown" of biology: the <b>Balzan Prize (1983)</b>, the <b>International Prize for Biology (1994)</b> and the <b>Crafoord Prize (1999)</b>.`}
    ],
    table: {title:'Diversity at a Glance', headers:['Idea','Meaning','NCERT example'], rows:[
      ['Habitats','Places where organisms live','Cold mountains, oceans, deserts, hot springs'],
      ['Species','Each different kind of organism','Each kind of plant, animal or organism'],
      ['Biodiversity','Number and types of organisms on earth','1.7-1.8 million species described'],
      ['Technical question','Living vs non-living','Answered by scientists'],
      ['Philosophical question','Purpose of life','Not attempted by scientists']
    ]},
    keyList: {title:'Remember: Diversity', items:[
      'Species described: 1.7-1.8 million',
      'Biodiversity = number and types of organisms on earth',
      'New organisms are still being identified',
      'Ernst Mayr: "Darwin of the 20th century"'
    ]}
  },
  'naming': {
    recap: [
      `Local names <b>vary from place to place</b>, even within a country, and create confusion`,
      `Standardising names so an organism has the same name all over the world is <b>nomenclature</b>`,
      `Naming is possible only when the organism is described correctly: this is <b>identification</b>`,
      `Plants are named by the <b>ICBN</b> (International Code for Botanical Nomenclature)`,
      `Animals are named by the <b>ICZN</b> (International Code of Zoological Nomenclature)`
    ],
    sections: [
      {h:'Why We Need Standard Names', body:`There are millions of plants and animals; we know those in our own area by their <b>local names</b>. These local names <b>vary from place to place, even within a country</b>. Without a common way to refer to organisms there would be great confusion. Hence there is a need to <b>standardise the naming</b> of living organisms so that a particular organism is known by the <b>same name all over the world</b>.`},
      {h:'Nomenclature and Identification', body:`The process of standardising names is called <b>nomenclature</b>. Nomenclature or naming is only possible when the organism is <b>described correctly</b> and we know to what organism the name is attached. This is <b>identification</b>. So identification comes first, and naming follows it.`},
      {h:'International Codes', body:`Scientists have established procedures to assign a <b>scientific name</b> to each known organism, acceptable to biologists all over the world. For <b>plants</b>, scientific names are based on agreed principles and criteria provided in the <b>International Code for Botanical Nomenclature (ICBN)</b>. Animal taxonomists have evolved the <b>International Code of Zoological Nomenclature (ICZN)</b>.`},
      {h:'What Scientific Names Ensure', body:`Scientific names ensure that <b>each organism has only one name</b>. The description of any organism should enable people <b>in any part of the world</b> to arrive at the <b>same name</b>. They also ensure that such a name has <b>not been used for any other known organism</b>.`}
    ],
    table: {title:'Naming Terms', headers:['Term','Meaning','Note'], rows:[
      ['Local name','Name used in one area','Varies from place to place'],
      ['Identification','Describing an organism correctly','Comes before naming'],
      ['Nomenclature','Standardised naming of organisms','Same name all over the world'],
      ['ICBN','International Code for Botanical Nomenclature','For plants'],
      ['ICZN','International Code of Zoological Nomenclature','For animals']
    ]},
    keyList: {title:'Remember: Naming', items:[
      'Identification first, then nomenclature',
      'ICBN = plants; ICZN = animals',
      'One organism, one scientific name',
      'A scientific name is never reused for another organism'
    ]}
  },
  'binomial': {
    recap: [
      `Each scientific name has two components: the <b>generic name</b> and the <b>specific epithet</b>`,
      `This two-word system is <b>binomial nomenclature</b>, given by <b>Carolus Linnaeus</b>`,
      `Mango is <i>Mangifera indica</i>: <i>Mangifera</i> = genus, <i>indica</i> = specific epithet`,
      `Names are <b>Latin or Latinised</b>, printed in <b>italics</b> or <b>separately underlined</b> when handwritten`,
      `Genus starts with a <b>capital</b> letter, specific epithet with a <b>small</b> letter; author's name comes last, e.g., <i>Mangifera indica</i> Linn.`
    ],
    sections: [
      {h:'Two Components', body:`Biologists follow universally accepted principles to name organisms. Each name has two components: the <b>Generic name</b> and the <b>specific epithet</b>. This system of providing a name with two components is called <b>Binomial nomenclature</b>. It was given by <b>Carolus Linnaeus</b> and is practised by biologists all over the world; the two-word format was found <b>convenient</b>.`},
      {h:'Example: Mango', body:`The scientific name of mango is written as <b><i>Mangifera indica</i></b>. In this name <b><i>Mangifera</i></b> represents the <b>genus</b>, while <b><i>indica</i></b> is a particular species, or a <b>specific epithet</b>.`},
      {h:'Universal Rules of Nomenclature', body:`1. Biological names are generally in <b>Latin</b> and written in <b>italics</b>; they are <b>Latinised</b> or derived from Latin irrespective of their origin. 2. The <b>first word</b> represents the <b>genus</b>; the <b>second</b> denotes the <b>specific epithet</b>. 3. Both words, when <b>handwritten</b>, are <b>separately underlined</b>, or printed in italics to show their Latin origin. 4. The genus starts with a <b>capital letter</b> and the specific epithet with a <b>small letter</b>.`},
      {h:'Name of the Author', body:`The <b>name of the author</b> appears after the specific epithet, at the <b>end</b> of the biological name, in an <b>abbreviated form</b>, e.g., <i>Mangifera indica</i> <b>Linn.</b> It indicates that this species was <b>first described by Linnaeus</b>. So <i>Mangifera Indica</i> is written wrongly; <i>Mangifera indica</i> is correct.`}
    ],
    table: {title:'Rules of Binomial Nomenclature', headers:['Rule','Correct','Wrong'], rows:[
      ['Language','Latin or Latinised','Local language'],
      ['Order of words','Genus first, specific epithet second','Epithet first'],
      ['Printed','<i>Mangifera indica</i> (italics)','Mangifera indica (plain)'],
      ['Handwritten','Each word underlined separately','One line under both words'],
      ['Capitals','<i>Mangifera indica</i>','<i>Mangifera Indica</i>, <i>mangifera indica</i>'],
      ['Author','<i>Mangifera indica</i> Linn. (at the end)','Linn. <i>Mangifera indica</i>']
    ]},
    keyList: {title:'Remember: Binomial', items:[
      'Binomial = genus + specific epithet (Linnaeus)',
      '<i>Mangifera indica</i>: genus Mangifera, epithet indica',
      'Italics in print; separate underlines by hand',
      'Capital genus, small epithet; Linn. at the end'
    ]}
  },
  'classification': {
    recap: [
      `It is nearly impossible to study all organisms, so we group them: <b>classification</b>`,
      `Classification groups anything into convenient categories based on <b>easily observable characters</b>`,
      `Dogs, cats, mammals, wheat, rice, plants, animals are convenient categories called <b>taxa</b>`,
      `Taxa can indicate categories at <b>very different levels</b>: plants, wheat, animals, mammals, dogs`,
      `A dog is a mammal and mammals are animals: <b>animals, mammals and dogs</b> are taxa at different levels`
    ],
    sections: [
      {h:'What is Classification?', body:`Since it is nearly impossible to study all the living organisms, we need some means to make it possible. This process is <b>classification</b>. Classification is the process by which anything is grouped into <b>convenient categories</b> based on some <b>easily observable characters</b>. For example, we easily recognise groups such as plants or animals or dogs, cats or insects.`},
      {h:'Categories Bring a Picture', body:`The moment we use a group name, we associate certain characters with the organism. Think of a <b>dog</b> and each of us sees dogs, not cats; think of <b>Alsatians</b> and we know exactly what we mean. Say <b>mammals</b> and we think of animals with <b>external ears and body hair</b>. Say <b>wheat</b> and we picture wheat plants, not rice.`},
      {h:'Taxa', body:`'Dogs', 'Cats', 'Mammals', 'Wheat', 'Rice', 'Plants', 'Animals', etc., are convenient categories we use to study organisms. The scientific term for these categories is <b>taxa</b> (singular: <b>taxon</b>).`},
      {h:'Taxa at Different Levels', body:`Taxa can indicate categories at <b>very different levels</b>. 'Plants' form a taxon; 'wheat' is also a taxon. Similarly 'animals', 'mammals' and 'dogs' are all taxa, but a <b>dog is a mammal</b> and <b>mammals are animals</b>. Therefore 'animals', 'mammals' and 'dogs' represent <b>taxa at different levels</b>.`}
    ],
    table: {title:'Taxa at Different Levels', headers:['Taxon','Level','Contains'], rows:[
      ['Animals','Highest (kingdom level)','Mammals and all other animals'],
      ['Mammals','Middle (class level)','Dogs, cats and other mammals'],
      ['Dogs','Lower','Alsatians and other breeds'],
      ['Plants','Highest (kingdom level)','Wheat, rice and all other plants'],
      ['Wheat','Lower','Wheat plants only']
    ]},
    keyList: {title:'Remember: Classification', items:[
      'Classification = grouping by easily observable characters',
      'Taxa = convenient categories (singular taxon)',
      'Mammals: external ears and body hair',
      'Dog ⊂ mammals ⊂ animals: taxa at different levels'
    ]}
  },
  'taxonomy': {
    recap: [
      `Classifying organisms into different taxa based on characteristics is <b>taxonomy</b>`,
      `Basis of modern taxonomy: <b>external and internal structure, cell structure, development process</b> and <b>ecological information</b>`,
      `Processes basic to taxonomy: <b>characterisation, identification, classification</b> and <b>nomenclature</b>`,
      `The earliest classifications were based on the <b>uses</b> of organisms for food, clothing and shelter`,
      `<b>Systematics</b> (Latin <i>systema</i>) studies diversity and <b>relationships</b>, including <b>evolutionary relationships</b>`
    ],
    sections: [
      {h:'Taxonomy', body:`Based on characteristics, all living organisms can be classified into different taxa. This process of classification is <b>taxonomy</b>. <b>External and internal structure</b>, along with the <b>structure of cell</b>, <b>development process</b> and <b>ecological information</b> of organisms are essential and form the basis of modern taxonomic studies.`},
      {h:'Basic Processes of Taxonomy', body:`<b>Characterisation, identification, classification and nomenclature</b> are the processes that are basic to taxonomy. Taxonomic studies of plants and animals are useful in <b>agriculture, forestry, industry</b> and in knowing our <b>bio-resources</b> and their diversity.`},
      {h:'Taxonomy is Not New', body:`Human beings have always wanted to know more about the various kinds of organisms, particularly with reference to <b>their own use</b>. In early days humans needed sources for their basic needs of <b>food, clothing and shelter</b>. Hence the <b>earliest classifications were based on the 'uses'</b> of various organisms.`},
      {h:'Systematics', body:`Humans were interested not only in kinds of organisms and their diversities, but also in the <b>relationships among them</b>. This branch of study is <b>systematics</b>, from the Latin word <b><i>systema</i></b>, meaning <b>systematic arrangement</b> of organisms. Linnaeus used <b><i>Systema Naturae</i></b> as the title of his publication. The scope of systematics was later enlarged to include <b>identification, nomenclature and classification</b>. Systematics takes into account <b>evolutionary relationships</b> between organisms.`}
    ],
    table: {title:'Taxonomy vs Systematics', headers:['Feature','Taxonomy','Systematics'], rows:[
      ['Meaning','Classification of organisms into taxa','Study of diversity and relationships'],
      ['Basic processes','Characterisation, identification, classification, nomenclature','Identification, nomenclature, classification (enlarged scope)'],
      ['Considers','Structure, cell, development, ecology','Evolutionary relationships'],
      ['Earliest basis','Uses of organisms (food, clothing, shelter)','Relationships among organisms'],
      ['Word origin','—','Latin <i>systema</i> (systematic arrangement)'],
      ['Book linked','—','<i>Systema Naturae</i> (Linnaeus)']
    ]},
    keyList: {title:'Remember: Taxonomy', items:[
      'Taxonomy = characterisation, identification, classification, nomenclature',
      'Earliest classification: based on uses',
      'Systematics: Latin systema; relationships',
      'Systema Naturae: Linnaeus'
    ]}
  },
  'hierarchy': {
    recap: [
      `Classification is a <b>hierarchy of steps</b>; each step is a <b>rank or category</b>`,
      `Each category is a <b>taxonomic category</b>; all categories together form the <b>taxonomic hierarchy</b>`,
      `Each category or rank is a <b>unit of classification</b> called a <b>taxon</b> (pl. taxa)`,
      `Common categories: <b>kingdom, phylum/division, class, order, family, genus, species</b>; species is the <b>lowest</b>`,
      `Going up from species to kingdom, <b>common characteristics decrease</b> and classification becomes <b>more complex</b>`
    ],
    sections: [
      {h:'Taxonomic Categories', body:`Classification is not a single step process but involves a <b>hierarchy of steps</b> in which each step represents a <b>rank or category</b>. Since the category is part of the overall taxonomic arrangement, it is called the <b>taxonomic category</b>, and all categories together constitute the <b>taxonomic hierarchy</b>. Each category, a <b>unit of classification</b>, represents a rank and is termed a <b>taxon (pl. taxa)</b>.`},
      {h:'Insects as an Example', body:`<b>Insects</b> are a group of organisms sharing common features like <b>three pairs of jointed legs</b>. They are recognisable concrete objects which can be classified, and so were given a rank or category. Groups represent category; category denotes rank; each rank is a unit of classification. These taxonomic groups are <b>distinct biological entities</b> and <b>not merely morphological aggregates</b>.`},
      {h:'The Seven Common Categories', body:`Taxonomic studies have led to common categories: <b>kingdom, phylum or division (for plants), class, order, family, genus and species</b>. All organisms have <b>species as the lowest category</b>. To place an organism in these categories, the basic requirement is <b>knowledge of characters</b> of an individual or group; it helps find <b>similarities and dissimilarities</b>. NCERT Fig. 1.1 shows the categories in <b>ascending order</b> from species to kingdom; taxonomists have also developed <b>sub-categories</b>.`},
      {h:'Trend in the Hierarchy', body:`As we go higher from species to kingdom, the <b>number of common characteristics goes on decreasing</b>. <b>Lower the taxa, more are the characteristics</b> that the members share. <b>Higher the category, greater is the difficulty</b> of determining the relationship to other taxa at the same level. Hence the problem of classification becomes <b>more complex</b> at higher levels.`}
    ],
    table: {title:'Taxonomic Hierarchy (ascending, Fig. 1.1)', headers:['Rank','Category','Common characters'], rows:[
      ['7 (highest)','Kingdom','Fewest'],
      ['6','Phylum (animals) / Division (plants)','Few'],
      ['5','Class','Less'],
      ['4','Order','Moderate'],
      ['3','Family','More'],
      ['2','Genus','Many'],
      ['1 (lowest)','Species','Most']
    ]},
    keyList: {title:'Remember: Hierarchy', items:[
      'Species → Genus → Family → Order → Class → Phylum → Kingdom',
      'Division = phylum for plants',
      'Species is the lowest category',
      'Higher category = fewer common characters, harder to classify'
    ]}
  },
  'lower': {
    recap: [
      `<b>Species</b>: a group of individuals with <b>fundamental similarities</b>, distinguished from related species by <b>distinct morphological differences</b>`,
      `<i>indica, tuberosum, leo</i> are specific epithets; <i>Mangifera, Solanum, Panthera</i> are genera`,
      `<b>Genus</b>: a group of related species with <b>more characters in common</b> than species of other genera`,
      `Lion <i>(P. leo)</i>, leopard <i>(P. pardus)</i>, tiger <i>(P. tigris)</i>: genus <i>Panthera</i>; cats: genus <i>Felis</i>`,
      `<b>Family</b>: related genera, using <b>vegetative and reproductive</b> features; <i>Solanum, Petunia, Datura</i> in <b>Solanaceae</b>`
    ],
    sections: [
      {h:'Species', body:`Taxonomic studies consider a group of individual organisms with <b>fundamental similarities</b> as a <b>species</b>. One should be able to distinguish one species from closely related species based on <b>distinct morphological differences</b>. In <i>Mangifera indica</i> (mango), <i>Solanum tuberosum</i> (potato) and <i>Panthera leo</i> (lion), <b><i>indica, tuberosum</i> and <i>leo</i></b> are <b>specific epithets</b>, while <b><i>Mangifera, Solanum</i> and <i>Panthera</i></b> are <b>genera</b>, a higher level of taxon.`},
      {h:'One Genus, Many Epithets', body:`Each genus may have <b>one or more</b> specific epithets representing different organisms with morphological similarities. <i>Panthera</i> has another specific epithet, <b><i>tigris</i></b>; <i>Solanum</i> includes <b><i>nigrum</i></b> and <b><i>melongena</i></b>. Human beings belong to the species <b><i>sapiens</i></b> in the genus <b><i>Homo</i></b>, so the scientific name of man is <b><i>Homo sapiens</i></b>.`},
      {h:'Genus', body:`<b>Genus</b> comprises a group of <b>related species</b> which has <b>more characters in common</b> compared to species of other genera; genera are <b>aggregates of closely related species</b>. <b>Potato and brinjal</b> are two different species but both belong to the genus <b><i>Solanum</i></b>. <b>Lion (<i>Panthera leo</i>), leopard (<i>P. pardus</i>) and tiger (<i>P. tigris</i>)</b> are all species of the genus <b><i>Panthera</i></b>, which differs from the genus <b><i>Felis</i></b> that includes <b>cats</b>.`},
      {h:'Family', body:`<b>Family</b> has a group of <b>related genera</b> with still <b>less number of similarities</b> than genus and species. Families are characterised on the basis of both <b>vegetative and reproductive features</b> of plant species. Plant genera <b><i>Solanum, Petunia</i> and <i>Datura</i></b> are placed in the family <b>Solanaceae</b>. Among animals, genus <i>Panthera</i> (lion, tiger, leopard) is put with genus <i>Felis</i> (cats) in the family <b>Felidae</b>. A <b>cat</b> and a <b>dog</b> show some similarities and differences, so they are in two families: <b>Felidae and Canidae</b>.`}
    ],
    table: {title:'Species, Genus and Family Examples', headers:['Organism','Species (epithet)','Genus','Family'], rows:[
      ['Potato','<i>tuberosum</i>','<i>Solanum</i>','Solanaceae'],
      ['Brinjal','<i>melongena</i>','<i>Solanum</i>','Solanaceae'],
      ['Lion','<i>leo</i>','<i>Panthera</i>','Felidae'],
      ['Tiger','<i>tigris</i>','<i>Panthera</i>','Felidae'],
      ['Leopard','<i>pardus</i>','<i>Panthera</i>','Felidae'],
      ['Cat','—','<i>Felis</i>','Felidae'],
      ['Dog','—','—','Canidae']
    ]},
    keyList: {title:'Remember: Lower Taxa', items:[
      'Species: fundamental similarities, distinct morphological differences',
      '<i>Solanum</i>: potato, brinjal, nigrum; <i>Panthera</i>: leo, pardus, tigris',
      'Solanaceae: Solanum, Petunia, Datura',
      'Felidae (cat, lion) vs Canidae (dog)'
    ]}
  },
  'higher': {
    recap: [
      `<b>Order</b>: an assemblage of families with a few similar characters; Convolvulaceae and Solanaceae are in <b>Polymoniales</b>`,
      `Animal order <b>Carnivora</b> includes families <b>Felidae and Canidae</b>`,
      `<b>Class</b>: related orders; Primata (monkey, gorilla, gibbon) and Carnivora are in class <b>Mammalia</b>`,
      `<b>Phylum</b>: classes with notochord and dorsal hollow neural system form phylum <b>Chordata</b>; in plants the rank is <b>Division</b>`,
      `<b>Kingdom</b>: the highest category; <b>Animalia</b> for animals, <b>Plantae</b> for plants`
    ],
    sections: [
      {h:'Order', body:`Species, genus and family are based on a number of similar characters. Generally, order and higher categories are identified based on <b>aggregates of characters</b>. <b>Order</b> is the <b>assemblage of families</b> which show <b>a few similar characters</b>, fewer than among genera of a family. Plant families <b>Convolvulaceae and Solanaceae</b> are included in the order <b>Polymoniales</b>, mainly based on <b>floral characters</b>. The animal order <b>Carnivora</b> includes families like <b>Felidae and Canidae</b>.`},
      {h:'Class', body:`<b>Class</b> includes <b>related orders</b>. Order <b>Primata</b>, comprising <b>monkey, gorilla and gibbon</b>, is placed in class <b>Mammalia</b> along with order <b>Carnivora</b>, which includes <b>tiger, cat and dog</b>. Class Mammalia has other orders also.`},
      {h:'Phylum or Division', body:`Classes comprising <b>fishes, amphibians, reptiles, birds and mammals</b> constitute the next higher category, <b>Phylum</b>. Based on common features like the presence of <b>notochord</b> and <b>dorsal hollow neural system</b>, they are included in phylum <b>Chordata</b>. In plants, classes with a few similar characters are assigned to a higher category called <b>Division</b>.`},
      {h:'Kingdom', body:`All animals belonging to various phyla are assigned to the highest category, <b>Kingdom Animalia</b>. <b>Kingdom Plantae</b> comprises all plants from various divisions. NCERT <b>Table 1.1</b> places <b>man, housefly, mango and wheat</b> in their categories: e.g., man is <i>Homo sapiens</i>, family Hominidae, order Primata, class Mammalia, phylum Chordata.`}
    ],
    table: {title:'Table 1.1: Organisms with their Taxonomic Categories', headers:['Common name','Biological name','Genus','Family','Order','Class','Phylum / Division'], rows:[
      ['Man','<i>Homo sapiens</i>','<i>Homo</i>','Hominidae','Primata','Mammalia','Chordata'],
      ['Housefly','<i>Musca domestica</i>','<i>Musca</i>','Muscidae','Diptera','Insecta','Arthropoda'],
      ['Mango','<i>Mangifera indica</i>','<i>Mangifera</i>','Anacardiaceae','Sapindales','Dicotyledonae','Angiospermae'],
      ['Wheat','<i>Triticum aestivum</i>','<i>Triticum</i>','Poaceae','Poales','Monocotyledonae','Angiospermae']
    ]},
    keyList: {title:'Remember: Higher Taxa', items:[
      'Polymoniales: Convolvulaceae + Solanaceae (floral characters)',
      'Carnivora: Felidae + Canidae; Primata: monkey, gorilla, gibbon',
      'Chordata: notochord + dorsal hollow neural system',
      'Mango: Anacardiaceae, Sapindales; wheat: Poaceae, Poales'
    ]}
  }
};

module.exports = { topics, study };
