/* Animal Kingdom, Part 2: Chordata and the vertebrate classes. Facts from NCERT Class XI Ch 4 (2026-27 reprint). */
window.CAROUSELS['pu1-ch4-p2'] = {
  ch: 4, title: 'ANIMAL KINGDOM', sub: 'I PUC · NEET · KCET · CHAPTER 4 · PART 2',
  slides: [
    { type: 'cover', a: 'ANIMAL<br>KINGDOM', b: 'CHORDATES', pill: 'PART 2 · CHORDATA',
      list: ['Chordate features', 'Protochordates', 'Vertebrate classification', 'Fishes & amphibians', 'Reptiles, birds, mammals'] },

    { h: 'Phylum Chordata', k: 'Three basic features', fig: 'c4-chordate',
      pts: ['**Notochord**, **dorsal hollow nerve cord**, paired **pharyngeal gill slits**; plus a **post-anal tail** and **closed** circulation'],
      boxes: [['samjho', 'Chordate pehchaano **3 cheezon** se: peeth par **rod** (notochord), uske upar **khokhli nerve cord**, aur gale mein **gill slits**.']] },

    { h: 'Chordates vs Non-chordates', k: 'NCERT Table 4.1',
      table: [['Feature', 'Chordates', 'Non-chordates'],
              ['Notochord', 'Present', 'Absent'], ['Nerve cord', 'Dorsal, hollow, single', 'Ventral, solid, double'],
              ['Gill slits', 'Pharynx perforated', 'Absent'], ['Heart', 'Ventral', 'Dorsal (if present)'], ['Post-anal tail', 'Present', 'Absent']],
      boxes: [['trap', 'Heart position flips: **ventral** in chordates, **dorsal** in non-chordates. Nerve cord flips the other way.']] },

    { h: 'Protochordates', k: 'Urochordata and Cephalochordata',
      fig: { vs: [['Urochordata (Tunicata)', '#0F8A76', ['Notochord **only in the larval tail**', 'Exclusively marine', 'Ascidia, Salpa, Doliolum']],
                  ['Cephalochordata', '#5B2EE0', ['Notochord **head to tail**, persists **throughout life**', 'Exclusively marine', 'Branchiostoma (Amphioxus, lancelet)']]] },
      pts: ['Vertebrates have a notochord only in the **embryo**; it is replaced by a **vertebral column**'],
      boxes: [['yaad', '**All vertebrates are chordates, but all chordates are not vertebrates.**']] },

    { h: 'Vertebrate Classification', k: 'Jaws, then fins or limbs', fig: 'c4-vert',
      pts: ['Vertebrates have a **ventral muscular heart** (2, 3 or 4 chambers), **kidneys**, and paired fins or limbs'],
      boxes: [['trap', '**Cyclostomes** are jawless (**Agnatha**). All fishes with jaws and all tetrapods are **Gnathostomata**.']] },

    { h: 'Cyclostomata', k: 'Jawless ectoparasites on fishes',
      fig: { cards: [['👄', 'Mouth', 'sucking, **circular**, **no jaws**'], ['🫧', 'Gills', '**6–15 pairs** of gill slits'], ['🦴', 'Skeleton', 'cartilaginous cranium and vertebral column'], ['🚫', 'Body', 'no scales, **no paired fins**']] },
      pts: ['Marine, but **migrate to fresh water to spawn**, then **die** within a few days; larvae return to the ocean',
            '**Petromyzon** (lamprey), **Myxine** (hagfish)'],
      boxes: [['samjho', 'Lamprey ki kahani: samundar se **nadi** mein aao, ande do, aur kuch dinon mein **khatam**. Bachche wapas samundar jaate hain.']] },

    { h: 'Cartilaginous vs Bony Fishes', k: 'Chondrichthyes · Osteichthyes',
      table: [['Feature', 'Chondrichthyes', 'Osteichthyes'],
              ['Skeleton', 'Cartilage', 'Bone'], ['Mouth', 'Ventral', 'Mostly terminal'], ['Gill cover', 'No operculum', 'Operculum, 4 pairs of gills'],
              ['Scales', 'Placoid', 'Cycloid / ctenoid'], ['Air bladder', 'Absent: swim constantly', 'Present: buoyancy'], ['Fertilisation', 'Internal; many viviparous', 'Usually external; oviparous']],
      boxes: [['trap', 'Shark **teeth are modified placoid scales**. **Torpedo** has electric organs, **Trygon** a poison sting; males have **claspers** on pelvic fins.']] },

    { h: 'Fish Examples', k: 'Names asked again and again',
      fig: { cards: [['🦈', 'Cartilaginous', 'Scoliodon (dog fish), Pristis (saw fish), Carcharodon (great white shark), Trygon (sting ray)'],
                     ['🐠', 'Bony, marine', 'Exocoetus (**flying fish**), Hippocampus (**sea horse**)'],
                     ['🐟', 'Bony, fresh water', 'Labeo (rohu), Catla (katla), Clarias (magur)'], ['🫧', 'Aquarium', 'Betta (fighting fish), Pterophyllum (angel fish)']] },
      boxes: [['trap', '**Dog fish** (Scoliodon) and **saw fish** (Pristis) are cartilaginous; **sea horse** (Hippocampus) is a **bony** fish.']] },

    { h: 'Amphibia', k: 'amphi = dual, bios = life',
      fig: { cards: [['💧', 'Skin', '**moist, no scales**'], ['👂', 'Ear', '**tympanum**; eyes have eyelids'], ['🚪', 'Cloaca', 'gut, urinary and reproductive tracts open into it'], ['❤️', 'Heart', '**3 chambers**: 2 auricles, 1 ventricle']] },
      pts: ['Respiration by **gills, lungs and skin**; cold-blooded; external fertilisation; indirect development',
            'Bufo (toad), Rana (frog), Hyla (tree frog), Salamandra, **Ichthyophis (limbless)**'],
      boxes: [['trap', '**Ichthyophis** is a **limbless amphibian**, not a snake or a fish.']] },

    { h: 'Reptilia', k: 'repere = to creep or crawl',
      fig: { cards: [['🦎', 'Skin', 'dry, cornified; **epidermal scales or scutes**'], ['👂', 'Ear', 'no external ear opening; **tympanum**'], ['❤️', 'Heart', 'usually **3 chambers**; **4 in crocodiles**'], ['🐍', 'Skin cast', 'snakes and lizards shed scales']] },
      pts: ['Poikilotherms; internal fertilisation; oviparous; direct development',
            'Chelone (turtle), Testudo (tortoise), Calotes (garden lizard), Hemidactylus (wall lizard), **Naja, Bangarus, Vipera** (poisonous snakes)'],
      boxes: [['trap', '**Crocodile** is the reptile with a **4-chambered heart**. Chelone = **turtle**, Testudo = **tortoise**.']] },

    { h: 'Aves', k: 'Feathers, beak, wings',
      fig: { cards: [['🪶', 'Skin', 'dry; only gland is the **oil gland** at the tail base'], ['🦴', 'Bones', '**pneumatic**: hollow with air cavities'], ['🍽️', 'Gut', 'extra chambers: **crop and gizzard**'], ['🫁', 'Breathing', 'lungs + **air sacs**']] },
      pts: ['**Completely 4-chambered** heart; **warm-blooded** (homoiothermous); oviparous; direct development',
            'Corvus (crow), Columba (pigeon), Psittacula (parrot), **Struthio (ostrich, flightless)**, Pavo, Aptenodytes (penguin), Neophron (vulture)'],
      boxes: [['samjho', 'Udne ke liye sab kuch **halka**: haddiyon mein **hawa** bhari hai, aur air sacs saans mein madad karte hain.']] },

    { h: 'Mammalia', k: 'Mammary glands: the unique feature',
      fig: { cards: [['🍼', 'Mammary glands', 'milk for the young'], ['🧑', 'Skin', '**hair**; external ears (**pinnae**)'], ['🦷', 'Teeth', 'different types of teeth'], ['❤️', 'Heart', '**4 chambers**; homoiothermous']] },
      pts: ['Mostly **viviparous**; the exception: **Ornithorhynchus (platypus) lays eggs**',
            'Macropus (kangaroo), **Pteropus (flying fox)**, Delphinus (dolphin), **Balaenoptera (blue whale)**, Panthera tigris, Panthera leo'],
      boxes: [['trap', '**Platypus** is an **oviparous** mammal. **Flying fox** (Pteropus) is a bat, a mammal, not a bird.']] },

    { h: 'Quick Revision', k: 'Part 2 one-liners',
      table: [['Fact', 'Answer'],
              ['Notochord only in larval tail', 'Urochordata'], ['Amphioxus', 'Cephalochordata'], ['Jawless, 6–15 gill pairs', 'Cyclostomata'],
              ['Placoid scales, no air bladder', 'Chondrichthyes'], ['Operculum, air bladder', 'Osteichthyes'], ['Limbless amphibian', 'Ichthyophis'],
              ['4-chambered reptile heart', 'Crocodile'], ['Pneumatic bones, crop, gizzard', 'Aves'], ['Egg-laying mammal', 'Platypus']] }
  ]
};
