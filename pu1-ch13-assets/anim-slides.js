/* PU-I Ch13 Animated deck: 10 step-by-step topics (EN/KN/HI). Each slide shows an NCERT Class XI figure
   (ncert-fig-13-*.jpg) on the left and callout cards on the right that appear one step at a time while
   Narendra Sir's narration plays. Groups use in{n}/out{n} classes (shown from step n / hidden from step n). */
(function(){
const T = (en, kn, hi) => ({ en, kn, hi });
const F = (a, b, s) => `<g class="in${a}${b != null ? ' out' + b : ''}">${s}</g>`;
const COLS = ['#0b7f72', '#d9822b', '#5b5bd6', '#c2557a', '#2f8f3a'];
/* NCERT figure in a white panel (left two thirds) */
const fig = (n, cap) => `<rect x="50" y="110" width="1070" height="780" rx="28" fill="#ffffff" stroke="#e3d9c2" stroke-width="3"/>` +
  `<image href="ncert-fig-13-${n}.jpg" x="80" y="150" width="1010" height="710" preserveAspectRatio="xMidYMid meet"/>` +
  `<text x="80" y="140" font-family="Inter,sans-serif" font-size="22" font-weight="800" fill="#0f7a62" letter-spacing="2">NCERT · FIG. 13.${n}${cap ? ' · ' + cap : ''}</text>`;
/* a callout card on the right: k = position 0..3 */
const card = (k, icon, html, c) => { const y = 120 + k * 195, col = c || COLS[k % COLS.length];
  return `<foreignObject x="1150" y="${y}" width="720" height="180"><div xmlns="http://www.w3.org/1999/xhtml" style="box-sizing:border-box;height:172px;display:flex;align-items:center;gap:18px;padding:14px 22px;border-radius:24px;background:#fffdf6;border:4px solid ${col};font:700 33px/1.25 Inter,'Noto Sans Kannada','Noto Sans Devanagari',sans-serif;color:#0c1830;box-shadow:0 6px 0 ${col}33"><span style="font-size:52px;flex:none">${icon}</span><span>${html}</span></div></foreignObject>`; };
/* full-width coloured tiles (for the PGR summary slide) */
const tile = (x, y, w, h, c, head, body) => `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="box-sizing:border-box;height:${h - 8}px;padding:18px 22px;border-radius:26px;background:${c}18;border:4px solid ${c};font:600 34px/1.32 Inter,'Noto Sans Kannada','Noto Sans Devanagari',sans-serif;color:#0c1830"><div style="font:800 36px/1.2 Inter,'Noto Sans Kannada','Noto Sans Devanagari',sans-serif;color:${c};margin-bottom:8px">${head}</div>${body}</div></foreignObject>`;
const pick = (L, t) => t[L] || t.en;
const ART = f => L => f(L);
/* slide with one figure and four cards, card k appears at step k */
function std(figN, cap, cards){ return ART(L => fig(figN, cap) + cards.map(([ic, t], k) => F(k, null, card(k, ic, pick(L, t)))).join('')); }

const SL = [];
SL.push({ title: T('What is <em>growth</em>?', '<em>ಬೆಳವಣಿಗೆ</em> ಎಂದರೇನು?', '<em>वृद्धि</em> क्या है?'), css: '',
  art: std(1, '', [
    ['🌱', T('First step: <b>seed germination</b>', 'ಮೊದಲ ಹಂತ: <b>ಬೀಜ ಮೊಳಕೆ</b>', 'पहला चरण: <b>बीज अंकुरण</b>')],
    ['📈', T('<b>Irreversible, permanent</b> increase in size', '<b>ಹಿಂತಿರುಗಿಸಲಾಗದ, ಶಾಶ್ವತ</b> ಗಾತ್ರ ಹೆಚ್ಚಳ', '<b>अपरिवर्तनीय, स्थायी</b> आकार वृद्धि')],
    ['⚙️', T('Needs <b>metabolism</b> and energy', '<b>ಚಯಾಪಚಯ</b> ಮತ್ತು ಶಕ್ತಿ ಬೇಕು', '<b>उपापचय</b> और ऊर्जा आवश्यक')],
    ['🪵', T('Wood swelling in water is <b>not</b> growth', 'ನೀರಿನಲ್ಲಿ ಮರ ಉಬ್ಬುವುದು ಬೆಳವಣಿಗೆ <b>ಅಲ್ಲ</b>', 'पानी में लकड़ी का फूलना वृद्धि <b>नहीं</b>')]]),
  steps: [
    T('A plant begins its life as a seed. When conditions are favourable, the seed germinates and grows into a seedling, as you see in this bean.', 'ಸಸ್ಯದ ಜೀವನ ಬೀಜದಿಂದ ಆರಂಭ. ಅನುಕೂಲ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಬೀಜ ಮೊಳಕೆಯೊಡೆದು ಸಸಿಯಾಗುತ್ತದೆ, ಈ ಅವರೆಯಲ್ಲಿ ನೋಡುವಂತೆ.', 'पौधे का जीवन बीज से शुरू होता है। अनुकूल परिस्थितियों में बीज अंकुरित होकर नवोद्भिद बनता है, जैसा इस सेम में दिख रहा है।'),
    T('Growth is an irreversible, permanent increase in the size of an organ, its parts, or even a single cell.', 'ಬೆಳವಣಿಗೆ ಎಂದರೆ ಅಂಗ, ಅದರ ಭಾಗ ಅಥವಾ ಒಂದು ಕೋಶದ ಗಾತ್ರದಲ್ಲಿ ಹಿಂತಿರುಗಿಸಲಾಗದ ಶಾಶ್ವತ ಹೆಚ್ಚಳ.', 'वृद्धि किसी अंग, उसके भाग या एक कोशिका के आकार में अपरिवर्तनीय स्थायी बढ़ोतरी है।'),
    T('Growth always goes with metabolism, both building up and breaking down, and it uses energy.', 'ಬೆಳವಣಿಗೆಯೊಂದಿಗೆ ಉಪಚಯ ಮತ್ತು ಅಪಚಯ ಎರಡೂ ನಡೆಯುತ್ತವೆ, ಮತ್ತು ಅದು ಶಕ್ತಿ ಬಳಸುತ್ತದೆ.', 'वृद्धि के साथ उपचय और अपचय दोनों होते हैं, और इसमें ऊर्जा खर्च होती है।'),
    T('So a leaf that expands is growing, but a piece of wood that swells in water is not, because that swelling is reversible and has no metabolism.', 'ಆದ್ದರಿಂದ ಎಲೆ ವಿಸ್ತರಿಸುವುದು ಬೆಳವಣಿಗೆ, ಆದರೆ ನೀರಿನಲ್ಲಿ ಮರ ಉಬ್ಬುವುದು ಅಲ್ಲ, ಏಕೆಂದರೆ ಅದು ಹಿಂತಿರುಗಿಸಬಹುದು ಮತ್ತು ಚಯಾಪಚಯವಿಲ್ಲ.', 'इसलिए पत्ती का फैलना वृद्धि है, पर पानी में लकड़ी का फूलना नहीं, क्योंकि वह उत्क्रमणीय है और उसमें उपापचय नहीं होता।')
  ] });
SL.push({ title: T('Meristems and <em>open growth</em>', 'ಮೆರಿಸ್ಟಮ್ ಮತ್ತು <em>ಮುಕ್ತ ಬೆಳವಣಿಗೆ</em>', 'विभज्योतक और <em>खुली वृद्धि</em>'), css: '',
  art: std(2, '', [
    ['♾️', T('Plants grow <b>throughout life</b>', 'ಸಸ್ಯಗಳು <b>ಜೀವನಪೂರ್ತಿ</b> ಬೆಳೆಯುತ್ತವೆ', 'पौधे <b>जीवनभर</b> बढ़ते हैं')],
    ['🧱', T('Meristems add cells: <b>open form of growth</b>', 'ಮೆರಿಸ್ಟಮ್ ಕೋಶ ಸೇರಿಸುತ್ತದೆ: <b>ಮುಕ್ತ ಬೆಳವಣಿಗೆ</b>', 'विभज्योतक कोशिकाएँ जोड़ते: <b>खुली वृद्धि</b>')],
    ['⬆️', T('Apical meristems: <b>primary growth</b> (length)', 'ತುದಿ ಮೆರಿಸ್ಟಮ್: <b>ಪ್ರಾಥಮಿಕ</b> (ಉದ್ದ)', 'शीर्ष विभज्योतक: <b>प्राथमिक</b> (लंबाई)')],
    ['↔️', T('Vascular + cork cambium: <b>secondary growth</b>', 'ನಾಳ + ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ: <b>ದ್ವಿತೀಯಕ</b>', 'संवहन + कॉर्क एधा: <b>द्वितीयक वृद्धि</b>')]]),
  steps: [
    T('Unlike animals, plants keep the ability to grow for their whole life. Their growth is indeterminate.', 'ಪ್ರಾಣಿಗಳಂತಲ್ಲದೆ, ಸಸ್ಯಗಳು ಜೀವನಪೂರ್ತಿ ಬೆಳೆಯುವ ಸಾಮರ್ಥ್ಯ ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಅವುಗಳ ಬೆಳವಣಿಗೆ ಅನಿಶ್ಚಿತ.', 'जंतुओं के विपरीत, पौधे जीवनभर बढ़ने की क्षमता रखते हैं। उनकी वृद्धि अनिश्चित है।'),
    T('This is because meristems keep dividing and adding new cells to the plant body. We call it the open form of growth.', 'ಏಕೆಂದರೆ ಮೆರಿಸ್ಟಮ್‌ಗಳು ವಿಭಜಿಸುತ್ತಾ ಸಸ್ಯ ದೇಹಕ್ಕೆ ಹೊಸ ಕೋಶ ಸೇರಿಸುತ್ತವೆ. ಇದನ್ನು ಮುಕ್ತ ರೀತಿಯ ಬೆಳವಣಿಗೆ ಎನ್ನುತ್ತೇವೆ.', 'क्योंकि विभज्योतक विभाजित होकर पादप शरीर में नई कोशिकाएँ जोड़ते रहते हैं। इसे वृद्धि का खुला रूप कहते हैं।'),
    T('The root and shoot apical meristems at the tips lengthen the plant along its axis. This is primary growth.', 'ತುದಿಗಳಲ್ಲಿರುವ ಬೇರು ಮತ್ತು ಕಾಂಡದ ತುದಿ ಮೆರಿಸ್ಟಮ್‌ಗಳು ಸಸ್ಯವನ್ನು ಅಕ್ಷದುದ್ದಕ್ಕೂ ಉದ್ದ ಮಾಡುತ್ತವೆ. ಇದು ಪ್ರಾಥಮಿಕ ಬೆಳವಣಿಗೆ.', 'शीर्षों पर स्थित मूल और प्ररोह शीर्ष विभज्योतक पौधे को अक्ष के साथ लंबा करते हैं। यह प्राथमिक वृद्धि है।'),
    T('In dicots and gymnosperms, the vascular cambium and cork cambium appear later and make the stem and root thicker. This is secondary growth.', 'ದ್ವಿದಳ ಮತ್ತು ಅನಾವೃತಬೀಜಿಗಳಲ್ಲಿ ನಾಳ ಕೇಂಬಿಯಂ ಮತ್ತು ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ ನಂತರ ಕಾಣಿಸಿಕೊಂಡು ಕಾಂಡ, ಬೇರನ್ನು ದಪ್ಪ ಮಾಡುತ್ತವೆ. ಇದು ದ್ವಿತೀಯಕ ಬೆಳವಣಿಗೆ.', 'द्विबीजपत्रियों और अनावृतबीजियों में संवहन एधा और कॉर्क एधा बाद में बनकर तने और जड़ को मोटा करते हैं। यह द्वितीयक वृद्धि है।')
  ] });
SL.push({ title: T('Three <em>phases of growth</em>', 'ಬೆಳವಣಿಗೆಯ ಮೂರು <em>ಹಂತಗಳು</em>', 'वृद्धि की तीन <em>प्रावस्थाएँ</em>'), css: '',
  art: std(3, 'parallel line technique', [
    ['🔬', T('<b>Meristematic</b>: dividing cells, thin walls', '<b>ಮೆರಿಸ್ಟಮೀಯ</b>: ವಿಭಜಿಸುವ ಕೋಶ, ತೆಳು ಭಿತ್ತಿ', '<b>विभज्योतकी</b>: विभाजित कोशिकाएँ, पतली भित्ति')],
    ['💧', T('<b>Elongation</b>: vacuolation, enlargement', '<b>ಉದ್ದವಾಗುವಿಕೆ</b>: ರಸದಾನಿ, ಹಿಗ್ಗುವಿಕೆ', '<b>दीर्घीकरण</b>: रिक्तिकायन, विवर्धन')],
    ['🧱', T('<b>Maturation</b>: maximal size, thick walls', '<b>ಪ್ರೌಢತೆ</b>: ಗರಿಷ್ಠ ಗಾತ್ರ, ದಪ್ಪ ಭಿತ್ತಿ', '<b>परिपक्वन</b>: अधिकतम आकार, मोटी भित्ति')],
    ['📐', T('Zones <b>A–D</b> behind the tip elongate most', 'ತುದಿಯ ಹಿಂದಿನ <b>A–D</b> ಹೆಚ್ಚು ಉದ್ದ', 'शीर्ष के पीछे <b>A–D</b> सबसे लंबे')]]),
  steps: [
    T('At the very tip of a root, cells keep dividing. They have dense protoplasm, large nuclei and thin primary walls. This is the meristematic phase.', 'ಬೇರಿನ ತುದಿಯಲ್ಲಿ ಕೋಶಗಳು ವಿಭಜಿಸುತ್ತಲೇ ಇರುತ್ತವೆ. ಸಮೃದ್ಧ ಜೀವದ್ರವ್ಯ, ದೊಡ್ಡ ಕೋಶಕೇಂದ್ರ, ತೆಳು ಪ್ರಾಥಮಿಕ ಭಿತ್ತಿ. ಇದು ಮೆರಿಸ್ಟಮೀಯ ಹಂತ.', 'जड़ के शीर्ष पर कोशिकाएँ विभाजित होती रहती हैं। इनमें घना जीवद्रव्य, बड़े केंद्रक और पतली प्राथमिक भित्ति होती है। यह विभज्योतकी प्रावस्था है।'),
    T('Just behind them, cells take in water, form vacuoles and enlarge. This is the phase of elongation.', 'ಅವುಗಳ ಹಿಂದೆ ಕೋಶಗಳು ನೀರು ಹೀರಿ ರಸದಾನಿ ರಚಿಸಿ ಹಿಗ್ಗುತ್ತವೆ. ಇದು ಉದ್ದವಾಗುವ ಹಂತ.', 'उनके ठीक पीछे कोशिकाएँ जल लेकर रिक्तिकाएँ बनाती और फैलती हैं। यह दीर्घीकरण प्रावस्था है।'),
    T('Further back, cells stop enlarging, thicken their walls and become specialised. This is the phase of maturation.', 'ಇನ್ನೂ ಹಿಂದೆ ಕೋಶಗಳು ಹಿಗ್ಗುವುದು ನಿಲ್ಲಿಸಿ ಭಿತ್ತಿ ದಪ್ಪ ಮಾಡಿ ವಿಶೇಷವಾಗುತ್ತವೆ. ಇದು ಪ್ರೌಢತೆಯ ಹಂತ.', 'और पीछे कोशिकाएँ फैलना बंद कर भित्ति मोटी करती हैं और विशिष्ट बनती हैं। यह परिपक्वन प्रावस्था है।'),
    T('When a root is marked at equal intervals, the marks just behind the tip, zones A to D, move apart the most. This parallel line technique finds the zone of elongation.', 'ಬೇರಿನ ಮೇಲೆ ಸಮ ಅಂತರದ ಗುರುತು ಹಾಕಿದರೆ, ತುದಿಯ ಹಿಂದಿನ A ಯಿಂದ D ವಲಯದ ಗುರುತುಗಳು ಹೆಚ್ಚು ದೂರ ಸರಿಯುತ್ತವೆ. ಈ ಸಮಾಂತರ ರೇಖಾ ತಂತ್ರ ಉದ್ದವಾಗುವ ವಲಯ ತೋರಿಸುತ್ತದೆ.', 'जड़ पर समान दूरी के निशान लगाने पर शीर्ष के पीछे के क्षेत्र A से D के निशान सबसे अधिक दूर होते हैं। यह समानांतर रेखा तकनीक दीर्घीकरण क्षेत्र बताती है।')
  ] });
SL.push({ title: T('Arithmetic vs <em>geometric growth</em>', 'ಅಂಕಗಣಿತೀಯ ಮತ್ತು <em>ಜ್ಯಾಮಿತೀಯ</em>', 'अंकगणितीय बनाम <em>ज्यामितीय वृद्धि</em>'), css: '',
  art: ART(L => F(0, 2, fig(4, '')) + F(2, null, fig(5, '')) +
    [['1️⃣', T('Arithmetic: <b>one</b> daughter cell keeps dividing', 'ಅಂಕಗಣಿತೀಯ: <b>ಒಂದು</b> ಮರಿಕೋಶ ವಿಭಜನೆ', 'अंकगणितीय: <b>एक</b> संतति कोशिका विभाजित')],
     ['2️⃣', T('Geometric: <b>both</b> daughter cells divide', 'ಜ್ಯಾಮಿತೀಯ: <b>ಎರಡೂ</b> ಮರಿಕೋಶ ವಿಭಜನೆ', 'ज्यामितीय: <b>दोनों</b> संतति कोशिकाएँ विभाजित')],
     ['📏', T('L<sub>t</sub> = L<sub>0</sub> + rt', 'L<sub>t</sub> = L<sub>0</sub> + rt', 'L<sub>t</sub> = L<sub>0</sub> + rt')],
     ['📉', T('Length vs time: a <b>straight line</b>', 'ಉದ್ದ-ಸಮಯ: <b>ನೇರ ರೇಖೆ</b>', 'लंबाई-समय: <b>सीधी रेखा</b>')]].map(([ic, t], k) => F(k, null, card(k, ic, pick(L, t)))).join('')),
  steps: [
    T('Growth rate is the increase in growth per unit time. In arithmetic growth, after each division only one daughter cell keeps dividing, while the other matures.', 'ಬೆಳವಣಿಗೆ ದರ ಎಂದರೆ ಏಕಮಾನ ಸಮಯದ ಬೆಳವಣಿಗೆ. ಅಂಕಗಣಿತೀಯ ಬೆಳವಣಿಗೆಯಲ್ಲಿ ಪ್ರತಿ ವಿಭಜನೆಯ ನಂತರ ಒಂದೇ ಮರಿಕೋಶ ವಿಭಜಿಸುತ್ತದೆ, ಇನ್ನೊಂದು ಪ್ರೌಢವಾಗುತ್ತದೆ.', 'वृद्धि दर प्रति इकाई समय की वृद्धि है। अंकगणितीय वृद्धि में हर विभाजन के बाद केवल एक संतति कोशिका विभाजित होती है, दूसरी परिपक्व होती है।'),
    T('In geometric growth, both daughter cells keep dividing, so the number of cells doubles again and again, as in the early embryo.', 'ಜ್ಯಾಮಿತೀಯ ಬೆಳವಣಿಗೆಯಲ್ಲಿ ಎರಡೂ ಮರಿಕೋಶಗಳು ವಿಭಜಿಸುತ್ತವೆ, ಕೋಶಗಳ ಸಂಖ್ಯೆ ಮತ್ತೆ ಮತ್ತೆ ದ್ವಿಗುಣವಾಗುತ್ತದೆ, ಆರಂಭಿಕ ಭ್ರೂಣದಲ್ಲಿರುವಂತೆ.', 'ज्यामितीय वृद्धि में दोनों संतति कोशिकाएँ विभाजित होती हैं, इसलिए कोशिकाएँ बार-बार दुगुनी होती हैं, जैसे आरंभिक भ्रूण में।'),
    T('Arithmetic growth is written as L t equals L zero plus r t. A root growing at a constant rate is the simplest example.', 'ಅಂಕಗಣಿತೀಯ ಬೆಳವಣಿಗೆ: L t ಸಮ L ಸೊನ್ನೆ ಜೊತೆಗೆ r t. ಸ್ಥಿರ ದರದಲ್ಲಿ ಬೆಳೆಯುವ ಬೇರು ಸರಳ ಉದಾಹರಣೆ.', 'अंकगणितीय वृद्धि: L t बराबर L शून्य धन r t। स्थिर दर से बढ़ती जड़ इसका सरल उदाहरण है।'),
    T('If we plot its length against time, we get a straight line, as in this NCERT figure.', 'ಅದರ ಉದ್ದವನ್ನು ಸಮಯದ ವಿರುದ್ಧ ಗುರುತಿಸಿದರೆ, ಈ NCERT ಚಿತ್ರದಂತೆ ನೇರ ರೇಖೆ ಸಿಗುತ್ತದೆ.', 'इसकी लंबाई को समय के विरुद्ध आलेखित करें तो इस NCERT चित्र की तरह सीधी रेखा मिलती है।')
  ] });
SL.push({ title: T('The <em>sigmoid</em> growth curve', '<em>ಸಿಗ್ಮಾಯ್ಡ್</em> ಬೆಳವಣಿಗೆ ವಕ್ರರೇಖೆ', '<em>सिग्मॉइड</em> वृद्धि वक्र'), css: '',
  art: std(6, '', [
    ['🐢', T('<b>Lag phase</b>: slow start', '<b>ವಿಳಂಬ ಹಂತ</b>: ನಿಧಾನ ಆರಂಭ', '<b>पश्चता प्रावस्था</b>: धीमी शुरुआत')],
    ['🚀', T('<b>Exponential (log) phase</b>: rapid rise', '<b>ಘಾತೀಯ ಹಂತ</b>: ವೇಗದ ಏರಿಕೆ', '<b>चरघातांकी प्रावस्था</b>: तेज़ वृद्धि')],
    ['⏸️', T('<b>Stationary phase</b>: nutrients limited', '<b>ಸ್ಥಿರ ಹಂತ</b>: ಪೋಷಕಾಂಶ ಸೀಮಿತ', '<b>स्थिर प्रावस्था</b>: पोषक सीमित')],
    ['🧮', T('W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>; r = <b>efficiency index</b>', 'W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>; r = <b>ದಕ್ಷತಾ ಸೂಚ್ಯಂಕ</b>', 'W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>; r = <b>दक्षता सूचकांक</b>')]]),
  steps: [
    T('In geometric growth, growth is slow at first. This is the lag phase.', 'ಜ್ಯಾಮಿತೀಯ ಬೆಳವಣಿಗೆಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ ಬೆಳವಣಿಗೆ ನಿಧಾನ. ಇದು ವಿಳಂಬ ಹಂತ.', 'ज्यामितीय वृद्धि में शुरुआत में वृद्धि धीमी होती है। यह पश्चता प्रावस्था है।'),
    T('Then it rises rapidly at an exponential rate. This is the log or exponential phase.', 'ನಂತರ ಘಾತೀಯ ದರದಲ್ಲಿ ವೇಗವಾಗಿ ಏರುತ್ತದೆ. ಇದು ಲಾಗ್ ಅಥವಾ ಘಾತೀಯ ಹಂತ.', 'फिर यह चरघातांकी दर से तेज़ी से बढ़ती है। यह लॉग या चरघातांकी प्रावस्था है।'),
    T('With limited nutrients, growth slows and levels off in the stationary phase. Together they make an S-shaped, sigmoid curve.', 'ಪೋಷಕಾಂಶ ಸೀಮಿತವಾದಾಗ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗಿ ಸ್ಥಿರ ಹಂತದಲ್ಲಿ ಸಮತಟ್ಟಾಗುತ್ತದೆ. ಒಟ್ಟಿಗೆ S-ಆಕಾರದ ಸಿಗ್ಮಾಯ್ಡ್ ವಕ್ರರೇಖೆ ಆಗುತ್ತದೆ.', 'सीमित पोषकों के कारण वृद्धि धीमी होकर स्थिर प्रावस्था में सपाट हो जाती है। सब मिलकर S-आकार का सिग्मॉइड वक्र बनाते हैं।'),
    T('Exponential growth is W one equals W zero e to the power r t. Here r, the relative growth rate, is the efficiency index, so the final size depends on the initial size.', 'ಘಾತೀಯ ಬೆಳವಣಿಗೆ W ಒಂದು ಸಮ W ಸೊನ್ನೆ e ಘಾತ r t. ಇಲ್ಲಿ r, ಸಾಪೇಕ್ಷ ಬೆಳವಣಿಗೆ ದರ, ದಕ್ಷತಾ ಸೂಚ್ಯಂಕ; ಆದ್ದರಿಂದ ಅಂತಿಮ ಗಾತ್ರ ಮೂಲ ಗಾತ್ರದ ಮೇಲೆ ಅವಲಂಬಿತ.', 'चरघातांकी वृद्धि W एक बराबर W शून्य e घात r t। यहाँ r, सापेक्ष वृद्धि दर, दक्षता सूचकांक है, इसलिए अंतिम आकार प्रारंभिक आकार पर निर्भर है।')
  ] });
SL.push({ title: T('Absolute and <em>relative</em> growth rate', 'ನಿರಪೇಕ್ಷ ಮತ್ತು <em>ಸಾಪೇಕ್ಷ</em> ದರ', 'निरपेक्ष और <em>सापेक्ष</em> वृद्धि दर'), css: '',
  art: std(7, '', [
    ['➕', T('Absolute: <b>total growth</b> per unit time', 'ನಿರಪೇಕ್ಷ: <b>ಒಟ್ಟು ಬೆಳವಣಿಗೆ</b>', 'निरपेक्ष: <b>कुल वृद्धि</b> प्रति समय')],
    ['➗', T('Relative: per unit <b>initial size</b>', 'ಸಾಪೇಕ್ಷ: ಏಕಮಾನ <b>ಮೂಲ ಗಾತ್ರ</b>ಕ್ಕೆ', 'सापेक्ष: प्रति इकाई <b>प्रारंभिक आकार</b>')],
    ['🍃', T('Leaf A: 5 → 10 cm<sup>2</sup> = <b>100%</b>', 'ಎಲೆ A: 5 → 10 cm<sup>2</sup> = <b>100%</b>', 'पत्ती A: 5 → 10 cm<sup>2</sup> = <b>100%</b>')],
    ['🌿', T('Leaf B: 50 → 55 cm<sup>2</sup> = <b>10%</b>', 'ಎಲೆ B: 50 → 55 cm<sup>2</sup> = <b>10%</b>', 'पत्ती B: 50 → 55 cm<sup>2</sup> = <b>10%</b>')]]),
  steps: [
    T('Total growth per unit time is the absolute growth rate.', 'ಏಕಮಾನ ಸಮಯದ ಒಟ್ಟು ಬೆಳವಣಿಗೆಯೇ ನಿರಪೇಕ್ಷ ಬೆಳವಣಿಗೆ ದರ.', 'प्रति इकाई समय कुल वृद्धि निरपेक्ष वृद्धि दर है।'),
    T('Growth per unit time, compared on a common basis such as per unit initial size, is the relative growth rate.', 'ಏಕಮಾನ ಮೂಲ ಗಾತ್ರದಂತಹ ಸಾಮಾನ್ಯ ಆಧಾರದಲ್ಲಿ ಹೋಲಿಸಿದ ಬೆಳವಣಿಗೆ ಸಾಪೇಕ್ಷ ಬೆಳವಣಿಗೆ ದರ.', 'प्रति इकाई प्रारंभिक आकार जैसे सामान्य आधार पर तुलना की गई वृद्धि सापेक्ष वृद्धि दर है।'),
    T('Leaf A grows from five to ten square centimetres. It has doubled, a hundred percent growth.', 'ಎಲೆ A ಐದರಿಂದ ಹತ್ತು ಚದರ ಸೆಂಟಿಮೀಟರ್ ಬೆಳೆಯುತ್ತದೆ. ಅದು ದ್ವಿಗುಣ, ನೂರು ಶೇಕಡಾ ಬೆಳವಣಿಗೆ.', 'पत्ती A पाँच से दस वर्ग सेंटीमीटर बढ़ती है। यह दुगुनी हुई, सौ प्रतिशत वृद्धि।'),
    T('Leaf B grows from fifty to fifty five, the same five square centimetres, but only ten percent. So leaf A has the higher relative growth rate.', 'ಎಲೆ B ಐವತ್ತರಿಂದ ಐವತ್ತೈದು, ಅದೇ ಐದು ಚದರ ಸೆಂಟಿಮೀಟರ್, ಆದರೆ ಕೇವಲ ಹತ್ತು ಶೇಕಡಾ. ಆದ್ದರಿಂದ ಎಲೆ A ಯ ಸಾಪೇಕ್ಷ ದರ ಹೆಚ್ಚು.', 'पत्ती B पचास से पचपन बढ़ती है, वही पाँच वर्ग सेंटीमीटर, पर केवल दस प्रतिशत। इसलिए पत्ती A की सापेक्ष वृद्धि दर अधिक है।')
  ] });
SL.push({ title: T('Differentiation and <em>development</em>', 'ವಿಭೇದನ ಮತ್ತು <em>ಅಭಿವರ್ಧನೆ</em>', 'विभेदन और <em>परिवर्धन</em>'), css: '',
  art: std(8, '', [
    ['🎓', T('<b>Differentiation</b>: cells mature for a job', '<b>ವಿಭೇದನ</b>: ಕೆಲಸಕ್ಕೆ ಕೋಶ ಪ್ರೌಢ', '<b>विभेदन</b>: कार्य हेतु कोशिकाएँ परिपक्व')],
    ['🔄', T('<b>Dedifferentiation</b>: parenchyma → cork cambium', '<b>ನಿರ್ವಿಭೇದನ</b>: ಮೃದೂತಕ → ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ', '<b>निर्विभेदन</b>: मृदूतक → कॉर्क एधा')],
    ['🎯', T('<b>Redifferentiation</b>: secondary xylem, phloem', '<b>ಪುನರ್ವಿಭೇದನ</b>: ದ್ವಿತೀಯಕ ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂ', '<b>पुनर्विभेदन</b>: द्वितीयक जाइलम, फ्लोएम')],
    ['➕', T('Development = <b>growth + differentiation</b>', 'ಅಭಿವರ್ಧನೆ = <b>ಬೆಳವಣಿಗೆ + ವಿಭೇದನ</b>', 'परिवर्धन = <b>वृद्धि + विभेदन</b>')]]),
  steps: [
    T('Cells from meristems and cambium mature to do a particular job. A xylem element, for example, loses its protoplasm and builds a strong lignified wall. This is differentiation.', 'ಮೆರಿಸ್ಟಮ್ ಮತ್ತು ಕೇಂಬಿಯಂ ಕೋಶಗಳು ನಿರ್ದಿಷ್ಟ ಕೆಲಸಕ್ಕೆ ಪ್ರೌಢವಾಗುತ್ತವೆ. ಉದಾಹರಣೆಗೆ ಕ್ಸೈಲಂ ಅಂಶ ಜೀವದ್ರವ್ಯ ಕಳೆದು ಬಲವಾದ ಲಿಗ್ನಿನ್ ಭಿತ್ತಿ ರಚಿಸುತ್ತದೆ. ಇದು ವಿಭೇದನ.', 'विभज्योतक और एधा की कोशिकाएँ किसी विशेष कार्य के लिए परिपक्व होती हैं। जैसे जाइलम तत्व जीवद्रव्य खोकर मज़बूत लिग्निनयुक्त भित्ति बनाता है। यह विभेदन है।'),
    T('Some living differentiated cells can divide again. Parenchyma forms interfascicular cambium and cork cambium. This is dedifferentiation.', 'ಕೆಲವು ಜೀವಂತ ವಿಭೇದಿತ ಕೋಶಗಳು ಮತ್ತೆ ವಿಭಜಿಸಬಲ್ಲವು. ಮೃದೂತಕ ಅಂತರ್ಪುಂಜ ಕೇಂಬಿಯಂ ಮತ್ತು ಕಾರ್ಕ್ ಕೇಂಬಿಯಂ ರಚಿಸುತ್ತದೆ. ಇದು ನಿರ್ವಿಭೇದನ.', 'कुछ जीवित विभेदित कोशिकाएँ फिर विभाजित हो सकती हैं। मृदूतक अंतरपूलीय एधा और कॉर्क एधा बनाता है। यह निर्विभेदन है।'),
    T('The cells these new meristems make stop dividing again and mature, like secondary xylem and secondary phloem. This is redifferentiation.', 'ಈ ಹೊಸ ಮೆರಿಸ್ಟಮ್‌ಗಳು ಮಾಡುವ ಕೋಶಗಳು ಮತ್ತೆ ವಿಭಜನೆ ನಿಲ್ಲಿಸಿ ಪ್ರೌಢವಾಗುತ್ತವೆ, ದ್ವಿತೀಯಕ ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂನಂತೆ. ಇದು ಪುನರ್ವಿಭೇದನ.', 'इन नए विभज्योतकों से बनी कोशिकाएँ फिर विभाजन रोककर परिपक्व होती हैं, जैसे द्वितीयक जाइलम और फ्लोएम। यह पुनर्विभेदन है।'),
    T('Development includes all changes from germination to senescence. A cell divides, grows, differentiates, matures, ages and dies. Development is growth plus differentiation.', 'ಅಭಿವರ್ಧನೆ ಮೊಳಕೆಯಿಂದ ವೃದ್ಧಾಪ್ಯದವರೆಗಿನ ಎಲ್ಲಾ ಬದಲಾವಣೆಗಳು. ಕೋಶ ವಿಭಜಿಸಿ, ಬೆಳೆದು, ವಿಭೇದಿಸಿ, ಪ್ರೌಢವಾಗಿ, ಮುಪ್ಪಾಗಿ ಸಾಯುತ್ತದೆ. ಅಭಿವರ್ಧನೆ = ಬೆಳವಣಿಗೆ ಮತ್ತು ವಿಭೇದನ.', 'परिवर्धन में अंकुरण से जीर्णता तक के सभी परिवर्तन शामिल हैं। कोशिका विभाजित होती, बढ़ती, विभेदित, परिपक्व, जीर्ण होकर मर जाती है। परिवर्धन यानी वृद्धि और विभेदन।')
  ] });
SL.push({ title: T('Plasticity: <em>heterophylly</em>', 'ನಮ್ಯತೆ: <em>ಭಿನ್ನಪರ್ಣತೆ</em>', 'सुघट्यता: <em>विषमपर्णता</em>'), css: '',
  art: std(9, '', [
    ['🍁', T('<b>Plasticity</b>: different forms, different paths', '<b>ನಮ್ಯತೆ</b>: ಬೇರೆ ಮಾರ್ಗ, ಬೇರೆ ರೂಪ', '<b>सुघट्यता</b>: अलग मार्ग, अलग रूप')],
    ['🌿', T('Phase of life: <b>larkspur, cotton, coriander</b>', 'ಜೀವನ ಹಂತ: <b>ಲಾರ್ಕ್‌ಸ್ಪರ್, ಹತ್ತಿ, ಕೊತ್ತಂಬರಿ</b>', 'जीवन प्रावस्था: <b>लार्कस्पर, कपास, धनिया</b>')],
    ['🌊', T('Environment: <b>buttercup</b> in air vs water', 'ಪರಿಸರ: <b>ಬಟರ್‌ಕಪ್</b> ಗಾಳಿ-ನೀರು', 'पर्यावरण: <b>बटरकप</b> वायु बनाम जल')],
    ['🧬', T('Controlled by <b>genes, PGRs</b> and environment', '<b>ಜೀನ್, PGR</b> ಮತ್ತು ಪರಿಸರದ ನಿಯಂತ್ರಣ', '<b>जीन, PGR</b> और पर्यावरण से नियंत्रित')]]),
  steps: [
    T('Plants can follow different pathways and form different structures in response to the environment or the phase of life. This is plasticity.', 'ಪರಿಸರ ಅಥವಾ ಜೀವನ ಹಂತಕ್ಕೆ ತಕ್ಕಂತೆ ಸಸ್ಯಗಳು ಬೇರೆ ಮಾರ್ಗ ಅನುಸರಿಸಿ ಬೇರೆ ರಚನೆ ಉಂಟುಮಾಡಬಲ್ಲವು. ಇದು ನಮ್ಯತೆ.', 'पर्यावरण या जीवन प्रावस्था के अनुसार पौधे अलग मार्ग अपनाकर अलग संरचनाएँ बना सकते हैं। यह सुघट्यता है।'),
    T('In larkspur, cotton and coriander, the leaves of the young plant differ in shape from those of the adult plant.', 'ಲಾರ್ಕ್‌ಸ್ಪರ್, ಹತ್ತಿ ಮತ್ತು ಕೊತ್ತಂಬರಿಯಲ್ಲಿ ಎಳೆಯ ಸಸ್ಯದ ಎಲೆಗಳ ಆಕಾರ ಪ್ರೌಢ ಸಸ್ಯದ್ದಕ್ಕಿಂತ ಬೇರೆ.', 'लार्कस्पर, कपास और धनिया में नए पौधे की पत्तियों का आकार वयस्क पौधे से भिन्न होता है।'),
    T('In buttercup, leaves formed in water are finely divided, while leaves formed in air are broad. This difference is caused by the environment.', 'ಬಟರ್‌ಕಪ್‌ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಬೆಳೆದ ಎಲೆಗಳು ಸೂಕ್ಷ್ಮವಾಗಿ ಸೀಳಿದವು, ಗಾಳಿಯಲ್ಲಿನವು ಅಗಲವಾದವು. ಈ ವ್ಯತ್ಯಾಸ ಪರಿಸರದಿಂದ.', 'बटरकप में जल में बनी पत्तियाँ बारीक कटी होती हैं, जबकि वायु में बनी चौड़ी। यह अंतर पर्यावरण के कारण है।'),
    T('All of development is controlled by intrinsic factors, the genes and plant growth regulators, and by extrinsic factors like light, temperature, water and nutrition.', 'ಎಲ್ಲಾ ಅಭಿವರ್ಧನೆಯನ್ನು ಆಂತರಿಕ ಅಂಶಗಳು, ಜೀನ್ ಮತ್ತು ಸಸ್ಯ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕಗಳು, ಹಾಗೂ ಬೆಳಕು, ತಾಪಮಾನ, ನೀರು, ಪೋಷಣೆಯಂತಹ ಬಾಹ್ಯ ಅಂಶಗಳು ನಿಯಂತ್ರಿಸುತ್ತವೆ.', 'पूरे परिवर्धन को आंतरिक कारक, जीन और पादप वृद्धि नियामक, तथा प्रकाश, ताप, जल और पोषण जैसे बाह्य कारक नियंत्रित करते हैं।')
  ] });
SL.push({ title: T('Discovery of <em>auxin</em> and apical dominance', '<em>ಆಕ್ಸಿನ್</em> ಆವಿಷ್ಕಾರ ಮತ್ತು ತುದಿ ಪ್ರಾಬಲ್ಯ', '<em>ऑक्सिन</em> की खोज और शीर्ष प्रभाविता'), css: '',
  art: ART(L => F(0, 2, fig(10, '')) + F(2, null, fig(11, '')) +
    [['🌾', T('Darwins: canary grass coleoptile bends to <b>light</b>', 'ಡಾರ್ವಿನ್‌ಗಳು: ಕೊಲಿಯಾಪ್ಟೈಲ್ <b>ಬೆಳಕಿ</b>ನತ್ತ', 'डार्विन: प्रांकुरचोल <b>प्रकाश</b> की ओर')],
     ['🧫', T('<b>F.W. Went</b>: auxin from oat coleoptile tips', '<b>F.W. ವೆಂಟ್</b>: ಓಟ್ ತುದಿಯ ಆಕ್ಸಿನ್', '<b>F.W. वेंट</b>: जई शीर्ष से ऑक्सिन')],
     ['👑', T('Apical bud <b>suppresses lateral buds</b>', 'ತುದಿ ಮೊಗ್ಗು <b>ಪಾರ್ಶ್ವ ಮೊಗ್ಗು ತಡೆ</b>', 'शीर्ष कलिका <b>पार्श्व कलिकाएँ रोके</b>')],
     ['✂️', T('<b>Decapitation</b> → bushy tea plants, hedges', '<b>ಶಿರಚ್ಛೇದನ</b> → ಪೊದೆ ಚಹಾ, ಬೇಲಿ', '<b>शीर्षच्छेदन</b> → घनी चाय, बाड़')]].map(([ic, t], k) => F(k, null, card(k, ic, pick(L, t)))).join('')),
  steps: [
    T('Charles Darwin and his son Francis saw that the coleoptiles of canary grass bend towards light from one side. When the tip was removed or covered, there was no bending. So the tip sends a signal.', 'ಚಾರ್ಲ್ಸ್ ಡಾರ್ವಿನ್ ಮತ್ತು ಮಗ ಫ್ರಾನ್ಸಿಸ್ ಕ್ಯಾನರಿ ಹುಲ್ಲಿನ ಕೊಲಿಯಾಪ್ಟೈಲ್ ಒಂದು ಕಡೆಯ ಬೆಳಕಿನತ್ತ ಬಾಗುವುದನ್ನು ಕಂಡರು. ತುದಿ ತೆಗೆದರೆ ಅಥವಾ ಮುಚ್ಚಿದರೆ ಬಾಗಲಿಲ್ಲ. ಆದ್ದರಿಂದ ತುದಿ ಸಂಕೇತ ಕಳುಹಿಸುತ್ತದೆ.', 'चार्ल्स डार्विन और उनके पुत्र फ्रांसिस ने देखा कि कैनरी घास के प्रांकुरचोल एक ओर के प्रकाश की ओर मुड़ते हैं। शीर्ष हटाने या ढकने पर मुड़ना नहीं हुआ। अतः शीर्ष संकेत भेजता है।'),
    T('Later, F W Went isolated this substance, auxin, from the tips of oat coleoptiles.', 'ನಂತರ F W ವೆಂಟ್ ಓಟ್ ಕೊಲಿಯಾಪ್ಟೈಲ್ ತುದಿಗಳಿಂದ ಈ ವಸ್ತು, ಆಕ್ಸಿನ್, ಅನ್ನು ಪ್ರತ್ಯೇಕಿಸಿದರು.', 'बाद में F W वेंट ने जई के प्रांकुरचोल शीर्षों से यह पदार्थ, ऑक्सिन, पृथक किया।'),
    T('Auxin from the growing apical bud stops the lateral buds from growing. This is apical dominance.', 'ಬೆಳೆಯುವ ತುದಿ ಮೊಗ್ಗಿನ ಆಕ್ಸಿನ್ ಪಾರ್ಶ್ವ ಮೊಗ್ಗುಗಳ ಬೆಳವಣಿಗೆ ತಡೆಯುತ್ತದೆ. ಇದು ತುದಿ ಪ್ರಾಬಲ್ಯ.', 'बढ़ती शीर्ष कलिका का ऑक्सिन पार्श्व कलिकाओं की वृद्धि रोकता है। यह शीर्ष प्रभाविता है।'),
    T('If the shoot tip is cut off, the lateral buds grow into branches. Tea gardens and hedges use this decapitation to make plants bushy.', 'ಕಾಂಡದ ತುದಿ ಕತ್ತರಿಸಿದರೆ ಪಾರ್ಶ್ವ ಮೊಗ್ಗುಗಳು ಕೊಂಬೆಗಳಾಗುತ್ತವೆ. ಚಹಾ ತೋಟ ಮತ್ತು ಬೇಲಿಗಳಲ್ಲಿ ಈ ಶಿರಚ್ಛೇದನದಿಂದ ಸಸ್ಯಗಳನ್ನು ಪೊದೆಯಾಗಿಸುತ್ತಾರೆ.', 'प्ररोह शीर्ष काटने पर पार्श्व कलिकाएँ शाखाएँ बनती हैं। चाय बागान और बाड़ में इस शीर्षच्छेदन से पौधों को घना बनाते हैं।')
  ] });
SL.push({ title: T('Gibberellins, cytokinins, <em>ethylene, ABA</em>', 'ಜಿಬ್ಬರೆಲಿನ್, ಸೈಟೋಕೈನಿನ್, <em>ಎಥಿಲೀನ್, ABA</em>', 'जिबरेलिन, साइटोकाइनिन, <em>एथिलीन, ABA</em>'), css: '',
  art: ART(L => {
    const H = [T('🍇 Gibberellins', '🍇 ಜಿಬ್ಬರೆಲಿನ್', '🍇 जिबरेलिन'), T('🌽 Cytokinins', '🌽 ಸೈಟೋಕೈನಿನ್', '🌽 साइटोकाइनिन'), T('🍌 Ethylene', '🍌 ಎಥಿಲೀನ್', '🍌 एथिलीन'), T('🛑 Abscisic acid', '🛑 ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ', '🛑 एब्सिसिक अम्ल')];
    const B = [T('Bakanae of rice; &gt; 100 GAs, all acidic. Longer grape stalks, sugarcane +20 t/acre, malting, <b>bolting</b>.', 'ಭತ್ತದ ಬಕಾನೆ; &gt; 100 GA, ಎಲ್ಲವೂ ಆಮ್ಲೀಯ. ದ್ರಾಕ್ಷಿ ತೊಟ್ಟು, ಕಬ್ಬು +20 ಟನ್/ಎಕರೆ, ಮಾಲ್ಟಿಂಗ್, <b>ಬೋಲ್ಟಿಂಗ್</b>.', 'धान का बकाने; &gt; 100 GA, सभी अम्लीय। अंगूर डंठल, गन्ना +20 टन/एकड़, माल्टिंग, <b>बोल्टिंग</b>।'),
               T('Kinetin from herring sperm DNA; natural <b>zeatin</b>. Cell division, new leaves, <b>overcome apical dominance</b>, delay senescence.', 'ಹೆರಿಂಗ್ ವೀರ್ಯ DNA ಯ ಕೈನೆಟಿನ್; ನೈಸರ್ಗಿಕ <b>ಜಿಯಾಟಿನ್</b>. ಕೋಶ ವಿಭಜನೆ, ಹೊಸ ಎಲೆ, <b>ತುದಿ ಪ್ರಾಬಲ್ಯ ಮೀರುವುದು</b>, ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬ.', 'हेरिंग शुक्राणु DNA से काइनेटिन; प्राकृतिक <b>ज़ियाटिन</b>। कोशिका विभाजन, नई पत्तियाँ, <b>शीर्ष प्रभाविता पर काबू</b>, जीर्णता में देरी।'),
               T('Gas from ripening fruits. <b>Ripening</b>, respiratory climacteric, breaks dormancy; ethephon: female flowers in cucumber.', 'ಹಣ್ಣಾಗುವ ಹಣ್ಣಿನ ಅನಿಲ. <b>ಮಾಗುವಿಕೆ</b>, ಶ್ವಸನ ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್, ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ; ಎಥೆಫಾನ್: ಸೌತೆಯಲ್ಲಿ ಹೆಣ್ಣು ಹೂ.', 'पकते फलों की गैस। <b>पकना</b>, श्वसन क्लाइमेक्टेरिक, प्रसुप्ति भंग; एथेफॉन: खीरे में मादा पुष्प।'),
               T('Growth inhibitor, <b>stress hormone</b>: closes stomata, seed dormancy, inhibits germination; antagonist to GAs.', 'ಬೆಳವಣಿಗೆ ಪ್ರತಿಬಂಧಕ, <b>ಒತ್ತಡ ಹಾರ್ಮೋನ್</b>: ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ, ಬೀಜ ಸುಪ್ತಾವಸ್ಥೆ, ಮೊಳಕೆ ತಡೆ; GA ವಿರೋಧಿ.', 'वृद्धि अवरोधक, <b>तनाव हॉर्मोन</b>: रंध्र बंद, बीज प्रसुप्ति, अंकुरण रोके; GA का विरोधी।')];
    const C = ['#2f8f3a', '#d9822b', '#c2557a', '#5b5bd6'];
    return [0, 1, 2, 3].map(k => F(k, null, tile(60 + (k % 2) * 910, 115 + Math.floor(k / 2) * 395, 890, 385, C[k], pick(L, H[k]), pick(L, B[k])))).join('');
  }),
  steps: [
    T('Gibberellins were found from the foolish seedling disease of rice. There are more than a hundred, all acidic. They lengthen grape stalks and sugarcane, speed malting, and cause bolting in cabbage and beet.', 'ಜಿಬ್ಬರೆಲಿನ್‌ಗಳು ಭತ್ತದ ಮೂರ್ಖ ಸಸಿ ರೋಗದಿಂದ ಆವಿಷ್ಕಾರಗೊಂಡವು. ನೂರಕ್ಕೂ ಹೆಚ್ಚು ಇವೆ, ಎಲ್ಲವೂ ಆಮ್ಲೀಯ. ಅವು ದ್ರಾಕ್ಷಿ ತೊಟ್ಟು ಮತ್ತು ಕಬ್ಬನ್ನು ಉದ್ದ ಮಾಡುತ್ತವೆ, ಮಾಲ್ಟಿಂಗ್ ತ್ವರಿತಗೊಳಿಸುತ್ತವೆ, ಎಲೆಕೋಸು ಮತ್ತು ಬೀಟ್‌ನಲ್ಲಿ ಬೋಲ್ಟಿಂಗ್ ಉಂಟುಮಾಡುತ್ತವೆ.', 'जिबरेलिन धान के मूर्ख नवोद्भिद रोग से खोजे गए। ये सौ से अधिक हैं, सभी अम्लीय। ये अंगूर के डंठल और गन्ना लंबा करते, माल्टिंग तेज़ करते और पत्तागोभी व चुकंदर में बोल्टिंग कराते हैं।'),
    T('Cytokinins were discovered as kinetin from herring sperm DNA; zeatin is the natural one. They promote cell division, overcome apical dominance and delay leaf senescence.', 'ಸೈಟೋಕೈನಿನ್‌ಗಳು ಹೆರಿಂಗ್ ವೀರ್ಯ DNA ಯಿಂದ ಕೈನೆಟಿನ್ ಆಗಿ ಆವಿಷ್ಕಾರಗೊಂಡವು; ಜಿಯಾಟಿನ್ ನೈಸರ್ಗಿಕ. ಅವು ಕೋಶ ವಿಭಜನೆ ಉತ್ತೇಜಿಸಿ, ತುದಿ ಪ್ರಾಬಲ್ಯ ಮೀರಿ, ಎಲೆ ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬಿಸುತ್ತವೆ.', 'साइटोकाइनिन हेरिंग शुक्राणु DNA से काइनेटिन के रूप में खोजे गए; ज़ियाटिन प्राकृतिक है। ये कोशिका विभाजन बढ़ाते, शीर्ष प्रभाविता पर काबू पाते और पत्ती जीर्णता में देरी करते हैं।'),
    T('Ethylene is a gas made by ripening fruits. It ripens fruits, raises respiration, breaks dormancy, and ethephon gives more female flowers in cucumber.', 'ಎಥಿಲೀನ್ ಹಣ್ಣಾಗುವ ಹಣ್ಣುಗಳು ಮಾಡುವ ಅನಿಲ. ಅದು ಹಣ್ಣು ಮಾಗಿಸುತ್ತದೆ, ಉಸಿರಾಟ ಹೆಚ್ಚಿಸುತ್ತದೆ, ಸುಪ್ತಾವಸ್ಥೆ ಮುರಿಯುತ್ತದೆ, ಎಥೆಫಾನ್ ಸೌತೆಯಲ್ಲಿ ಹೆಚ್ಚು ಹೆಣ್ಣು ಹೂ ಕೊಡುತ್ತದೆ.', 'एथिलीन पकते फलों द्वारा बनी गैस है। यह फल पकाती, श्वसन बढ़ाती, प्रसुप्ति तोड़ती है, और एथेफॉन खीरे में अधिक मादा पुष्प देता है।'),
    T('Abscisic acid is the growth inhibitor and stress hormone. It closes stomata, keeps seeds dormant and works against gibberellins.', 'ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ ಬೆಳವಣಿಗೆ ಪ್ರತಿಬಂಧಕ ಮತ್ತು ಒತ್ತಡ ಹಾರ್ಮೋನ್. ಅದು ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ, ಬೀಜಗಳನ್ನು ಸುಪ್ತವಾಗಿಡುತ್ತದೆ ಮತ್ತು ಜಿಬ್ಬರೆಲಿನ್ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುತ್ತದೆ.', 'एब्सिसिक अम्ल वृद्धि अवरोधक और तनाव हॉर्मोन है। यह रंध्र बंद करता, बीजों को प्रसुप्त रखता और जिबरेलिन के विरुद्ध कार्य करता है।')
  ] });

window.ANIM_SLIDES = SL;
})();
