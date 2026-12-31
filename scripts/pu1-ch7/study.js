/* PU-I Chapter 7 — Structural Organisation in Animals: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 7 (reprint 2026-27, sections 7.1-7.2, Figs. 7.1-7.4) + Narendra Sir's BAIO notes.
   Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const topics = [
  {id:'organisation', name:'Organ and Organ System'},
  {id:'frog', name:'Frog: Habit and Adaptations'},
  {id:'morphology', name:'External Morphology of Frog'},
  {id:'digestion', name:'Digestive System'},
  {id:'respcirc', name:'Respiration and Circulation'},
  {id:'excretion', name:'Excretory System'},
  {id:'coordination', name:'Control, Coordination & Sense Organs'},
  {id:'reproduction', name:'Reproductive Systems & Development'}
];

const study = {
  'organisation': {
    recap: [
      `A group of similar cells with <b>intercellular substances</b> performing a specific function is a <b>tissue</b>`,
      `All complex animals consist of only <b>four basic types of tissues</b>`,
      `Tissues in specific proportion and pattern form an <b>organ</b> (stomach, lung, heart, kidney)`,
      `Two or more organs performing a common function form an <b>organ system</b>; the work is split as <b>division of labour</b>`,
      `The <b>heart</b> contains all four tissues: <b>epithelial, connective, muscular and neural</b>`
    ],
    sections: [
      {h:'Unicellular to Multicellular', body:`In <b>unicellular</b> organisms, all functions like digestion, respiration and reproduction are performed by a <b>single cell</b>. In multicellular animals the same functions are carried out by <b>different groups of cells</b> in a well organised manner. <b><i>Hydra</i></b> has different types of cells, each type numbering in thousands; the <b>human body</b> is composed of <b>billions of cells</b>.`},
      {h:'Tissue, Organ and Organ System', body:`A group of <b>similar cells</b> along with <b>intercellular substances</b> performing a specific function is a <b>tissue</b>. All complex animals have only <b>four basic types of tissues</b>. These are organised in specific <b>proportion and pattern</b> to form an <b>organ</b> like stomach, lung, heart and kidney. When two or more organs perform a common function by their <b>physical and/or chemical interaction</b>, they form an <b>organ system</b>, e.g., digestive and respiratory systems.`},
      {h:'Division of Labour', body:`Cells, tissues, organs and organ systems <b>split up the work</b> in a way that exhibits <b>division of labour</b> and contributes to the <b>survival of the body as a whole</b>. Such organisation is essential for <b>more efficient and better coordinated</b> activities of the millions of cells of an organism. Each organ is made of <b>one or more types</b> of tissues; our <b>heart</b> has all four: <b>epithelial, connective, muscular and neural</b>.`},
      {h:'Evolutionary Trend; Morphology and Anatomy', body:`The complexity of organs and organ systems displays a discernable trend called the <b>evolutionary trend</b>. <b>Morphology</b> is the study of form or <b>externally visible features</b>; in animals it refers to the external appearance of organs or parts of the body. <b>Anatomy</b> is conventionally used for the study of the morphology of <b>internal organs</b> in animals. The <b>frog</b> is studied as a representative of <b>vertebrates</b>.`}
    ],
    table: {title:'Levels of Organisation', headers:['Level','Meaning','Example'], rows:[
      ['Cell','Basic unit; does all functions in unicellular organisms','Amoeba, cells of Hydra'],
      ['Tissue','Similar cells + intercellular substances, one function','Epithelial, connective, muscular, neural'],
      ['Organ','Tissues in specific proportion and pattern','Stomach, lung, heart, kidney'],
      ['Organ system','Two or more organs with a common function','Digestive, respiratory system'],
      ['Organism','All systems working together','Frog, human']
    ]},
    keyList: {title:'Remember: Organisation', items:[
      'Only four basic tissue types in complex animals',
      'Heart = epithelial + connective + muscular + neural',
      'Division of labour = survival of the body as a whole',
      'Morphology: external form; anatomy: internal organs'
    ]}
  },
  'frog': {
    recap: [
      `Frogs live on <b>land and in freshwater</b>; class <b>Amphibia</b>, phylum <b>Chordata</b>`,
      `The most common Indian frog is <b><i>Rana tigrina</i></b> (Indian bullfrog)`,
      `Frogs are <b>cold blooded</b> or <b>poikilotherms</b>: body temperature varies with the environment`,
      `Colour change to hide from enemies is <b>camouflage</b>; this protective coloration is called <b>mimicry</b>`,
      `Summer sleep is <b>aestivation</b>; winter sleep is <b>hibernation</b>, in deep burrows`
    ],
    sections: [
      {h:'Classification and Species', body:`Frogs can live both <b>on land and in freshwater</b> and belong to class <b>Amphibia</b> of phylum <b>Chordata</b>. The most common species of frog found in India is <b><i>Rana tigrina</i></b>, the <b>Indian bullfrog</b>.`},
      {h:'Poikilotherms', body:`Frogs do <b>not have a constant body temperature</b>; their body temperature <b>varies with the temperature of the environment</b>. Such animals are called <b>cold blooded</b> or <b>poikilotherms</b>.`},
      {h:'Camouflage and Mimicry', body:`Frogs change colour while in grasses and on dry land. They can <b>change colour to hide from their enemies</b> (<b>camouflage</b>). NCERT calls this <b>protective coloration</b> <b>mimicry</b>.`},
      {h:'Aestivation, Hibernation and Uses', body:`Frogs are not seen during <b>peak summer and winter</b>; they shelter in <b>deep burrows</b> to protect themselves from extreme heat and cold: <b>summer sleep (aestivation)</b> and <b>winter sleep (hibernation)</b>. Frogs are beneficial: they <b>eat insects and protect crops</b>, maintain <b>ecological balance</b> as an important link of <b>food chains and food webs</b>, and in some countries their <b>muscular legs</b> are used as food.`}
    ],
    table: {title:'Frog at a Glance', headers:['Feature','Detail','NCERT term'], rows:[
      ['Class / phylum','Amphibia / Chordata','Lives on land and in water'],
      ['Indian species','Indian bullfrog','<i>Rana tigrina</i>'],
      ['Body temperature','Varies with surroundings','Poikilotherm (cold blooded)'],
      ['Colour change','Hides from enemies','Camouflage; protective coloration = mimicry'],
      ['Peak summer','Rest in burrows','Aestivation (summer sleep)'],
      ['Peak winter','Rest in burrows','Hibernation (winter sleep)']
    ]},
    keyList: {title:'Remember: Frog', items:[
      '<i>Rana tigrina</i>: class Amphibia, phylum Chordata',
      'Poikilotherm = cold blooded',
      'Aestivation = summer sleep; hibernation = winter sleep',
      'Uses: eat insects, food-chain link, legs as food'
    ]}
  },
  'morphology': {
    recap: [
      `Skin is <b>smooth and slippery</b> due to <b>mucus</b> and always kept <b>moist</b>`,
      `Dorsal side <b>olive green with dark irregular spots</b>; ventral side <b>uniformly pale yellow</b>`,
      `The frog <b>never drinks water</b> but <b>absorbs it through the skin</b>`,
      `Body has <b>head and trunk</b>; <b>neck and tail are absent</b>; eyes have a <b>nictitating membrane</b>; <b>tympanum</b> receives sound`,
      `Forelimbs end in <b>four</b> digits, hind limbs in <b>five</b>; males have <b>vocal sacs</b> and a <b>copulatory pad</b> (sexual dimorphism)`
    ],
    sections: [
      {h:'Skin', body:`The skin is <b>smooth and slippery</b> due to the presence of <b>mucus</b>, and is always maintained in a <b>moist</b> condition. The <b>dorsal</b> side is generally <b>olive green with dark irregular spots</b>; the <b>ventral</b> side is <b>uniformly pale yellow</b>. The frog <b>never drinks water</b> but <b>absorbs it through the skin</b>.`},
      {h:'Head and Trunk', body:`The body of a frog is divisible into <b>head and trunk</b> (NCERT Fig. 7.1). A <b>neck and tail are absent</b>. Above the mouth, a pair of <b>nostrils</b> is present. <b>Eyes are bulged</b> and covered by a <b>nictitating membrane</b> that protects them while in water. On either side of the eyes a membranous <b>tympanum (ear)</b> receives sound signals.`},
      {h:'Limbs', body:`The forelimbs and hind limbs help in <b>swimming, walking, leaping and burrowing</b>. The <b>hind limbs end in five digits</b> and are <b>larger and more muscular</b> than the <b>forelimbs</b>, which end in <b>four digits</b>. Feet have <b>webbed digits</b> that help in swimming.`},
      {h:'Sexual Dimorphism', body:`Frogs exhibit <b>sexual dimorphism</b>. Male frogs can be distinguished by the presence of sound producing <b>vocal sacs</b> and a <b>copulatory pad</b> on the <b>first digit of the forelimbs</b>, which are <b>absent in female</b> frogs.`}
    ],
    table: {title:'External Features of Frog (Fig. 7.1)', headers:['Part','Feature','Function'], rows:[
      ['Skin','Smooth, slippery, moist (mucus)','Absorbs water; respiration'],
      ['Eyes','Bulged, nictitating membrane','Protects eyes in water'],
      ['Tympanum','Membranous, beside the eyes','Receives sound signals'],
      ['Forelimb','Four digits','Walking, leaping, burrowing'],
      ['Hind limb','Five webbed digits, larger, muscular','Swimming and leaping'],
      ['Vocal sacs, copulatory pad','Only in males','Sexual dimorphism']
    ]},
    keyList: {title:'Remember: Morphology', items:[
      'Never drinks water; absorbs through skin',
      'Neck and tail absent; head + trunk',
      'Forelimb 4 digits; hind limb 5 webbed digits',
      'Male: vocal sacs + copulatory pad on 1st digit of forelimb'
    ]}
  },
  'digestion': {
    recap: [
      `Digestive system = <b>alimentary canal + digestive glands</b>; the canal is <b>short</b> as frogs are <b>carnivores</b>`,
      `Path: <b>mouth → buccal cavity → pharynx → oesophagus → stomach → intestine → rectum → cloaca</b>`,
      `<b>Liver</b> secretes bile stored in the <b>gall bladder</b>; <b>pancreas</b> produces pancreatic juice`,
      `Food is captured by the <b>bilobed tongue</b>; <b>HCl and gastric juices</b> act in the stomach; partly digested food is <b>chyme</b>`,
      `Bile emulsifies <b>fat</b>; pancreatic juice digests <b>carbohydrates and proteins</b>; <b>villi and microvilli</b> absorb`
    ],
    sections: [
      {h:'Alimentary Canal', body:`The digestive system consists of the <b>alimentary canal and digestive glands</b>. The alimentary canal is <b>short</b> because frogs are <b>carnivores</b>, so the <b>length of the intestine is reduced</b>. The mouth opens into the <b>buccal cavity</b> that leads to the <b>oesophagus</b> through the <b>pharynx</b>. The oesophagus is a <b>short tube</b> opening into the <b>stomach</b>, which continues as the <b>intestine</b>, <b>rectum</b> and finally opens outside by the <b>cloaca</b> (NCERT Fig. 7.2).`},
      {h:'Digestive Glands', body:`The <b>liver</b> secretes <b>bile</b>, which is stored in the <b>gall bladder</b>. The <b>pancreas</b>, a digestive gland, produces <b>pancreatic juice</b> containing digestive enzymes.`},
      {h:'Digestion', body:`Food is captured by the <b>bilobed tongue</b>. Digestion takes place by the action of <b>HCl and gastric juices</b> secreted from the walls of the stomach. Partially digested food, <b>chyme</b>, passes to the first part of the small intestine, the <b>duodenum</b>. The duodenum receives <b>bile</b> from the gall bladder and <b>pancreatic juice</b> from the pancreas through a <b>common bile duct</b>. <b>Bile emulsifies fat</b>; <b>pancreatic juices digest carbohydrates and proteins</b>.`},
      {h:'Absorption and Egestion', body:`<b>Final digestion</b> takes place in the <b>intestine</b>. Digested food is absorbed by numerous finger-like folds in the inner wall of the intestine called <b>villi and microvilli</b>. The <b>undigested solid waste</b> moves into the <b>rectum</b> and passes out through the <b>cloaca</b>.`}
    ],
    table: {title:'Digestion in Frog', headers:['Part','Secretion / role','Acts on'], rows:[
      ['Bilobed tongue','Captures prey','—'],
      ['Stomach','HCl and gastric juices','Food → chyme'],
      ['Liver → gall bladder','Bile (via common bile duct)','Emulsifies fat'],
      ['Pancreas','Pancreatic juice','Carbohydrates and proteins'],
      ['Duodenum','Receives bile + pancreatic juice','First part of small intestine'],
      ['Intestine','Final digestion; villi, microvilli','Absorption'],
      ['Rectum → cloaca','Undigested solid waste','Egestion']
    ]},
    keyList: {title:'Remember: Digestion', items:[
      'Short canal: carnivore, reduced intestine',
      'Bile from liver, stored in gall bladder',
      'Common bile duct opens into duodenum',
      'Villi + microvilli absorb; waste out through cloaca'
    ]}
  },
  'respcirc': {
    recap: [
      `In water the <b>skin</b> respires (<b>cutaneous respiration</b>); on land <b>buccal cavity, skin and lungs</b>`,
      `Respiration by lungs is <b>pulmonary respiration</b>; lungs are pink, sac-like, in the <b>thorax</b>`,
      `During <b>aestivation and hibernation</b> gaseous exchange takes place through <b>skin</b>`,
      `Closed vascular system plus <b>lymphatic system</b>; heart has <b>three chambers</b>: two atria, one ventricle`,
      `<b>Hepatic portal</b> (liver-intestine) and <b>renal portal</b> (kidney-lower body) systems; RBCs are <b>nucleated</b>`
    ],
    sections: [
      {h:'Respiration', body:`Frogs respire on land and in water by two methods. In water, <b>skin</b> acts as the aquatic respiratory organ (<b>cutaneous respiration</b>); dissolved oxygen is exchanged through the skin by <b>diffusion</b>. On land, the <b>buccal cavity, skin and lungs</b> act as respiratory organs; respiration by lungs is <b>pulmonary respiration</b>. The lungs are a pair of elongated, <b>pink, sac-like</b> structures in the upper trunk (<b>thorax</b>). Air enters through the <b>nostrils</b> into the buccal cavity and then the lungs. During <b>aestivation and hibernation</b> gas exchange is through the <b>skin</b>.`},
      {h:'Vascular and Lymphatic Systems', body:`The vascular system is <b>well developed and closed</b>. Frogs also have a <b>lymphatic system</b>. The blood vascular system has the <b>heart, blood vessels and blood</b>; the lymphatic system has <b>lymph, lymph channels and lymph nodes</b>.`},
      {h:'Heart', body:`The heart is a muscular structure in the upper part of the body cavity with <b>three chambers</b>: <b>two atria and one ventricle</b>, covered by the <b>pericardium</b>. A triangular <b>sinus venosus</b> joins the <b>right atrium</b> and receives blood through the <b>vena cava</b>. The ventricle opens into a sac-like <b>conus arteriosus</b> on the <b>ventral side</b>. Arteries form the <b>arterial system</b>; veins form the <b>venous system</b>. The connection between <b>liver and intestine</b> is the <b>hepatic portal system</b>; between <b>kidney and lower parts of the body</b>, the <b>renal portal system</b>.`},
      {h:'Blood and Lymph', body:`Blood has <b>plasma and cells</b>: <b>RBCs (erythrocytes)</b>, <b>WBCs (leucocytes)</b> and <b>platelets</b>. <b>RBCs are nucleated</b> and contain the red pigment <b>haemoglobin</b>. <b>Lymph</b> differs from blood: it <b>lacks a few proteins and RBCs</b>. Blood carries nutrients, gases and water; circulation is by the pumping of the muscular heart. The summary calls it <b>closed, single circulation</b>.`}
    ],
    table: {title:'Respiration and Circulation', headers:['Feature','In frog','Note'], rows:[
      ['In water','Cutaneous respiration','Skin, by diffusion'],
      ['On land','Buccal cavity, skin, lungs','Lungs = pulmonary respiration'],
      ['Aestivation / hibernation','Skin only',''],
      ['Heart','3 chambers: 2 atria + 1 ventricle','Pericardium, sinus venosus, conus arteriosus'],
      ['Portal systems','Hepatic portal; renal portal','Liver-intestine; kidney-lower body'],
      ['RBC','Nucleated, haemoglobin','Lymph lacks RBCs and a few proteins']
    ]},
    keyList: {title:'Remember: Respiration & Circulation', items:[
      'Water: skin; land: buccal cavity + skin + lungs',
      'Sinus venosus → right atrium; conus arteriosus ventral',
      'Hepatic portal: liver-intestine; renal portal: kidney-lower body',
      'RBCs nucleated; closed, single circulation'
    ]}
  },
  'excretion': {
    recap: [
      `Excretory system: a pair of <b>kidneys</b>, <b>ureters</b>, <b>cloaca</b> and <b>urinary bladder</b>`,
      `Kidneys are <b>compact, dark red, bean-like</b>, a little posterior, on both sides of the vertebral column`,
      `Each kidney has many <b>uriniferous tubules or nephrons</b>`,
      `In <b>males</b> the ureters act as <b>urinogenital duct</b>; in <b>females</b> ureters and oviducts open <b>separately</b> into the cloaca`,
      `The frog excretes <b>urea</b>: it is <b>ureotelic</b>`
    ],
    sections: [
      {h:'Organs of Excretion', body:`Nitrogenous wastes are eliminated by a well developed excretory system of a pair of <b>kidneys, ureters, cloaca and urinary bladder</b>. The kidneys are <b>compact, dark red and bean-like</b>, situated a little <b>posteriorly</b> in the body cavity on <b>both sides of the vertebral column</b>.`},
      {h:'Nephrons', body:`Each kidney is composed of several structural and functional units called <b>uriniferous tubules or nephrons</b>. Excretory wastes are carried by <b>blood into the kidney</b>, where they are separated and excreted.`},
      {h:'Ureters in Male and Female', body:`Two <b>ureters</b> emerge from the kidneys. In <b>male</b> frogs the ureters act as <b>urinogenital duct</b>, opening into the cloaca. In <b>females</b>, the <b>ureters and oviducts open separately</b> into the cloaca. (NCERT Exercise: function of ureters.)`},
      {h:'Urinary Bladder and Ureotelism', body:`The thin-walled <b>urinary bladder</b> lies <b>ventral to the rectum</b> and also opens into the <b>cloaca</b>. The frog excretes <b>urea</b> and is thus a <b>ureotelic</b> animal.`}
    ],
    table: {title:'Excretory System of Frog', headers:['Part','Feature','Note'], rows:[
      ['Kidneys','Compact, dark red, bean-like','Beside the vertebral column'],
      ['Nephrons','Uriniferous tubules','Structural and functional units'],
      ['Ureter (male)','Urinogenital duct','Carries urine and sperms'],
      ['Ureter (female)','Only urine','Opens separately from oviduct'],
      ['Urinary bladder','Thin-walled, ventral to rectum','Opens into cloaca'],
      ['Waste','Urea','Ureotelic']
    ]},
    keyList: {title:'Remember: Excretion', items:[
      'Kidneys: dark red, bean-like; nephrons',
      'Male ureter = urinogenital duct',
      'Female: ureter and oviduct open separately',
      'Frog is ureotelic'
    ]}
  },
  'coordination': {
    recap: [
      `Control and coordination includes the <b>neural system</b> and <b>endocrine glands</b> (hormones)`,
      `Endocrine glands: <b>pituitary, thyroid, parathyroid, thymus, pineal body, pancreatic islets, adrenals, gonads</b>`,
      `Nervous system: <b>CNS</b> (brain, spinal cord), <b>PNS</b> (cranial, spinal nerves), <b>ANS</b> (sympathetic, parasympathetic); <b>10 pairs</b> of cranial nerves`,
      `Forebrain: <b>olfactory lobes, cerebral hemispheres, diencephalon</b>; midbrain: <b>optic lobes</b>; hindbrain: <b>cerebellum, medulla oblongata</b>`,
      `Sense organs: touch, taste, smell, vision, hearing; <b>eyes and internal ears</b> are well organised; <b>external ear absent</b>`
    ],
    sections: [
      {h:'Endocrine Glands', body:`Control and coordination is <b>highly evolved</b> in the frog, with both the <b>neural system and endocrine glands</b>. Chemical coordination is by <b>hormones</b>. The prominent endocrine glands are <b>pituitary, thyroid, parathyroid, thymus, pineal body, pancreatic islets, adrenals and gonads</b>.`},
      {h:'Nervous System', body:`The nervous system is organised into a <b>central nervous system</b> (brain and spinal cord), a <b>peripheral nervous system</b> (cranial and spinal nerves) and an <b>autonomic nervous system</b> (sympathetic and parasympathetic). There are <b>ten pairs of cranial nerves</b>. The brain is enclosed in a bony <b>brain box (cranium)</b>.`},
      {h:'Brain', body:`The brain is divided into <b>fore-brain, mid-brain and hind-brain</b>. Forebrain includes <b>olfactory lobes</b>, <b>paired cerebral hemispheres</b> and <b>unpaired diencephalon</b>. Midbrain has a <b>pair of optic lobes</b>. Hindbrain has the <b>cerebellum and medulla oblongata</b>. The medulla oblongata passes out through the <b>foramen magnum</b> and continues into the <b>spinal cord</b>, enclosed in the <b>vertebral column</b>.`},
      {h:'Sense Organs', body:`Organs of <b>touch (sensory papillae)</b>, <b>taste (taste buds)</b>, <b>smell (nasal epithelium)</b>, <b>vision (eyes)</b> and <b>hearing (tympanum with internal ears)</b>. Only <b>eyes and internal ears</b> are well organised; the rest are <b>cellular aggregations around nerve endings</b>. Eyes are a pair of spherical structures in the orbit; they are <b>simple eyes</b> (one unit). <b>External ear is absent</b>; only the tympanum is seen. The ear serves <b>hearing and balancing (equilibrium)</b>.`}
    ],
    table: {title:'Sense Organs of Frog', headers:['Sense','Organ','Organisation'], rows:[
      ['Touch','Sensory papillae','Cellular aggregation'],
      ['Taste','Taste buds','Cellular aggregation'],
      ['Smell','Nasal epithelium','Cellular aggregation'],
      ['Vision','Eyes (simple)','Well organised'],
      ['Hearing + balance','Tympanum with internal ears','Well organised; no external ear']
    ]},
    keyList: {title:'Remember: Coordination', items:[
      '10 pairs of cranial nerves; cranium = brain box',
      'Midbrain: pair of optic lobes',
      'Medulla oblongata exits through foramen magnum',
      'Eyes + internal ears well organised; external ear absent'
    ]}
  },
  'reproduction': {
    recap: [
      `Male organs: a pair of <b>yellowish ovoid testes</b> adhered to the upper kidneys by <b>mesorchium</b>`,
      `<b>Vasa efferentia (10-12)</b> enter the kidneys and open into <b>Bidder's canal</b> → <b>urinogenital duct</b> → cloaca`,
      `The <b>cloaca</b> passes faecal matter, urine and sperms to the exterior`,
      `Female: <b>ovaries</b> near the kidneys with <b>no functional connection</b>; oviducts open <b>separately</b> into the cloaca`,
      `A female lays <b>2500-3000 ova</b> at a time; <b>external fertilisation</b> in water; larva <b>tadpole</b> undergoes <b>metamorphosis</b>`
    ],
    sections: [
      {h:'Male Reproductive System', body:`Male reproductive organs consist of a pair of <b>yellowish ovoid testes</b> (NCERT Fig. 7.3), adhered to the <b>upper part of the kidneys</b> by a double fold of peritoneum called <b>mesorchium</b>. <b>Vasa efferentia, 10-12 in number</b>, arise from the testes. They enter the kidneys on their side and open into <b>Bidder's canal</b>, which communicates with the <b>urinogenital duct</b> that comes out of the kidneys and opens into the <b>cloaca</b>.`},
      {h:'Cloaca', body:`The <b>cloaca</b> is a small, <b>median chamber</b> used to pass <b>faecal matter, urine and sperms</b> to the exterior.`},
      {h:'Female Reproductive System', body:`The female reproductive organs include a pair of <b>ovaries</b> (NCERT Fig. 7.4). The ovaries are situated <b>near the kidneys</b> and there is <b>no functional connection with the kidneys</b>. A pair of <b>oviducts</b> arising from the ovaries opens into the <b>cloaca separately</b>. A mature female can lay <b>2500 to 3000 ova</b> at a time.`},
      {h:'Fertilisation and Development', body:`<b>Fertilisation is external</b> and takes place in <b>water</b>. Development involves a larval stage called <b>tadpole</b>, which undergoes <b>metamorphosis</b> to form the adult. Fertilisation and development are both <b>external</b>.`}
    ],
    table: {title:'Male vs Female Reproductive System', headers:['Feature','Male (Fig. 7.3)','Female (Fig. 7.4)'], rows:[
      ['Gonads','Pair of yellowish ovoid testes','Pair of ovaries'],
      ['Attachment','Upper kidneys by mesorchium','Near kidneys, no functional connection'],
      ['Ducts','Vasa efferentia (10-12) → Bidder\'s canal → urinogenital duct','Oviducts'],
      ['Opening','Urinogenital duct into cloaca','Oviducts open separately into cloaca'],
      ['Gametes','Sperms','2500-3000 ova at a time'],
      ['After fertilisation','—','External, in water → tadpole → metamorphosis']
    ]},
    keyList: {title:'Remember: Reproduction', items:[
      'Testes held by mesorchium; vasa efferentia 10-12',
      "Vasa efferentia → Bidder's canal → urinogenital duct",
      'Ovaries: no functional connection with kidneys',
      '2500-3000 ova; external fertilisation; tadpole'
    ]}
  }
};

module.exports = { topics, study };
