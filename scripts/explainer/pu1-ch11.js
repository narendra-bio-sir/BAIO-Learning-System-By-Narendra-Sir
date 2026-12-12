/* BAIO chapter explainer: I PUC Ch 11 · Photosynthesis in Higher Plants.
   Each beat = one voice line (say, Devanagari Hinglish for ElevenLabs) + one caption (cap, Roman Hinglish; *word* = yellow highlight).
   A beat's visual elements are the ones whose data-s equals the beat number (1-based within the section). */
window.EXPLAINER = {
  id: 'pu1-ch11', out: 'pu1-ch11-photosynthesis-explainer',
  chapter: 'pu1-ch11.html', topic: 'PHOTOSYNTHESIS', marquee: 'PHOTOSYNTHESIS • NCERT CLASS 11 • KCET • NEET • BOARD • ',
  foot: '🌿 PHOTOSYNTHESIS · pura chapter, 5 minute mein',
  sections: [
    { kind: 'intro',
      intro: { big: 'PHOTO-<br>SYNTHESIS', icon: '🌿', tag: '⚠️ NEET · KCET · BOARD', kick: 'NCERT · CLASS 11 · CHAPTER 11', title: 'PHOTOSYNTHESIS<br>IN HIGHER PLANTS',
        chips: ['Chloroplast', 'Pigments', 'Z scheme', 'ATP + NADPH', 'Calvin cycle', 'C₄ plants', 'Photorespiration'] },
      beats: [
        { cap: '*NEET* aur *KCET* mein har saal *photosynthesis* se questions', say: 'NEET और KCET में हर साल photosynthesis से questions आते हैं।' },
        { cap: 'Pura chapter, *5 minute* mein. Chalo shuru karein!', say: 'आज पूरा chapter पाँच minute में समझते हैं। चलो, शुरू करते हैं!' }
      ] },
    { n: '01', kind: 'chloro', title: 'Chloroplast', sub: 'Site of photosynthesis', icon: '🍃',
      beats: [
        { cap: 'Photosynthesis hota *kahan* hai? *Chloroplast* mein', say: 'सबसे पहले, photosynthesis होता कहाँ है? Leaf के mesophyll cells के chloroplast में।' },
        { cap: '*Grana* (thylakoids) = *light reaction*', say: 'Chloroplast के अंदर grana होते हैं, यानी thylakoids के stacks। यहाँ light reaction होता है।' },
        { cap: '*Stroma* = *dark reaction* (Calvin cycle)', say: 'और बाहर का fluid, stroma। यहाँ dark reaction, यानी Calvin cycle चलता है।' }
      ] },
    { n: '02', kind: 'cards', title: 'Pigments', sub: 'Chromatography of leaf pigments', icon: '🎨', spectrum: 3,
      cards: [
        { s: 1, sw: '#1E9E62', k: 'MAIN PIGMENT', t: 'Chlorophyll a', sub: 'Bright / blue-green' },
        { s: 2, sw: '#8DB83A', k: 'ACCESSORY', t: 'Chlorophyll b', sub: 'Yellow-green', d: 0 },
        { s: 2, sw: '#F2D02A', k: 'ACCESSORY', t: 'Xanthophylls', sub: 'Yellow', d: .5 },
        { s: 2, sw: '#F29A1E', k: 'ACCESSORY', t: 'Carotenoids', sub: 'Yellow to yellow-orange', d: 1 }
      ],
      beats: [
        { cap: 'Main pigment: *Chlorophyll a* (blue-green)', say: 'Leaf में चार pigments होते हैं। Main pigment है chlorophyll a, जिसका colour blue-green है।' },
        { cap: '*Chl b*, *xanthophylls*, *carotenoids*: accessory', say: 'Chlorophyll b, xanthophylls और carotenoids accessory pigments हैं। ये ज़्यादा wavelengths absorb करके energy chlorophyll a को देते हैं।' },
        { cap: 'Sabse zyada absorption: *blue* aur *red* light', say: 'और absorption सबसे ज़्यादा blue और red light में होता है।' }
      ] },
    { n: '03', kind: 'z', title: 'Z scheme', sub: 'Light reaction · non-cyclic electron flow', icon: '⚡',
      beats: [
        { cap: 'Light reaction mein *2 photosystems*: *PS II* aur *PS I*', say: 'Light reaction में दो photosystems काम करते हैं। PS two का reaction centre P six eighty है, और PS one का P seven hundred।' },
        { cap: 'Electron ka safar *Z* jaisa: P680 → ETS → P700 → *NADPH*', say: 'Electron PS two से उछलकर, electron transport chain से होते हुए PS one तक जाता है, और फिर NADPH बनता है। Graph Z जैसा दिखता है, इसलिए Z scheme।' },
        { cap: 'Water splitting *PS II* se judi hai', say: 'PS two को electron पानी से मिलता है। Water splitting PS two से जुड़ी है: दो H two O से चार H plus, O two और चार electrons।' },
        { cap: '*Cyclic*: sirf *PS I*, sirf *ATP*', say: 'Cyclic photophosphorylation में सिर्फ PS one काम करता है, और सिर्फ ATP बनता है, NADPH नहीं।' }
      ] },
    { n: '04', kind: 'output', title: 'Output', sub: 'Light reaction gives ATP + NADPH + O₂', icon: '☀️',
      beats: [
        { cap: 'Light reaction ka *output*: ATP + NADPH + O₂', say: 'तो light reaction का output क्या है? ATP, NADPH और oxygen।' },
        { cap: 'ATP: *chemiosmosis* via *ATP synthase*', say: 'ATP बनता है chemiosmosis से। Protons lumen में जमा होते हैं, और ATP synthase के CF zero से वापस stroma में जाते हैं। CF one पर ATP बनता है।' },
        { cap: 'ATP + NADPH jaate hain *stroma* mein', say: 'Oxygen बाहर निकल जाती है, और ATP व NADPH stroma में Calvin cycle को चलाते हैं।' }
      ] },
    { n: '05', kind: 'cycle', title: 'Calvin cycle', sub: 'C₃ cycle · stroma', icon: '🔄',
      beats: [
        { cap: 'CO₂ + *RuBP*, enzyme *RuBisCO*', say: 'Calvin cycle का पहला step है carboxylation। CO two, RuBP से जुड़ता है, और ये काम करता है enzyme RuBisCO।' },
        { cap: 'Pehla stable product: *3-PGA* (3 carbon)', say: 'पहला stable product है three PGA, जिसमें तीन carbon होते हैं। इसीलिए इसे C three cycle कहते हैं।' },
        { cap: '*Reduction*: ATP + NADPH se sugar', say: 'दूसरा step है reduction। ATP और NADPH use करके sugar बनता है।' },
        { cap: '*Regeneration*: RuBP wapas, cycle chalta rahe', say: 'तीसरा step है regeneration। RuBP फिर से बनता है, ताकि cycle चलता रहे। इसमें भी ATP लगता है।' }
      ] },
    { kind: 'trick', pill: 'EXAM TRICK', icon: '🧮', big: '1 glucose = <em>6 turns</em>', stats: [['18', 'ATP'], ['12', 'NADPH']], note: 'Per CO₂: 3 ATP + 2 NADPH',
      beats: [
        { cap: '1 glucose ke liye Calvin cycle *6 baar*', say: 'Exam trick! एक glucose बनाने के लिए Calvin cycle छह बार घूमता है।' },
        { cap: '6 turns = *18 ATP* + *12 NADPH*', say: 'हर CO two के लिए तीन ATP और दो NADPH। तो छह turns में अठारह ATP और बारह NADPH।' }
      ] },
    { n: '06', kind: 'cards', title: 'C₄ plants', sub: 'Maize, sugarcane · Kranz anatomy', icon: '🌽',
      chips: { s: 1, items: ['🌽 Maize', '🎋 Sugarcane', '🌾 Sorghum'] },
      cards: [
        { s: 2, icon: '🧲', k: 'MESOPHYLL CELLS', t: 'PEPcase fixes CO₂', sub: 'Primary CO₂ acceptor: PEP (3C)' },
        { s: 3, icon: '4️⃣', k: 'FIRST PRODUCT', t: 'OAA (4-carbon)', sub: 'Oxaloacetic acid' },
        { s: 4, icon: '🧱', k: 'CALVIN CYCLE IN', t: 'Bundle sheath cells', sub: 'Have RuBisCO, lack PEPcase' }
      ],
      beats: [
        { cap: 'C₄ plants: *maize*, *sugarcane*', say: 'अब C four plants, जैसे maize और sugarcane। ये गरम, tropical जगहों के लिए बने हैं।' },
        { cap: 'Mesophyll: *PEPcase* CO₂ fix karta hai', say: 'Mesophyll cells में enzyme PEP case CO two को fix करता है। Primary acceptor है PEP, तीन carbon वाला।' },
        { cap: 'Pehla product: *OAA* (4 carbon)', say: 'पहला product है OAA, यानी oxaloacetic acid, जिसमें चार carbon होते हैं। इसीलिए नाम C four।' },
        { cap: 'Calvin cycle: *bundle sheath* cells', say: 'फिर CO two bundle sheath cells में छोड़ी जाती है, जहाँ RuBisCO है और Calvin cycle चलता है। इसे Kranz anatomy कहते हैं।' }
      ] },
    { n: '07', kind: 'cards', title: 'Photo-<br>respiration', sub: 'Wasteful process in C₃ plants', icon: '♻️',
      banner: { s: 3, t: 'C₄: NO PHOTORESPIRATION' },
      cards: [
        { s: 1, icon: '⚠️', k: 'WHY', t: 'RuBisCO binds O₂', sub: 'instead of CO₂' },
        { s: 2, icon: '📉', k: 'RESULT', t: 'No sugar, no ATP', sub: 'RuBP → phosphoglycolate · energy loss' },
        { s: 3, icon: '🌽', k: 'C₄ PLANTS', t: 'Higher productivity', sub: 'High CO₂ around RuBisCO', d: .5 }
      ],
      beats: [
        { cap: '*RuBisCO* O₂ ko bhi bind karta hai', say: 'अब photorespiration। RuBisCO, CO two के साथ साथ O two को भी bind कर सकता है।' },
        { cap: 'Na sugar, na ATP… bas *loss*', say: 'तब phosphoglycolate बनता है। न sugar बनता है, न ATP। बस energy का loss।' },
        { cap: 'C₄ mein photorespiration nahi: productivity *zyada*', say: 'C four plants में RuBisCO के पास CO two ज़्यादा रहती है, इसलिए photorespiration नहीं होता, और productivity ज़्यादा होती है।' }
      ] },
    { kind: 'trap', pill: 'TRAP QUESTION', icon: '🌱', q: 'Photosynthesis ki O₂<br>kahan se aati hai?', opts: ['CO₂', 'H₂O'], ans: 1, note: 'Photolysis of water · van Niel',
      beats: [
        { cap: 'CO₂ se ya *H₂O* se? Socho!', say: 'अब एक trap question। Photosynthesis में निकलने वाली oxygen कहाँ से आती है? CO two से, या पानी से?' },
        { cap: 'Answer: *H₂O* se! (photolysis)', say: 'Answer है पानी से! Water splitting से। CO two से नहीं।' }
      ] },
    { kind: 'outro',
      beats: [
        { cap: 'Notes, MCQs, PYQs: sab *BAIO app* mein', say: 'पूरे chapter के notes, MCQs और PYQs, BAIO app में मिलेंगे।' },
        { cap: 'Roz ek naya chapter, *Narendra Sir* ke saath', say: 'Narendra Sir के साथ पढ़ते रहिए। BAIO Learning System।' }
      ] }
  ]
};
