/* PU-I Ch7 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 7 (rationalised, reprint 2026-27). */
module.exports = {
  'organisation': {
    hook:'An Amoeba does everything with one cell, yet your body uses billions. How do so many cells avoid chaos?',
    chain:[
      'In unicellular organisms one cell performs all functions.',
      'In multicellular animals similar cells with intercellular substances form a tissue.',
      'Complex animals have only four basic tissue types, arranged to form organs like stomach and heart.',
      'Two or more organs with a common function form an organ system.',
      'This split of work is division of labour and keeps the whole body alive.'
    ],
    misconceptions:[
      {wrong:'Complex animals have dozens of basic tissue types.', right:'All complex animals consist of only four basic types of tissues.'},
      {wrong:'Each organ is made of a single tissue.', right:'Each organ has one or more tissues; the heart has all four: epithelial, connective, muscular and neural.'},
      {wrong:'Anatomy means the study of external features.', right:'Morphology is external form; anatomy conventionally means the morphology of internal organs.'}
    ],
    analogy:'An organism is like a school: students (cells) form classes (tissues), classes form departments (organs), and departments run the school together (organ systems).',
    analytical:[
      {q:'Why is the heart a good example of an organ?', a:'It is made of all four tissue types (epithelial, connective, muscular, neural) organised in a specific pattern to do one job, pumping blood.'},
      {q:'What is the advantage of division of labour?', a:'It allows more efficient and better coordinated activities of millions of cells and ensures survival of the body as a whole.'}
    ]
  },
  'frog': {
    hook:'Frogs vanish in May and in December, then reappear when the rains come. Where do they go, and why?',
    chain:[
      'Frogs live on land and in freshwater; they are amphibians of phylum Chordata.',
      'The common Indian frog is Rana tigrina.',
      'They are poikilotherms: body temperature changes with the surroundings.',
      'To escape extreme heat and cold they rest in deep burrows: aestivation in summer, hibernation in winter.',
      'They change colour to hide from enemies: camouflage, a protective coloration NCERT calls mimicry.'
    ],
    misconceptions:[
      {wrong:'Aestivation is winter sleep.', right:'Aestivation is summer sleep; hibernation is winter sleep.'},
      {wrong:'Frogs maintain a constant body temperature.', right:'Frogs are poikilotherms (cold blooded); their body temperature varies with the environment.'},
      {wrong:'Frogs belong to class Reptilia.', right:'Frogs belong to class Amphibia of phylum Chordata.'}
    ],
    analogy:'A frog is like a battery-saving phone: in extreme heat or cold it switches to low-power mode in a burrow until conditions improve.',
    analytical:[
      {q:'Why are frogs called poikilotherms?', a:'Because they lack a constant body temperature; it varies with the temperature of the environment.'},
      {q:'How are frogs useful to man?', a:'They eat insects and protect crops, are a link in food chains and food webs, and their legs are eaten in some countries.'}
    ]
  },
  'morphology': {
    hook:'A frog never drinks a single drop of water. How does it stay hydrated?',
    chain:[
      'The skin is smooth, slippery and moist due to mucus.',
      'Water is absorbed through the skin, so the frog never drinks water.',
      'The body has head and trunk; neck and tail are absent.',
      'Eyes have a nictitating membrane; a tympanum receives sound.',
      'Forelimbs have four digits, hind limbs five webbed digits; males have vocal sacs and copulatory pads.'
    ],
    misconceptions:[
      {wrong:'Frogs have a short neck and tail.', right:'A neck and tail are absent; the body has only head and trunk.'},
      {wrong:'Forelimbs have five digits.', right:'Forelimbs end in four digits; hind limbs end in five digits.'},
      {wrong:'Female frogs have vocal sacs.', right:'Vocal sacs and the copulatory pad on the first digit of the forelimb are found only in males.'}
    ],
    analogy:'The nictitating membrane is like swimming goggles that the frog pulls over its eyes underwater.',
    analytical:[
      {q:'How can a male frog be distinguished from a female?', a:'Males have sound producing vocal sacs and a copulatory pad on the first digit of the forelimbs.'},
      {q:'Why are the hind limbs larger than the forelimbs?', a:'Hind limbs are larger and muscular with five webbed digits for leaping and swimming.'}
    ]
  },
  'digestion': {
    hook:'A frog eats insects whole with a flick of its tongue. Why is its gut so much shorter than a cow\'s?',
    chain:[
      'Frogs are carnivores, so the alimentary canal is short and the intestine reduced.',
      'Food goes mouth, buccal cavity, pharynx, oesophagus, stomach, intestine, rectum and out through the cloaca.',
      'The bilobed tongue captures food; HCl and gastric juices make chyme in the stomach.',
      'The duodenum receives bile and pancreatic juice through a common bile duct.',
      'Bile emulsifies fat, pancreatic juice digests carbohydrates and proteins, and villi absorb food.'
    ],
    misconceptions:[
      {wrong:'Bile is made in the gall bladder.', right:'Bile is secreted by the liver and stored in the gall bladder.'},
      {wrong:'Frogs have a long alimentary canal.', right:'It is short because frogs are carnivores and the intestine is reduced.'},
      {wrong:'Bile digests proteins.', right:'Bile emulsifies fat; pancreatic juice digests carbohydrates and proteins.'}
    ],
    analogy:'Bile acts like dish soap: it breaks big fat drops into tiny ones so enzymes can work.',
    analytical:[
      {q:'Why is the alimentary canal of a frog short?', a:'Frogs are carnivores, so the length of the intestine is reduced.'},
      {q:'Trace the path of food in a frog.', a:'Mouth → buccal cavity → pharynx → oesophagus → stomach → intestine (duodenum first) → rectum → cloaca.'}
    ]
  },
  'respcirc': {
    hook:'A frog can stay underwater for a long time without coming up for air. How does it breathe there?',
    chain:[
      'In water the skin exchanges gases by diffusion: cutaneous respiration.',
      'On land the buccal cavity, skin and lungs act together; lungs do pulmonary respiration.',
      'During aestivation and hibernation only the skin is used.',
      'The heart has three chambers, with sinus venosus and conus arteriosus.',
      'Hepatic and renal portal systems link liver-intestine and kidney-lower body; RBCs are nucleated.'
    ],
    misconceptions:[
      {wrong:'Frogs use lungs during hibernation.', right:'During aestivation and hibernation gaseous exchange takes place through the skin.'},
      {wrong:'The frog heart has four chambers.', right:'It has three chambers: two atria and one ventricle.'},
      {wrong:'Frog RBCs lack a nucleus like human RBCs.', right:'Frog RBCs are nucleated and contain haemoglobin.'}
    ],
    analogy:'The skin of a frog is like a second set of lungs spread over the whole body, always kept moist.',
    analytical:[
      {q:'Differentiate between cutaneous and pulmonary respiration.', a:'Cutaneous: through the moist skin by diffusion, in water and during aestivation; pulmonary: through the lungs, on land.'},
      {q:'What are the hepatic and renal portal systems?', a:'Special venous connections: hepatic portal between liver and intestine; renal portal between kidney and lower parts of the body.'}
    ]
  },
  'excretion': {
    hook:'In a male frog, one tube carries both urine and sperms. How is that possible?',
    chain:[
      'The excretory system has kidneys, ureters, cloaca and urinary bladder.',
      'Kidneys are compact, dark red and bean-like, on both sides of the vertebral column.',
      'Each kidney has many nephrons (uriniferous tubules).',
      'In males the ureter is a urinogenital duct; in females ureter and oviduct open separately.',
      'Frogs excrete urea and are ureotelic.'
    ],
    misconceptions:[
      {wrong:'Frogs are uricotelic.', right:'Frogs excrete urea and are ureotelic.'},
      {wrong:'In female frogs the ureter also carries ova.', right:'In females the ureters and oviducts open separately into the cloaca.'},
      {wrong:'The urinary bladder is dorsal to the rectum.', right:'The thin-walled urinary bladder lies ventral to the rectum.'}
    ],
    analogy:'In a male frog the ureter is like a shared road used by two kinds of traffic: urine and sperms.',
    analytical:[
      {q:'Mention the function of the ureters in frog (NCERT Exercise).', a:'They carry urine from kidneys to the cloaca; in males they also act as urinogenital duct carrying sperms.'},
      {q:'Why is the frog called ureotelic?', a:'Because it excretes its nitrogenous waste mainly as urea.'}
    ]
  },
  'coordination': {
    hook:'A frog spots a fly, aims and strikes in a fraction of a second. Which systems make this possible?',
    chain:[
      'Control and coordination uses both the neural system and endocrine glands.',
      'Endocrine glands include pituitary, thyroid, parathyroid, thymus, pineal, pancreatic islets, adrenals and gonads.',
      'The nervous system has CNS, PNS with 10 pairs of cranial nerves, and ANS.',
      'The brain has forebrain, midbrain with optic lobes, and hindbrain with cerebellum and medulla.',
      'Eyes and internal ears are well organised; other sense organs are cellular aggregations.'
    ],
    misconceptions:[
      {wrong:'Frogs have twelve pairs of cranial nerves.', right:'Frogs have ten pairs of cranial nerves.'},
      {wrong:'Optic lobes are in the forebrain.', right:'The midbrain is characterised by a pair of optic lobes.'},
      {wrong:'Frogs have an external ear.', right:'External ear is absent; only the tympanum is seen externally.'}
    ],
    analogy:'Nerves are like phone calls (fast, direct) and hormones are like letters by post (slower, reach many organs).',
    analytical:[
      {q:'Name the parts of the frog brain.', a:'Forebrain: olfactory lobes, cerebral hemispheres, diencephalon; midbrain: optic lobes; hindbrain: cerebellum, medulla oblongata.'},
      {q:'Which sense organs of the frog are well organised?', a:'Eyes and internal ears; the others (sensory papillae, taste buds, nasal epithelium) are cellular aggregations around nerve endings.'}
    ]
  },
  'reproduction': {
    hook:'A single female frog can lay up to 3000 eggs at once. Why does she need so many?',
    chain:[
      'Males have a pair of yellowish ovoid testes attached to the kidneys by mesorchium.',
      '10-12 vasa efferentia enter the kidneys and open into Bidder\'s canal, then the urinogenital duct.',
      'Females have ovaries near the kidneys with no functional connection; oviducts open separately into the cloaca.',
      'A female lays 2500-3000 ova; fertilisation is external, in water.',
      'The tadpole larva undergoes metamorphosis into the adult.'
    ],
    misconceptions:[
      {wrong:'Fertilisation in frogs is internal.', right:'Fertilisation is external and takes place in water.'},
      {wrong:'Ovaries are functionally connected to the kidneys.', right:'Ovaries are near the kidneys but have no functional connection with them.'},
      {wrong:'Vasa efferentia open directly into the cloaca.', right:'They enter the kidneys and open into Bidder\'s canal, which leads to the urinogenital duct.'}
    ],
    analogy:'Laying thousands of eggs in water is like buying many lottery tickets: most are lost, but a few become frogs.',
    analytical:[
      {q:'Trace the path of sperms in a male frog.', a:'Testis → vasa efferentia (10-12) → kidney → Bidder\'s canal → urinogenital duct → cloaca.'},
      {q:'Why does a female frog lay so many ova?', a:'Fertilisation and development are external in water, so many eggs and tadpoles are lost; large numbers ensure some survive.'}
    ]
  }
};
