/* Photosynthesis in Higher Plants, Part 1: light reaction. Facts from NCERT Class XI Ch 11 (2026-27 reprint).
   Two-part style: a drawn diagram on most slides, a BOARD + NEET TRAP and a SAMJHO box (the idea in simple Hinglish). */
window.CAROUSELS['pu1-ch11-p1'] = {
  ch: 11, title: 'PHOTOSYNTHESIS IN HIGHER PLANTS', sub: 'I PUC · NEET · KCET · CHAPTER 11 · PART 1',
  slides: [
    { type: 'cover', a: 'PHOTOSYNTHESIS', b: 'IN HIGHER PLANTS', pill: 'PART 1 · LIGHT REACTION',
      list: ['Early experiments', 'Chloroplast & pigments', 'LHC, PS I & PS II', 'Z scheme & water splitting', 'Photophosphorylation & chemiosmosis'] },

    { h: 'Early Experiments – I', k: 'Priestley · Ingenhousz', fig: 'ps-priestley',
      pts: ['**Joseph Priestley (1770)**: a candle or a mouse in a bell jar “damages” the air; with a **mint plant**, the candle burns and the mouse lives. Plants **restore** to the air what animals and candles remove',
            '**Jan Ingenhousz**: **sunlight** is essential; bubbles (O₂) form only around the **green parts**'],
      boxes: [['samjho', 'Mouse aur candle air ko “kharab” karte hain, plant use **wapas theek** karta hai. Aur yeh kaam sirf **dhoop** mein, sirf **hare hisse** karte hain.']] },

    { h: 'Early Experiments – II', k: 'Sachs · Engelmann · van Niel', fig: 'ps-engel',
      rows: [['Sachs, 1854', 'plants make **glucose**, usually stored as **starch**; chlorophyll is in **chloroplasts**', '#0F8A76'],
             ['Engelmann', 'prism + **Cladophora** + aerobic bacteria: bacteria crowd in **blue and red** light = the **first action spectrum**', '#C99A06'],
             ['van Niel', 'purple and green bacteria: **O₂ comes from H₂O**, not CO₂. **2H₂A + CO₂ → 2A + CH₂O + H₂O**', '#D8344F']],
      boxes: [['samjho', 'Bacteria wahin jama hue jahan **O₂ sabse zyada** ban rahi thi: **blue aur red light** mein. Yahi pehla action spectrum tha!']] },

    { h: 'Where Does It Happen?', k: 'Chloroplast: division of labour', fig: 'ps-chloro',
      pts: ['Chloroplasts line up along the walls of **mesophyll cells** to get the **optimum light**',
            '**Membranes (grana)**: trap light, make **ATP + NADPH** = light reaction',
            '**Stroma**: enzymes make **sugar → starch** = dark (carbon) reaction'],
      boxes: [['trap', '“Dark reaction” does **not** mean it happens in darkness. It is **not directly light-driven** but needs the **ATP and NADPH** of the light reaction.']] },

    { h: 'Photosynthetic Pigments', k: 'Absorption vs action spectrum', fig: 'ps-spectra',
      pts: ['Most photosynthesis happens in the **blue and red** regions, where **chlorophyll a** absorbs most: the **chief pigment**',
            '**Accessory pigments** (chl b, xanthophylls, carotenoids) absorb more wavelengths and pass the energy to chl a'],
      boxes: [['trap', 'Accessory pigments also **protect chlorophyll a from photo-oxidation**. The two curves overlap a lot, but **not one-to-one**.']] },

    { h: 'Light Reaction', k: 'LHC, PS I and PS II', fig: 'ps-lhc',
      pts: ['Light reaction = light absorption, **water splitting**, **O₂ release**, and making **ATP + NADPH**',
            '**PS I**: reaction centre **P700** · **PS II**: reaction centre **P680** (absorption peaks in nm)'],
      boxes: [['trap', 'PS I and PS II are named in the **order of discovery**, not the order they work. **PS II works first**.'],
              ['samjho', 'Antenna ek **dish** jaisa hai: saare pigments light pakad ke energy **ek chlorophyll a** (reaction centre) ko dete hain.']] },

    { h: 'Z Scheme', k: 'Non-cyclic electron flow', fig: 'ps-z',
      pts: ['**PS II** (680 nm) excites e⁻ → acceptor → **electron transport system** (cytochromes, downhill) → **PS I**',
            '**PS I** (700 nm) excites e⁻ again → acceptor → **NADP⁺ → NADPH + H⁺**'],
      boxes: [['samjho', 'Electrons **do baar upar** jaate hain (PS II aur PS I par light se) aur **do baar neeche**. Redox scale par yeh **Z** ki shape banata hai.']] },

    { h: 'Splitting of Water', k: 'Who refills PS II?', fig: { flow: [['2H₂O', 'split', '💧'], ['4H⁺ + O₂ + 4e⁻', 'O₂ is a net product', '🫧'], ['e⁻ refill PS II', 'PS II e⁻ refill PS I', '🔁']] },
      pts: ['**2H₂O → 4H⁺ + O₂ + 4e⁻**: the electrons replace those lost by **PS II**',
            'The water-splitting complex is linked to **PS II**, on the **inner side** of the thylakoid membrane',
            'So **H⁺ and O₂** are released into the **lumen**'],
      boxes: [['trap', 'The **O₂** of photosynthesis comes from **water**, not CO₂, and water splitting is linked to **PS II**, not PS I.']] },

    { h: 'Photophosphorylation', k: 'Cyclic vs non-cyclic', fig: 'ps-cyclic',
      table: [['Feature', 'Non-cyclic', 'Cyclic'],
              ['Photosystems', 'PS II + PS I', '**PS I only**'],
              ['Products', 'ATP + NADPH', '**ATP only**'],
              ['Where', 'Grana lamellae', '**Stroma lamellae**'],
              ['Also when', '–', 'light **beyond 680 nm**']] ,
      boxes: [['trap', 'Stroma lamellae **lack PS II and NADP reductase**, so the electron cycles back to PS I: no NADPH.']] },

    { h: 'Chemiosmotic Hypothesis', k: 'How is ATP made?', fig: 'ps-chemi',
      pts: ['H⁺ pile up in the **lumen**: from water splitting (inner side), from the **H carrier** that moves H⁺ in from the stroma, and as **NADP reductase** uses up stromal H⁺',
            'H⁺ flow back through **CF₀** (channel in the membrane); **CF₁** (head facing the stroma) changes shape and makes **ATP**'],
      boxes: [['samjho', 'Socho ek **dam (baandh)**: lumen mein H⁺ bhare hain. CF₀ ke channel se bahar nikalte hain to **ATP banta hai**, jaise paani se turbine chalti hai.']] },

    { h: 'Quick Revision', k: 'Part 1 one-liners',
      table: [['Fact', 'Answer'],
              ['Plants restore air (bell jar)', 'Priestley'], ['Only green parts release O₂', 'Ingenhousz'], ['First action spectrum', 'Engelmann'],
              ['O₂ comes from water', 'van Niel'], ['Chief pigment', 'Chlorophyll a'], ['Reaction centre: PS II / PS I', 'P680 / P700'],
              ['Water splitting linked with', 'PS II'], ['Cyclic flow happens in', 'Stroma lamellae'], ['Light reaction products', 'ATP, NADPH, O₂'], ['ATP synthase: channel / head', 'CF₀ / CF₁']],
      boxes: [['next', '**Part 2**: Calvin cycle, C4 pathway and Kranz anatomy, photorespiration, C3 vs C4 and limiting factors →']] },

    { type: 'end', a: 'Liked this?', b: 'Part 2 is next!', p: 'Swipe to **Part 2: Dark reaction**, then practise with notes, **diagrams**, board PYQs and NEET / KCET MCQs, free in the **BAIO app**.',
      feat: [['🌿', 'Part 2: Dark reaction'], ['📚', 'Chapter notes & diagrams'], ['📝', 'Board PYQs with answers'], ['🎯', 'NEET / KCET MCQ practice']],
      cta: 'OPEN THE BAIO APP', cta2: 'Link in bio →', foot: 'SAVE · SHARE with your class · FOLLOW for Part 2' }
  ]
};
