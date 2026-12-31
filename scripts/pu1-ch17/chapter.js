/* PU-I Ch17 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 17, word: { en: 'seventeen', kn: 'ಹದಿನೇಳು', hi: 'सत्रह' },
  title: 'Locomotion and Movement', titleKn: 'ಸಂಚಲನೆ ಮತ್ತು ಚಲನೆ', titleHi: 'गमन एवं संचलन',
  big: ['Locomotion and', 'Movement'], icon: '🦴', color: '#7a3b8f', grad: ['#33124a', '#7a3b8f', '#b77fcf'],
  slug: 'Locomotion_and_Movement', short: 'Locomotion',
  names: {
    kn: ['ಚಲನೆಯ ವಿಧಗಳು', 'ಸ್ನಾಯುಗಳ ವಿಧಗಳು', 'ಅಸ್ಥಿಪಂಜರ ಸ್ನಾಯು ಮತ್ತು ಸಾರ್ಕೊಮಿಯರ್', 'ಸಂಕೋಚನ ಪ್ರೋಟೀನುಗಳು', 'ಸ್ನಾಯು ಸಂಕೋಚನದ ಕಾರ್ಯವಿಧಾನ', 'ಅಕ್ಷೀಯ ಅಸ್ಥಿಪಂಜರ', 'ಉಪಾಂಗೀಯ ಅಸ್ಥಿಪಂಜರ', 'ಕೀಲುಗಳು ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳು'],
    hi: ['गति के प्रकार', 'पेशियों के प्रकार', 'कंकाल पेशी और सार्कोमियर', 'संकुचनशील प्रोटीन', 'पेशी संकुचन की क्रियाविधि', 'अक्षीय कंकाल', 'उपांगीय कंकाल', 'संधियाँ और विकार']
  },
  icons: { types: '🚶', muscle: '💪', fibre: '🔬', proteins: '🧬', contraction: '⚡', axial: '💀', appendicular: '🦵', joints: '🦴' },
  /* NCERT figures: number -> caption (pu1-ch17-assets/ncert-fig-17-N.jpg) */
  figs: { '1': 'Diagrammatic cross sectional view of a muscle showing muscle bundles and muscle fibres',
    '2': '(a) Anatomy of a muscle fibre showing a sarcomere (b) Diagrammatic representation of a sarcomere',
    '3': '(a) An actin (thin) filament (b) Myosin monomer (meromyosin)',
    '4': 'Stages in cross bridge formation, rotation of head and breaking of cross bridge',
    '5': 'Sliding-filament theory of muscle contraction (movement of the thin filaments and the relative size of the I band and H zones)',
    '6': 'Diagrammatic view of human skull', '7': 'Vertebral column (right lateral view)', '8': 'Ribs and rib cage',
    '9': 'Right pectoral girdle and upper arm (frontal view)', '10': 'Right pelvic girdle and lower limb bones (frontal view)' },
  /* figures shown after each topic in the notes */
  topicFigs: { fibre: ['1', '2'], proteins: ['3'], contraction: ['4', '5'], axial: ['6', '7', '8'], appendicular: ['9', '10'] },
  cnFigs: { axial: ['6', '7'] },   /* colour notes: two figures fit the page */
  /* slide panel per Study section ('ncert:fig-17-N' or null) */
  vis: { types: [null, null, null, null], muscle: [null, null, null, null],
    fibre: ['ncert:fig-17-1', 'ncert:fig-17-1', 'ncert:fig-17-2', 'ncert:fig-17-2'], proteins: ['ncert:fig-17-3', 'ncert:fig-17-3', 'ncert:fig-17-3', 'ncert:fig-17-3'],
    contraction: [null, 'ncert:fig-17-4', 'ncert:fig-17-5', null], axial: [null, 'ncert:fig-17-6', 'ncert:fig-17-7', 'ncert:fig-17-8'],
    appendicular: ['ncert:fig-17-9', 'ncert:fig-17-10', 'ncert:fig-17-9', 'ncert:fig-17-10'], joints: [null, null, null, null] },
  coverFig: '2', coverChips: ['💪 Muscle <span>·</span> Sarcomere <span>·</span> Sliding Filament', '🦴 Skeleton &amp; Joints'],
  draw: {
    types: 'Make a table of amoeboid, ciliary, flagellar and muscular movement with one place each is seen in, and write one line on why all locomotions are movements but not all movements are locomotions.',
    muscle: 'Make a 3-column table of skeletal, visceral and cardiac muscles showing location, appearance (striated or smooth) and control (voluntary or involuntary).',
    fibre: 'Draw the cross section of a muscle (NCERT Fig. 17.1) and a labelled sarcomere (NCERT Fig. 17.2b). Label the fascicle, muscle fibre, sarcolemma, Z line, A band, I band, H zone and sarcomere.',
    proteins: 'Draw an actin filament and a myosin monomer (NCERT Fig. 17.3). Label F actin, tropomyosin, troponin, head, cross arm, actin binding sites and ATP binding sites.',
    contraction: 'Draw the cross bridge cycle (NCERT Fig. 17.4) and the relaxed and contracted sarcomere (NCERT Fig. 17.5). Mark which band shortens and which stays the same.',
    axial: 'Draw the human skull (NCERT Fig. 17.6), the vertebral column (NCERT Fig. 17.7) and the rib cage (NCERT Fig. 17.8). Write the number of bones beside each region.',
    appendicular: 'Draw the right pectoral girdle with the upper arm (NCERT Fig. 17.9) and the pelvic girdle with the lower limb (NCERT Fig. 17.10). Write the number of each bone beside it.',
    joints: 'Make a table of fibrous, cartilaginous and the five synovial joints with one example each, and a second table of six disorders with their cause.' },
  tipExamples: { 0: 'fibre', 1: 'contraction', 2: 'muscle', 3: 'axial', 4: 'joints' },
  comparePick: 'Pick any two to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%2017%20Premium',
  planner: { marks: 6, pattern: [1, 0, 0, 1] },
  qcard: { board: ['Sarcomere (labelled diagram)', 'Sliding filament theory of contraction', 'Actin and myosin structure', 'Skeletal · visceral · cardiac muscles', 'Red vs white muscle fibres', 'Types of joints and disorders'],
    neet: ['I band shortens · A band unchanged · H zone narrows', 'Ca<sup>++</sup> binds troponin · myosin head is ATPase', 'Skull 22 (8 + 14) · vertebrae 26 (7, 12, 5, 1, 1)', 'Carpals 8 · tarsals 7 · each limb 30 bones', 'True ribs 1-7 · false 8-10 · floating 11-12', 'Atlas-axis pivot · thumb saddle · tetany low Ca<sup>++</sup>'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 17, Locomotion and Movement. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will study the types of movement, the types of muscles, the structure of a skeletal muscle and the sarcomere, the contractile proteins, the mechanism of muscle contraction, the axial and appendicular skeleton, and the joints with the disorders of muscles and bones. Let us begin.',
          close: 'That brings us to the end of Chapter 17, Locomotion and Movement. Revise the three kinds of movement and muscles, the bands of the sarcomere, the structure of actin and myosin, the steps of the sliding filament theory, red and white fibres, the number of bones in each part of the skeleton, the types of joints and the six disorders. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಹದಿನೇಳು, ಸಂಚಲನೆ ಮತ್ತು ಚಲನೆಗೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಚಲನೆಯ ವಿಧಗಳು, ಸ್ನಾಯುಗಳ ವಿಧಗಳು, ಅಸ್ಥಿಪಂಜರ ಸ್ನಾಯು ಮತ್ತು ಸಾರ್ಕೊಮಿಯರ್ ರಚನೆ, ಸಂಕೋಚನ ಪ್ರೋಟೀನುಗಳು, ಸ್ನಾಯು ಸಂಕೋಚನದ ಕಾರ್ಯವಿಧಾನ, ಅಕ್ಷೀಯ ಮತ್ತು ಉಪಾಂಗೀಯ ಅಸ್ಥಿಪಂಜರ, ಕೀಲುಗಳು ಮತ್ತು ಸ್ನಾಯು ಹಾಗೂ ಮೂಳೆಗಳ ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಕಲಿಯೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಹದಿನೇಳು, ಸಂಚಲನೆ ಮತ್ತು ಚಲನೆ ಮುಗಿಯಿತು. ಮೂರು ವಿಧದ ಚಲನೆ ಮತ್ತು ಸ್ನಾಯುಗಳು, ಸಾರ್ಕೊಮಿಯರಿನ ಪಟ್ಟಿಗಳು, ಆಕ್ಟಿನ್ ಮತ್ತು ಮಯೋಸಿನ್ ರಚನೆ, ಜಾರುವ ತಂತು ಸಿದ್ಧಾಂತದ ಹಂತಗಳು, ಕೆಂಪು ಮತ್ತು ಬಿಳಿ ತಂತುಗಳು, ಅಸ್ಥಿಪಂಜರದ ಪ್ರತಿ ಭಾಗದ ಮೂಳೆಗಳ ಸಂಖ್ಯೆ, ಕೀಲುಗಳ ವಿಧಗಳು ಮತ್ತು ಆರು ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय सत्रह, गमन एवं संचलन में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम गति के प्रकार, पेशियों के प्रकार, कंकाल पेशी और सार्कोमियर की रचना, संकुचनशील प्रोटीन, पेशी संकुचन की क्रियाविधि, अक्षीय और उपांगीय कंकाल, तथा संधियाँ और पेशियों व हड्डियों के विकार पढ़ेंगे। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय सत्रह, गमन एवं संचलन पूरा हुआ। तीनों प्रकार की गति और पेशियाँ, सार्कोमियर की पट्टियाँ, एक्टिन और मायोसिन की रचना, सर्पी तंतु सिद्धांत के चरण, लाल और श्वेत तंतु, कंकाल के हर भाग की हड्डियों की संख्या, संधियों के प्रकार और छह विकार दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 17, Locomotion and Movement, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of Locomotion and Movement. Quickly recall the big ideas. All locomotions are movements, but not all movements are locomotions. Skeletal muscle is striated and voluntary, visceral muscle smooth and involuntary, and cardiac muscle striated and involuntary. The sarcomere lies between two Z lines; the I band has actin and the A band has myosin. Calcium binds troponin, myosin heads form cross bridges using ATP, the I band shortens and the A band stays the same. The skeleton has two hundred and six bones: eighty axial, a skull of twenty two, twenty six vertebrae, twelve pairs of ribs and thirty bones in each limb. Remember the pivot joint between atlas and axis, and tetany due to low calcium. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹದಿನೇಳು, ಸಂಚಲನೆ ಮತ್ತು ಚಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ಸಂಚಲನೆ ಮತ್ತು ಚಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಎಲ್ಲಾ ಸಂಚಲನೆಗಳು ಚಲನೆಗಳು, ಆದರೆ ಎಲ್ಲಾ ಚಲನೆಗಳು ಸಂಚಲನೆಗಳಲ್ಲ. ಸಾರ್ಕೊಮಿಯರ್ ಎರಡು Z ರೇಖೆಗಳ ನಡುವೆ ಇರುತ್ತದೆ; I ಪಟ್ಟಿಯಲ್ಲಿ ಆಕ್ಟಿನ್, A ಪಟ್ಟಿಯಲ್ಲಿ ಮಯೋಸಿನ್ ಇರುತ್ತದೆ. ಕ್ಯಾಲ್ಸಿಯಂ ಟ್ರೊಪೊನಿನ್‌ಗೆ ಬಂಧಿಸುತ್ತದೆ, I ಪಟ್ಟಿ ಚಿಕ್ಕದಾಗುತ್ತದೆ, A ಪಟ್ಟಿ ಹಾಗೆಯೇ ಇರುತ್ತದೆ. ಅಸ್ಥಿಪಂಜರದಲ್ಲಿ ಇನ್ನೂರ ಆರು ಮೂಳೆಗಳಿವೆ: ಎಂಬತ್ತು ಅಕ್ಷೀಯ, ತಲೆಬುರುಡೆಯಲ್ಲಿ ಇಪ್ಪತ್ತೆರಡು, ಇಪ್ಪತ್ತಾರು ಕಶೇರುಕಗಳು, ಹನ್ನೆರಡು ಜೊತೆ ಪಕ್ಕೆಲುಬುಗಳು ಮತ್ತು ಪ್ರತಿ ಅಂಗದಲ್ಲಿ ಮೂವತ್ತು ಮೂಳೆಗಳು. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय सत्रह, गमन एवं संचलन, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ गमन एवं संचलन का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। सभी गमन गतियाँ हैं, पर सभी गतियाँ गमन नहीं हैं। सार्कोमियर दो Z रेखाओं के बीच होता है; I पट्टी में एक्टिन और A पट्टी में मायोसिन होता है। कैल्शियम ट्रोपोनिन से जुड़ता है, I पट्टी छोटी होती है और A पट्टी वैसी ही रहती है। कंकाल में दो सौ छह हड्डियाँ हैं: अस्सी अक्षीय, खोपड़ी में बाईस, छब्बीस कशेरुक, बारह जोड़ी पसलियाँ और हर पाद में तीस हड्डियाँ। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
