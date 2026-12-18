/* Short, large-print slide points for the PU-I Ch18 class decks (both decks, EN/KN/HI).
   The slides show these short points with icons; Narendra Sir's narration still reads the full Study-mode text
   (study.js), and the spotlight moves through the points in order.
   Each point: [icon, en, kn, hi]. sec[i] = points for Study section i of the topic; recap = the "Part N" slide. */
const NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>';
module.exports = {
  coord: {
    recap: [
      ['🤝', `Coordination: organs <b>interact and complement</b> each other`, `ಸಮನ್ವಯ: ಅಂಗಗಳು <b>ಪರಸ್ಪರ ಕ್ರಿಯೆ ನಡೆಸಿ ಪೂರಕ</b>ವಾಗುತ್ತವೆ`, `समन्वय: अंग <b>परस्पर क्रिया करके पूरक</b> बनते हैं`],
      ['⚖️', `Keeps the body in <b>homeostasis</b>`, `ದೇಹವನ್ನು <b>ಸಮಸ್ಥಿತಿ</b>ಯಲ್ಲಿ ಇಡುತ್ತದೆ`, `शरीर को <b>समस्थिति</b> में रखता है`],
      ['🧠', `<b>Neural + endocrine</b> systems work together`, `<b>ನರ + ಅಂತಃಸ್ರಾವಕ</b> ವ್ಯವಸ್ಥೆಗಳು ಜೊತೆಯಾಗಿ`, `<b>तंत्रिका + अंतःस्रावी</b> तंत्र साथ-साथ`],
      ['⚡', `Neural: <b>fast, point-to-point</b>; endocrine: <b>hormones</b>`, `ನರ: <b>ಶೀಘ್ರ, ಬಿಂದು-ಬಿಂದು</b>; ಅಂತಃಸ್ರಾವಕ: <b>ಹಾರ್ಮೋನುಗಳು</b>`, `तंत्रिका: <b>त्वरित, बिंदु-से-बिंदु</b>; अंतःस्रावी: <b>हार्मोन</b>`],
      ['🪼', `<i>Hydra</i>: <b>network</b>; insects: <b>brain + ganglia</b>`, `<i>ಹೈಡ್ರಾ</i>: <b>ಜಾಲ</b>; ಕೀಟಗಳು: <b>ಮೆದುಳು + ನರಗ್ರಂಥಿಗಳು</b>`, `<i>हाइड्रा</i>: <b>जाल</b>; कीट: <b>मस्तिष्क + गुच्छिकाएँ</b>`]
    ],
    sec: [
      [
        ['⚖️', `Organs must work together for <b>homeostasis</b>`, `<b>ಸಮಸ್ಥಿತಿ</b>ಗಾಗಿ ಅಂಗಗಳು ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡಬೇಕು`, `<b>समस्थिति</b> के लिए अंग साथ काम करें`],
        ['🤝', `Two or more organs <b>interact</b>`, `ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಅಂಗಗಳು <b>ಪರಸ್ಪರ ಕ್ರಿಯೆ</b>`, `दो या अधिक अंग <b>परस्पर क्रिया</b> करते हैं`],
        ['🧩', `They <b>complement</b> each other's functions`, `ಒಂದರ ಕಾರ್ಯಕ್ಕೆ ಇನ್ನೊಂದು <b>ಪೂರಕ</b>`, `एक-दूसरे के कार्यों के <b>पूरक</b>`]
      ],
      [
        ['🏃', `Exercise: more <b>energy</b> and <b>oxygen</b> needed`, `ವ್ಯಾಯಾಮ: ಹೆಚ್ಚು <b>ಶಕ್ತಿ</b> ಮತ್ತು <b>ಆಮ್ಲಜನಕ</b> ಬೇಕು`, `व्यायाम: अधिक <b>ऊर्जा</b> और <b>ऑक्सीजन</b> चाहिए`],
        ['🫁', `<b>Respiration rate</b> rises`, `<b>ಉಸಿರಾಟದ ದರ</b> ಹೆಚ್ಚುತ್ತದೆ`, `<b>श्वसन दर</b> बढ़ती है`],
        ['❤️', `<b>Heart beat</b> and <b>blood flow</b> rise`, `<b>ಹೃದಯ ಬಡಿತ</b> ಮತ್ತು <b>ರಕ್ತದ ಹರಿವು</b> ಹೆಚ್ಚುತ್ತವೆ`, `<b>हृदय दर</b> और <b>रक्त प्रवाह</b> बढ़ते हैं`],
        ['🔁', `After exercise all return <b>to normal</b>`, `ವ್ಯಾಯಾಮದ ನಂತರ ಎಲ್ಲವೂ <b>ಸಾಮಾನ್ಯಕ್ಕೆ</b>`, `व्यायाम के बाद सब <b>सामान्य</b>`]
      ],
      [
        ['🧠', `<b>Neural system</b>: point-to-point network`, `<b>ನರಮಂಡಲ</b>: ಬಿಂದು-ಬಿಂದು ಜಾಲ`, `<b>तंत्रिका तंत्र</b>: बिंदु-से-बिंदु जाल`],
        ['⚡', `Gives <b>quick</b> coordination`, `<b>ಶೀಘ್ರ</b> ಸಮನ್ವಯ ನೀಡುತ್ತದೆ`, `<b>त्वरित</b> समन्वय देता है`],
        ['💧', `<b>Endocrine</b>: chemical integration by <b>hormones</b>`, `<b>ಅಂತಃಸ್ರಾವಕ</b>: <b>ಹಾರ್ಮೋನು</b>ಗಳಿಂದ ರಾಸಾಯನಿಕ ಏಕೀಕರಣ`, `<b>अंतःस्रावी</b>: <b>हार्मोनों</b> द्वारा रासायनिक एकीकरण`]
      ],
      [
        ['🔬', `Built of <b>neurons</b>: detect, receive, transmit`, `<b>ನರಕೋಶ</b>ಗಳಿಂದ: ಪತ್ತೆ, ಸ್ವೀಕಾರ, ರವಾನೆ`, `<b>न्यूरॉनों</b> से बना: पता लगाना, ग्रहण, संचरण`],
        ['🪼', `<i>Hydra</i>: a <b>network of neurons</b>`, `<i>ಹೈಡ್ರಾ</i>: <b>ನರಕೋಶಗಳ ಜಾಲ</b>`, `<i>हाइड्रा</i>: <b>तंत्रिकाओं का जाल</b>`],
        ['🐜', `Insects: <b>brain + ganglia</b>`, `ಕೀಟಗಳು: <b>ಮೆದುಳು + ನರಗ್ರಂಥಿಗಳು</b>`, `कीट: <b>मस्तिष्क + गुच्छिकाएँ</b>`],
        ['🦴', `Vertebrates: <b>most developed</b>`, `ಕಶೇರುಕಗಳು: <b>ಅತ್ಯಂತ ವಿಕಸಿತ</b>`, `कशेरुकी: <b>सबसे विकसित</b>`]
      ]
    ]
  },
  human: {
    recap: [
      ['🧠', `Two parts: <b>CNS</b> and <b>PNS</b>`, `ಎರಡು ಭಾಗಗಳು: <b>CNS</b> ಮತ್ತು <b>PNS</b>`, `दो भाग: <b>CNS</b> और <b>PNS</b>`],
      ['🏛️', `CNS = <b>brain + spinal cord</b>`, `CNS = <b>ಮೆದುಳು + ಮೆದುಳುಬಳ್ಳಿ</b>`, `CNS = <b>मस्तिष्क + मेरुरज्जु</b>`],
      ['🌿', `PNS = all <b>nerves</b> linked to CNS`, `PNS = CNS ಗೆ ಜೋಡಿಸಿದ ಎಲ್ಲಾ <b>ನರಗಳು</b>`, `PNS = CNS से जुड़ी सभी <b>तंत्रिकाएँ</b>`],
      ['➡️', `<b>Afferent</b> to CNS; <b>efferent</b> from CNS`, `<b>ಅಭಿವಾಹಿ</b> CNS ಗೆ; <b>ಅಪವಾಹಿ</b> CNS ನಿಂದ`, `<b>अभिवाही</b> CNS तक; <b>अपवाही</b> CNS से`],
      ['🫀', `<b>Somatic</b> and <b>autonomic</b> divisions`, `<b>ದೈಹಿಕ</b> ಮತ್ತು <b>ಸ್ವಾಯತ್ತ</b> ವಿಭಾಗಗಳು`, `<b>कायिक</b> और <b>स्वायत्त</b> विभाग`]
    ],
    sec: [
      [
        ['🧠', `<b>CNS</b>: brain and spinal cord`, `<b>CNS</b>: ಮೆದುಳು ಮತ್ತು ಮೆದುಳುಬಳ್ಳಿ`, `<b>CNS</b>: मस्तिष्क और मेरुरज्जु`],
        ['⚙️', `Site of <b>information processing and control</b>`, `<b>ಮಾಹಿತಿ ಸಂಸ್ಕರಣೆ ಮತ್ತು ನಿಯಂತ್ರಣ</b>ದ ಸ್ಥಳ`, `<b>सूचना प्रसंस्करण और नियंत्रण</b> का स्थल`],
        ['🌿', `<b>PNS</b>: all nerves of the body`, `<b>PNS</b>: ದೇಹದ ಎಲ್ಲಾ ನರಗಳು`, `<b>PNS</b>: शरीर की सभी तंत्रिकाएँ`]
      ],
      [
        ['📥', `<b>Afferent</b>: tissues/organs &rarr; CNS`, `<b>ಅಭಿವಾಹಿ</b>: ಅಂಗಾಂಶ/ಅಂಗಗಳು &rarr; CNS`, `<b>अभिवाही</b>: ऊतक/अंग &rarr; CNS`],
        ['📤', `<b>Efferent</b>: CNS &rarr; tissues/organs`, `<b>ಅಪವಾಹಿ</b>: CNS &rarr; ಅಂಗಾಂಶ/ಅಂಗಗಳು`, `<b>अपवाही</b>: CNS &rarr; ऊतक/अंग`],
        ['🎛️', `Efferent fibres carry <b>regulatory</b> impulses`, `ಅಪವಾಹಿ ತಂತುಗಳು <b>ನಿಯಂತ್ರಕ</b> ಆವೇಗ ಒಯ್ಯುತ್ತವೆ`, `अपवाही तंतु <b>नियामक</b> आवेग ले जाते हैं`]
      ],
      [
        ['💪', `<b>Somatic</b>: CNS &rarr; skeletal muscles`, `<b>ದೈಹಿಕ</b>: CNS &rarr; ಅಸ್ಥಿಪಂಜರ ಸ್ನಾಯುಗಳು`, `<b>कायिक</b>: CNS &rarr; कंकाल पेशियाँ`],
        ['🫀', `<b>Autonomic</b>: involuntary organs, smooth muscles`, `<b>ಸ್ವಾಯತ್ತ</b>: ಅನೈಚ್ಛಿಕ ಅಂಗಗಳು, ನಯವಾದ ಸ್ನಾಯುಗಳು`, `<b>स्वायत्त</b>: अनैच्छिक अंग, चिकनी पेशियाँ`],
        ['🔀', `Autonomic = <b>sympathetic + parasympathetic</b>`, `ಸ್ವಾಯತ್ತ = <b>ಅನುಕಂಪೀಯ + ಪರಾನುಕಂಪೀಯ</b>`, `स्वायत्त = <b>अनुकंपी + परानुकंपी</b>`]
      ],
      [
        ['🕸️', `<b>Visceral</b> system: nerves, ganglia, plexuses`, `<b>ಒಳಾಂಗ</b> ವ್ಯವಸ್ಥೆ: ನರಗಳು, ನರಗ್ರಂಥಿಗಳು, ನರಜಾಲಗಳು`, `<b>आंतरांग</b> तंत्र: तंत्रिकाएँ, गुच्छिकाएँ, जालिकाएँ`],
        ['↔️', `Impulses: CNS &harr; <b>viscera</b>`, `ಆವೇಗಗಳು: CNS &harr; <b>ಒಳಾಂಗಗಳು</b>`, `आवेग: CNS &harr; <b>आंतरांग</b>`],
        ['🌿', `Part of the <b>PNS</b>`, `<b>PNS</b> ನ ಭಾಗ`, `<b>PNS</b> का भाग`]
      ]
    ]
  },
  neuron: {
    recap: [
      ['🔬', `Neuron: <b>structural and functional unit</b>`, `ನರಕೋಶ: <b>ರಚನಾತ್ಮಕ ಮತ್ತು ಕಾರ್ಯಾತ್ಮಕ ಘಟಕ</b>`, `न्यूरॉन: <b>संरचनात्मक और क्रियात्मक इकाई</b>`],
      ['🧩', `<b>Cell body, dendrites, axon</b>`, `<b>ಕೋಶಕಾಯ, ಡೆಂಡ್ರೈಟ್‌ಗಳು, ಆಕ್ಸಾನ್</b>`, `<b>कोशिका काय, द्रुमिकाएँ, तंत्रिकाक्ष</b>`],
      ['🌳', `Dendrites carry impulses <b>towards</b> the cell body`, `ಡೆಂಡ್ರೈಟ್‌ಗಳು ಆವೇಗವನ್ನು ಕೋಶಕಾಯದ <b>ಕಡೆಗೆ</b>`, `द्रुमिकाएँ आवेग कोशिका काय की <b>ओर</b>`],
      ['➡️', `Axon carries impulses <b>away</b>; ends in <b>synaptic knobs</b>`, `ಆಕ್ಸಾನ್ ಆವೇಗವನ್ನು <b>ದೂರ</b>; <b>ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿ</b>ಗಳಲ್ಲಿ ಕೊನೆ`, `तंत्रिकाक्ष आवेग <b>दूर</b>; <b>सिनैप्टिक घुंडियों</b> में अंत`],
      ['🔢', `<b>Multipolar, bipolar, unipolar</b>`, `<b>ಬಹುಧ್ರುವೀಯ, ದ್ವಿಧ್ರುವೀಯ, ಏಕಧ್ರುವೀಯ</b>`, `<b>बहुध्रुवीय, द्विध्रुवीय, एकध्रुवीय</b>`]
    ],
    sec: [
      [
        ['🧩', `Three parts: <b>cell body, dendrites, axon</b>`, `ಮೂರು ಭಾಗಗಳು: <b>ಕೋಶಕಾಯ, ಡೆಂಡ್ರೈಟ್‌ಗಳು, ಆಕ್ಸಾನ್</b>`, `तीन भाग: <b>कोशिका काय, द्रुमिकाएँ, तंत्रिकाक्ष</b>`],
        ['🟣', `Cell body: cytoplasm, organelles, <b>Nissl&rsquo;s granules</b>`, `ಕೋಶಕಾಯ: ಕೋಶದ್ರವ್ಯ, ಕೋಶಾಂಗಗಳು, <b>ನಿಸ್ಲ್ ಕಣಗಳು</b>`, `कोशिका काय: कोशिकाद्रव्य, कोशिकांग, <b>निसल कण</b>`],
        ['🌳', `<b>Dendrites</b>: short, branched fibres`, `<b>ಡೆಂಡ್ರೈಟ್‌ಗಳು</b>: ಸಣ್ಣ, ಕವಲೊಡೆದ ತಂತುಗಳು`, `<b>द्रुमिकाएँ</b>: छोटे, शाखित तंतु`],
        ['⬅️', `Carry impulses <b>towards</b> the cell body`, `ಆವೇಗವನ್ನು ಕೋಶಕಾಯದ <b>ಕಡೆಗೆ</b> ಒಯ್ಯುತ್ತವೆ`, `आवेग कोशिका काय की <b>ओर</b> ले जाती हैं`]
      ],
      [
        ['📏', `<b>Axon</b>: long fibre, branched at the end`, `<b>ಆಕ್ಸಾನ್</b>: ಉದ್ದ ತಂತು, ತುದಿಯಲ್ಲಿ ಕವಲು`, `<b>तंत्रिकाक्ष</b>: लंबा तंतु, सिरे पर शाखित`],
        ['🔘', `Branches end in <b>synaptic knobs</b>`, `ಶಾಖೆಗಳು <b>ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿ</b>ಗಳಲ್ಲಿ ಕೊನೆ`, `शाखाएँ <b>सिनैप्टिक घुंडियों</b> में समाप्त`],
        ['🫧', `<b>Vesicles</b> hold <b>neurotransmitters</b>`, `<b>ಕೋಶಕ</b>ಗಳಲ್ಲಿ <b>ನರಪ್ರೇಕ್ಷಕ</b>ಗಳು`, `<b>पुटिकाओं</b> में <b>तंत्रिकाप्रेषी</b>`],
        ['➡️', `Impulse <b>away</b> to a synapse or <b>neuro-muscular junction</b>`, `ಆವೇಗ <b>ದೂರ</b>, ನರಸಂಧಿ ಅಥವಾ <b>ನರ-ಸ್ನಾಯು ಸಂಧಿ</b>ಗೆ`, `आवेग <b>दूर</b>, सिनैप्स या <b>तंत्रिका-पेशी संधि</b> तक`]
      ],
      [
        ['🌟', `<b>Multipolar</b>: 1 axon, 2+ dendrites (<b>cerebral cortex</b>)`, `<b>ಬಹುಧ್ರುವೀಯ</b>: 1 ಆಕ್ಸಾನ್, 2+ ಡೆಂಡ್ರೈಟ್ (<b>ಮಹಾಮಸ್ತಿಷ್ಕ ಕಾರ್ಟೆಕ್ಸ್</b>)`, `<b>बहुध्रुवीय</b>: 1 तंत्रिकाक्ष, 2+ द्रुमिकाएँ (<b>प्रमस्तिष्क वल्कुट</b>)`],
        ['🔆', `<b>Bipolar</b>: 1 axon, 1 dendrite (<b>retina</b>)`, `<b>ದ್ವಿಧ್ರುವೀಯ</b>: 1 ಆಕ್ಸಾನ್, 1 ಡೆಂಡ್ರೈಟ್ (<b>ಅಕ್ಷಿಪಟಲ</b>)`, `<b>द्विध्रुवीय</b>: 1 तंत्रिकाक्ष, 1 द्रुमिका (<b>दृष्टिपटल</b>)`],
        ['🥚', `<b>Unipolar</b>: axon only (<b>embryonic stage</b>)`, `<b>ಏಕಧ್ರುವೀಯ</b>: ಆಕ್ಸಾನ್ ಮಾತ್ರ (<b>ಭ್ರೂಣ ಹಂತ</b>)`, `<b>एकध्रुवीय</b>: केवल तंत्रिकाक्ष (<b>भ्रूणीय अवस्था</b>)`]
      ],
      [
        ['🧈', `<b>Myelinated</b>: Schwann cells form a <b>myelin sheath</b>`, `<b>ಮೈಲಿನ್‌ಯುಕ್ತ</b>: ಶ್ವಾನ್ ಕೋಶಗಳಿಂದ <b>ಮೈಲಿನ್ ಕವಚ</b>`, `<b>माइलिनयुक्त</b>: श्वान कोशिकाएँ <b>माइलिन आच्छद</b> बनाती हैं`],
        ['⭕', `Gaps between sheaths: <b>nodes of Ranvier</b>`, `ಕವಚಗಳ ನಡುವಿನ ಅಂತರ: <b>ರ‍್ಯಾನ್ವಿಯರ್ ಗಂಟುಗಳು</b>`, `आच्छदों के बीच अंतराल: <b>रैनवियर की पर्वसंधियाँ</b>`],
        ['🦴', `Found in <b>spinal and cranial nerves</b>`, `<b>ಮೆದುಳುಬಳ್ಳಿ ಮತ್ತು ಕಪಾಲ ನರ</b>ಗಳಲ್ಲಿ`, `<b>मेरु और कपाल तंत्रिकाओं</b> में`],
        ['➖', `<b>Non-myelinated</b>: no sheath (autonomic, somatic)`, `<b>ಮೈಲಿನ್‌ರಹಿತ</b>: ಕವಚವಿಲ್ಲ (ಸ್ವಾಯತ್ತ, ದೈಹಿಕ)`, `<b>माइलिनरहित</b>: आच्छद नहीं (स्वायत्त, कायिक)`]
      ]
    ]
  },
  impulse: {
    recap: [
      ['⚡', `Neurons are <b>excitable</b>: membrane is <b>polarised</b>`, `ನರಕೋಶಗಳು <b>ಉದ್ರೇಕಗೊಳ್ಳುವ</b>ವು: ಪೊರೆ <b>ಧ್ರುವೀಕೃತ</b>`, `न्यूरॉन <b>उत्तेजनशील</b>: झिल्ली <b>ध्रुवित</b>`],
      ['🚪', `At rest: permeable to <b>${K}</b>, not to <b>${NA}</b>`, `ವಿಶ್ರಾಂತಿಯಲ್ಲಿ: <b>${K}</b> ಗೆ ಪ್ರವೇಶ್ಯ, <b>${NA}</b> ಗೆ ಅಲ್ಲ`, `विश्राम में: <b>${K}</b> के लिए पारगम्य, <b>${NA}</b> के लिए नहीं`],
      ['📊', `Inside: high ${K}; outside: high ${NA}`, `ಒಳಗೆ: ಹೆಚ್ಚು ${K}; ಹೊರಗೆ: ಹೆಚ್ಚು ${NA}`, `भीतर: अधिक ${K}; बाहर: अधिक ${NA}`],
      ['🔄', `Pump: <b>3 ${NA} out, 2 ${K} in</b>`, `ಪಂಪ್: <b>3 ${NA} ಹೊರಗೆ, 2 ${K} ಒಳಗೆ</b>`, `पंप: <b>3 ${NA} बाहर, 2 ${K} भीतर</b>`],
      ['💥', `Stimulus &rarr; ${NA} in &rarr; <b>action potential</b>`, `ಪ್ರಚೋದನೆ &rarr; ${NA} ಒಳಗೆ &rarr; <b>ಕ್ರಿಯಾ ವಿಭವ</b>`, `उद्दीपन &rarr; ${NA} भीतर &rarr; <b>क्रिया विभव</b>`]
    ],
    sec: [
      [
        ['⚡', `Neurons are <b>excitable cells</b>`, `ನರಕೋಶಗಳು <b>ಉದ್ರೇಕಗೊಳ್ಳುವ ಕೋಶಗಳು</b>`, `न्यूरॉन <b>उत्तेजनशील कोशिकाएँ</b> हैं`],
        ['🚪', `<b>Ion channels</b>: selectively permeable`, `<b>ಅಯಾನು ನಾಳಗಳು</b>: ಆಯ್ದು ಪ್ರವೇಶ್ಯ`, `<b>आयन चैनल</b>: चयनात्मक पारगम्य`],
        ['🟢', `At rest: <b>more permeable to ${K}</b>`, `ವಿಶ್ರಾಂತಿಯಲ್ಲಿ: <b>${K} ಗೆ ಹೆಚ್ಚು ಪ್ರವೇಶ್ಯ</b>`, `विश्राम में: <b>${K} के लिए अधिक पारगम्य</b>`],
        ['🔴', `<b>Nearly impermeable</b> to ${NA} and negative proteins`, `${NA} ಮತ್ತು ಋಣ ಪ್ರೋಟೀನುಗಳಿಗೆ <b>ಬಹುತೇಕ ಅಪ್ರವೇಶ್ಯ</b>`, `${NA} और ऋण प्रोटीनों के लिए <b>लगभग अपारगम्य</b>`]
      ],
      [
        ['⬆️', `Axoplasm: <b>high ${K}</b> and negative proteins`, `ಆಕ್ಸೋಪ್ಲಾಸಂ: <b>ಹೆಚ್ಚು ${K}</b> ಮತ್ತು ಋಣ ಪ್ರೋಟೀನುಗಳು`, `तंत्रिकाक्षद्रव्य: <b>अधिक ${K}</b> और ऋण प्रोटीन`],
        ['⬇️', `Axoplasm: <b>low ${NA}</b>`, `ಆಕ್ಸೋಪ್ಲಾಸಂ: <b>ಕಡಿಮೆ ${NA}</b>`, `तंत्रिकाक्षद्रव्य: <b>कम ${NA}</b>`],
        ['🌊', `Outside fluid: <b>low ${K}, high ${NA}</b>`, `ಹೊರಗಿನ ದ್ರವ: <b>ಕಡಿಮೆ ${K}, ಹೆಚ್ಚು ${NA}</b>`, `बाहरी द्रव: <b>कम ${K}, अधिक ${NA}</b>`],
        ['📊', `This forms a <b>concentration gradient</b>`, `ಇದು <b>ಸಾಂದ್ರತಾ ಇಳಿಜಾರು</b>`, `यह <b>सांद्रता प्रवणता</b> बनाता है`]
      ],
      [
        ['🔄', `<b>Na<sup>+</sup>-K<sup>+</sup> pump</b>: active transport`, `<b>Na<sup>+</sup>-K<sup>+</sup> ಪಂಪ್</b>: ಸಕ್ರಿಯ ಸಾಗಣೆ`, `<b>Na<sup>+</sup>-K<sup>+</sup> पंप</b>: सक्रिय परिवहन`],
        ['3️⃣', `<b>3 ${NA} out</b> for <b>2 ${K} in</b>`, `<b>2 ${K} ಒಳಗೆ</b> ತರಲು <b>3 ${NA} ಹೊರಗೆ</b>`, `<b>2 ${K} भीतर</b> के बदले <b>3 ${NA} बाहर</b>`],
        ['➕', `Outside <b>positive</b>, inside <b>negative</b>: polarised`, `ಹೊರಗೆ <b>ಧನ</b>, ಒಳಗೆ <b>ಋಣ</b>: ಧ್ರುವೀಕೃತ`, `बाहर <b>धनात्मक</b>, भीतर <b>ऋणात्मक</b>: ध्रुवित`],
        ['🔋', `This difference = <b>resting potential</b>`, `ಈ ವ್ಯತ್ಯಾಸ = <b>ವಿಶ್ರಾಂತ ವಿಭವ</b>`, `यह अंतर = <b>विराम विभव</b>`]
      ],
      [
        ['👆', `Stimulus at site <b>A</b>`, `<b>A</b> ಸ್ಥಳದಲ್ಲಿ ಪ್ರಚೋದನೆ`, `स्थल <b>A</b> पर उद्दीपन`],
        ['🌊', `<b>Rapid ${NA} influx</b>`, `<b>ವೇಗವಾಗಿ ${NA} ಒಳನುಗ್ಗುವಿಕೆ</b>`, `<b>तेज़ ${NA} अंतर्वाह</b>`],
        ['🔃', `Polarity reversed: outside <b>&minus;</b>, inside <b>+</b>`, `ಧ್ರುವತೆ ತಿರುಗುತ್ತದೆ: ಹೊರಗೆ <b>&minus;</b>, ಒಳಗೆ <b>+</b>`, `ध्रुवता उलटती है: बाहर <b>&minus;</b>, भीतर <b>+</b>`],
        ['💥', `<b>Action potential</b> = nerve impulse`, `<b>ಕ್ರಿಯಾ ವಿಭವ</b> = ನರ ಆವೇಗ`, `<b>क्रिया विभव</b> = तंत्रिका आवेग`]
      ]
    ]
  },
  conduction: {
    recap: [
      ['🅰️', `Site A <b>depolarised</b>, site B still <b>polarised</b>`, `A <b>ವಿಧ್ರುವೀಕೃತ</b>, B ಇನ್ನೂ <b>ಧ್ರುವೀಕೃತ</b>`, `A <b>विध्रुवित</b>, B अभी <b>ध्रुवित</b>`],
      ['🔁', `Current: inside <b>A &rarr; B</b>, outside <b>B &rarr; A</b>`, `ಪ್ರವಾಹ: ಒಳಗೆ <b>A &rarr; B</b>, ಹೊರಗೆ <b>B &rarr; A</b>`, `धारा: भीतर <b>A &rarr; B</b>, बाहर <b>B &rarr; A</b>`],
      ['🅱️', `<b>Action potential at B</b>`, `<b>B ಯಲ್ಲಿ ಕ್ರಿಯಾ ವಿಭವ</b>`, `<b>B पर क्रिया विभव</b>`],
      ['⏱️', `${NA} rise is <b>short-lived</b>; then ${K} rises`, `${NA} ಏರಿಕೆ <b>ಅಲ್ಪಾವಧಿ</b>; ನಂತರ ${K}`, `${NA} वृद्धि <b>अल्पकालिक</b>; फिर ${K}`],
      ['🔋', `${K} out &rarr; <b>resting potential restored</b>`, `${K} ಹೊರಗೆ &rarr; <b>ವಿಶ್ರಾಂತ ವಿಭವ ಮರುಸ್ಥಾಪನೆ</b>`, `${K} बाहर &rarr; <b>विराम विभव बहाल</b>`]
    ],
    sec: [
      [
        ['🅰️', `Site <b>A</b>: action potential`, `<b>A</b> ಸ್ಥಳ: ಕ್ರಿಯಾ ವಿಭವ`, `स्थल <b>A</b>: क्रिया विभव`],
        ['🅱️', `Site <b>B</b> just ahead: still polarised`, `ಮುಂದಿನ <b>B</b>: ಇನ್ನೂ ಧ್ರುವೀಕೃತ`, `आगे का <b>B</b>: अभी ध्रुवित`],
        ['➕', `B: outside <b>+</b>, inside <b>&minus;</b>`, `B: ಹೊರಗೆ <b>+</b>, ಒಳಗೆ <b>&minus;</b>`, `B: बाहर <b>+</b>, भीतर <b>&minus;</b>`]
      ],
      [
        ['➡️', `Inner surface: current <b>A &rarr; B</b>`, `ಒಳಮೇಲ್ಮೈ: ಪ್ರವಾಹ <b>A &rarr; B</b>`, `भीतरी सतह: धारा <b>A &rarr; B</b>`],
        ['⬅️', `Outer surface: current <b>B &rarr; A</b>`, `ಹೊರಮೇಲ್ಮೈ: ಪ್ರವಾಹ <b>B &rarr; A</b>`, `बाहरी सतह: धारा <b>B &rarr; A</b>`],
        ['🔁', `The <b>circuit</b> is completed`, `<b>ಮಂಡಲ</b> ಪೂರ್ಣ`, `<b>परिपथ</b> पूरा`],
        ['💥', `Polarity at B reverses: <b>action potential at B</b>`, `B ಧ್ರುವತೆ ತಿರುಗುತ್ತದೆ: <b>B ಯಲ್ಲಿ ಕ್ರಿಯಾ ವಿಭವ</b>`, `B की ध्रुवता उलटी: <b>B पर क्रिया विभव</b>`]
      ],
      [
        ['🔂', `Sequence <b>repeats</b> along the axon`, `ಅನುಕ್ರಮ ಆಕ್ಸಾನ್ ಉದ್ದಕ್ಕೂ <b>ಪುನರಾವರ್ತನೆ</b>`, `क्रम तंत्रिकाक्ष के साथ <b>दोहराया</b>`],
        ['🌊', `A <b>wave</b> of depolarisation and repolarisation`, `ವಿಧ್ರುವೀಕರಣ ಮತ್ತು ಪುನರ್ಧ್ರುವೀಕರಣದ <b>ಅಲೆ</b>`, `विध्रुवण और पुनर्ध्रुवण की <b>लहर</b>`],
        ['🚀', `The impulse is <b>conducted</b>`, `ಆವೇಗ <b>ವಹನ</b>ಗೊಳ್ಳುತ್ತದೆ`, `आवेग का <b>संचालन</b> होता है`]
      ],
      [
        ['⏱️', `${NA} permeability rise is <b>short-lived</b>`, `${NA} ಪ್ರವೇಶ್ಯತೆ ಏರಿಕೆ <b>ಅಲ್ಪಾವಧಿ</b>`, `${NA} पारगम्यता वृद्धि <b>अल्पकालिक</b>`],
        ['🟢', `Quickly followed by a rise in <b>${K} permeability</b>`, `ಬೆನ್ನಲ್ಲೇ <b>${K} ಪ್ರವೇಶ್ಯತೆ</b> ಏರುತ್ತದೆ`, `तुरंत <b>${K} पारगम्यता</b> बढ़ती है`],
        ['↗️', `${K} <b>diffuses out</b>`, `${K} <b>ಹೊರಗೆ ವಿಸರಿಸುತ್ತದೆ</b>`, `${K} <b>बाहर विसरित</b>`],
        ['🔋', `<b>Resting potential restored</b>: ready again`, `<b>ವಿಶ್ರಾಂತ ವಿಭವ ಮರುಸ್ಥಾಪನೆ</b>: ಮತ್ತೆ ಸಿದ್ಧ`, `<b>विराम विभव बहाल</b>: फिर तैयार`]
      ]
    ]
  },
  synapse: {
    recap: [
      ['🔗', `Impulse passes neuron to neuron at <b>synapses</b>`, `ಆವೇಗ <b>ನರಸಂಧಿ</b>ಗಳ ಮೂಲಕ ಮುಂದಿನ ನರಕೋಶಕ್ಕೆ`, `आवेग <b>सिनैप्स</b> द्वारा अगले न्यूरॉन तक`],
      ['🧱', `<b>Pre-</b> and <b>post-synaptic</b> membranes`, `<b>ಪೂರ್ವ</b> ಮತ್ತು <b>ಉತ್ತರ-ಸಿನಾಪ್ಟಿಕ್</b> ಪೊರೆಗಳು`, `<b>पूर्व</b> और <b>पश्च-सिनैप्टिक</b> झिल्लियाँ`],
      ['⚡', `<b>Electrical</b>: direct current, faster, rare`, `<b>ವಿದ್ಯುತ್</b>: ನೇರ ಪ್ರವಾಹ, ವೇಗ, ವಿರಳ`, `<b>विद्युत</b>: सीधी धारा, तेज़, दुर्लभ`],
      ['🧪', `<b>Chemical</b>: cleft + <b>neurotransmitters</b>`, `<b>ರಾಸಾಯನಿಕ</b>: ಸೀಳು + <b>ನರಪ್ರೇಕ್ಷಕಗಳು</b>`, `<b>रासायनिक</b>: दरार + <b>तंत्रिकाप्रेषी</b>`],
      ['🎯', `Bind <b>receptors</b>: excitatory or inhibitory`, `<b>ಗ್ರಾಹಕ</b>ಗಳಿಗೆ ಬಂಧನ: ಉದ್ರೇಕಕಾರಿ ಅಥವಾ ನಿರೋಧಕ`, `<b>ग्राहियों</b> से जुड़ाव: उत्तेजक या निरोधी`]
    ],
    sec: [
      [
        ['🔗', `Impulses cross at junctions: <b>synapses</b>`, `ಸಂಧಿಗಳಲ್ಲಿ ಆವೇಗ ದಾಟುತ್ತದೆ: <b>ನರಸಂಧಿಗಳು</b>`, `संधियों पर आवेग पार: <b>सिनैप्स</b>`],
        ['🧱', `Formed by <b>pre-</b> and <b>post-synaptic</b> membranes`, `<b>ಪೂರ್ವ</b> ಮತ್ತು <b>ಉತ್ತರ-ಸಿನಾಪ್ಟಿಕ್</b> ಪೊರೆಗಳಿಂದ`, `<b>पूर्व</b> और <b>पश्च-सिनैप्टिक</b> झिल्लियों से`],
        ['↔️', `<b>Synaptic cleft</b> may or may not be present`, `<b>ಸಿನಾಪ್ಟಿಕ್ ಸೀಳು</b> ಇರಬಹುದು ಅಥವಾ ಇಲ್ಲದಿರಬಹುದು`, `<b>सिनैप्टिक दरार</b> हो भी सकती है, नहीं भी`],
        ['2️⃣', `Two types: <b>electrical</b> and <b>chemical</b>`, `ಎರಡು ಬಗೆ: <b>ವಿದ್ಯುತ್</b> ಮತ್ತು <b>ರಾಸಾಯನಿಕ</b>`, `दो प्रकार: <b>विद्युत</b> और <b>रासायनिक</b>`]
      ],
      [
        ['🤏', `Membranes in <b>very close</b> proximity`, `ಪೊರೆಗಳು <b>ಬಹಳ ಸಮೀಪ</b>`, `झिल्लियाँ <b>बहुत निकट</b>`],
        ['⚡', `Current flows <b>directly</b>`, `ಪ್ರವಾಹ <b>ನೇರವಾಗಿ</b> ಹರಿಯುತ್ತದೆ`, `धारा <b>सीधे</b> बहती है`],
        ['🚀', `<b>Always faster</b> than chemical`, `ರಾಸಾಯನಿಕಕ್ಕಿಂತ <b>ಸದಾ ವೇಗ</b>`, `रासायनिक से <b>सदैव तेज़</b>`],
        ['🔍', `<b>Rare</b> in our system`, `ನಮ್ಮ ದೇಹದಲ್ಲಿ <b>ವಿರಳ</b>`, `हमारे तंत्र में <b>दुर्लभ</b>`]
      ],
      [
        ['💧', `Membranes separated by fluid-filled <b>synaptic cleft</b>`, `ದ್ರವ ತುಂಬಿದ <b>ಸಿನಾಪ್ಟಿಕ್ ಸೀಳು</b> ಬೇರ್ಪಡಿಸುತ್ತದೆ`, `द्रव से भरी <b>सिनैप्टिक दरार</b> अलग करती है`],
        ['🫧', `Axon terminals hold <b>vesicles</b> of neurotransmitters`, `ಆಕ್ಸಾನ್ ತುದಿಗಳಲ್ಲಿ ನರಪ್ರೇಕ್ಷಕಗಳ <b>ಕೋಶಕ</b>ಗಳು`, `तंत्रिकाक्ष अंतस्थों में तंत्रिकाप्रेषियों की <b>पुटिकाएँ</b>`],
        ['🧲', `Impulse arrives: vesicles <b>fuse</b> with the membrane`, `ಆವೇಗ ಬಂದಾಗ: ಕೋಶಕಗಳು ಪೊರೆಯೊಂದಿಗೆ <b>ಬೆಸೆಯುತ್ತವೆ</b>`, `आवेग आने पर: पुटिकाएँ झिल्ली से <b>संलयित</b>`],
        ['🧪', `Neurotransmitters <b>released into the cleft</b>`, `ನರಪ್ರೇಕ್ಷಕಗಳು <b>ಸೀಳಿಗೆ ಬಿಡುಗಡೆ</b>`, `तंत्रिकाप्रेषी <b>दरार में मुक्त</b>`]
      ],
      [
        ['🎯', `Bind <b>specific receptors</b> on post-synaptic membrane`, `ಉತ್ತರ-ಸಿನಾಪ್ಟಿಕ್ ಪೊರೆಯ <b>ನಿರ್ದಿಷ್ಟ ಗ್ರಾಹಕ</b>ಗಳಿಗೆ ಬಂಧನ`, `पश्च-सिनैप्टिक झिल्ली के <b>विशिष्ट ग्राहियों</b> से जुड़ाव`],
        ['🚪', `<b>Ion channels open</b>`, `<b>ಅಯಾನು ನಾಳಗಳು ತೆರೆಯುತ್ತವೆ</b>`, `<b>आयन चैनल खुलते हैं</b>`],
        ['⚡', `A <b>new potential</b> in the next neuron`, `ಮುಂದಿನ ನರಕೋಶದಲ್ಲಿ <b>ಹೊಸ ವಿಭವ</b>`, `अगले न्यूरॉन में <b>नया विभव</b>`],
        ['➕', `<b>Excitatory</b> or <b>inhibitory</b>`, `<b>ಉದ್ರೇಕಕಾರಿ</b> ಅಥವಾ <b>ನಿರೋಧಕ</b>`, `<b>उत्तेजक</b> या <b>निरोधी</b>`]
      ]
    ]
  },
  forebrain: {
    recap: [
      ['🧠', `Brain: <b>command and control system</b>`, `ಮೆದುಳು: <b>ಆಜ್ಞೆ ಮತ್ತು ನಿಯಂತ್ರಣ ವ್ಯವಸ್ಥೆ</b>`, `मस्तिष्क: <b>आदेश और नियंत्रण तंत्र</b>`],
      ['🛡️', `Meninges: <b>dura mater, arachnoid, pia mater</b>`, `ಆವರಣಗಳು: <b>ಡ್ಯೂರಾ ಮೇಟರ್, ಅರಾಕ್ನಾಯ್ಡ್, ಪಿಯಾ ಮೇಟರ್</b>`, `आवरण: <b>ड्यूरा मेटर, एरेक्नॉइड, पिया मेटर</b>`],
      ['3️⃣', `<b>Forebrain, midbrain, hindbrain</b>`, `<b>ಮುಮ್ಮೆದುಳು, ಮಧ್ಯಮೆದುಳು, ಹಿಮ್ಮೆದುಳು</b>`, `<b>अग्र, मध्य, पश्च मस्तिष्क</b>`],
      ['🌉', `<b>Corpus callosum</b> joins the two hemispheres`, `<b>ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್</b> ಎರಡು ಗೋಳಾರ್ಧ ಜೋಡಿಸುತ್ತದೆ`, `<b>कॉर्पस कैलोसम</b> दोनों गोलार्ध जोड़ता है`],
      ['🌡️', `<b>Hypothalamus</b>: temperature, hunger, thirst`, `<b>ಹೈಪೋಥಲಾಮಸ್</b>: ತಾಪಮಾನ, ಹಸಿವು, ಬಾಯಾರಿಕೆ`, `<b>हाइपोथैलेमस</b>: ताप, भूख, प्यास`]
    ],
    sec: [
      [
        ['🧠', `<b>Central information processing</b> organ`, `<b>ಕೇಂದ್ರ ಮಾಹಿತಿ ಸಂಸ್ಕರಣಾ</b> ಅಂಗ`, `<b>केंद्रीय सूचना प्रसंस्करण</b> अंग`],
        ['🎮', `Controls <b>voluntary movements</b> and <b>balance</b>`, `<b>ಐಚ್ಛಿಕ ಚಲನೆ</b> ಮತ್ತು <b>ಸಮತೋಲನ</b> ನಿಯಂತ್ರಣ`, `<b>ऐच्छिक गति</b> और <b>संतुलन</b> का नियंत्रण`],
        ['🫀', `Runs vital <b>involuntary organs</b>, thermoregulation, hunger, thirst`, `ಪ್ರಮುಖ <b>ಅನೈಚ್ಛಿಕ ಅಂಗ</b>ಗಳು, ತಾಪ ನಿಯಂತ್ರಣ, ಹಸಿವು, ಬಾಯಾರಿಕೆ`, `प्रमुख <b>अनैच्छिक अंग</b>, ताप नियमन, भूख, प्यास`],
        ['💭', `Vision, hearing, speech, <b>memory</b>, emotions, thoughts`, `ದೃಷ್ಟಿ, ಶ್ರವಣ, ಮಾತು, <b>ಸ್ಮರಣೆ</b>, ಭಾವನೆ, ಆಲೋಚನೆ`, `दृष्टि, श्रवण, वाणी, <b>स्मृति</b>, भावना, विचार`]
      ],
      [
        ['💀', `Protected by the <b>skull</b>`, `<b>ಕಪಾಲ</b> ರಕ್ಷಿಸುತ್ತದೆ`, `<b>कपाल</b> द्वारा सुरक्षित`],
        ['1️⃣', `Outer: <b>dura mater</b>`, `ಹೊರ: <b>ಡ್ಯೂರಾ ಮೇಟರ್</b>`, `बाहरी: <b>ड्यूरा मेटर</b>`],
        ['2️⃣', `Thin middle: <b>arachnoid</b>`, `ತೆಳು ಮಧ್ಯ: <b>ಅರಾಕ್ನಾಯ್ಡ್</b>`, `पतली मध्य: <b>एरेक्नॉइड</b>`],
        ['3️⃣', `Inner, touching brain: <b>pia mater</b>`, `ಒಳ, ಮೆದುಳಿಗೆ ತಾಗಿ: <b>ಪಿಯಾ ಮೇಟರ್</b>`, `भीतरी, मस्तिष्क से सटी: <b>पिया मेटर</b>`]
      ],
      [
        ['🧠', `Forebrain: <b>cerebrum, thalamus, hypothalamus</b>`, `ಮುಮ್ಮೆದುಳು: <b>ಮಹಾಮಸ್ತಿಷ್ಕ, ಥಲಾಮಸ್, ಹೈಪೋಥಲಾಮಸ್</b>`, `अग्रमस्तिष्क: <b>प्रमस्तिष्क, थैलेमस, हाइपोथैलेमस</b>`],
        ['🌉', `Two hemispheres joined by <b>corpus callosum</b>`, `ಎರಡು ಗೋಳಾರ್ಧಗಳು, <b>ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್</b> ಜೋಡಣೆ`, `दो गोलार्ध, <b>कॉर्पस कैलोसम</b> से जुड़े`],
        ['🩶', `Folded cortex = <b>grey matter</b>: motor, sensory, association areas`, `ಮಡಿಕೆಯಾದ ಕಾರ್ಟೆಕ್ಸ್ = <b>ಬೂದು ದ್ರವ್ಯ</b>: ಚಲನಾ, ಸಂವೇದನಾ, ಸಹಯೋಗ`, `वलित वल्कुट = <b>धूसर द्रव्य</b>: प्रेरक, संवेदी, साहचर्य`],
        ['⚪', `Myelinated tracts inside = <b>white matter</b>`, `ಒಳಗಿನ ಮೈಲಿನ್‌ಯುಕ್ತ ಪಥಗಳು = <b>ಬಿಳಿ ದ್ರವ್ಯ</b>`, `भीतरी माइलिनयुक्त पथ = <b>श्वेत द्रव्य</b>`]
      ],
      [
        ['📡', `<b>Thalamus</b>: sensory and motor signalling centre`, `<b>ಥಲಾಮಸ್</b>: ಸಂವೇದನಾ ಮತ್ತು ಚಲನಾ ಕೇಂದ್ರ`, `<b>थैलेमस</b>: संवेदी और प्रेरक केंद्र`],
        ['🌡️', `<b>Hypothalamus</b>: body temperature, eating, drinking`, `<b>ಹೈಪೋಥಲಾಮಸ್</b>: ದೇಹದ ತಾಪಮಾನ, ತಿನ್ನುವುದು, ಕುಡಿಯುವುದು`, `<b>हाइपोथैलेमस</b>: शरीर ताप, खाना, पीना`],
        ['💉', `Neurosecretory cells: <b>hypothalamic hormones</b>`, `ನರಸ್ರಾವಕ ಕೋಶಗಳು: <b>ಹೈಪೋಥಲಾಮಿಕ್ ಹಾರ್ಮೋನುಗಳು</b>`, `तंत्रिकास्रावी कोशिकाएँ: <b>हाइपोथैलेमिक हार्मोन</b>`],
        ['❤️‍🔥', `<b>Limbic system</b>: emotions, sexual behaviour, motivation`, `<b>ಲಿಂಬಿಕ್ ವ್ಯವಸ್ಥೆ</b>: ಭಾವನೆ, ಲೈಂಗಿಕ ವರ್ತನೆ, ಪ್ರೇರಣೆ`, `<b>लिंबिक तंत्र</b>: भावना, लैंगिक व्यवहार, अभिप्रेरणा`]
      ]
    ]
  },
  midhind: {
    recap: [
      ['🎯', `Midbrain: between <b>thalamus</b> and <b>pons</b>`, `ಮಧ್ಯಮೆದುಳು: <b>ಥಲಾಮಸ್</b> ಮತ್ತು <b>ಪಾನ್ಸ್</b> ನಡುವೆ`, `मध्यमस्तिष्क: <b>थैलेमस</b> और <b>पॉन्स</b> के बीच`],
      ['4️⃣', `<b>Corpora quadrigemina</b>: four lobes`, `<b>ಕಾರ್ಪೊರಾ ಕ್ವಾಡ್ರಿಜೆಮಿನಾ</b>: ನಾಲ್ಕು ಹಾಲೆಗಳು`, `<b>कॉर्पोरा क्वाड्रिजेमिना</b>: चार पालियाँ`],
      ['🧩', `Hindbrain: <b>pons, cerebellum, medulla</b>`, `ಹಿಮ್ಮೆದುಳು: <b>ಪಾನ್ಸ್, ಅನುಮಸ್ತಿಷ್ಕ, ಮೆಡುಲ್ಲಾ</b>`, `पश्चमस्तिष्क: <b>पॉन्स, अनुमस्तिष्क, मेड्यूला</b>`],
      ['🫁', `Medulla: <b>respiration, heart reflexes, gastric secretion</b>`, `ಮೆಡುಲ್ಲಾ: <b>ಉಸಿರಾಟ, ಹೃದಯ ಪ್ರತಿವರ್ತನೆ, ಜಠರ ಸ್ರಾವ</b>`, `मेड्यूला: <b>श्वसन, हृद् प्रतिवर्त, जठर स्राव</b>`],
      ['🪵', `Brain stem = <b>midbrain + pons + medulla</b>`, `ಮೆದುಳು ಕಾಂಡ = <b>ಮಧ್ಯಮೆದುಳು + ಪಾನ್ಸ್ + ಮೆಡುಲ್ಲಾ</b>`, `मस्तिष्क स्तंभ = <b>मध्यमस्तिष्क + पॉन्स + मेड्यूला</b>`]
    ],
    sec: [
      [
        ['📍', `Between <b>thalamus/hypothalamus</b> and <b>pons</b>`, `<b>ಥಲಾಮಸ್/ಹೈಪೋಥಲಾಮಸ್</b> ಮತ್ತು <b>ಪಾನ್ಸ್</b> ನಡುವೆ`, `<b>थैलेमस/हाइपोथैलेमस</b> और <b>पॉन्स</b> के बीच`],
        ['🚇', `<b>Cerebral aqueduct</b> passes through`, `<b>ಮಹಾಮಸ್ತಿಷ್ಕ ಜಲನಾಳ</b> ಹಾದುಹೋಗುತ್ತದೆ`, `<b>प्रमस्तिष्क जलसेतु</b> गुज़रता है`],
        ['4️⃣', `Dorsal: four lobes, <b>corpora quadrigemina</b>`, `ಬೆನ್ನಿನ ಭಾಗ: ನಾಲ್ಕು ಹಾಲೆ, <b>ಕಾರ್ಪೊರಾ ಕ್ವಾಡ್ರಿಜೆಮಿನಾ</b>`, `पृष्ठ भाग: चार पालियाँ, <b>कॉर्पोरा क्वाड्रिजेमिना</b>`],
        ['👀', `Integrates <b>visual, tactile, auditory</b> input`, `<b>ದೃಷ್ಟಿ, ಸ್ಪರ್ಶ, ಶ್ರವಣ</b> ಮಾಹಿತಿ ಸಂಯೋಜನೆ`, `<b>दृष्टि, स्पर्श, श्रवण</b> सूचना का समाकलन`]
      ],
      [
        ['🧩', `Hindbrain: <b>pons, cerebellum, medulla</b>`, `ಹಿಮ್ಮೆದುಳು: <b>ಪಾನ್ಸ್, ಅನುಮಸ್ತಿಷ್ಕ, ಮೆಡುಲ್ಲಾ</b>`, `पश्चमस्तिष्क: <b>पॉन्स, अनुमस्तिष्क, मेड्यूला</b>`],
        ['🛤️', `<b>Pons</b>: fibre tracts linking brain regions`, `<b>ಪಾನ್ಸ್</b>: ಮೆದುಳಿನ ಪ್ರದೇಶ ಜೋಡಿಸುವ ತಂತು ಪಥಗಳು`, `<b>पॉन्स</b>: मस्तिष्क क्षेत्र जोड़ने वाले तंतु पथ`],
        ['🌀', `<b>Cerebellum</b>: very convoluted, more neurons`, `<b>ಅನುಮಸ್ತಿಷ್ಕ</b>: ಬಹಳ ಮಡಿಕೆ, ಹೆಚ್ಚು ನರಕೋಶಗಳು`, `<b>अनुमस्तिष्क</b>: बहुत वलित, अधिक न्यूरॉन`]
      ],
      [
        ['🔗', `<b>Medulla</b> connects to the <b>spinal cord</b>`, `<b>ಮೆಡುಲ್ಲಾ</b> <b>ಮೆದುಳುಬಳ್ಳಿ</b>ಗೆ ಜೋಡಣೆ`, `<b>मेड्यूला</b> <b>मेरुरज्जु</b> से जुड़ा`],
        ['🫁', `Controls <b>respiration</b>`, `<b>ಉಸಿರಾಟ</b> ನಿಯಂತ್ರಣ`, `<b>श्वसन</b> का नियंत्रण`],
        ['❤️', `<b>Cardiovascular reflexes</b>`, `<b>ಹೃದಯ-ರಕ್ತನಾಳ ಪ್ರತಿವರ್ತನೆಗಳು</b>`, `<b>हृद्-संवहनी प्रतिवर्त</b>`],
        ['🍽️', `<b>Gastric secretions</b>`, `<b>ಜಠರ ಸ್ರಾವಗಳು</b>`, `<b>जठर स्राव</b>`]
      ],
      [
        ['🪵', `Brain stem: <b>midbrain, pons, medulla</b>`, `ಮೆದುಳು ಕಾಂಡ: <b>ಮಧ್ಯಮೆದುಳು, ಪಾನ್ಸ್, ಮೆಡುಲ್ಲಾ</b>`, `मस्तिष्क स्तंभ: <b>मध्यमस्तिष्क, पॉन्स, मेड्यूला</b>`],
        ['🔗', `Connects <b>brain and spinal cord</b>`, `<b>ಮೆದುಳು ಮತ್ತು ಮೆದುಳುಬಳ್ಳಿ</b> ಜೋಡಿಸುತ್ತದೆ`, `<b>मस्तिष्क और मेरुरज्जु</b> को जोड़ता है`],
        ['🚫', `<b>Cerebellum is not</b> part of the brain stem`, `<b>ಅನುಮಸ್ತಿಷ್ಕ</b> ಮೆದುಳು ಕಾಂಡದ ಭಾಗ <b>ಅಲ್ಲ</b>`, `<b>अनुमस्तिष्क</b> मस्तिष्क स्तंभ का भाग <b>नहीं</b>`]
      ]
    ]
  }
};
