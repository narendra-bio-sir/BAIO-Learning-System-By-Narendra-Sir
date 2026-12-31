/* PU-I Ch14 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 14, word: { en: 'fourteen', kn: 'ಹದಿನಾಲ್ಕು', hi: 'चौदह' },
  title: 'Breathing and Exchange of Gases', titleKn: 'ಉಸಿರಾಟ ಮತ್ತು ಅನಿಲಗಳ ವಿನಿಮಯ', titleHi: 'श्वसन और गैसों का विनिमय',
  big: ['Breathing and', 'Exchange of Gases'], icon: '🫁', color: '#1f6fb0', grad: ['#0b3a5c', '#1f6fb0', '#3aa0c8'],
  slug: 'Breathing_and_Exchange_of_Gases', short: 'Breathing',
  names: {
    kn: ['ಪ್ರಾಣಿಗಳ ಉಸಿರಾಟದ ಅಂಗಗಳು', 'ಮಾನವ ಉಸಿರಾಟ ವ್ಯವಸ್ಥೆ', 'ಉಸಿರಾಟದ ಭಾಗಗಳು ಮತ್ತು ಹಂತಗಳು', 'ಉಸಿರಾಟದ ಕಾರ್ಯವಿಧಾನ', 'ಉಸಿರಾಟದ ಗಾತ್ರಗಳು ಮತ್ತು ಸಾಮರ್ಥ್ಯಗಳು', 'ಅನಿಲಗಳ ವಿನಿಮಯ', 'ಅನಿಲಗಳ ಸಾಗಣೆ', 'ನಿಯಂತ್ರಣ ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳು'],
    hi: ['जंतुओं में श्वसन अंग', 'मानव श्वसन तंत्र', 'श्वसन के भाग और चरण', 'श्वसन की क्रियाविधि', 'श्वसन आयतन और क्षमताएँ', 'गैसों का विनिमय', 'गैसों का परिवहन', 'नियमन और विकार']
  },
  icons: { organs: '🐟', human: '🫁', steps: '🪜', mechanism: '🌬️', volumes: '📏', exchange: '🔄', transport: '🩸', regulation: '🧠' },
  /* NCERT figures: number -> caption (pu1-ch14-assets/ncert-fig-14-N.jpg) */
  figs: { '1': 'Diagrammatic view of human respiratory system (sectional view of the left lung is also shown)', '2': 'Mechanism of breathing showing: (a) inspiration (b) expiration',
    '3': 'Diagrammatic representation of exchange of gases at the alveolus and the body tissues with blood and transport of oxygen and carbon dioxide', '4': 'A diagram of a section of an alveolus with a pulmonary capillary', '5': 'Oxygen dissociation curve' },
  /* figures shown after each topic in the notes */
  topicFigs: { human: ['1'], mechanism: ['2'], exchange: ['3', '4'], transport: ['5'] },
  /* slide panel per Study section ('ncert:fig-14-N' or null) */
  vis: { organs: [null, null, null, null], human: [null, null, 'ncert:fig-14-1', 'ncert:fig-14-1'], steps: [null, 'ncert:fig-14-1', null, null],
    mechanism: [null, null, 'ncert:fig-14-2', 'ncert:fig-14-2'], volumes: [null, null, null, null], exchange: [null, 'ncert:fig-14-3', null, 'ncert:fig-14-4'],
    transport: [null, null, 'ncert:fig-14-5', null], regulation: [null, null, null, null] },
  coverFig: '1', coverChips: ['🫁 Lungs <span>·</span> Volumes <span>·</span> Gas Exchange', '🩸 Transport &amp; Regulation'],
  draw: {
    organs: 'Make a labelled chart of respiratory organs in animals: sponge, earthworm, insect, fish, frog, bird and mammal, with the type of respiration of each.',
    human: 'Draw a neat labelled diagram of the human respiratory system (NCERT Fig. 14.1). Label the epiglottis, larynx, trachea, bronchus, bronchiole, alveoli, lung, pleural membranes, pleural fluid, diaphragm and cut end of rib.',
    steps: 'Make a flow chart of the five steps of respiration, from pulmonary ventilation to cellular respiration, and mark the conducting and exchange parts.',
    mechanism: 'Draw neat labelled diagrams showing the mechanism of breathing: (a) inspiration (b) expiration (NCERT Fig. 14.2). Label the ribs and sternum, diaphragm and the direction of air.',
    volumes: 'Make a labelled bar chart of the respiratory volumes (TV, IRV, ERV, RV) and show how IC, EC, FRC, VC and TLC are built from them.',
    exchange: 'Draw a neat labelled diagram of a section of an alveolus with a pulmonary capillary (NCERT Fig. 14.4). Label the squamous epithelium, basement substance, endothelium of the capillary, alveolar cavity and red blood cell.',
    transport: 'Draw the oxygen dissociation curve (NCERT Fig. 14.5). Label both axes and write two conditions that favour formation and two that favour dissociation of oxyhaemoglobin.',
    regulation: 'Make a labelled chart of the regulation of respiration: rhythm centre, pneumotaxic centre, chemosensitive area and peripheral receptors, with the role of each.' },
  tipExamples: { 0: 'human', 1: 'volumes', 2: 'mechanism', 3: 'exchange', 4: 'transport' },
  comparePick: 'Pick any two parts to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%2014%20Premium',
  planner: { marks: 5, pattern: [0, 1, 1, 0] },
  qcard: { board: ['Human respiratory system (labelled diagram)', 'Respiratory volumes and capacities', 'Mechanism of inspiration and expiration', 'Partial pressures and exchange of gases', 'Transport of O<sub>2</sub> and CO<sub>2</sub>', 'Regulation of respiration · disorders'],
    neet: ['FRC = ERV + RV · VC = ERV + TV + IRV · TLC = VC + RV', 'Trachea divides at the 5th thoracic vertebra', 'Alveolar pO<sub>2</sub> 104, pCO<sub>2</sub> 40 mm Hg (Table 14.1)', 'CO<sub>2</sub>: 70% bicarbonate · 20-25% carbamino-Hb · 7% plasma', 'Pneumotaxic centre (pons) shortens inspiration', 'High pCO<sub>2</sub>, H<sup>+</sup>, temperature: O<sub>2</sub> released'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 14, Breathing and Exchange of Gases. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will see how different animals breathe, how the human respiratory system is built, how we breathe in and out, how much air our lungs hold, and how oxygen and carbon dioxide are exchanged and carried in the blood. Let us begin.',
          close: 'That brings us to the end of Chapter 14, Breathing and Exchange of Gases. Revise the parts of the respiratory system, the mechanism of inspiration and expiration, the respiratory volumes and capacities, the partial pressure table, the transport of oxygen and carbon dioxide, the respiratory centres and the three disorders. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಹದಿನಾಲ್ಕು, ಉಸಿರಾಟ ಮತ್ತು ಅನಿಲಗಳ ವಿನಿಮಯಕ್ಕೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ವಿವಿಧ ಪ್ರಾಣಿಗಳು ಹೇಗೆ ಉಸಿರಾಡುತ್ತವೆ, ಮಾನವ ಉಸಿರಾಟ ವ್ಯವಸ್ಥೆಯ ರಚನೆ, ನಾವು ಹೇಗೆ ಉಸಿರು ಒಳಗೆಳೆದು ಹೊರಬಿಡುತ್ತೇವೆ, ಶ್ವಾಸಕೋಶಗಳಲ್ಲಿ ಎಷ್ಟು ಗಾಳಿ ಇರುತ್ತದೆ, ಮತ್ತು ಆಮ್ಲಜನಕ ಹಾಗೂ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ರಕ್ತದಲ್ಲಿ ಹೇಗೆ ವಿನಿಮಯವಾಗಿ ಸಾಗುತ್ತವೆ ಎಂದು ನೋಡೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಹದಿನಾಲ್ಕು, ಉಸಿರಾಟ ಮತ್ತು ಅನಿಲಗಳ ವಿನಿಮಯ ಮುಗಿಯಿತು. ಉಸಿರಾಟ ವ್ಯವಸ್ಥೆಯ ಭಾಗಗಳು, ಉಚ್ಛ್ವಾಸ ಮತ್ತು ನಿಶ್ವಾಸದ ಕಾರ್ಯವಿಧಾನ, ಉಸಿರಾಟದ ಗಾತ್ರಗಳು ಮತ್ತು ಸಾಮರ್ಥ್ಯಗಳು, ಆಂಶಿಕ ಒತ್ತಡದ ಕೋಷ್ಟಕ, ಆಮ್ಲಜನಕ ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಸಾಗಣೆ, ಉಸಿರಾಟ ಕೇಂದ್ರಗಳು ಮತ್ತು ಮೂರು ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय चौदह, श्वसन और गैसों का विनिमय में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम देखेंगे कि विभिन्न जंतु कैसे साँस लेते हैं, मानव श्वसन तंत्र की रचना कैसी है, हम साँस कैसे अंदर लेते और बाहर छोड़ते हैं, फेफड़ों में कितनी वायु रहती है, और ऑक्सीजन तथा कार्बन डाइऑक्साइड का रक्त में विनिमय और परिवहन कैसे होता है। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय चौदह, श्वसन और गैसों का विनिमय पूरा हुआ। श्वसन तंत्र के भाग, अंतःश्वसन और उच्छ्वसन की क्रियाविधि, श्वसन आयतन और क्षमताएँ, आंशिक दाब की तालिका, ऑक्सीजन और कार्बन डाइऑक्साइड का परिवहन, श्वसन केंद्र और तीन विकार दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 14, Breathing and Exchange of Gases, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of Breathing and Exchange of Gases. Quickly recall the big ideas. Lower animals use diffusion, insects use tracheae, fishes use gills, and land vertebrates use lungs. Air passes from the nostrils through the pharynx, larynx and trachea to the alveoli. We breathe in when the diaphragm and external intercostals contract and the lung pressure falls below the atmosphere. Tidal volume is about five hundred millilitres, and vital capacity is ERV plus TV plus IRV. Gases diffuse down partial pressure gradients across a very thin membrane. Ninety seven per cent of oxygen travels as oxyhaemoglobin, and seventy per cent of carbon dioxide travels as bicarbonate. The medulla sets the rhythm, the pons shortens inspiration, and carbon dioxide and hydrogen ions drive breathing. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹದಿನಾಲ್ಕು, ಉಸಿರಾಟ ಮತ್ತು ಅನಿಲಗಳ ವಿನಿಮಯದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ಉಸಿರಾಟ ಮತ್ತು ಅನಿಲಗಳ ವಿನಿಮಯದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಕೆಳಹಂತದ ಪ್ರಾಣಿಗಳು ವಿಸರಣದಿಂದ, ಕೀಟಗಳು ಶ್ವಾಸನಾಳಗಳಿಂದ, ಮೀನುಗಳು ಕಿವಿರುಗಳಿಂದ, ಭೂಮಿಯ ಕಶೇರುಕಗಳು ಶ್ವಾಸಕೋಶಗಳಿಂದ ಉಸಿರಾಡುತ್ತವೆ. ವಪೆ ಮತ್ತು ಬಾಹ್ಯ ಅಂತರ್ಪರ್ಶುಕ ಸ್ನಾಯುಗಳು ಸಂಕುಚಿಸಿದಾಗ ಶ್ವಾಸಕೋಶದ ಒತ್ತಡ ಕಡಿಮೆಯಾಗಿ ಗಾಳಿ ಒಳಬರುತ್ತದೆ. ಉಬ್ಬರ ಗಾತ್ರ ಸುಮಾರು ಐನೂರು ಮಿಲಿಲೀಟರ್. ಅನಿಲಗಳು ಆಂಶಿಕ ಒತ್ತಡದ ಇಳಿಜಾರಿನಲ್ಲಿ ವಿಸರಿಸುತ್ತವೆ. ತೊಂಬತ್ತೇಳು ಶೇಕಡಾ ಆಮ್ಲಜನಕ ಆಕ್ಸಿಹಿಮೋಗ್ಲೋಬಿನ್ ಆಗಿ, ಎಪ್ಪತ್ತು ಶೇಕಡಾ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬೈಕಾರ್ಬೊನೇಟ್ ಆಗಿ ಸಾಗುತ್ತದೆ. ಮೆಡುಲ್ಲಾ ಲಯವನ್ನು ನಿಗದಿಪಡಿಸುತ್ತದೆ, ಪಾನ್ಸ್ ಉಚ್ಛ್ವಾಸವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय चौदह, श्वसन और गैसों का विनिमय, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ श्वसन और गैसों का विनिमय का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। निम्न जंतु विसरण से, कीट श्वासनलियों से, मछलियाँ क्लोमों से और स्थलीय कशेरुकी फेफड़ों से श्वसन करते हैं। डायाफ्राम और बाह्य अंतरापर्शुक पेशियाँ संकुचित होती हैं तो फेफड़ों का दाब घटता है और वायु अंदर आती है। ज्वारीय आयतन लगभग पाँच सौ मिलीलीटर है। गैसें आंशिक दाब प्रवणता के अनुसार विसरित होती हैं। सत्तानवे प्रतिशत ऑक्सीजन ऑक्सीहीमोग्लोबिन के रूप में और सत्तर प्रतिशत कार्बन डाइऑक्साइड बाइकार्बोनेट के रूप में जाती है। मेड्यूला लय तय करता है और पोंस अंतःश्वसन छोटा करता है। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
