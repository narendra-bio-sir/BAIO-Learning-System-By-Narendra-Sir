/* Short, large-print slide points for the PU-I Ch19 class decks (both decks, EN/KN/HI).
   The slides show these short points with icons; the narration still reads the full Study text
   (study.js, tr-kn.js, tr-hi.js), and the spotlight moves through the points in order.
   Each point: [icon, en, kn, hi]. sec[i] = points for Study section i of the topic; recap = the "Part N" slide. */
const CA = 'Ca<sup>2+</sup>', NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>';
module.exports = {
  endo: {
    recap: [
      ['⚡', `Neural control: <b>fast but short-lived</b>`, `ನರ ನಿಯಂತ್ರಣ: <b>ಶೀಘ್ರ ಆದರೆ ಅಲ್ಪಕಾಲಿಕ</b>`, `तंत्रिका नियंत्रण: <b>तेज़ पर अल्पकालिक</b>`],
      ['🚫', `Endocrine glands are <b>ductless</b>`, `ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳು <b>ನಾಳರಹಿತ</b>`, `अंतःस्रावी ग्रंथियाँ <b>वाहिनीरहित</b>`],
      ['✉️', `Hormones: <b>intercellular messengers</b> in <b>trace amounts</b>`, `ಹಾರ್ಮೋನುಗಳು: <b>ಅಂತರಕೋಶೀಯ ಸಂದೇಶವಾಹಕಗಳು</b>, <b>ಅಲ್ಪ ಪ್ರಮಾಣ</b>`, `हॉर्मोन: <b>अंतरकोशिकीय संदेशवाहक</b>, <b>सूक्ष्म मात्रा</b>`],
      ['🧍', `<b>8 organised glands</b> in the body`, `ದೇಹದಲ್ಲಿ <b>8 ಸಂಘಟಿತ ಗ್ರಂಥಿಗಳು</b>`, `शरीर में <b>8 संगठित ग्रंथियाँ</b>`],
      ['❤️', `<b>GI tract, liver, kidney, heart</b> too`, `<b>ಜಠರ-ಕರುಳು, ಯಕೃತ್ತು, ಮೂತ್ರಪಿಂಡ, ಹೃದಯ</b> ಕೂಡ`, `<b>जठरांत्र, यकृत, वृक्क, हृदय</b> भी`]
    ],
    sec: [
      [
        ['⚡', `Neural coordination: <b>point-to-point, fast</b>`, `ನರ ಸಮನ್ವಯ: <b>ಬಿಂದು-ಬಿಂದು, ಶೀಘ್ರ</b>`, `तंत्रिका समन्वय: <b>बिंदु-से-बिंदु, तेज़</b>`],
        ['⏱️', `But it is <b>short-lived</b>`, `ಆದರೆ ಅದು <b>ಅಲ್ಪಕಾಲಿಕ</b>`, `पर यह <b>अल्पकालिक</b> है`],
        ['🧫', `Nerves do <b>not reach every cell</b>`, `ನರಗಳು <b>ಎಲ್ಲಾ ಕೋಶಗಳನ್ನು ತಲುಪುವುದಿಲ್ಲ</b>`, `तंत्रिकाएँ <b>हर कोशिका तक नहीं</b> पहुँचतीं`],
        ['🤝', `<b>Neural + endocrine</b> systems work together`, `<b>ನರ + ಅಂತಃಸ್ರಾವಕ</b> ವ್ಯವಸ್ಥೆಗಳು ಜೊತೆಯಾಗಿ`, `<b>तंत्रिका + अंतःस्रावी</b> तंत्र साथ-साथ`]
      ],
      [
        ['🚫', `No ducts: <b>ductless glands</b>`, `ನಾಳಗಳಿಲ್ಲ: <b>ನಾಳರಹಿತ ಗ್ರಂಥಿಗಳು</b>`, `वाहिनी नहीं: <b>वाहिनीरहित ग्रंथियाँ</b>`],
        ['🩸', `Secretions = <b>hormones</b>, carried by <b>blood</b>`, `ಸ್ರಾವಗಳು = <b>ಹಾರ್ಮೋನುಗಳು</b>, <b>ರಕ್ತ</b>ದ ಮೂಲಕ`, `स्राव = <b>हॉर्मोन</b>, <b>रक्त</b> द्वारा`],
        ['🎯', `Act on a <b>distant target organ</b>`, `<b>ದೂರದ ಗುರಿ ಅಂಗ</b>ದ ಮೇಲೆ ಕ್ರಿಯೆ`, `<b>दूर के लक्ष्य अंग</b> पर क्रिया`],
        ['✉️', `<b>Non-nutrient</b> messengers in <b>trace amounts</b>`, `<b>ಪೋಷಕವಲ್ಲದ</b> ಸಂದೇಶವಾಹಕಗಳು, <b>ಅಲ್ಪ ಪ್ರಮಾಣ</b>`, `<b>अपोषक</b> संदेशवाहक, <b>सूक्ष्म मात्रा</b>`]
      ],
      [
        ['🧪', `New definition covers <b>many new molecules</b>`, `ಹೊಸ ವ್ಯಾಖ್ಯೆ <b>ಹಲವು ಹೊಸ ಅಣುಗಳನ್ನು</b> ಒಳಗೊಂಡಿದೆ`, `नई परिभाषा में <b>कई नए अणु</b>`],
        ['🪱', `Invertebrates: <b>simple</b>, few hormones`, `ಅಕಶೇರುಕಗಳು: <b>ಸರಳ</b>, ಕಡಿಮೆ ಹಾರ್ಮೋನುಗಳು`, `अकशेरुकी: <b>सरल</b>, कम हॉर्मोन`],
        ['🐟', `Vertebrates: <b>many chemicals</b> act as hormones`, `ಕಶೇರುಕಗಳು: <b>ಹಲವು ರಾಸಾಯನಿಕಗಳು</b> ಹಾರ್ಮೋನುಗಳಾಗಿ`, `कशेरुकी: <b>अनेक रसायन</b> हॉर्मोन के रूप में`]
      ],
      [
        ['🧠', `<b>Pituitary, pineal, thyroid, parathyroid</b>`, `<b>ಪಿಟ್ಯುಟರಿ, ಪೀನಿಯಲ್, ಥೈರಾಯ್ಡ್, ಪ್ಯಾರಾಥೈರಾಯ್ಡ್</b>`, `<b>पीयूष, पीनियल, थायरॉइड, पैराथायरॉइड</b>`],
        ['🫘', `<b>Adrenal, pancreas, thymus, gonads</b>`, `<b>ಅಡ್ರಿನಲ್, ಮೇದೋಜೀರಕ, ಥೈಮಸ್, ಜನನಗ್ರಂಥಿಗಳು</b>`, `<b>अधिवृक्क, अग्न्याशय, थाइमस, जनद</b>`],
        ['❤️', `Also: <b>GI tract, liver, kidney, heart</b>`, `ಜೊತೆಗೆ: <b>ಜಠರ-ಕರುಳು, ಯಕೃತ್ತು, ಮೂತ್ರಪಿಂಡ, ಹೃದಯ</b>`, `साथ ही: <b>जठरांत्र, यकृत, वृक्क, हृदय</b>`]
      ]
    ]
  },
  hypo: {
    recap: [
      ['🧠', `Hypothalamus: base of the <b>diencephalon</b>`, `ಹೈಪೋಥಲಾಮಸ್: <b>ಡೈಎನ್ಸೆಫಲಾನ್</b>ನ ತಳಭಾಗ`, `हाइपोथैलेमस: <b>डाइएनसेफेलॉन</b> का आधार`],
      ['🔀', `<b>Releasing</b> (GnRH) and <b>inhibiting</b> (somatostatin)`, `<b>ಬಿಡುಗಡೆ</b> (GnRH) ಮತ್ತು <b>ನಿರೋಧಕ</b> (ಸೊಮ್ಯಾಟೊಸ್ಟ್ಯಾಟಿನ್)`, `<b>मोचक</b> (GnRH) और <b>निरोधी</b> (सोमैटोस्टेटिन)`],
      ['🩸', `Reach the pituitary by a <b>portal system</b>`, `<b>ಪೋರ್ಟಲ್ ವ್ಯವಸ್ಥೆ</b>ಯಿಂದ ಪಿಟ್ಯುಟರಿಗೆ`, `<b>निवाहिका तंत्र</b> से पीयूष तक`],
      ['🦴', `Pituitary in the <b>sella tursica</b>: adeno + neurohypophysis`, `<b>ಸೆಲ್ಲಾ ಟರ್ಸಿಕಾ</b>ದಲ್ಲಿ ಪಿಟ್ಯುಟರಿ: ಅಡಿನೋ + ನ್ಯೂರೋಹೈಪೋಫಿಸಿಸ್`, `<b>सेला टर्सिका</b> में पीयूष: एडिनो + न्यूरोहाइपोफाइसिस`],
      ['💊', `<b>GH, PRL, TSH, ACTH, LH, FSH, MSH, oxytocin, ADH</b>`, `<b>GH, PRL, TSH, ACTH, LH, FSH, MSH, ಆಕ್ಸಿಟೋಸಿನ್, ADH</b>`, `<b>GH, PRL, TSH, ACTH, LH, FSH, MSH, ऑक्सीटोसिन, ADH</b>`]
    ],
    sec: [
      [
        ['🧠', `<b>Basal part of the diencephalon</b> (forebrain)`, `<b>ಡೈಎನ್ಸೆಫಲಾನ್‌ನ ತಳಭಾಗ</b> (ಮುಮ್ಮೆದುಳು)`, `<b>डाइएनसेफेलॉन का आधार भाग</b> (अग्रमस्तिष्क)`],
        ['🔬', `Has <b>neurosecretory cells</b> called <b>nuclei</b>`, `<b>ನ್ಯೂಕ್ಲಿಯೈ</b> ಎಂಬ <b>ನರಸ್ರಾವಕ ಕೋಶ</b>ಗಳು`, `<b>केंद्रक</b> नामक <b>तंत्रिकास्रावी कोशिकाएँ</b>`],
        ['🎛️', `Controls <b>pituitary hormones</b>`, `<b>ಪಿಟ್ಯುಟರಿ ಹಾರ್ಮೋನು</b>ಗಳ ನಿಯಂತ್ರಣ`, `<b>पीयूष हॉर्मोनों</b> का नियंत्रण`]
      ],
      [
        ['🟢', `<b>Releasing</b>: GnRH &rarr; gonadotrophins`, `<b>ಬಿಡುಗಡೆ</b>: GnRH &rarr; ಗೊನಡೊಟ್ರೋಫಿನ್‌ಗಳು`, `<b>मोचक</b>: GnRH &rarr; गोनैडोट्रॉपिन`],
        ['🔴', `<b>Inhibiting</b>: somatostatin stops GH`, `<b>ನಿರೋಧಕ</b>: ಸೊಮ್ಯಾಟೊಸ್ಟ್ಯಾಟಿನ್ GH ತಡೆಯುತ್ತದೆ`, `<b>निरोधी</b>: सोमैटोस्टेटिन GH रोकता है`],
        ['🩸', `Via axons and a <b>portal circulation</b> to the anterior pituitary`, `ಆಕ್ಸಾನ್ ಮತ್ತು <b>ಪೋರ್ಟಲ್ ಪರಿಚಲನೆ</b>ಯಿಂದ ಮುಂಭಾಗದ ಪಿಟ್ಯುಟರಿಗೆ`, `तंत्रिकाक्ष और <b>निवाहिका परिसंचरण</b> से अग्र पीयूष तक`],
        ['⚡', `Posterior pituitary: <b>direct neural control</b>`, `ಹಿಂಭಾಗದ ಪಿಟ್ಯುಟರಿ: <b>ನೇರ ನರ ನಿಯಂತ್ರಣ</b>`, `पश्च पीयूष: <b>सीधा तंत्रिकीय नियंत्रण</b>`]
      ],
      [
        ['🦴', `In the <b>sella tursica</b>, joined by a <b>stalk</b>`, `<b>ಸೆಲ್ಲಾ ಟರ್ಸಿಕಾ</b>ದಲ್ಲಿ, <b>ಕಾಂಡ</b>ದಿಂದ ಜೋಡಣೆ`, `<b>सेला टर्सिका</b> में, <b>वृंत</b> से जुड़ी`],
        ['🅰️', `Pars distalis: <b>GH, PRL, TSH, ACTH, LH, FSH</b>`, `ಪಾರ್ಸ್ ಡಿಸ್ಟಾಲಿಸ್: <b>GH, PRL, TSH, ACTH, LH, FSH</b>`, `पार्स डिस्टेलिस: <b>GH, PRL, TSH, ACTH, LH, FSH</b>`],
        ['🎨', `Pars intermedia: <b>MSH</b> only`, `ಪಾರ್ಸ್ ಇಂಟರ್‌ಮೀಡಿಯಾ: <b>MSH</b> ಮಾತ್ರ`, `पार्स इंटरमीडिया: केवल <b>MSH</b>`],
        ['📦', `Neurohypophysis: <b>stores oxytocin and vasopressin</b>`, `ನ್ಯೂರೋಹೈಪೋಫಿಸಿಸ್: <b>ಆಕ್ಸಿಟೋಸಿನ್, ವ್ಯಾಸೊಪ್ರೆಸಿನ್ ಸಂಗ್ರಹ</b>`, `न्यूरोहाइपोफाइसिस: <b>ऑक्सीटोसिन, वैसोप्रेसिन का संग्रह</b>`]
      ],
      [
        ['📈', `Too much GH: <b>gigantism</b>`, `ಹೆಚ್ಚು GH: <b>ದೈತ್ಯತೆ</b>`, `अधिक GH: <b>अतिकायता</b>`],
        ['📉', `Too little GH: <b>pituitary dwarfism</b>`, `ಕಡಿಮೆ GH: <b>ಪಿಟ್ಯುಟರಿ ಕುಬ್ಜತೆ</b>`, `कम GH: <b>पीयूष बौनापन</b>`],
        ['🧔', `Excess GH in adults: <b>acromegaly</b>`, `ವಯಸ್ಕರಲ್ಲಿ ಹೆಚ್ಚು GH: <b>ಅಕ್ರೋಮೆಗಾಲಿ</b>`, `वयस्कों में अधिक GH: <b>एक्रोमेगाली</b>`],
        ['💧', `Low ADH: <b>diabetes insipidus</b>`, `ಕಡಿಮೆ ADH: <b>ಡಯಾಬಿಟಿಸ್ ಇನ್ಸಿಪಿಡಸ್</b>`, `कम ADH: <b>डायबिटीज़ इंसिपिडस</b>`]
      ]
    ]
  },
  thyroid: {
    recap: [
      ['🌙', `Pineal: <b>melatonin</b>, 24-hour rhythm`, `ಪೀನಿಯಲ್: <b>ಮೆಲಟೋನಿನ್</b>, 24 ಗಂಟೆಯ ಲಯ`, `पीनियल: <b>मेलाटोनिन</b>, 24 घंटे की लय`],
      ['🦋', `Thyroid: <b>two lobes</b> + <b>isthmus</b>`, `ಥೈರಾಯ್ಡ್: <b>ಎರಡು ಹಾಲೆಗಳು</b> + <b>ಇಸ್ತ್‌ಮಸ್</b>`, `थायरॉइड: <b>दो पालियाँ</b> + <b>इस्थमस</b>`],
      ['🧂', `<b>T4 and T3</b> need <b>iodine</b>`, `<b>T4 ಮತ್ತು T3</b> ಗೆ <b>ಅಯೋಡಿನ್</b> ಅಗತ್ಯ`, `<b>T4 और T3</b> को <b>आयोडीन</b> चाहिए`],
      ['⚠️', `<b>Goitre, cretinism, Graves&rsquo; disease</b>`, `<b>ಗಳಗಂಡ, ಕ್ರೆಟಿನಿಸಂ, ಗ್ರೇವ್ಸ್ ರೋಗ</b>`, `<b>घेंघा, क्रेटिनिज़्म, ग्रेव्स रोग</b>`],
      ['🦴', `Parathyroid: <b>PTH raises blood ${CA}</b>`, `ಪ್ಯಾರಾಥೈರಾಯ್ಡ್: <b>PTH ರಕ್ತದ ${CA} ಹೆಚ್ಚಿಸುತ್ತದೆ</b>`, `पैराथायरॉइड: <b>PTH रक्त ${CA} बढ़ाता है</b>`]
    ],
    sec: [
      [
        ['📍', `On the <b>dorsal side of the forebrain</b>`, `<b>ಮುಮ್ಮೆದುಳಿನ ಬೆನ್ನು ಭಾಗ</b>ದಲ್ಲಿ`, `<b>अग्रमस्तिष्क के पृष्ठ भाग</b> पर`],
        ['🌙', `Secretes <b>melatonin</b>`, `<b>ಮೆಲಟೋನಿನ್</b> ಸ್ರವಿಸುತ್ತದೆ`, `<b>मेलाटोनिन</b> स्रावित करती है`],
        ['😴', `24-hour rhythm: <b>sleep-wake cycle, body temperature</b>`, `24 ಗಂಟೆಯ ಲಯ: <b>ನಿದ್ರೆ-ಎಚ್ಚರ ಚಕ್ರ, ದೇಹದ ತಾಪ</b>`, `24 घंटे की लय: <b>नींद-जागरण चक्र, शरीर का ताप</b>`],
        ['🛡️', `Also <b>metabolism, pigmentation, menstrual cycle, defence</b>`, `<b>ಚಯಾಪಚಯ, ವರ್ಣದ್ರವ್ಯ, ಋತುಚಕ್ರ, ರಕ್ಷಣೆ</b> ಕೂಡ`, `<b>उपापचय, वर्णकता, आर्तव चक्र, रक्षा</b> भी`]
      ],
      [
        ['🦋', `<b>Two lobes</b> beside the <b>trachea</b>, joined by the <b>isthmus</b>`, `<b>ಶ್ವಾಸನಾಳ</b>ದ ಎರಡು ಬದಿ <b>ಎರಡು ಹಾಲೆ</b>ಗಳು, <b>ಇಸ್ತ್‌ಮಸ್</b>ನಿಂದ ಜೋಡಣೆ`, `<b>श्वासनली</b> के दोनों ओर <b>दो पालियाँ</b>, <b>इस्थमस</b> से जुड़ी`],
        ['⭕', `Made of <b>follicles</b> and <b>stromal tissue</b>`, `<b>ಕೋಶಿಕೆ</b>ಗಳು ಮತ್ತು <b>ಸ್ಟ್ರೋಮಲ್ ಅಂಗಾಂಶ</b>`, `<b>पुटक</b> और <b>स्ट्रोमल ऊतक</b>`],
        ['🧪', `Follicular cells make <b>T4 (thyroxine)</b> and <b>T3</b>`, `ಕೋಶಿಕಾ ಕೋಶಗಳು <b>T4 (ಥೈರಾಕ್ಸಿನ್)</b> ಮತ್ತು <b>T3</b>`, `पुटक कोशिकाएँ <b>T4 (थायरॉक्सिन)</b> और <b>T3</b>`],
        ['🧂', `<b>Iodine</b> is essential`, `<b>ಅಯೋಡಿನ್</b> ಅತ್ಯಗತ್ಯ`, `<b>आयोडीन</b> आवश्यक`]
      ],
      [
        ['🧂', `Low iodine: <b>hypothyroidism, goitre</b>`, `ಕಡಿಮೆ ಅಯೋಡಿನ್: <b>ಹೈಪೋಥೈರಾಯ್ಡಿಸಂ, ಗಳಗಂಡ</b>`, `कम आयोडीन: <b>अवथायरॉइडता, घेंघा</b>`],
        ['👶', `In pregnancy: baby gets <b>cretinism</b>, low IQ, deaf-mutism`, `ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ: ಮಗುವಿಗೆ <b>ಕ್ರೆಟಿನಿಸಂ</b>, ಕಡಿಮೆ IQ, ಕಿವುಡು-ಮೂಕತೆ`, `गर्भावस्था में: शिशु को <b>क्रेटिनिज़्म</b>, कम IQ, मूक-बधिरता`],
        ['📅', `Adult women: <b>irregular menstrual cycle</b>`, `ವಯಸ್ಕ ಮಹಿಳೆಯರು: <b>ಅನಿಯಮಿತ ಋತುಚಕ್ರ</b>`, `वयस्क महिलाएँ: <b>अनियमित आर्तव चक्र</b>`],
        ['👀', `Hyperthyroidism: <b>exophthalmic goitre</b> (bulging eyes)`, `ಹೈಪರ್‌ಥೈರಾಯ್ಡಿಸಂ: <b>ಎಕ್ಸಾಫ್ಥಾಲ್ಮಿಕ್ ಗಳಗಂಡ</b> (ಉಬ್ಬಿದ ಕಣ್ಣು)`, `अतिथायरॉइडता: <b>नेत्रोत्सेधी घेंघा</b> (उभरी आँखें)`]
      ],
      [
        ['🔥', `Regulate <b>BMR</b>`, `<b>BMR</b> ನಿಯಂತ್ರಣ`, `<b>BMR</b> का नियमन`],
        ['🩸', `Support <b>RBC formation</b>`, `<b>RBC ಉತ್ಪತ್ತಿ</b>ಗೆ ಸಹಾಯ`, `<b>RBC निर्माण</b> में सहायता`],
        ['🍞', `Metabolism of <b>carbohydrates, proteins, fats</b>; water balance`, `<b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್, ಕೊಬ್ಬು</b> ಚಯಾಪಚಯ; ನೀರಿನ ಸಮತೋಲನ`, `<b>कार्बोहाइड्रेट, प्रोटीन, वसा</b> का उपापचय; जल संतुलन`],
        ['⬇️', `<b>Thyrocalcitonin (TCT)</b> lowers blood calcium`, `<b>ಥೈರೋಕ್ಯಾಲ್ಸಿಟೋನಿನ್ (TCT)</b> ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಇಳಿಸುತ್ತದೆ`, `<b>थायरोकैल्सिटोनिन (TCT)</b> रक्त कैल्शियम घटाता है`]
      ],
      [
        ['4️⃣', `<b>Four</b> glands on the <b>back of the thyroid</b>`, `ಥೈರಾಯ್ಡ್‌ನ <b>ಹಿಂಭಾಗ</b>ದಲ್ಲಿ <b>ನಾಲ್ಕು</b> ಗ್ರಂಥಿಗಳು`, `थायरॉइड के <b>पीछे</b> <b>चार</b> ग्रंथियाँ`],
        ['💉', `Secrete <b>PTH</b>, controlled by blood ${CA}`, `<b>PTH</b> ಸ್ರಾವ, ರಕ್ತದ ${CA} ನಿಂದ ನಿಯಂತ್ರಣ`, `<b>PTH</b> का स्राव, रक्त ${CA} से नियंत्रित`],
        ['🦴', `${CA} from <b>bone, kidney tubules, food</b>`, `<b>ಮೂಳೆ, ಮೂತ್ರನಾಳಿಕೆ, ಆಹಾರ</b>ದಿಂದ ${CA}`, `<b>अस्थि, वृक्क नलिका, भोजन</b> से ${CA}`],
        ['⬆️', `PTH is <b>hypercalcemic</b>; with TCT keeps <b>calcium balance</b>`, `PTH <b>ಹೈಪರ್‌ಕ್ಯಾಲ್ಸೀಮಿಕ್</b>; TCT ಜೊತೆ <b>ಕ್ಯಾಲ್ಸಿಯಂ ಸಮತೋಲನ</b>`, `PTH <b>अतिकैल्शियमी</b>; TCT के साथ <b>कैल्शियम संतुलन</b>`]
      ]
    ]
  },
  adrenal: {
    recap: [
      ['🛡️', `Thymus: <b>thymosins</b> for immunity`, `ಥೈಮಸ್: ರೋಗನಿರೋಧಕತೆಗೆ <b>ಥೈಮೋಸಿನ್‌ಗಳು</b>`, `थाइमस: प्रतिरक्षा के लिए <b>थाइमोसिन</b>`],
      ['🫘', `Adrenal: one <b>above each kidney</b>`, `ಅಡ್ರಿನಲ್: ಪ್ರತಿ <b>ಮೂತ್ರಪಿಂಡದ ಮೇಲೆ</b> ಒಂದು`, `अधिवृक्क: हर <b>वृक्क के ऊपर</b> एक`],
      ['🏃', `Medulla: <b>fight or flight</b> hormones`, `ಮೆಡುಲ್ಲಾ: <b>ಹೋರಾಟ ಅಥವಾ ಪಲಾಯನ</b> ಹಾರ್ಮೋನುಗಳು`, `मध्यांश: <b>लड़ो या भागो</b> हॉर्मोन`],
      ['🧱', `Cortex: <b>cortisol</b> and <b>aldosterone</b>`, `ಕಾರ್ಟೆಕ್ಸ್: <b>ಕಾರ್ಟಿಸಾಲ್</b> ಮತ್ತು <b>ಅಲ್ಡೋಸ್ಟೆರಾನ್</b>`, `वल्कुट: <b>कॉर्टिसॉल</b> और <b>एल्डोस्टेरॉन</b>`],
      ['😩', `Low cortical hormones: <b>Addison&rsquo;s disease</b>`, `ಕಡಿಮೆ ಕಾರ್ಟೆಕ್ಸ್ ಹಾರ್ಮೋನು: <b>ಅಡಿಸನ್ ರೋಗ</b>`, `कम वल्कुट हॉर्मोन: <b>एडिसन रोग</b>`]
    ],
    sec: [
      [
        ['📍', `Between the lungs, <b>behind the sternum</b>`, `ಶ್ವಾಸಕೋಶಗಳ ನಡುವೆ, <b>ಎದೆಮೂಳೆಯ ಹಿಂದೆ</b>`, `फेफड़ों के बीच, <b>उरोस्थि के पीछे</b>`],
        ['💉', `Secretes <b>thymosins</b> (peptide hormones)`, `<b>ಥೈಮೋಸಿನ್‌ಗಳು</b> (ಪೆಪ್ಟೈಡ್ ಹಾರ್ಮೋನು)`, `<b>थाइमोसिन</b> (पेप्टाइड हॉर्मोन)`],
        ['🛡️', `<b>T-lymphocytes</b> (cell-mediated) + <b>antibodies</b> (humoral)`, `<b>T-ಲಿಂಫೋಸೈಟ್</b> (ಕೋಶ-ಮಧ್ಯಸ್ಥ) + <b>ಪ್ರತಿಕಾಯ</b> (ಹ್ಯೂಮರಲ್)`, `<b>T-लिम्फोसाइट</b> (कोशिका-मध्यित) + <b>प्रतिरक्षी</b> (तरल)`],
        ['👴', `Degenerates in old age: <b>weak immunity</b>`, `ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಕ್ಷೀಣ: <b>ದುರ್ಬಲ ರೋಗನಿರೋಧಕತೆ</b>`, `वृद्धावस्था में क्षय: <b>कमज़ोर प्रतिरक्षा</b>`]
      ],
      [
        ['🫘', `One pair, <b>above each kidney</b>`, `ಒಂದು ಜೊತೆ, ಪ್ರತಿ <b>ಮೂತ್ರಪಿಂಡದ ಮೇಲೆ</b>`, `एक जोड़ी, हर <b>वृक्क के ऊपर</b>`],
        ['🎯', `Inner <b>medulla</b>, outer <b>cortex</b>`, `ಒಳಗೆ <b>ಮೆಡುಲ್ಲಾ</b>, ಹೊರಗೆ <b>ಕಾರ್ಟೆಕ್ಸ್</b>`, `भीतर <b>मध्यांश</b>, बाहर <b>वल्कुट</b>`],
        ['🧱', `Cortex: <b>reticularis, fasciculata, glomerulosa</b>`, `ಕಾರ್ಟೆಕ್ಸ್: <b>ರೆಟಿಕ್ಯುಲಾರಿಸ್, ಫ್ಯಾಸಿಕ್ಯುಲಾಟಾ, ಗ್ಲೋಮೆರುಲೋಸಾ</b>`, `वल्कुट: <b>रेटिकुलेरिस, फैसिकुलेटा, ग्लोमेरुलोसा</b>`],
        ['😩', `Low cortical hormones: <b>Addison&rsquo;s disease</b>`, `ಕಡಿಮೆ ಹಾರ್ಮೋನು: <b>ಅಡಿಸನ್ ರೋಗ</b>`, `कम हॉर्मोन: <b>एडिसन रोग</b>`]
      ],
      [
        ['💉', `<b>Adrenaline + noradrenaline</b> = catecholamines`, `<b>ಅಡ್ರಿನಲಿನ್ + ನಾರ್‌ಅಡ್ರಿನಲಿನ್</b> = ಕ್ಯಾಟೆಕೊಲಮೈನ್‌ಗಳು`, `<b>एड्रिनेलिन + नॉरएड्रिनेलिन</b> = कैटेकोलामाइन`],
        ['🏃', `<b>Emergency</b> hormones: <b>fight or flight</b>`, `<b>ತುರ್ತು</b> ಹಾರ್ಮೋನುಗಳು: <b>ಹೋರಾಟ ಅಥವಾ ಪಲಾಯನ</b>`, `<b>आपातकालीन</b> हॉर्मोन: <b>लड़ो या भागो</b>`],
        ['👁️', `<b>Alertness, pupil dilation, piloerection, sweating</b>`, `<b>ಜಾಗರೂಕತೆ, ಕಣ್ಣುಪಾಪೆ ಹಿಗ್ಗುವಿಕೆ, ರೋಮಹರ್ಷ, ಬೆವರು</b>`, `<b>सतर्कता, पुतली फैलाव, रोमोत्थान, पसीना</b>`],
        ['💓', `<b>Heart beat and breathing</b> rise; glycogen breaks down`, `<b>ಹೃದಯ ಬಡಿತ, ಉಸಿರಾಟ</b> ಹೆಚ್ಚು; ಗ್ಲೈಕೋಜನ್ ವಿಭಜನೆ`, `<b>हृदय गति, श्वसन</b> बढ़ते हैं; ग्लाइकोजन का विघटन`]
      ],
      [
        ['🍬', `Glucocorticoids: <b>carbohydrate metabolism</b>; main = <b>cortisol</b>`, `ಗ್ಲುಕೊಕಾರ್ಟಿಕಾಯ್ಡ್: <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಚಯಾಪಚಯ</b>; ಮುಖ್ಯ = <b>ಕಾರ್ಟಿಸಾಲ್</b>`, `ग्लूकोकॉर्टिकॉइड: <b>कार्बोहाइड्रेट उपापचय</b>; मुख्य = <b>कॉर्टिसॉल</b>`],
        ['⚙️', `<b>Gluconeogenesis, lipolysis, proteolysis</b>`, `<b>ಗ್ಲೂಕೋನಿಯೋಜೆನೆಸಿಸ್, ಲಿಪೊಲಿಸಿಸ್, ಪ್ರೋಟಿಯೊಲಿಸಿಸ್</b>`, `<b>ग्लूकोनियोजेनेसिस, वसा-अपघटन, प्रोटीन-अपघटन</b>`],
        ['🧯', `<b>Anti-inflammatory</b>; suppresses immunity`, `<b>ಉರಿಯೂತ-ನಿರೋಧಕ</b>; ರೋಗನಿರೋಧಕತೆ ಕುಗ್ಗಿಸುತ್ತದೆ`, `<b>प्रदाह-रोधी</b>; प्रतिरक्षा दबाता है`],
        ['🩸', `Cortisol stimulates <b>RBC production</b>`, `ಕಾರ್ಟಿಸಾಲ್ <b>RBC ಉತ್ಪಾದನೆ</b> ಹೆಚ್ಚಿಸುತ್ತದೆ`, `कॉर्टिसॉल <b>RBC उत्पादन</b> बढ़ाता है`]
      ],
      [
        ['💧', `Mineralocorticoids: <b>water and electrolytes</b>; main = <b>aldosterone</b>`, `ಮಿನರಲೊಕಾರ್ಟಿಕಾಯ್ಡ್: <b>ನೀರು, ವಿದ್ಯುದ್ವಿಚ್ಛೇದ್ಯ</b>; ಮುಖ್ಯ = <b>ಅಲ್ಡೋಸ್ಟೆರಾನ್</b>`, `मिनरलोकॉर्टिकॉइड: <b>जल, विद्युत-अपघट्य</b>; मुख्य = <b>एल्डोस्टेरॉन</b>`],
        ['🔁', `Reabsorbs <b>${NA} and water</b>; excretes <b>${K}</b>`, `<b>${NA}, ನೀರು</b> ಪುನರ್‌ಹೀರಿಕೆ; <b>${K}</b> ವಿಸರ್ಜನೆ`, `<b>${NA}, जल</b> का पुनरवशोषण; <b>${K}</b> का उत्सर्जन`],
        ['🩺', `Keeps <b>fluid volume, osmotic and blood pressure</b>`, `<b>ದ್ರವ ಪ್ರಮಾಣ, ಆಸ್ಮೋಟಿಕ್ ಮತ್ತು ರಕ್ತದೊತ್ತಡ</b> ಕಾಪಾಡುತ್ತದೆ`, `<b>द्रव आयतन, परासरण और रक्तचाप</b> बनाए रखता है`],
        ['🧔', `<b>Androgenic steroids</b>: hair growth at puberty`, `<b>ಆಂಡ್ರೋಜೆನಿಕ್ ಸ್ಟೀರಾಯ್ಡ್</b>: ಪ್ರೌಢಾವಸ್ಥೆಯಲ್ಲಿ ಕೂದಲು ಬೆಳವಣಿಗೆ`, `<b>एंड्रोजेनिक स्टेरॉइड</b>: यौवन में बालों की वृद्धि`]
      ]
    ]
  },
  pancreas: {
    recap: [
      ['🔀', `<b>Composite gland</b>: exocrine + endocrine`, `<b>ಸಂಯುಕ್ತ ಗ್ರಂಥಿ</b>: ಬಹಿಃಸ್ರಾವಕ + ಅಂತಃಸ್ರಾವಕ`, `<b>मिश्रित ग्रंथि</b>: बहिःस्रावी + अंतःस्रावी`],
      ['🏝️', `<b>Islets of Langerhans</b>: 1&ndash;2% of tissue`, `<b>ಲ್ಯಾಂಗರ್‌ಹಾನ್ಸ್ ದ್ವೀಪಗಳು</b>: 1&ndash;2% ಅಂಗಾಂಶ`, `<b>लैंगरहैंस द्वीप</b>: 1&ndash;2% ऊतक`],
      ['🅰️', `<b>&alpha;-cells: glucagon</b>; <b>&beta;-cells: insulin</b>`, `<b>&alpha;-ಕೋಶ: ಗ್ಲುಕಗಾನ್</b>; <b>&beta;-ಕೋಶ: ಇನ್ಸುಲಿನ್</b>`, `<b>&alpha;-कोशिका: ग्लूकागॉन</b>; <b>&beta;-कोशिका: इंसुलिन</b>`],
      ['⚖️', `Together: <b>glucose homeostasis</b>`, `ಒಟ್ಟಾಗಿ: <b>ಗ್ಲೂಕೋಸ್ ಸಮಸ್ಥಿತಿ</b>`, `साथ मिलकर: <b>ग्लूकोज़ समस्थिति</b>`],
      ['💉', `<b>Diabetes mellitus</b>: insulin therapy`, `<b>ಮಧುಮೇಹ</b>: ಇನ್ಸುಲಿನ್ ಚಿಕಿತ್ಸೆ`, `<b>मधुमेह</b>: इंसुलिन चिकित्सा`]
    ],
    sec: [
      [
        ['🔀', `Pancreas: <b>exocrine + endocrine</b>`, `ಮೇದೋಜೀರಕ: <b>ಬಹಿಃಸ್ರಾವಕ + ಅಂತಃಸ್ರಾವಕ</b>`, `अग्न्याशय: <b>बहिःस्रावी + अंतःस्रावी</b>`],
        ['🏝️', `<b>1&ndash;2 million islets</b>, only <b>1&ndash;2%</b> of tissue`, `<b>10&ndash;20 ಲಕ್ಷ ದ್ವೀಪಗಳು</b>, ಕೇವಲ <b>1&ndash;2%</b>`, `<b>10&ndash;20 लाख द्वीप</b>, केवल <b>1&ndash;2%</b>`],
        ['🅰️', `<b>&alpha;-cells</b> &rarr; glucagon`, `<b>&alpha;-ಕೋಶಗಳು</b> &rarr; ಗ್ಲುಕಗಾನ್`, `<b>&alpha;-कोशिकाएँ</b> &rarr; ग्लूकागॉन`],
        ['🅱️', `<b>&beta;-cells</b> &rarr; insulin`, `<b>&beta;-ಕೋಶಗಳು</b> &rarr; ಇನ್ಸುಲಿನ್`, `<b>&beta;-कोशिकाएँ</b> &rarr; इंसुलिन`]
      ],
      [
        ['🧬', `<b>Peptide hormone</b>`, `<b>ಪೆಪ್ಟೈಡ್ ಹಾರ್ಮೋನು</b>`, `<b>पेप्टाइड हॉर्मोन</b>`],
        ['🫀', `Acts on <b>liver cells</b>: <b>glycogenolysis</b>`, `<b>ಯಕೃತ್ ಕೋಶ</b>ಗಳ ಮೇಲೆ: <b>ಗ್ಲೈಕೋಜಿನೋಲಿಸಿಸ್</b>`, `<b>यकृत कोशिकाओं</b> पर: <b>ग्लाइकोजिनोलाइसिस</b>`],
        ['⚙️', `Also <b>gluconeogenesis</b>`, `<b>ಗ್ಲೂಕೋನಿಯೋಜೆನೆಸಿಸ್</b> ಕೂಡ`, `<b>ग्लूकोनियोजेनेसिस</b> भी`],
        ['📈', `<b>Hyperglycemic</b>: raises blood sugar`, `<b>ಹೈಪರ್‌ಗ್ಲೈಸೀಮಿಕ್</b>: ರಕ್ತದ ಸಕ್ಕರೆ ಹೆಚ್ಚಿಸುತ್ತದೆ`, `<b>अतिग्लूकोज़ी</b>: रक्त शर्करा बढ़ाता है`]
      ],
      [
        ['🧬', `<b>Peptide hormone</b>`, `<b>ಪೆಪ್ಟೈಡ್ ಹಾರ್ಮೋನು</b>`, `<b>पेप्टाइड हॉर्मोन</b>`],
        ['🧈', `Acts on <b>hepatocytes and adipocytes</b>`, `<b>ಹೆಪಟೋಸೈಟ್ ಮತ್ತು ಅಡಿಪೋಸೈಟ್</b>ಗಳ ಮೇಲೆ`, `<b>यकृत और वसा कोशिकाओं</b> पर`],
        ['📥', `Glucose <b>enters cells</b>; <b>glycogenesis</b>`, `ಗ್ಲೂಕೋಸ್ <b>ಕೋಶಗಳೊಳಗೆ</b>; <b>ಗ್ಲೈಕೋಜೆನೆಸಿಸ್</b>`, `ग्लूकोज़ <b>कोशिकाओं में</b>; <b>ग्लाइकोजेनेसिस</b>`],
        ['📉', `<b>Hypoglycemic</b>: lowers blood sugar`, `<b>ಹೈಪೋಗ್ಲೈಸೀಮಿಕ್</b>: ರಕ್ತದ ಸಕ್ಕರೆ ಇಳಿಸುತ್ತದೆ`, `<b>अल्पग्लूकोज़ी</b>: रक्त शर्करा घटाता है`]
      ],
      [
        ['⚖️', `<b>Insulin + glucagon</b> keep glucose steady`, `<b>ಇನ್ಸುಲಿನ್ + ಗ್ಲುಕಗಾನ್</b> ಗ್ಲೂಕೋಸ್ ಸ್ಥಿರ`, `<b>इंसुलिन + ग्लूकागॉन</b> ग्लूकोज़ स्थिर रखते हैं`],
        ['⚠️', `Long hyperglycemia: <b>diabetes mellitus</b>`, `ದೀರ್ಘ ಹೈಪರ್‌ಗ್ಲೈಸೀಮಿಯಾ: <b>ಮಧುಮೇಹ</b>`, `लंबी अतिग्लूकोज़ता: <b>मधुमेह</b>`],
        ['🧪', `<b>Glucose in urine</b>, <b>ketone bodies</b>`, `<b>ಮೂತ್ರದಲ್ಲಿ ಗ್ಲೂಕೋಸ್</b>, <b>ಕೀಟೋನ್ ಕಾಯಗಳು</b>`, `<b>मूत्र में ग्लूकोज़</b>, <b>कीटोन काय</b>`],
        ['💉', `Treated with <b>insulin therapy</b>`, `<b>ಇನ್ಸುಲಿನ್ ಚಿಕಿತ್ಸೆ</b>`, `<b>इंसुलिन चिकित्सा</b> से उपचार`]
      ]
    ]
  },
  gonads: {
    recap: [
      ['♂️', `Testes in the <b>scrotal sac</b>`, `<b>ವೃಷಣ ಚೀಲ</b>ದಲ್ಲಿ ವೃಷಣಗಳು`, `<b>वृषणकोश</b> में वृषण`],
      ['💪', `<b>Leydig cells</b> make <b>testosterone</b>`, `<b>ಲೇಡಿಗ್ ಕೋಶ</b>ಗಳು <b>ಟೆಸ್ಟೋಸ್ಟೆರಾನ್</b>`, `<b>लेडिग कोशिकाएँ</b> <b>टेस्टोस्टेरॉन</b>`],
      ['♀️', `Ovaries in the <b>abdomen</b>: <b>estrogen, progesterone</b>`, `<b>ಉದರ</b>ದಲ್ಲಿ ಅಂಡಾಶಯ: <b>ಈಸ್ಟ್ರೋಜನ್, ಪ್ರೊಜೆಸ್ಟೆರಾನ್</b>`, `<b>उदर</b> में अंडाशय: <b>एस्ट्रोजन, प्रोजेस्टेरॉन</b>`],
      ['🟡', `<b>Corpus luteum</b> makes progesterone`, `<b>ಕಾರ್ಪಸ್ ಲ್ಯೂಟಿಯಂ</b> ಪ್ರೊಜೆಸ್ಟೆರಾನ್`, `<b>पीत पिंड</b> प्रोजेस्टेरॉन बनाता है`],
      ['🤰', `Progesterone <b>supports pregnancy</b>`, `ಪ್ರೊಜೆಸ್ಟೆರಾನ್ <b>ಗರ್ಭಧಾರಣೆಗೆ ಬೆಂಬಲ</b>`, `प्रोजेस्टेरॉन <b>गर्भावस्था को सहारा</b>`]
    ],
    sec: [
      [
        ['📍', `A pair in the <b>scrotal sac</b>, outside the abdomen`, `ಉದರದ ಹೊರಗೆ <b>ವೃಷಣ ಚೀಲ</b>ದಲ್ಲಿ ಒಂದು ಜೊತೆ`, `उदर के बाहर <b>वृषणकोश</b> में एक जोड़ी`],
        ['🔁', `<b>Sex organ + endocrine gland</b>`, `<b>ಲೈಂಗಿಕ ಅಂಗ + ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿ</b>`, `<b>लैंगिक अंग + अंतःस्रावी ग्रंथि</b>`],
        ['🧵', `<b>Seminiferous tubules</b> + interstitial tissue`, `<b>ಶುಕ್ರೋತ್ಪಾದಕ ನಾಳಿಕೆ</b>ಗಳು + ಅಂತರಾಳ ಅಂಗಾಂಶ`, `<b>शुक्रजनक नलिकाएँ</b> + अंतराली ऊतक`],
        ['💪', `<b>Leydig cells</b> &rarr; androgens (<b>testosterone</b>)`, `<b>ಲೇಡಿಗ್ ಕೋಶ</b>ಗಳು &rarr; ಆಂಡ್ರೋಜನ್ (<b>ಟೆಸ್ಟೋಸ್ಟೆರಾನ್</b>)`, `<b>लेडिग कोशिकाएँ</b> &rarr; एंड्रोजन (<b>टेस्टोस्टेरॉन</b>)`]
      ],
      [
        ['🧩', `<b>Male accessory sex organs</b> develop`, `<b>ಪುರುಷ ಸಹಾಯಕ ಲೈಂಗಿಕ ಅಂಗ</b>ಗಳ ಬೆಳವಣಿಗೆ`, `<b>नर सहायक लैंगिक अंगों</b> का विकास`],
        ['🧔', `<b>Muscles, facial hair, low voice</b>`, `<b>ಸ್ನಾಯು, ಮುಖದ ಕೂದಲು, ಗಡಸು ಧ್ವನಿ</b>`, `<b>मांसपेशी, चेहरे के बाल, भारी आवाज़</b>`],
        ['🔬', `Stimulate <b>spermatogenesis</b>; <b>libido</b>`, `<b>ಶುಕ್ರಾಣು ಉತ್ಪತ್ತಿ</b>; <b>ಕಾಮಾಸಕ್ತಿ</b>`, `<b>शुक्राणुजनन</b>; <b>कामेच्छा</b>`],
        ['🏗️', `<b>Anabolic</b> effects on proteins and carbohydrates`, `ಪ್ರೋಟೀನ್, ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಮೇಲೆ <b>ಉಪಚಯ</b> ಪರಿಣಾಮ`, `प्रोटीन, कार्बोहाइड्रेट पर <b>उपचयी</b> प्रभाव`]
      ],
      [
        ['📍', `A pair in the <b>abdomen</b>; one ovum per cycle`, `<b>ಉದರ</b>ದಲ್ಲಿ ಒಂದು ಜೊತೆ; ಪ್ರತಿ ಚಕ್ರಕ್ಕೆ ಒಂದು ಅಂಡಾಣು`, `<b>उदर</b> में एक जोड़ी; हर चक्र में एक अंडाणु`],
        ['🧪', `Two <b>steroid hormones</b>: estrogen, progesterone`, `ಎರಡು <b>ಸ್ಟೀರಾಯ್ಡ್ ಹಾರ್ಮೋನು</b>: ಈಸ್ಟ್ರೋಜನ್, ಪ್ರೊಜೆಸ್ಟೆರಾನ್`, `दो <b>स्टेरॉइड हॉर्मोन</b>: एस्ट्रोजन, प्रोजेस्टेरॉन`],
        ['⭕', `Growing <b>follicles</b> &rarr; estrogen`, `ಬೆಳೆಯುವ <b>ಕೋಶಿಕೆ</b>ಗಳು &rarr; ಈಸ್ಟ್ರೋಜನ್`, `बढ़ते <b>पुटक</b> &rarr; एस्ट्रोजन`],
        ['🟡', `After ovulation: <b>corpus luteum</b> &rarr; progesterone`, `ಅಂಡೋತ್ಸರ್ಗದ ನಂತರ: <b>ಕಾರ್ಪಸ್ ಲ್ಯೂಟಿಯಂ</b> &rarr; ಪ್ರೊಜೆಸ್ಟೆರಾನ್`, `अंडोत्सर्ग के बाद: <b>पीत पिंड</b> &rarr; प्रोजेस्टेरॉन`]
      ],
      [
        ['🌸', `Estrogen: <b>female sex organs and characters</b>`, `ಈಸ್ಟ್ರೋಜನ್: <b>ಸ್ತ್ರೀ ಲೈಂಗಿಕ ಅಂಗ, ಲಕ್ಷಣಗಳು</b>`, `एस्ट्रोजन: <b>मादा लैंगिक अंग और लक्षण</b>`],
        ['🎵', `e.g., <b>high pitch of voice</b>; mammary glands`, `ಉದಾ. <b>ತೆಳು ಧ್ವನಿ</b>; ಸ್ತನ ಗ್ರಂಥಿಗಳು`, `जैसे <b>पतली आवाज़</b>; स्तन ग्रंथियाँ`],
        ['🤰', `Progesterone <b>supports pregnancy</b>`, `ಪ್ರೊಜೆಸ್ಟೆರಾನ್ <b>ಗರ್ಭಧಾರಣೆಗೆ ಬೆಂಬಲ</b>`, `प्रोजेस्टेरॉन <b>गर्भावस्था को सहारा</b>`],
        ['🍼', `<b>Alveoli</b> store milk; <b>milk secretion</b>`, `<b>ಆಲ್ವಿಯೋಲೈ</b> ಹಾಲು ಸಂಗ್ರಹ; <b>ಹಾಲು ಸ್ರಾವ</b>`, `<b>कूपिकाएँ</b> दूध संग्रह; <b>दुग्ध स्राव</b>`]
      ]
    ]
  },
  nonendo: {
    recap: [
      ['🏷️', `Hormones from <b>non-endocrine tissues</b>`, `<b>ಅಂತಃಸ್ರಾವಕವಲ್ಲದ ಅಂಗಾಂಶ</b>ಗಳ ಹಾರ್ಮೋನು`, `<b>गैर-अंतःस्रावी ऊतकों</b> के हॉर्मोन`],
      ['❤️', `Heart: <b>ANF</b> lowers blood pressure`, `ಹೃದಯ: <b>ANF</b> ರಕ್ತದೊತ್ತಡ ಇಳಿಸುತ್ತದೆ`, `हृदय: <b>ANF</b> रक्तचाप घटाता है`],
      ['🫘', `Kidney: <b>erythropoietin</b> &rarr; RBCs`, `ಮೂತ್ರಪಿಂಡ: <b>ಎರಿತ್ರೋಪೊಯೆಟಿನ್</b> &rarr; RBC`, `वृक्क: <b>एरिथ्रोपोइटिन</b> &rarr; RBC`],
      ['🍽️', `GI tract: <b>gastrin, secretin, CCK, GIP</b>`, `ಜಠರ-ಕರುಳು: <b>ಗ್ಯಾಸ್ಟ್ರಿನ್, ಸೆಕ್ರೆಟಿನ್, CCK, GIP</b>`, `जठरांत्र: <b>गैस्ट्रिन, सीक्रेटिन, CCK, GIP</b>`],
      ['🌱', `<b>Growth factors</b>: growth and repair`, `<b>ಬೆಳವಣಿಗೆ ಅಂಶಗಳು</b>: ಬೆಳವಣಿಗೆ, ದುರಸ್ತಿ`, `<b>वृद्धि कारक</b>: वृद्धि और मरम्मत`]
    ],
    sec: [
      [
        ['❤️', `<b>Atrial wall</b> of the heart`, `ಹೃದಯದ <b>ಹೃತ್ಕರ್ಣ ಭಿತ್ತಿ</b>`, `हृदय की <b>अलिंद भित्ति</b>`],
        ['💉', `Secretes <b>ANF</b> (peptide)`, `<b>ANF</b> (ಪೆಪ್ಟೈಡ್) ಸ್ರಾವ`, `<b>ANF</b> (पेप्टाइड) का स्राव`],
        ['📈', `Released when <b>blood pressure rises</b>`, `<b>ರಕ್ತದೊತ್ತಡ ಹೆಚ್ಚಿದಾಗ</b> ಬಿಡುಗಡೆ`, `<b>रक्तचाप बढ़ने</b> पर स्राव`],
        ['📉', `<b>Dilates vessels</b> &rarr; pressure falls`, `<b>ರಕ್ತನಾಳ ಹಿಗ್ಗುವಿಕೆ</b> &rarr; ಒತ್ತಡ ಇಳಿಕೆ`, `<b>वाहिकाएँ फैलती हैं</b> &rarr; दाब घटता है`]
      ],
      [
        ['🫘', `<b>Juxtaglomerular cells</b> of the kidney`, `ಮೂತ್ರಪಿಂಡದ <b>ಜಕ್ಸ್ಟಾಗ್ಲೋಮೆರುಲಾರ್ ಕೋಶ</b>ಗಳು`, `वृक्क की <b>जक्स्टाग्लोमेरुलर कोशिकाएँ</b>`],
        ['💉', `Make <b>erythropoietin</b> (peptide)`, `<b>ಎರಿತ್ರೋಪೊಯೆಟಿನ್</b> (ಪೆಪ್ಟೈಡ್)`, `<b>एरिथ्रोपोइटिन</b> (पेप्टाइड)`],
        ['🩸', `Stimulates <b>RBC formation</b>`, `<b>RBC ಉತ್ಪತ್ತಿ</b> ಪ್ರಚೋದನೆ`, `<b>RBC निर्माण</b> को उत्तेजना`]
      ],
      [
        ['🧪', `<b>Gastrin</b>: HCl and pepsinogen`, `<b>ಗ್ಯಾಸ್ಟ್ರಿನ್</b>: HCl ಮತ್ತು ಪೆಪ್ಸಿನೋಜನ್`, `<b>गैस्ट्रिन</b>: HCl और पेप्सिनोजन`],
        ['💧', `<b>Secretin</b>: water and bicarbonate`, `<b>ಸೆಕ್ರೆಟಿನ್</b>: ನೀರು ಮತ್ತು ಬೈಕಾರ್ಬನೇಟ್`, `<b>सीक्रेटिन</b>: जल और बाइकार्बोनेट`],
        ['🟢', `<b>CCK</b>: pancreatic enzymes and bile`, `<b>CCK</b>: ಮೇದೋಜೀರಕ ಕಿಣ್ವ ಮತ್ತು ಪಿತ್ತರಸ`, `<b>CCK</b>: अग्न्याशयी एंज़ाइम और पित्त`],
        ['✋', `<b>GIP</b>: inhibits gastric secretion and motility`, `<b>GIP</b>: ಜಠರ ಸ್ರಾವ ಮತ್ತು ಚಲನೆ ತಡೆ`, `<b>GIP</b>: जठर स्राव और गतिशीलता रोकता है`]
      ],
      [
        ['🌱', `Secreted by <b>non-endocrine tissues</b>`, `<b>ಅಂತಃಸ್ರಾವಕವಲ್ಲದ ಅಂಗಾಂಶ</b>ಗಳಿಂದ`, `<b>गैर-अंतःस्रावी ऊतकों</b> से`],
        ['📈', `Normal <b>growth of tissues</b>`, `ಅಂಗಾಂಶಗಳ ಸಾಮಾನ್ಯ <b>ಬೆಳವಣಿಗೆ</b>`, `ऊतकों की सामान्य <b>वृद्धि</b>`],
        ['🩹', `<b>Repair and regeneration</b>`, `<b>ದುರಸ್ತಿ ಮತ್ತು ಪುನರುತ್ಪತ್ತಿ</b>`, `<b>मरम्मत और पुनर्जनन</b>`]
      ]
    ]
  },
  mechanism: {
    recap: [
      ['🎯', `Hormones bind <b>specific receptors</b> in target tissues`, `ಹಾರ್ಮೋನು <b>ನಿರ್ದಿಷ್ಟ ಗ್ರಾಹಕ</b>ಕ್ಕೆ ಬಂಧನ`, `हॉर्मोन <b>विशिष्ट ग्राही</b> से जुड़ता है`],
      ['📍', `<b>Membrane-bound</b> or <b>intracellular</b> receptors`, `<b>ಪೊರೆ-ಬಂಧಿತ</b> ಅಥವಾ <b>ಅಂತರಕೋಶೀಯ</b> ಗ್ರಾಹಕ`, `<b>झिल्ली-बद्ध</b> या <b>अंतःकोशिकीय</b> ग्राही`],
      ['🔗', `Forms a <b>hormone-receptor complex</b>`, `<b>ಹಾರ್ಮೋನು-ಗ್ರಾಹಕ ಸಂಕೀರ್ಣ</b>`, `<b>हॉर्मोन-ग्राही संकुल</b>`],
      ['🧪', `<b>4 chemical groups</b> of hormones`, `ಹಾರ್ಮೋನುಗಳ <b>4 ರಾಸಾಯನಿಕ ಗುಂಪು</b>`, `हॉर्मोनों के <b>4 रासायनिक समूह</b>`],
      ['📨', `<b>Second messengers</b> or <b>gene expression</b>`, `<b>ದ್ವಿತೀಯ ಸಂದೇಶವಾಹಕ</b> ಅಥವಾ <b>ಜೀನ್ ಅಭಿವ್ಯಕ್ತಿ</b>`, `<b>द्वितीयक संदेशवाहक</b> या <b>जीन अभिव्यक्ति</b>`]
    ],
    sec: [
      [
        ['🎯', `<b>Receptors</b> only in <b>target tissues</b>`, `<b>ಗುರಿ ಅಂಗಾಂಶ</b>ಗಳಲ್ಲಿ ಮಾತ್ರ <b>ಗ್ರಾಹಕ</b>ಗಳು`, `केवल <b>लक्ष्य ऊतकों</b> में <b>ग्राही</b>`],
        ['📍', `<b>Membrane-bound</b> or <b>intracellular</b> (mostly nuclear)`, `<b>ಪೊರೆ-ಬಂಧಿತ</b> ಅಥವಾ <b>ಅಂತರಕೋಶೀಯ</b> (ಹೆಚ್ಚಾಗಿ ಕೋಶಕೇಂದ್ರ)`, `<b>झिल्ली-बद्ध</b> या <b>अंतःकोशिकीय</b> (अधिकतर केंद्रकीय)`],
        ['🔑', `Each receptor is <b>specific</b> to one hormone`, `ಪ್ರತಿ ಗ್ರಾಹಕ ಒಂದು ಹಾರ್ಮೋನಿಗೆ <b>ನಿರ್ದಿಷ್ಟ</b>`, `हर ग्राही एक हॉर्मोन के लिए <b>विशिष्ट</b>`],
        ['⚙️', `Complex &rarr; <b>biochemical changes</b> in the tissue`, `ಸಂಕೀರ್ಣ &rarr; ಅಂಗಾಂಶದಲ್ಲಿ <b>ಜೀವರಾಸಾಯನಿಕ ಬದಲಾವಣೆ</b>`, `संकुल &rarr; ऊतक में <b>जैव-रासायनिक परिवर्तन</b>`]
      ],
      [
        ['🧬', `<b>Peptide/protein</b>: insulin, glucagon, pituitary`, `<b>ಪೆಪ್ಟೈಡ್/ಪ್ರೋಟೀನ್</b>: ಇನ್ಸುಲಿನ್, ಗ್ಲುಕಗಾನ್, ಪಿಟ್ಯುಟರಿ`, `<b>पेप्टाइड/प्रोटीन</b>: इंसुलिन, ग्लूकागॉन, पीयूष`],
        ['💍', `<b>Steroids</b>: cortisol, testosterone, progesterone`, `<b>ಸ್ಟೀರಾಯ್ಡ್</b>: ಕಾರ್ಟಿಸಾಲ್, ಟೆಸ್ಟೋಸ್ಟೆರಾನ್, ಪ್ರೊಜೆಸ್ಟೆರಾನ್`, `<b>स्टेरॉइड</b>: कॉर्टिसॉल, टेस्टोस्टेरॉन, प्रोजेस्टेरॉन`],
        ['🦋', `<b>Iodothyronines</b>: thyroid hormones`, `<b>ಅಯೋಡೋಥೈರೋನಿನ್</b>: ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನು`, `<b>आयोडोथायरोनिन</b>: थायरॉइड हॉर्मोन`],
        ['🔗', `<b>Amino-acid derivatives</b>: epinephrine`, `<b>ಅಮೈನೋ ಆಮ್ಲ ವ್ಯುತ್ಪನ್ನ</b>: ಎಪಿನೆಫ್ರಿನ್`, `<b>अमीनो अम्ल व्युत्पन्न</b>: एपिनेफ्रिन`]
      ],
      [
        ['🚪', `Hormone <b>does not enter</b> the cell`, `ಹಾರ್ಮೋನು ಕೋಶದೊಳಗೆ <b>ಪ್ರವೇಶಿಸುವುದಿಲ್ಲ</b>`, `हॉर्मोन कोशिका में <b>प्रवेश नहीं</b> करता`],
        ['📨', `<b>Second messengers</b>: cAMP, IP<sub>3</sub>, Ca<sup>++</sup>`, `<b>ದ್ವಿತೀಯ ಸಂದೇಶವಾಹಕ</b>: cAMP, IP<sub>3</sub>, Ca<sup>++</sup>`, `<b>द्वितीयक संदेशवाहक</b>: cAMP, IP<sub>3</sub>, Ca<sup>++</sup>`],
        ['⚙️', `Regulate <b>cellular metabolism</b>`, `<b>ಕೋಶೀಯ ಚಯಾಪಚಯ</b> ನಿಯಂತ್ರಣ`, `<b>कोशिकीय उपापचय</b> का नियमन`],
        ['🥚', `Example: <b>FSH</b> on the ovarian cell`, `ಉದಾಹರಣೆ: ಅಂಡಾಶಯ ಕೋಶದ ಮೇಲೆ <b>FSH</b>`, `उदाहरण: अंडाशय कोशिका पर <b>FSH</b>`]
      ],
      [
        ['🚪', `<b>Steroids, iodothyronines</b> enter the cell`, `<b>ಸ್ಟೀರಾಯ್ಡ್, ಅಯೋಡೋಥೈರೋನಿನ್</b> ಕೋಶದೊಳಗೆ`, `<b>स्टेरॉइड, आयोडोथायरोनिन</b> कोशिका में`],
        ['🧬', `Complex acts on the <b>genome</b>`, `ಸಂಕೀರ್ಣ <b>ಜೀನೋಮ್</b> ಮೇಲೆ ಕ್ರಿಯೆ`, `संकुल <b>जीनोम</b> पर क्रिया`],
        ['📜', `Regulates <b>gene expression</b>`, `<b>ಜೀನ್ ಅಭಿವ್ಯಕ್ತಿ</b> ನಿಯಂತ್ರಣ`, `<b>जीन अभिव्यक्ति</b> का नियमन`],
        ['🌱', `<b>Physiological and developmental</b> effects`, `<b>ಶಾರೀರಿಕ ಮತ್ತು ಬೆಳವಣಿಗೆಯ</b> ಪರಿಣಾಮಗಳು`, `<b>शारीरिक और विकासात्मक</b> प्रभाव`]
      ]
    ]
  }
};
