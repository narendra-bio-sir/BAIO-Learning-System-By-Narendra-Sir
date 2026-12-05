/* Short, large-print slide points for the PU-I Ch13 class decks (both decks, EN/KN/HI).
   The slides show these short points with icons; Narendra Sir's narration still reads the full Study-mode text
   (study.js), and the spotlight moves through the points in order.
   Each point: [icon, en, kn, hi]. sec[i] = points for Study section i of the topic; recap = the "Part N" slide. */
const L0 = 'L<sub>0</sub>', Lt = 'L<sub>t</sub>', W0 = 'W<sub>0</sub>', W1 = 'W<sub>1</sub>', ERT = 'e<sup>rt</sup>', GA3 = 'GA<sub>3</sub>', O2 = 'O<sub>2</sub>', CM2 = 'cm<sup>2</sup>';
module.exports = {
  growth: {
    recap: [
      ['📈', `Growth: <b>irreversible, permanent</b> increase in size`, `ಬೆಳವಣಿಗೆ: <b>ಹಿಂತಿರುಗಿಸಲಾಗದ, ಶಾಶ್ವತ</b> ಗಾತ್ರ ಹೆಚ್ಚಳ`, `वृद्धि: आकार में <b>अपरिवर्तनीय, स्थायी</b> बढ़ोतरी`],
      ['⚙️', `Needs <b>metabolism</b> and energy`, `<b>ಚಯಾಪಚಯ</b> ಮತ್ತು ಶಕ್ತಿ ಬೇಕು`, `<b>उपापचय</b> और ऊर्जा आवश्यक`],
      ['♾️', `<b>Indeterminate</b>: meristems keep dividing`, `<b>ಅನಿಶ್ಚಿತ</b>: ಮೆರಿಸ್ಟಮ್ ವಿಭಜಿಸುತ್ತಲೇ ಇರುತ್ತದೆ`, `<b>अनिश्चित</b>: विभज्योतक विभाजित होते रहते हैं`],
      ['🧱', `<b>Open form</b>: new cells always added`, `<b>ಮುಕ್ತ ರೂಪ</b>: ಸದಾ ಹೊಸ ಕೋಶಗಳು`, `<b>खुला रूप</b>: हमेशा नई कोशिकाएँ`],
      ['📏', `<b>Measurable</b>: weight, length, area, cell number`, `<b>ಅಳೆಯಬಹುದು</b>: ತೂಕ, ಉದ್ದ, ವಿಸ್ತೀರ್ಣ, ಕೋಶ ಸಂಖ್ಯೆ`, `<b>मापने योग्य</b>: भार, लंबाई, क्षेत्रफल, कोशिका संख्या`]
    ],
    sec: [
      [ ['🌱', `First step: <b>seed germination</b>`, `ಮೊದಲ ಹಂತ: <b>ಬೀಜ ಮೊಳಕೆ</b>`, `पहला चरण: <b>बीज अंकुरण</b>`],
        ['☀️', `Needs <b>favourable conditions</b>`, `<b>ಅನುಕೂಲ ಪರಿಸ್ಥಿತಿ</b> ಬೇಕು`, `<b>अनुकूल परिस्थितियाँ</b> आवश्यक`],
        ['😴', `Otherwise: <b>suspended growth</b> (rest)`, `ಇಲ್ಲದಿದ್ದರೆ: <b>ಸ್ಥಗಿತ ಬೆಳವಣಿಗೆ</b> (ವಿಶ್ರಾಂತಿ)`, `अन्यथा: <b>निलंबित वृद्धि</b> (विश्राम)`],
        ['🧬', `Controlled by <b>intrinsic + extrinsic</b> factors`, `<b>ಆಂತರಿಕ + ಬಾಹ್ಯ</b> ಅಂಶಗಳ ನಿಯಂತ್ರಣ`, `<b>आंतरिक + बाह्य</b> कारकों का नियंत्रण`] ],
      [ ['📈', `Irreversible <b>permanent increase</b> in size`, `ಹಿಂತಿರುಗಿಸಲಾಗದ <b>ಶಾಶ್ವತ ಹೆಚ್ಚಳ</b>`, `अपरिवर्तनीय <b>स्थायी बढ़ोतरी</b>`],
        ['⚙️', `Anabolic + catabolic, uses <b>energy</b>`, `ಉಪಚಯ + ಅಪಚಯ, <b>ಶಕ್ತಿ</b> ಬಳಕೆ`, `उपचय + अपचय, <b>ऊर्जा</b> खर्च`],
        ['🍃', `Leaf expansion = <b>growth</b>`, `ಎಲೆ ವಿಸ್ತರಣೆ = <b>ಬೆಳವಣಿಗೆ</b>`, `पत्ती का फैलना = <b>वृद्धि</b>`],
        ['🪵', `Wood swelling in water = <b>not growth</b>`, `ನೀರಿನಲ್ಲಿ ಮರ ಉಬ್ಬುವುದು = <b>ಬೆಳವಣಿಗೆಯಲ್ಲ</b>`, `पानी में लकड़ी फूलना = <b>वृद्धि नहीं</b>`] ],
      [ ['♾️', `Plants grow <b>throughout life</b>`, `ಸಸ್ಯಗಳು <b>ಜೀವನಪೂರ್ತಿ</b> ಬೆಳೆಯುತ್ತವೆ`, `पौधे <b>जीवनभर</b> बढ़ते हैं`],
        ['🔬', `Due to <b>meristems</b>`, `<b>ಮೆರಿಸ್ಟಮ್</b>ಗಳ ಕಾರಣ`, `<b>विभज्योतकों</b> के कारण`],
        ['🔁', `Meristem cells divide and <b>self-perpetuate</b>`, `ಮೆರಿಸ್ಟಮ್ ಕೋಶಗಳು ವಿಭಜಿಸಿ <b>ಸ್ವಯಂ ಮುಂದುವರಿಯುತ್ತವೆ</b>`, `विभज्योतक कोशिकाएँ विभाजित होकर <b>बनी रहती</b> हैं`],
        ['🧱', `New cells always added: <b>open growth</b>`, `ಸದಾ ಹೊಸ ಕೋಶ: <b>ಮುಕ್ತ ಬೆಳವಣಿಗೆ</b>`, `हमेशा नई कोशिकाएँ: <b>खुली वृद्धि</b>`] ],
      [ ['⬆️', `Apical meristems: <b>primary growth</b> (length)`, `ತುದಿ ಮೆರಿಸ್ಟಮ್: <b>ಪ್ರಾಥಮಿಕ</b> (ಉದ್ದ)`, `शीर्ष विभज्योतक: <b>प्राथमिक</b> (लंबाई)`],
        ['↔️', `Vascular + cork cambium: <b>secondary</b> (girth)`, `ನಾಳ + ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ: <b>ದ್ವಿತೀಯಕ</b> (ದಪ್ಪ)`, `संवहन + कॉर्क एधा: <b>द्वितीयक</b> (मोटाई)`],
        ['🌳', `In <b>dicots and gymnosperms</b>`, `<b>ದ್ವಿದಳ ಮತ್ತು ಅನಾವೃತಬೀಜಿ</b>ಗಳಲ್ಲಿ`, `<b>द्विबीजपत्री और अनावृतबीजी</b> में`] ],
      [ ['🧪', `Growth = more <b>protoplasm</b>`, `ಬೆಳವಣಿಗೆ = ಹೆಚ್ಚು <b>ಜೀವದ್ರವ್ಯ</b>`, `वृद्धि = अधिक <b>जीवद्रव्य</b>`],
        ['🌽', `Maize root tip: <b>17,500 cells/hour</b>`, `ಮೆಕ್ಕೆಜೋಳ ಬೇರು ತುದಿ: <b>ಗಂಟೆಗೆ 17,500 ಕೋಶ</b>`, `मक्का मूल शीर्ष: <b>17,500 कोशिकाएँ/घंटा</b>`],
        ['🍉', `Watermelon cells: up to <b>3,50,000×</b> bigger`, `ಕಲ್ಲಂಗಡಿ ಕೋಶ: <b>3,50,000 ಪಟ್ಟು</b> ದೊಡ್ಡ`, `तरबूज कोशिकाएँ: <b>3,50,000 गुना</b> बड़ी`],
        ['📏', `Pollen tube: <b>length</b>; leaf: <b>area</b>`, `ಪರಾಗ ನಳಿಕೆ: <b>ಉದ್ದ</b>; ಎಲೆ: <b>ವಿಸ್ತೀರ್ಣ</b>`, `परागनलिका: <b>लंबाई</b>; पत्ती: <b>क्षेत्रफल</b>`] ]
    ]
  },
  phases: {
    recap: [
      ['3️⃣', `Three phases: <b>meristematic, elongation, maturation</b>`, `ಮೂರು ಹಂತ: <b>ಮೆರಿಸ್ಟಮೀಯ, ಉದ್ದವಾಗುವಿಕೆ, ಪ್ರೌಢತೆ</b>`, `तीन प्रावस्थाएँ: <b>विभज्योतकी, दीर्घीकरण, परिपक्वन</b>`],
      ['🔬', `Meristematic: <b>thin primary walls</b>`, `ಮೆರಿಸ್ಟಮೀಯ: <b>ತೆಳು ಪ್ರಾಥಮಿಕ ಭಿತ್ತಿ</b>`, `विभज्योतकी: <b>पतली प्राथमिक भित्ति</b>`],
      ['💧', `Elongation: <b>vacuolation</b>, enlargement`, `ಉದ್ದವಾಗುವಿಕೆ: <b>ರಸದಾನಿ</b>, ಹಿಗ್ಗುವಿಕೆ`, `दीर्घीकरण: <b>रिक्तिकायन</b>, विवर्धन`],
      ['🧱', `Maturation: <b>maximal size</b>, thick walls`, `ಪ್ರೌಢತೆ: <b>ಗರಿಷ್ಠ ಗಾತ್ರ</b>, ದಪ್ಪ ಭಿತ್ತಿ`, `परिपक्वन: <b>अधिकतम आकार</b>, मोटी भित्ति`],
      ['📐', `<b>Parallel line technique</b> finds elongation`, `<b>ಸಮಾಂತರ ರೇಖಾ ತಂತ್ರ</b> ಉದ್ದವಾಗುವಿಕೆ ತೋರಿಸುತ್ತದೆ`, `<b>समानांतर रेखा तकनीक</b> दीर्घीकरण दिखाती है`]
    ],
    sec: [
      [ ['3️⃣', `Three phases of growth`, `ಬೆಳವಣಿಗೆಯ ಮೂರು ಹಂತಗಳು`, `वृद्धि की तीन प्रावस्थाएँ`],
        ['🌱', `Best seen in a <b>root tip</b>`, `<b>ಬೇರಿನ ತುದಿ</b>ಯಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕಾಣುತ್ತದೆ`, `<b>मूल शीर्ष</b> में स्पष्ट`],
        ['➡️', `Tip → <b>meristem → elongation → maturation</b>`, `ತುದಿ → <b>ಮೆರಿಸ್ಟಮ್ → ಉದ್ದ → ಪ್ರೌಢತೆ</b>`, `शीर्ष → <b>विभज्योतक → दीर्घीकरण → परिपक्वन</b>`] ],
      [ ['🔁', `Constantly <b>dividing</b> cells at apex`, `ತುದಿಯಲ್ಲಿ ನಿರಂತರ <b>ವಿಭಜನೆ</b>`, `शीर्ष पर लगातार <b>विभाजन</b>`],
        ['🟢', `Rich <b>protoplasm</b>, large <b>nuclei</b>`, `ಸಮೃದ್ಧ <b>ಜೀವದ್ರವ್ಯ</b>, ದೊಡ್ಡ <b>ಕೋಶಕೇಂದ್ರ</b>`, `प्रचुर <b>जीवद्रव्य</b>, बड़े <b>केंद्रक</b>`],
        ['🧱', `Thin, primary, <b>cellulosic</b> walls`, `ತೆಳು, ಪ್ರಾಥಮಿಕ, <b>ಸೆಲ್ಯುಲೋಸ್</b> ಭಿತ್ತಿ`, `पतली, प्राथमिक, <b>सेलुलोसी</b> भित्ति`],
        ['🔗', `Abundant <b>plasmodesmata</b>`, `ಹೇರಳ <b>ಪ್ಲಾಸ್ಮೋಡೆಸ್ಮಾಟಾ</b>`, `प्रचुर <b>जीवद्रव्य तंतु</b>`] ],
      [ ['📍', `Just <b>behind the meristem</b>`, `<b>ಮೆರಿಸ್ಟಮ್‌ನ ಹಿಂದೆ</b>`, `<b>विभज्योतक के ठीक पीछे</b>`],
        ['💧', `Increased <b>vacuolation</b>`, `ಹೆಚ್ಚಿದ <b>ರಸದಾನಿ</b>`, `बढ़ा हुआ <b>रिक्तिकायन</b>`],
        ['🎈', `<b>Cell enlargement</b>`, `<b>ಕೋಶ ಹಿಗ್ಗುವಿಕೆ</b>`, `<b>कोशिका विवर्धन</b>`],
        ['🧱', `New <b>wall deposition</b>`, `ಹೊಸ <b>ಭಿತ್ತಿ ಶೇಖರಣೆ</b>`, `नई <b>भित्ति निक्षेपण</b>`] ],
      [ ['📍', `Further <b>away from apex</b>`, `<b>ತುದಿಯಿಂದ ದೂರ</b>`, `<b>शीर्ष से और दूर</b>`],
        ['📏', `Cells reach <b>maximal size</b>`, `ಕೋಶಗಳು <b>ಗರಿಷ್ಠ ಗಾತ್ರ</b>`, `कोशिकाएँ <b>अधिकतम आकार</b>`],
        ['🧱', `<b>Wall thickening</b>, protoplasm modified`, `<b>ಭಿತ್ತಿ ದಪ್ಪ</b>, ಜೀವದ್ರವ್ಯ ಮಾರ್ಪಾಡು`, `<b>भित्ति मोटी</b>, जीवद्रव्य रूपांतरित`],
        ['🌿', `Xylem, phloem, fibres: <b>mature tissues</b>`, `ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂ, ನಾರು: <b>ಪ್ರೌಢ ಅಂಗಾಂಶ</b>`, `जाइलम, फ्लोएम, रेशे: <b>परिपक्व ऊतक</b>`] ],
      [ ['🖊️', `Mark root at <b>equal intervals</b>`, `ಬೇರಿನ ಮೇಲೆ <b>ಸಮ ಅಂತರ</b>ದ ಗುರುತು`, `जड़ पर <b>समान दूरी</b> के निशान`],
        ['⏱️', `Check again <b>after some time</b>`, `<b>ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ</b> ನೋಡಿ`, `<b>कुछ समय बाद</b> देखें`],
        ['↕️', `Zones <b>A–D</b> behind apex elongate most`, `ತುದಿಯ ಹಿಂದಿನ <b>A–D</b> ಹೆಚ್ಚು ಉದ್ದ`, `शीर्ष के पीछे <b>A–D</b> सबसे लंबे`] ]
    ]
  },
  rates: {
    recap: [
      ['⏱️', `Growth rate = growth <b>per unit time</b>`, `ಬೆಳವಣಿಗೆ ದರ = <b>ಏಕಮಾನ ಸಮಯ</b>ದ ಬೆಳವಣಿಗೆ`, `वृद्धि दर = <b>प्रति इकाई समय</b> वृद्धि`],
      ['📏', `Arithmetic: ${Lt} = ${L0} + rt, <b>linear</b>`, `ಅಂಕಗಣಿತೀಯ: ${Lt} = ${L0} + rt, <b>ನೇರ</b>`, `अंकगणितीय: ${Lt} = ${L0} + rt, <b>रैखिक</b>`],
      ['📈', `Geometric: ${W1} = ${W0} ${ERT}, <b>S-curve</b>`, `ಜ್ಯಾಮಿತೀಯ: ${W1} = ${W0} ${ERT}, <b>S-ವಕ್ರ</b>`, `ज्यामितीय: ${W1} = ${W0} ${ERT}, <b>S-वक्र</b>`],
      ['⚖️', `<b>Absolute</b> vs <b>relative</b> growth rate`, `<b>ನಿರಪೇಕ್ಷ</b> ಮತ್ತು <b>ಸಾಪೇಕ್ಷ</b> ದರ`, `<b>निरपेक्ष</b> बनाम <b>सापेक्ष</b> दर`],
      ['💧', `Needs water, ${O2}, nutrients, temperature`, `ನೀರು, ${O2}, ಪೋಷಕಾಂಶ, ತಾಪಮಾನ ಬೇಕು`, `जल, ${O2}, पोषक, ताप आवश्यक`]
    ],
    sec: [
      [ ['1️⃣', `Only <b>one daughter cell</b> keeps dividing`, `<b>ಒಂದೇ ಮರಿಕೋಶ</b> ವಿಭಜಿಸುತ್ತದೆ`, `केवल <b>एक संतति कोशिका</b> विभाजित`],
        ['🌱', `Root elongating at a <b>constant rate</b>`, `<b>ಸ್ಥಿರ ದರ</b>ದಲ್ಲಿ ಉದ್ದವಾಗುವ ಬೇರು`, `<b>स्थिर दर</b> से बढ़ती जड़`],
        ['📏', `${Lt} = ${L0} + rt`, `${Lt} = ${L0} + rt`, `${Lt} = ${L0} + rt`],
        ['📉', `Graph: a <b>straight line</b>`, `ರೇಖಾಚಿತ್ರ: <b>ನೇರ ರೇಖೆ</b>`, `आलेख: <b>सीधी रेखा</b>`] ],
      [ ['2️⃣', `<b>Both</b> daughter cells keep dividing`, `<b>ಎರಡೂ</b> ಮರಿಕೋಶ ವಿಭಜಿಸುತ್ತವೆ`, `<b>दोनों</b> संतति कोशिकाएँ विभाजित`],
        ['🐢', `<b>Lag phase</b>: slow start`, `<b>ವಿಳಂಬ ಹಂತ</b>: ನಿಧಾನ ಆರಂಭ`, `<b>पश्चता प्रावस्था</b>: धीमी शुरुआत`],
        ['🚀', `<b>Log phase</b>: exponential rise`, `<b>ಘಾತೀಯ ಹಂತ</b>: ವೇಗದ ಏರಿಕೆ`, `<b>चरघातांकी प्रावस्था</b>: तेज़ वृद्धि`],
        ['⏸️', `<b>Stationary</b>: limited nutrients`, `<b>ಸ್ಥಿರ</b>: ಸೀಮಿತ ಪೋಷಕಾಂಶ`, `<b>स्थिर</b>: सीमित पोषक`] ],
      [ ['〰️', `Size vs time: <b>sigmoid (S) curve</b>`, `ಗಾತ್ರ-ಸಮಯ: <b>ಸಿಗ್ಮಾಯ್ಡ್ (S)</b>`, `आकार-समय: <b>सिग्मॉइड (S) वक्र</b>`],
        ['🌍', `Typical in a <b>natural environment</b>`, `<b>ಸಹಜ ಪರಿಸರ</b>ದಲ್ಲಿ ವಿಶಿಷ್ಟ`, `<b>प्राकृतिक वातावरण</b> में विशिष्ट`],
        ['🌿', `All cells, tissues and organs`, `ಎಲ್ಲಾ ಕೋಶ, ಅಂಗಾಂಶ, ಅಂಗಗಳು`, `सभी कोशिकाएँ, ऊतक और अंग`] ],
      [ ['🧮', `${W1} = ${W0} ${ERT}`, `${W1} = ${W0} ${ERT}`, `${W1} = ${W0} ${ERT}`],
        ['🔤', `e = base of <b>natural logarithms</b>`, `e = <b>ಸ್ವಾಭಾವಿಕ ಲಘುಗಣಕ</b>ದ ಆಧಾರ`, `e = <b>प्राकृतिक लघुगणक</b> का आधार`],
        ['🏅', `r = relative growth rate = <b>efficiency index</b>`, `r = ಸಾಪೇಕ್ಷ ದರ = <b>ದಕ್ಷತಾ ಸೂಚ್ಯಂಕ</b>`, `r = सापेक्ष दर = <b>दक्षता सूचकांक</b>`],
        ['📐', `Final size depends on <b>initial size</b>`, `ಅಂತಿಮ ಗಾತ್ರ <b>ಮೂಲ ಗಾತ್ರ</b>ದ ಮೇಲೆ`, `अंतिम आकार <b>प्रारंभिक आकार</b> पर निर्भर`] ],
      [ ['➕', `Absolute: <b>total growth</b> per unit time`, `ನಿರಪೇಕ್ಷ: <b>ಒಟ್ಟು ಬೆಳವಣಿಗೆ</b>`, `निरपेक्ष: <b>कुल वृद्धि</b> प्रति समय`],
        ['➗', `Relative: per unit <b>initial size</b>`, `ಸಾಪೇಕ್ಷ: ಏಕಮಾನ <b>ಮೂಲ ಗಾತ್ರ</b>ಕ್ಕೆ`, `सापेक्ष: प्रति इकाई <b>प्रारंभिक आकार</b>`],
        ['🍃', `Leaf A 5→10 ${CM2} = <b>100%</b>`, `ಎಲೆ A 5→10 ${CM2} = <b>100%</b>`, `पत्ती A 5→10 ${CM2} = <b>100%</b>`],
        ['🌿', `Leaf B 50→55 ${CM2} = <b>10%</b>`, `ಎಲೆ B 50→55 ${CM2} = <b>10%</b>`, `पत्ती B 50→55 ${CM2} = <b>10%</b>`] ],
      [ ['💧', `<b>Water</b>: enlargement, turgidity, enzymes`, `<b>ನೀರು</b>: ಹಿಗ್ಗುವಿಕೆ, ಟರ್ಗಿಡಿಟಿ, ಕಿಣ್ವ`, `<b>जल</b>: विवर्धन, स्फीति, एंज़ाइम`],
        ['🫁', `<b>Oxygen</b>: releases metabolic energy`, `<b>ಆಮ್ಲಜನಕ</b>: ಚಯಾಪಚಯ ಶಕ್ತಿ`, `<b>ऑक्सीजन</b>: उपापचयी ऊर्जा`],
        ['🥦', `<b>Nutrients</b>: protoplasm and energy`, `<b>ಪೋಷಕಾಂಶ</b>: ಜೀವದ್ರವ್ಯ ಮತ್ತು ಶಕ್ತಿ`, `<b>पोषक</b>: जीवद्रव्य और ऊर्जा`],
        ['🌡️', `Optimum <b>temperature</b>; light, gravity`, `ಸೂಕ್ತ <b>ತಾಪಮಾನ</b>; ಬೆಳಕು, ಗುರುತ್ವ`, `अनुकूलतम <b>ताप</b>; प्रकाश, गुरुत्व`] ]
    ]
  },
  differentiation: {
    recap: [
      ['🎓', `<b>Differentiation</b>: cells mature for a job`, `<b>ವಿಭೇದನ</b>: ಕೆಲಸಕ್ಕೆ ಕೋಶ ಪ್ರೌಢ`, `<b>विभेदन</b>: कार्य हेतु परिपक्व कोशिकाएँ`],
      ['🔄', `<b>Dedifferentiation</b>: divide again`, `<b>ನಿರ್ವಿಭೇದನ</b>: ಮತ್ತೆ ವಿಭಜನೆ`, `<b>निर्विभेदन</b>: फिर विभाजन`],
      ['🎯', `<b>Redifferentiation</b>: mature again`, `<b>ಪುನರ್ವಿಭೇದನ</b>: ಮತ್ತೆ ಪ್ರೌಢ`, `<b>पुनर्विभेदन</b>: फिर परिपक्व`],
      ['➕', `Development = <b>growth + differentiation</b>`, `ಅಭಿವರ್ಧನೆ = <b>ಬೆಳವಣಿಗೆ + ವಿಭೇದನ</b>`, `परिवर्धन = <b>वृद्धि + विभेदन</b>`],
      ['🍁', `<b>Plasticity</b>: heterophylly`, `<b>ನಮ್ಯತೆ</b>: ಭಿನ್ನಪರ್ಣತೆ`, `<b>सुघट्यता</b>: विषमपर्णता`]
    ],
    sec: [
      [ ['🔬', `Cells from meristems and <b>cambium</b> mature`, `ಮೆರಿಸ್ಟಮ್, <b>ಕೇಂಬಿಯಂ</b> ಕೋಶಗಳು ಪ್ರೌಢ`, `विभज्योतक, <b>एधा</b> की कोशिकाएँ परिपक्व`],
        ['🧱', `Changes in <b>wall and protoplasm</b>`, `<b>ಭಿತ್ತಿ ಮತ್ತು ಜೀವದ್ರವ್ಯ</b> ಬದಲಾವಣೆ`, `<b>भित्ति और जीवद्रव्य</b> में परिवर्तन`],
        ['💧', `Tracheary element: <b>loses protoplasm</b>`, `ಟ್ರೇಕಿಯರಿ ಅಂಶ: <b>ಜೀವದ್ರವ್ಯ ನಷ್ಟ</b>`, `वाहिनिका तत्व: <b>जीवद्रव्य खोता है</b>`],
        ['🪵', `Strong <b>lignocellulosic</b> wall`, `ಬಲವಾದ <b>ಲಿಗ್ನೋಸೆಲ್ಯುಲೋಸ್</b> ಭಿತ್ತಿ`, `मज़बूत <b>लिग्नोसेलुलोसी</b> भित्ति`] ],
      [ ['🔄', `Dedifferentiation: <b>regain division</b>`, `ನಿರ್ವಿಭೇದನ: <b>ಮತ್ತೆ ವಿಭಜನೆ</b>`, `निर्विभेदन: <b>फिर विभाजन क्षमता</b>`],
        ['🌳', `Parenchyma → <b>interfascicular, cork cambium</b>`, `ಮೃದೂತಕ → <b>ಅಂತರ್ಪುಂಜ, ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ</b>`, `मृदूतक → <b>अंतरपूलीय, कॉर्क एधा</b>`],
        ['🎯', `Redifferentiation: <b>secondary xylem, phloem, cork</b>`, `ಪುನರ್ವಿಭೇದನ: <b>ದ್ವಿತೀಯಕ ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂ, ಕಾರ್ಕ್</b>`, `पुनर्विभेदन: <b>द्वितीयक जाइलम, फ्लोएम, कॉर्क</b>`],
        ['🧫', `Tissue culture: <b>callus</b>`, `ಅಂಗಾಂಶ ಕೃಷಿ: <b>ಕ್ಯಾಲಸ್</b>`, `ऊतक संवर्धन: <b>कैलस</b>`] ],
      [ ['🔓', `Differentiation in plants is <b>open</b>`, `ಸಸ್ಯ ವಿಭೇದನ <b>ಮುಕ್ತ</b>`, `पौधों में विभेदन <b>खुला</b>`],
        ['📍', `Fate depends on <b>position</b>`, `ಭವಿಷ್ಯ <b>ಸ್ಥಾನ</b>ದ ಮೇಲೆ`, `भाग्य <b>स्थिति</b> पर निर्भर`],
        ['🧢', `Away from meristem → <b>root cap</b>`, `ಮೆರಿಸ್ಟಮ್‌ನಿಂದ ದೂರ → <b>ಬೇರುಟೊಪ್ಪಿಗೆ</b>`, `विभज्योतक से दूर → <b>मूलगोप</b>`],
        ['🧤', `Periphery → <b>epidermis</b>`, `ಅಂಚು → <b>ಹೊರಚರ್ಮ</b>`, `परिधि → <b>बाह्यत्वचा</b>`] ],
      [ ['🔁', `All changes: <b>germination → senescence</b>`, `ಎಲ್ಲಾ ಬದಲಾವಣೆ: <b>ಮೊಳಕೆ → ವೃದ್ಧಾಪ್ಯ</b>`, `सभी परिवर्तन: <b>अंकुरण → जीर्णता</b>`],
        ['🔬', `Meristematic cell → <b>plasmatic growth</b>`, `ಮೆರಿಸ್ಟಮೀಯ ಕೋಶ → <b>ಜೀವದ್ರವ್ಯ ಬೆಳವಣಿಗೆ</b>`, `विभज्योतकी कोशिका → <b>जीवद्रव्यी वृद्धि</b>`],
        ['🎓', `→ <b>differentiation, maturation</b>`, `→ <b>ವಿಭೇದನ, ಪ್ರೌಢತೆ</b>`, `→ <b>विभेदन, परिपक्वन</b>`],
        ['🍂', `Mature cell → <b>senescence → death</b>`, `ಪ್ರೌಢ ಕೋಶ → <b>ವೃದ್ಧಾಪ್ಯ → ಮರಣ</b>`, `परिपक्व कोशिका → <b>जीर्णता → मृत्यु</b>`] ],
      [ ['🍁', `<b>Plasticity</b>: different paths, different forms`, `<b>ನಮ್ಯತೆ</b>: ಬೇರೆ ಮಾರ್ಗ, ಬೇರೆ ರೂಪ`, `<b>सुघट्यता</b>: अलग मार्ग, अलग रूप`],
        ['🌿', `Phase: <b>cotton, coriander, larkspur</b>`, `ಹಂತ: <b>ಹತ್ತಿ, ಕೊತ್ತಂಬರಿ, ಲಾರ್ಕ್‌ಸ್ಪರ್</b>`, `प्रावस्था: <b>कपास, धनिया, लार्कस्पर</b>`],
        ['🌊', `Environment: <b>buttercup</b> (air vs water)`, `ಪರಿಸರ: <b>ಬಟರ್‌ಕಪ್</b> (ಗಾಳಿ-ನೀರು)`, `पर्यावरण: <b>बटरकप</b> (वायु-जल)`] ],
      [ ['🧬', `Intrinsic: <b>genes + PGRs</b>`, `ಆಂತರಿಕ: <b>ಜೀನ್ + PGR</b>`, `आंतरिक: <b>जीन + PGR</b>`],
        ['☀️', `Extrinsic: <b>light, temperature, water</b>`, `ಬಾಹ್ಯ: <b>ಬೆಳಕು, ತಾಪಮಾನ, ನೀರು</b>`, `बाह्य: <b>प्रकाश, ताप, जल</b>`],
        ['🍽️', `Also <b>oxygen and nutrition</b>`, `ಜೊತೆಗೆ <b>ಆಮ್ಲಜನಕ, ಪೋಷಣೆ</b>`, `साथ ही <b>ऑक्सीजन, पोषण</b>`] ]
    ]
  },
  pgr: {
    recap: [
      ['🧪', `PGRs: <b>small, simple molecules</b>`, `PGR: <b>ಸಣ್ಣ, ಸರಳ ಅಣುಗಳು</b>`, `PGR: <b>छोटे, सरल अणु</b>`],
      ['🧩', `Indole, adenine, carotenoid, terpene, <b>gas</b>`, `ಇಂಡೋಲ್, ಅಡಿನೀನ್, ಕ್ಯಾರೊಟಿನಾಯ್ಡ್, ಟರ್ಪೀನ್, <b>ಅನಿಲ</b>`, `इंडोल, एडेनीन, कैरोटिनॉइड, टर्पीन, <b>गैस</b>`],
      ['⬆️', `Promoters: <b>auxin, GA, cytokinin</b>`, `ಪ್ರವರ್ಧಕ: <b>ಆಕ್ಸಿನ್, GA, ಸೈಟೋಕೈನಿನ್</b>`, `वर्धक: <b>ऑक्सिन, GA, साइटोकाइनिन</b>`],
      ['⬇️', `Inhibitors: <b>ABA</b> (and mostly ethylene)`, `ಪ್ರತಿಬಂಧಕ: <b>ABA</b> (ಮುಖ್ಯವಾಗಿ ಎಥಿಲೀನ್)`, `अवरोधक: <b>ABA</b> (मुख्यतः एथिलीन)`],
      ['🔍', `All discoveries were <b>accidental</b>`, `ಎಲ್ಲಾ ಆವಿಷ್ಕಾರ <b>ಆಕಸ್ಮಿಕ</b>`, `सभी खोजें <b>संयोगवश</b>`]
    ],
    sec: [
      [ ['🧪', `Small, simple, <b>diverse</b> molecules`, `ಸಣ್ಣ, ಸರಳ, <b>ವಿವಿಧ</b> ಅಣುಗಳು`, `छोटे, सरल, <b>विविध</b> अणु`],
        ['🌀', `IAA: <b>indole</b>; kinetin: <b>adenine</b>`, `IAA: <b>ಇಂಡೋಲ್</b>; ಕೈನೆಟಿನ್: <b>ಅಡಿನೀನ್</b>`, `IAA: <b>इंडोल</b>; काइनेटिन: <b>एडेनीन</b>`],
        ['🥕', `ABA: <b>carotenoid</b>; ${GA3}: <b>terpene</b>`, `ABA: <b>ಕ್ಯಾರೊಟಿನಾಯ್ಡ್</b>; ${GA3}: <b>ಟರ್ಪೀನ್</b>`, `ABA: <b>कैरोटिनॉइड</b>; ${GA3}: <b>टर्पीन</b>`],
        ['💨', `Ethylene: <b>gas</b> (C<sub>2</sub>H<sub>4</sub>)`, `ಎಥಿಲೀನ್: <b>ಅನಿಲ</b> (C<sub>2</sub>H<sub>4</sub>)`, `एथिलीन: <b>गैस</b> (C<sub>2</sub>H<sub>4</sub>)`] ],
      [ ['⬆️', `Promoters: division, enlargement, flowering`, `ಪ್ರವರ್ಧಕ: ವಿಭಜನೆ, ಹಿಗ್ಗುವಿಕೆ, ಹೂಬಿಡುವಿಕೆ`, `वर्धक: विभाजन, विवर्धन, पुष्पन`],
        ['🌿', `<b>Auxins, gibberellins, cytokinins</b>`, `<b>ಆಕ್ಸಿನ್, ಜಿಬ್ಬರೆಲಿನ್, ಸೈಟೋಕೈನಿನ್</b>`, `<b>ऑक्सिन, जिबरेलिन, साइटोकाइनिन</b>`],
        ['🛑', `Inhibitors: dormancy, abscission, stress`, `ಪ್ರತಿಬಂಧಕ: ಸುಪ್ತಾವಸ್ಥೆ, ಉದುರುವಿಕೆ, ಒತ್ತಡ`, `अवरोधक: प्रसुप्ति, विलगन, तनाव`],
        ['💨', `Ethylene: either, <b>largely inhibitor</b>`, `ಎಥಿಲೀನ್: ಎರಡೂ, <b>ಮುಖ್ಯವಾಗಿ ಪ್ರತಿಬಂಧಕ</b>`, `एथिलीन: दोनों, <b>मुख्यतः अवरोधक</b>`] ],
      [ ['👨‍🔬', `<b>Charles & Francis Darwin</b>`, `<b>ಚಾರ್ಲ್ಸ್ ಮತ್ತು ಫ್ರಾನ್ಸಿಸ್ ಡಾರ್ವಿನ್</b>`, `<b>चार्ल्स और फ्रांसिस डार्विन</b>`],
        ['🌾', `Canary grass coleoptile bends to <b>light</b>`, `ಕ್ಯಾನರಿ ಹುಲ್ಲಿನ ಕೊಲಿಯಾಪ್ಟೈಲ್ <b>ಬೆಳಕಿ</b>ನತ್ತ`, `कैनरी घास का प्रांकुरचोल <b>प्रकाश</b> की ओर`],
        ['🎯', `The <b>tip</b> is the source`, `<b>ತುದಿ</b>ಯೇ ಮೂಲ`, `<b>शीर्ष</b> ही स्रोत`],
        ['🧫', `<b>F.W. Went</b>: auxin from oat tips`, `<b>F.W. ವೆಂಟ್</b>: ಓಟ್ ತುದಿಯ ಆಕ್ಸಿನ್`, `<b>F.W. वेंट</b>: जई शीर्ष से ऑक्सिन`] ],
      [ ['🌾', `Rice <b>bakanae</b> (foolish seedling)`, `ಭತ್ತದ <b>ಬಕಾನೆ</b> (ಮೂರ್ಖ ಸಸಿ)`, `धान का <b>बकाने</b> (मूर्ख नवोद्भिद)`],
        ['🍄', `<b>Kurosawa 1926</b>: sterile fungal filtrate`, `<b>ಕುರೊಸಾವಾ 1926</b>: ಶಿಲೀಂಧ್ರ ಸೋಸಿದ ದ್ರವ`, `<b>कुरोसावा 1926</b>: कवक निस्यंद`],
        ['🥥', `<b>Skoog</b>: callus needs coconut milk / DNA`, `<b>ಸ್ಕೂಗ್</b>: ಕ್ಯಾಲಸ್‌ಗೆ ತೆಂಗಿನ ಹಾಲು / DNA`, `<b>स्कूग</b>: कैलस को नारियल पानी / DNA`],
        ['💎', `<b>Miller 1955</b>: kinetin crystallised`, `<b>ಮಿಲ್ಲರ್ 1955</b>: ಕೈನೆಟಿನ್`, `<b>मिलर 1955</b>: काइनेटिन`] ],
      [ ['🧾', `Inhibitor-B, abscission II, dormin`, `ಇನ್ಹಿಬಿಟರ್-B, ಅಬ್ಸಿಷನ್ II, ಡಾರ್ಮಿನ್`, `इनहिबिटर-B, एब्सिशन II, डॉर्मिन`],
        ['🟰', `All identical = <b>ABA</b> (mid-1960s)`, `ಎಲ್ಲವೂ ಒಂದೇ = <b>ABA</b> (1960ರ ದಶಕ)`, `सभी एक = <b>ABA</b> (1960 का दशक)`],
        ['🍊', `<b>Cousins 1910</b>: gas from ripe oranges`, `<b>ಕಸಿನ್ಸ್ 1910</b>: ಮಾಗಿದ ಕಿತ್ತಳೆಯ ಅನಿಲ`, `<b>कज़िन्स 1910</b>: पके संतरों की गैस`],
        ['🍌', `Ripened bananas → <b>ethylene</b>`, `ಬಾಳೆ ಹಣ್ಣಾಯಿತು → <b>ಎಥಿಲೀನ್</b>`, `केले पके → <b>एथिलीन</b>`] ],
      [ ['🤝', `<b>Synergistic</b> or <b>antagonistic</b>`, `<b>ಸಹಕಾರಿ</b> ಅಥವಾ <b>ವಿರೋಧಿ</b>`, `<b>सहक्रियात्मक</b> या <b>विरोधी</b>`],
        ['🌰', `Many PGRs: <b>dormancy, abscission</b>`, `ಅನೇಕ PGR: <b>ಸುಪ್ತಾವಸ್ಥೆ, ಉದುರುವಿಕೆ</b>`, `कई PGR: <b>प्रसुप्ति, विलगन</b>`],
        ['🍂', `Also <b>senescence, apical dominance</b>`, `ಜೊತೆಗೆ <b>ವೃದ್ಧಾಪ್ಯ, ತುದಿ ಪ್ರಾಬಲ್ಯ</b>`, `साथ ही <b>जीर्णता, शीर्ष प्रभाविता</b>`],
        ['☀️', `Light and temperature act <b>via PGRs</b>`, `ಬೆಳಕು, ತಾಪಮಾನ <b>PGR ಮೂಲಕ</b>`, `प्रकाश, ताप <b>PGR द्वारा</b>`] ]
    ]
  },
  auxin: {
    recap: [
      ['🧪', `First isolated from <b>human urine</b>`, `ಮೊದಲು <b>ಮಾನವ ಮೂತ್ರ</b>ದಿಂದ`, `पहले <b>मानव मूत्र</b> से`],
      ['🌱', `Made at <b>growing apices</b>`, `<b>ಬೆಳೆಯುವ ತುದಿ</b>ಗಳಲ್ಲಿ ತಯಾರು`, `<b>वर्धी शीर्षों</b> पर बनता`],
      ['🧫', `Natural <b>IAA, IBA</b>; synthetic <b>NAA, 2,4-D</b>`, `ನೈಸರ್ಗಿಕ <b>IAA, IBA</b>; ಸಂಶ್ಲೇಷಿತ <b>NAA, 2,4-D</b>`, `प्राकृतिक <b>IAA, IBA</b>; संश्लेषित <b>NAA, 2,4-D</b>`],
      ['👑', `<b>Apical dominance</b>, rooting, parthenocarpy`, `<b>ತುದಿ ಪ್ರಾಬಲ್ಯ</b>, ಬೇರು, ಅನಿಷೇಕ ಫಲ`, `<b>शीर्ष प्रभाविता</b>, मूलन, अनिषेकफलन`],
      ['🌿', `2,4-D: <b>kills dicot weeds</b>`, `2,4-D: <b>ದ್ವಿದಳ ಕಳೆ ನಾಶ</b>`, `2,4-D: <b>द्विबीजपत्री खरपतवार नाश</b>`]
    ],
    sec: [
      [ ['🗣️', `Greek <i>auxein</i> = <b>to grow</b>`, `ಗ್ರೀಕ್ <i>auxein</i> = <b>ಬೆಳೆಯುವುದು</b>`, `ग्रीक <i>auxein</i> = <b>बढ़ना</b>`],
        ['🧪', `First from <b>human urine</b>`, `ಮೊದಲು <b>ಮಾನವ ಮೂತ್ರ</b>ದಿಂದ`, `पहले <b>मानव मूत्र</b> से`],
        ['🌱', `Made at <b>stem and root apices</b>`, `<b>ಕಾಂಡ, ಬೇರಿನ ತುದಿ</b>ಗಳಲ್ಲಿ`, `<b>तने और जड़ के शीर्षों</b> पर`],
        ['🚚', `Migrate to <b>regions of action</b>`, `<b>ಕ್ರಿಯಾ ಸ್ಥಳ</b>ಕ್ಕೆ ಸಾಗುತ್ತವೆ`, `<b>क्रिया स्थलों</b> तक जाते`] ],
      [ ['🌿', `Natural: <b>IAA, IBA</b>`, `ನೈಸರ್ಗಿಕ: <b>IAA, IBA</b>`, `प्राकृतिक: <b>IAA, IBA</b>`],
        ['🏭', `Synthetic: <b>NAA, 2,4-D</b>`, `ಸಂಶ್ಲೇಷಿತ: <b>NAA, 2,4-D</b>`, `संश्लेषित: <b>NAA, 2,4-D</b>`],
        ['🚜', `Used in <b>agriculture, horticulture</b>`, `<b>ಕೃಷಿ, ತೋಟಗಾರಿಕೆ</b>ಯಲ್ಲಿ ಬಳಕೆ`, `<b>कृषि, उद्यानिकी</b> में उपयोग`] ],
      [ ['🌱', `<b>Rooting</b> in stem cuttings`, `ಕಾಂಡದ ತುಂಡುಗಳಲ್ಲಿ <b>ಬೇರು</b>`, `तने की कलमों में <b>मूलन</b>`],
        ['🍍', `<b>Flowering</b> in pineapple`, `ಅನಾನಸ್‌ನಲ್ಲಿ <b>ಹೂಬಿಡುವಿಕೆ</b>`, `अनन्नास में <b>पुष्पन</b>`],
        ['🍏', `Prevents <b>early</b> fruit and leaf drop`, `<b>ಆರಂಭಿಕ</b> ಹಣ್ಣು, ಎಲೆ ಉದುರುವಿಕೆ ತಡೆ`, `<b>शुरुआती</b> फल, पत्ती गिरना रोके`],
        ['🍂', `Promotes drop of <b>older</b> leaves, fruits`, `<b>ಹಳೆಯ</b> ಎಲೆ, ಹಣ್ಣು ಉದುರಿಸುತ್ತದೆ`, `<b>पुरानी</b> पत्तियाँ, फल गिराए`] ],
      [ ['👑', `Apical bud <b>suppresses lateral buds</b>`, `ತುದಿ ಮೊಗ್ಗು <b>ಪಾರ್ಶ್ವ ಮೊಗ್ಗು ತಡೆ</b>`, `शीर्ष कलिका <b>पार्श्व कलिकाएँ रोके</b>`],
        ['✂️', `<b>Decapitation</b>: remove shoot tip`, `<b>ಶಿರಚ್ಛೇದನ</b>: ಕಾಂಡದ ತುದಿ ತೆಗೆಯುವುದು`, `<b>शीर्षच्छेदन</b>: प्ररोह शीर्ष हटाना`],
        ['🌿', `Lateral buds grow into <b>branches</b>`, `ಪಾರ್ಶ್ವ ಮೊಗ್ಗು <b>ಕೊಂಬೆ</b>ಗಳಾಗುತ್ತವೆ`, `पार्श्व कलिकाएँ <b>शाखाएँ</b> बनती`],
        ['🍵', `Used in <b>tea plantations</b>, hedges`, `<b>ಚಹಾ ತೋಟ</b>, ಬೇಲಿಗಳಲ್ಲಿ`, `<b>चाय बागान</b>, बाड़ में`] ],
      [ ['🍅', `<b>Parthenocarpy</b> in tomato`, `ಟೊಮ್ಯಾಟೊದಲ್ಲಿ <b>ಅನಿಷೇಕ ಫಲ</b>`, `टमाटर में <b>अनिषेकफलन</b>`],
        ['🌿', `2,4-D kills <b>dicot weeds</b>`, `2,4-D <b>ದ್ವಿದಳ ಕಳೆ</b> ನಾಶ`, `2,4-D <b>द्विबीजपत्री खरपतवार</b> नाश`],
        ['🏟️', `Spares mature monocots: <b>weed-free lawns</b>`, `ಪ್ರೌಢ ಏಕದಳ ಉಳಿಯುತ್ತದೆ: <b>ಕಳೆರಹಿತ ಹುಲ್ಲುಹಾಸು</b>`, `परिपक्व एकबीजपत्री बचे: <b>खरपतवार-रहित लॉन</b>`],
        ['🔬', `Controls <b>xylem differentiation</b>`, `<b>ಕ್ಸೈಲಂ ವಿಭೇದನ</b> ನಿಯಂತ್ರಣ`, `<b>जाइलम विभेदन</b> नियंत्रित`] ]
    ]
  },
  gibcyto: {
    recap: [
      ['💯', `More than <b>100 gibberellins</b>, all acidic`, `<b>100</b> ಕ್ಕೂ ಹೆಚ್ಚು ಜಿಬ್ಬರೆಲಿನ್, ಎಲ್ಲವೂ ಆಮ್ಲೀಯ`, `<b>100</b> से अधिक जिबरेलिन, सभी अम्लीय`],
      ['📏', `GAs <b>lengthen the axis</b>`, `GA <b>ಅಕ್ಷ ಉದ್ದ</b> ಮಾಡುತ್ತದೆ`, `GA <b>अक्ष लंबा</b> करते`],
      ['🐟', `Kinetin from <b>herring sperm DNA</b>`, `ಕೈನೆಟಿನ್: <b>ಹೆರಿಂಗ್ ವೀರ್ಯ DNA</b>`, `काइनेटिन: <b>हेरिंग शुक्राणु DNA</b>`],
      ['🌽', `Natural cytokinin: <b>zeatin</b>`, `ನೈಸರ್ಗಿಕ ಸೈಟೋಕೈನಿನ್: <b>ಜಿಯಾಟಿನ್</b>`, `प्राकृतिक साइटोकाइनिन: <b>ज़ियाटिन</b>`],
      ['🍃', `Cytokinins <b>delay leaf senescence</b>`, `ಸೈಟೋಕೈನಿನ್ <b>ಎಲೆ ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬ</b>`, `साइटोकाइनिन <b>पत्ती जीर्णता में देरी</b>`]
    ],
    sec: [
      [ ['💯', `<b>&gt; 100</b> GAs: GA<sub>1</sub>, GA<sub>2</sub>, ${GA3}…`, `<b>&gt; 100</b> GA: GA<sub>1</sub>, GA<sub>2</sub>, ${GA3}…`, `<b>&gt; 100</b> GA: GA<sub>1</sub>, GA<sub>2</sub>, ${GA3}…`],
        ['🍄', `From <b>fungi and higher plants</b>`, `<b>ಶಿಲೀಂಧ್ರ ಮತ್ತು ಸಸ್ಯ</b>ಗಳಿಂದ`, `<b>कवक और उच्च पौधों</b> से`],
        ['🥇', `${GA3}: first found, <b>most studied</b>`, `${GA3}: ಮೊದಲು, <b>ಹೆಚ್ಚು ಅಧ್ಯಯನ</b>`, `${GA3}: पहला, <b>सर्वाधिक अध्ययन</b>`],
        ['🧪', `All GAs are <b>acidic</b>`, `ಎಲ್ಲಾ GA <b>ಆಮ್ಲೀಯ</b>`, `सभी GA <b>अम्लीय</b>`] ],
      [ ['🍇', `Longer <b>grape stalks</b>`, `ಉದ್ದ <b>ದ್ರಾಕ್ಷಿ ತೊಟ್ಟು</b>`, `लंबे <b>अंगूर डंठल</b>`],
        ['🍎', `<b>Apple</b> elongates, better shape`, `<b>ಸೇಬು</b> ಉದ್ದ, ಉತ್ತಮ ಆಕಾರ`, `<b>सेब</b> लंबा, बेहतर आकार`],
        ['⏳', `<b>Delay senescence</b>: longer market period`, `<b>ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬ</b>: ಹೆಚ್ಚು ಮಾರುಕಟ್ಟೆ ಅವಧಿ`, `<b>जीर्णता में देरी</b>: लंबी बाज़ार अवधि`],
        ['🍺', `${GA3} speeds <b>malting</b> in brewing`, `${GA3} <b>ಮಾಲ್ಟಿಂಗ್</b> ತ್ವರಿತ`, `${GA3} <b>माल्टिंग</b> तेज़`] ],
      [ ['🎋', `Sugarcane: <b>+20 tonnes/acre</b>`, `ಕಬ್ಬು: <b>ಎಕರೆಗೆ +20 ಟನ್</b>`, `गन्ना: <b>+20 टन/एकड़</b>`],
        ['🌲', `Conifers: <b>early seed production</b>`, `ಕೋನಿಫರ್: <b>ಬೇಗ ಬೀಜ</b>`, `शंकुधारी: <b>जल्दी बीज</b>`],
        ['🥬', `<b>Bolting</b> in beet, cabbage`, `ಬೀಟ್, ಎಲೆಕೋಸಿನಲ್ಲಿ <b>ಬೋಲ್ಟಿಂಗ್</b>`, `चुकंदर, पत्तागोभी में <b>बोल्टिंग</b>`],
        ['🌸', `Bolting = internode elongation <b>before flowering</b>`, `ಬೋಲ್ಟಿಂಗ್ = <b>ಹೂಬಿಡುವ ಮುಂಚೆ</b> ಪರ್ವಾಂತರ ಉದ್ದ`, `बोल्टिंग = <b>पुष्पन से पहले</b> पर्व दीर्घीकरण`] ],
      [ ['✂️', `Cytokinins act on <b>cytokinesis</b>`, `ಸೈಟೋಕೈನಿನ್ <b>ಸೈಟೋಕೈನೆಸಿಸ್</b> ಮೇಲೆ`, `साइटोकाइनिन <b>कोशिकाद्रव्य विभाजन</b> पर`],
        ['🐟', `Kinetin: <b>autoclaved herring sperm DNA</b>`, `ಕೈನೆಟಿನ್: <b>ಆಟೋಕ್ಲೇವ್ ಹೆರಿಂಗ್ ವೀರ್ಯ DNA</b>`, `काइनेटिन: <b>ऑटोक्लेव हेरिंग शुक्राणु DNA</b>`],
        ['🚫', `Kinetin is <b>not natural</b>`, `ಕೈನೆಟಿನ್ <b>ನೈಸರ್ಗಿಕವಲ್ಲ</b>`, `काइनेटिन <b>प्राकृतिक नहीं</b>`],
        ['🌽', `<b>Zeatin</b>: corn kernels, coconut milk`, `<b>ಜಿಯಾಟಿನ್</b>: ಮೆಕ್ಕೆಜೋಳ, ತೆಂಗಿನ ಹಾಲು`, `<b>ज़ियाटिन</b>: मक्का दाने, नारियल पानी`] ],
      [ ['🍃', `New <b>leaves</b> and <b>chloroplasts</b>`, `ಹೊಸ <b>ಎಲೆ</b>, <b>ಹರಿತ್ತಿಲವಕ</b>`, `नई <b>पत्तियाँ</b>, <b>हरितलवक</b>`],
        ['🌿', `Lateral and <b>adventitious shoots</b>`, `ಪಾರ್ಶ್ವ ಮತ್ತು <b>ಅಸ್ಥಾನಿಕ ಚಿಗುರು</b>`, `पार्श्व और <b>अपस्थानिक प्ररोह</b>`],
        ['👑', `<b>Overcome apical dominance</b>`, `<b>ತುದಿ ಪ್ರಾಬಲ್ಯ ಮೀರುತ್ತದೆ</b>`, `<b>शीर्ष प्रभाविता पर काबू</b>`],
        ['⏳', `Nutrient mobilisation: <b>delays senescence</b>`, `ಪೋಷಕಾಂಶ ಸಂಚಲನ: <b>ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬ</b>`, `पोषक संचलन: <b>जीर्णता में देरी</b>`] ]
    ]
  },
  ethaba: {
    recap: [
      ['💨', `Ethylene: <b>gaseous</b> PGR`, `ಎಥಿಲೀನ್: <b>ಅನಿಲ</b> PGR`, `एथिलीन: <b>गैसीय</b> PGR`],
      ['🍌', `<b>Ripening</b> and respiratory climacteric`, `<b>ಹಣ್ಣಾಗುವಿಕೆ</b>, ಶ್ವಸನ ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್`, `<b>पकना</b>, श्वसन क्लाइमेक्टेरिक`],
      ['🥒', `<b>Ethephon</b>: ripening, female flowers`, `<b>ಎಥೆಫಾನ್</b>: ಮಾಗಿಸುವಿಕೆ, ಹೆಣ್ಣು ಹೂ`, `<b>एथेफॉन</b>: पकाना, मादा पुष्प`],
      ['🛑', `ABA: <b>growth inhibitor</b>, stress hormone`, `ABA: <b>ಬೆಳವಣಿಗೆ ಪ್ರತಿಬಂಧಕ</b>, ಒತ್ತಡ ಹಾರ್ಮೋನ್`, `ABA: <b>वृद्धि अवरोधक</b>, तनाव हॉर्मोन`],
      ['🌰', `ABA: <b>seed dormancy</b>, opposes GA`, `ABA: <b>ಬೀಜ ಸುಪ್ತಾವಸ್ಥೆ</b>, GA ವಿರೋಧಿ`, `ABA: <b>बीज प्रसुप्ति</b>, GA विरोधी`]
    ],
    sec: [
      [ ['💨', `Simple <b>gaseous</b> PGR`, `ಸರಳ <b>ಅನಿಲ</b> PGR`, `सरल <b>गैसीय</b> PGR`],
        ['🍎', `Made by <b>ripening fruits</b>, senescing tissue`, `<b>ಹಣ್ಣಾಗುವ ಹಣ್ಣು</b>, ವೃದ್ಧ ಅಂಗಾಂಶ`, `<b>पकते फल</b>, जीर्ण ऊतक`],
        ['🪝', `Seedlings: horizontal growth, <b>apical hook</b>`, `ಸಸಿ: ಸಮತಲ ಬೆಳವಣಿಗೆ, <b>ತುದಿ ಕೊಕ್ಕೆ</b>`, `नवोद्भिद: क्षैतिज वृद्धि, <b>शीर्ष हुक</b>`],
        ['🍂', `Senescence, <b>abscission</b> of leaves, flowers`, `ಎಲೆ, ಹೂಗಳ ವೃದ್ಧಾಪ್ಯ, <b>ಉದುರುವಿಕೆ</b>`, `पत्ती, फूलों की जीर्णता, <b>विलगन</b>`] ],
      [ ['🍌', `Highly effective in <b>fruit ripening</b>`, `<b>ಹಣ್ಣು ಮಾಗಿಸುವಿಕೆ</b>ಯಲ್ಲಿ ಪರಿಣಾಮಕಾರಿ`, `<b>फल पकाने</b> में प्रभावी`],
        ['📈', `Respiration rise: <b>respiratory climacteric</b>`, `ಉಸಿರಾಟ ಏರಿಕೆ: <b>ಶ್ವಸನ ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್</b>`, `श्वसन वृद्धि: <b>श्वसन क्लाइमेक्टेरिक</b>`],
        ['🥜', `Breaks dormancy: <b>peanut, potato</b>`, `ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ: <b>ಕಡಲೆಕಾಯಿ, ಆಲೂಗಡ್ಡೆ</b>`, `प्रसुप्ति तोड़े: <b>मूँगफली, आलू</b>`],
        ['🌾', `<b>Deep-water rice</b> stays above water`, `<b>ಆಳನೀರಿನ ಭತ್ತ</b> ನೀರಿನ ಮೇಲೆ`, `<b>गहरे जल का धान</b> पानी के ऊपर`] ],
      [ ['🍍', `Flowering, fruit-set in <b>pineapple</b>; mango`, `<b>ಅನಾನಸ್</b> ಹೂ, ಫಲಧಾರಣೆ; ಮಾವು`, `<b>अनन्नास</b> पुष्पन, फल-लगन; आम`],
        ['🧴', `<b>Ethephon</b> releases ethylene slowly`, `<b>ಎಥೆಫಾನ್</b> ನಿಧಾನವಾಗಿ ಎಥಿಲೀನ್`, `<b>एथेफॉन</b> धीरे-धीरे एथिलीन`],
        ['🍅', `Ripens <b>tomatoes, apples</b>`, `<b>ಟೊಮ್ಯಾಟೊ, ಸೇಬು</b> ಮಾಗಿಸುತ್ತದೆ`, `<b>टमाटर, सेब</b> पकाए`],
        ['🥒', `<b>Female flowers</b> in cucumber; thinning`, `ಸೌತೆಯಲ್ಲಿ <b>ಹೆಣ್ಣು ಹೂ</b>; ವಿರಳೀಕರಣ`, `खीरे में <b>मादा पुष्प</b>; विरलन`] ],
      [ ['🛑', `ABA: general <b>growth inhibitor</b>`, `ABA: ಸಾಮಾನ್ಯ <b>ಬೆಳವಣಿಗೆ ಪ್ರತಿಬಂಧಕ</b>`, `ABA: सामान्य <b>वृद्धि अवरोधक</b>`],
        ['🌱', `<b>Inhibits seed germination</b>`, `<b>ಬೀಜ ಮೊಳಕೆ ತಡೆ</b>`, `<b>बीज अंकुरण रोके</b>`],
        ['🚪', `<b>Closes stomata</b>`, `<b>ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ</b>`, `<b>रंध्र बंद करे</b>`],
        ['💪', `<b>Stress hormone</b>: more tolerance`, `<b>ಒತ್ತಡ ಹಾರ್ಮೋನ್</b>: ಹೆಚ್ಚು ಸಹಿಷ್ಣುತೆ`, `<b>तनाव हॉर्मोन</b>: अधिक सहनशीलता`] ],
      [ ['🌰', `Seed development, maturation, <b>dormancy</b>`, `ಬೀಜ ಅಭಿವರ್ಧನೆ, ಪ್ರೌಢತೆ, <b>ಸುಪ್ತಾವಸ್ಥೆ</b>`, `बीज परिवर्धन, परिपक्वन, <b>प्रसुप्ति</b>`],
        ['🏜️', `Seeds withstand <b>desiccation</b>`, `ಬೀಜಗಳು <b>ಶುಷ್ಕತೆ</b> ತಡೆದುಕೊಳ್ಳುತ್ತವೆ`, `बीज <b>शुष्कन</b> सहते`],
        ['⚔️', `ABA is <b>antagonist to GAs</b>`, `ABA <b>GA ಗೆ ವಿರೋಧಿ</b>`, `ABA <b>GA का विरोधी</b>`] ]
    ]
  }
};
