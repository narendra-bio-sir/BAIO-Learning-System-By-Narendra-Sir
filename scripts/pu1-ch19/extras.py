#!/usr/bin/env python3
"""Adds PU-I Ch19 (Chemical Coordination and Integration) to Storybooks, Flash Cards, Activities, the Game Zone and the BAIO Zone.
Idempotent: skips any file that already has a pu1-ch19 entry. Run from the repo root after building pu1-ch19.html:
python3 scripts/pu1-ch19/extras.py   (then: node scripts/pu1-ch19/story-pdf.js pu1-ch19)"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
T = 'Chemical Coordination and Integration'

def append(path, text, marker="'pu1-ch19'"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    open(path, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n\n' + text.strip('\n') + '\n'); print('appended', path)

def insert_before(path, anchor, text, marker="pu1-ch19"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    i = s.index(anchor)
    open(path, 'w', encoding='utf-8').write(s[:i] + text + s[i:]); print('inserted', path)

# ---------------- Storybooks ----------------
append('stories/books-pu1.js', r"""
BOOKS['pu1-ch19'] = { title:'The Secret Post Office', ch:'I PUC · Ch 19 · Chemical Coordination and Integration', cover:'⚗️', color:'#AD1457', page:'pu1-ch19.html',
 pages:[
  {t:'Letters in the Blood', bg:'city', e:'✉️🩸🏃', x:'Bindu came home after a long race. "Prof. BAIO, my nerves told my legs to run in a flash. But who keeps my body steady all day?" Prof. BAIO smiled. "Nerves are fast, but their messages do not last, and they do not reach every cell. So your body also sends letters through the blood. These letters are [[hormones]]: non-nutrient chemicals, made in trace amounts, that act as intercellular messengers. The glands that post them have no ducts, so they are called [[endocrine glands]]."', r:'Hormones: non-nutrient chemicals, intercellular messengers, made in trace amounts by ductless glands.'},
  {t:'The Head Office', bg:'lab', e:'🧠🏢📬', x:'Prof. BAIO pointed to a brain model. "Here, at the base of the brain, is the [[hypothalamus]]. Its neurosecretory cells send releasing hormones, like [[GnRH]], and inhibiting hormones, like [[somatostatin]], down a special set of vessels, the hypophyseal portal system, to the [[pituitary]]. The pituitary sits in a bony cup called the sella turcica. Its front part makes GH, prolactin, TSH, ACTH, LH and FSH; its middle part makes MSH; and its back part releases oxytocin and vasopressin, which the hypothalamus makes."', r:'Hypothalamus controls the pituitary; pars distalis: GH, PRL, TSH, ACTH, LH, FSH; pars intermedia: MSH; neurohypophysis releases oxytocin and vasopressin.'},
  {t:'The Butterfly Gland', bg:'garden', e:'🦋🕰️🦴', x:'"What is that butterfly shape in the neck?" asked Bindu. "The [[thyroid]]," said Prof. BAIO. "Two lobes joined by an isthmus. With iodine it makes T₄ and T₃, which set your basal metabolic rate. Too little iodine gives a swollen neck called [[goitre]]. Behind it hide four tiny [[parathyroid]] glands. Their PTH pulls calcium into the blood, while the thyroid\'s TCT brings it down. And deep in the brain, the [[pineal gland]] makes melatonin, your body\'s 24-hour clock."', r:'Thyroid: T₄, T₃ (BMR), TCT; PTH raises blood Ca²⁺; pineal: melatonin for the daily rhythm.'},
  {t:'Fight or Flight', bg:'forest', e:'🐯😱⚡', x:'Suddenly a dog barked loudly and Bindu jumped. "My heart is pounding!" "That is your [[adrenal medulla]]," laughed Prof. BAIO. "It sits on top of each kidney and pours out [[adrenaline]] and noradrenaline, the fight or flight hormones. Your pupils widen, hairs stand up, you sweat, and sugar floods your blood. The outer [[adrenal cortex]] works every day: cortisol manages sugar and calms inflammation, and aldosterone keeps salt, water and blood pressure steady. Behind your breastbone the [[thymus]] trains T-cells with thymosins."', r:'Adrenal medulla: adrenaline, noradrenaline; cortex: cortisol, aldosterone; thymus: thymosins.'},
  {t:'The Sugar Guards', bg:'cell', e:'🍬⚖️🛡️', x:'Bindu ate a big laddoo. "Where does all this sugar go?" "Meet the guards of the [[islets of Langerhans]] in the pancreas," said Prof. BAIO. "The β-cells send [[insulin]], which makes liver and fat cells take up glucose and store it as glycogen, so blood sugar falls. When you are hungry, the α-cells send [[glucagon]], which breaks glycogen back into glucose, so blood sugar rises. If high sugar stays for long, it is [[diabetes mellitus]]."', r:'β-cells: insulin (lowers blood sugar); α-cells: glucagon (raises blood sugar); diabetes mellitus.'},
  {t:'Growing Up', bg:'field', e:'🧑‍🎓🌱🎵', x:'"Why is my brother\'s voice suddenly deep?" asked Bindu. "Testosterone," said Prof. BAIO. "The [[Leydig cells]] of the testis make androgens. They grow muscles, facial hair, deepen the voice and drive sperm formation. In girls, the ovary makes [[estrogen]] from growing follicles; it shapes female body features and the mammary glands. After ovulation, the [[corpus luteum]] makes progesterone, which supports pregnancy."', r:'Leydig cells: testosterone; ovary: estrogen; corpus luteum: progesterone.'},
  {t:'Surprise Senders', bg:'city', e:'❤️🫘🍽️', x:'"Are hormones only made by glands?" asked Bindu. "No! Even the heart writes letters," said Prof. BAIO. "When blood pressure rises, the atrial wall sends [[ANF]], which widens blood vessels and brings pressure down. The kidney sends [[erythropoietin]] to make more red blood cells. Your gut sends gastrin for acid, secretin for bicarbonate, cholecystokinin for bile and enzymes, and GIP to slow the stomach."', r:'Heart: ANF; kidney: erythropoietin; GI tract: gastrin, secretin, CCK, GIP.'},
  {t:'Reading the Letters', bg:'night', e:'🔑🚪🧬', x:'"How does a cell read a hormone letter?" asked Bindu. "With a lock called a [[receptor]]," said Prof. BAIO. "Protein hormones cannot enter, so they ring the doorbell on the membrane, and a [[second messenger]] such as cyclic AMP carries the news inside. Steroid hormones and thyroid hormones slip through the membrane, meet a receptor inside, and switch genes on or off in the [[genome]]. That is how the endocrine system keeps every organ working together."', r:'Membrane receptors use second messengers (cAMP, IP₃, Ca²⁺); steroids and iodothyronines act on intracellular receptors and the genome.'}],
 quiz:[['Hormones are produced in:',['Large amounts','Trace amounts','Only at night','Only in the brain'],1],['Oxytocin and vasopressin are made by the:',['Pineal gland','Hypothalamus','Thyroid','Pancreas'],1],['Which hormone raises blood calcium?',['TCT','PTH','Insulin','Melatonin'],1],['Glucagon is secreted by:',['β-cells','α-cells','Leydig cells','Thymus'],1],['ANF is secreted by the:',['Kidney','Atrial wall of the heart','Stomach','Ovary'],1]]};
""")
append('stories/books-pu1-kn.js', r"""
BOOKS_I18N.kn['pu1-ch19'] = { title:'ರಹಸ್ಯ ಅಂಚೆ ಕಚೇರಿ', ch:'I PUC · ಅಧ್ಯಾಯ 19 · ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣ',
 p:[
  ['ರಕ್ತದಲ್ಲಿ ಪತ್ರಗಳು','ಓಟದ ನಂತರ ಬಿಂದು ಮನೆಗೆ ಬಂದಳು. "ಪ್ರೊ. BAIO, ನರಗಳು ಕ್ಷಣದಲ್ಲಿ ಕಾಲುಗಳಿಗೆ ಓಡಲು ಹೇಳಿದವು. ಆದರೆ ದಿನವಿಡೀ ದೇಹವನ್ನು ಸ್ಥಿರವಾಗಿಡುವವರು ಯಾರು?" ಪ್ರೊ. BAIO ನಕ್ಕರು. "ನರಗಳು ವೇಗ, ಆದರೆ ಅವುಗಳ ಸಂದೇಶ ಹೆಚ್ಚು ಕಾಲ ಉಳಿಯದು, ಎಲ್ಲ ಕೋಶಗಳನ್ನೂ ತಲುಪದು. ಆದ್ದರಿಂದ ದೇಹ ರಕ್ತದ ಮೂಲಕ ಪತ್ರಗಳನ್ನೂ ಕಳುಹಿಸುತ್ತದೆ. ಈ ಪತ್ರಗಳೇ [[ಹಾರ್ಮೋನುಗಳು]]: ಅತ್ಯಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ತಯಾರಾಗುವ, ಅಂತರಕೋಶೀಯ ಸಂದೇಶವಾಹಕಗಳಾದ ಪೋಷಕವಲ್ಲದ ರಾಸಾಯನಿಕಗಳು. ಇವನ್ನು ಕಳುಹಿಸುವ ಗ್ರಂಥಿಗಳಿಗೆ ನಾಳಗಳಿಲ್ಲ; ಅವು [[ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳು]]."','ಹಾರ್ಮೋನುಗಳು: ಪೋಷಕವಲ್ಲದ ರಾಸಾಯನಿಕಗಳು, ಅಂತರಕೋಶೀಯ ಸಂದೇಶವಾಹಕಗಳು, ನಾಳರಹಿತ ಗ್ರಂಥಿಗಳಿಂದ ಅತ್ಯಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ.'],
  ['ಮುಖ್ಯ ಕಚೇರಿ','ಪ್ರೊ. BAIO ಮೆದುಳಿನ ಮಾದರಿ ತೋರಿಸಿದರು. "ಮೆದುಳಿನ ತಳದಲ್ಲಿ [[ಹೈಪೋಥಲಾಮಸ್]] ಇದೆ. ಅದರ ನರಸ್ರಾವಕ ಕೋಶಗಳು [[GnRH]] ನಂತಹ ಬಿಡುಗಡೆ ಹಾರ್ಮೋನುಗಳನ್ನು ಮತ್ತು [[ಸೊಮ್ಯಾಟೋಸ್ಟ್ಯಾಟಿನ್]] ನಂತಹ ನಿರೋಧಕ ಹಾರ್ಮೋನುಗಳನ್ನು ಹೈಪೋಫಿಸಿಯಲ್ ಪೋರ್ಟಲ್ ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ [[ಪಿಟ್ಯುಟರಿ]]ಗೆ ಕಳುಹಿಸುತ್ತವೆ. ಪಿಟ್ಯುಟರಿ ಸೆಲ್ಲಾ ಟರ್ಸಿಕಾ ಎಂಬ ಮೂಳೆಯ ಬಟ್ಟಲಲ್ಲಿದೆ. ಮುಂಭಾಗ GH, ಪ್ರೊಲ್ಯಾಕ್ಟಿನ್, TSH, ACTH, LH, FSH ಮಾಡುತ್ತದೆ; ಮಧ್ಯಭಾಗ MSH; ಹಿಂಭಾಗ ಹೈಪೋಥಲಾಮಸ್ ಮಾಡಿದ ಆಕ್ಸಿಟೋಸಿನ್ ಮತ್ತು ವ್ಯಾಸೋಪ್ರೆಸಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ."','ಹೈಪೋಥಲಾಮಸ್ ಪಿಟ್ಯುಟರಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ; ಪಾರ್ಸ್ ಡಿಸ್ಟಾಲಿಸ್: GH, PRL, TSH, ACTH, LH, FSH; ಪಾರ್ಸ್ ಇಂಟರ್ಮೀಡಿಯಾ: MSH.'],
  ['ಚಿಟ್ಟೆ ಗ್ರಂಥಿ','"ಕುತ್ತಿಗೆಯಲ್ಲಿರುವ ಆ ಚಿಟ್ಟೆಯ ಆಕಾರ ಏನು?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "[[ಥೈರಾಯ್ಡ್]]," ಎಂದರು ಪ್ರೊ. BAIO. "ಇಸ್ತ್ಮಸ್ ಜೋಡಿಸಿದ ಎರಡು ಹಾಲೆಗಳು. ಅಯೋಡಿನ್ ಬಳಸಿ T₄ ಮತ್ತು T₃ ಮಾಡುತ್ತದೆ; ಇವು ಮೂಲ ಚಯಾಪಚಯ ದರವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ. ಅಯೋಡಿನ್ ಕೊರತೆಯಿಂದ ಕುತ್ತಿಗೆ ಊದುವುದು [[ಗಳಗಂಡ]]. ಹಿಂದೆ ನಾಲ್ಕು ಸಣ್ಣ [[ಪ್ಯಾರಾಥೈರಾಯ್ಡ್]] ಗ್ರಂಥಿಗಳಿವೆ. ಅವುಗಳ PTH ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಥೈರಾಯ್ಡ್‌ನ TCT ಇಳಿಸುತ್ತದೆ. ಮೆದುಳಿನಲ್ಲಿ [[ಪೀನಿಯಲ್ ಗ್ರಂಥಿ]] ಮೆಲಟೋನಿನ್ ಮಾಡುತ್ತದೆ; ಇದು ದೇಹದ 24 ಗಂಟೆಯ ಗಡಿಯಾರ."','ಥೈರಾಯ್ಡ್: T₄, T₃, TCT; PTH ರಕ್ತದ Ca²⁺ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಪೀನಿಯಲ್: ಮೆಲಟೋನಿನ್.'],
  ['ಹೋರಾಡು ಅಥವಾ ಓಡು','ಇದ್ದಕ್ಕಿದ್ದಂತೆ ನಾಯಿ ಬೊಗಳಿತು, ಬಿಂದು ಬೆಚ್ಚಿದಳು. "ನನ್ನ ಹೃದಯ ಜೋರಾಗಿ ಬಡಿಯುತ್ತಿದೆ!" "ಅದು ನಿನ್ನ [[ಅಡ್ರಿನಲ್ ಮೆಡುಲ್ಲಾ]]," ಎಂದು ಪ್ರೊ. BAIO ನಕ್ಕರು. "ಪ್ರತಿ ಮೂತ್ರಪಿಂಡದ ಮೇಲಿದ್ದು [[ಅಡ್ರಿನಲಿನ್]] ಮತ್ತು ನಾರ್‌ಅಡ್ರಿನಲಿನ್ ಸುರಿಸುತ್ತದೆ. ಕಣ್ಣುಪಾಪೆ ಹಿಗ್ಗುತ್ತದೆ, ರೋಮ ನಿಮಿರುತ್ತದೆ, ಬೆವರುತ್ತದೆ, ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆ ಹೆಚ್ಚುತ್ತದೆ. ಹೊರಗಿನ [[ಅಡ್ರಿನಲ್ ಕಾರ್ಟೆಕ್ಸ್]] ಪ್ರತಿದಿನ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಕಾರ್ಟಿಸೋಲ್ ಸಕ್ಕರೆ ನಿರ್ವಹಿಸಿ ಉರಿಯೂತ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ; ಆಲ್ಡೋಸ್ಟಿರೋನ್ ಉಪ್ಪು, ನೀರು, ರಕ್ತದೊತ್ತಡ ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ. ಎದೆಮೂಳೆಯ ಹಿಂದೆ [[ಥೈಮಸ್]] ಥೈಮೋಸಿನ್‌ಗಳಿಂದ T-ಕೋಶಗಳಿಗೆ ತರಬೇತಿ ನೀಡುತ್ತದೆ."','ಅಡ್ರಿನಲ್ ಮೆಡುಲ್ಲಾ: ಅಡ್ರಿನಲಿನ್, ನಾರ್‌ಅಡ್ರಿನಲಿನ್; ಕಾರ್ಟೆಕ್ಸ್: ಕಾರ್ಟಿಸೋಲ್, ಆಲ್ಡೋಸ್ಟಿರೋನ್; ಥೈಮಸ್: ಥೈಮೋಸಿನ್.'],
  ['ಸಕ್ಕರೆ ಕಾವಲುಗಾರರು','ಬಿಂದು ದೊಡ್ಡ ಲಾಡು ತಿಂದಳು. "ಈ ಸಕ್ಕರೆಯೆಲ್ಲ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?" "ಮೇದೋಜೀರಕ ಗ್ರಂಥಿಯ [[ಲ್ಯಾಂಗರ್‌ಹಾನ್ಸ್ ದ್ವೀಪಗಳ]] ಕಾವಲುಗಾರರನ್ನು ನೋಡು," ಎಂದರು ಪ್ರೊ. BAIO. "β-ಕೋಶಗಳು [[ಇನ್ಸುಲಿನ್]] ಕಳುಹಿಸುತ್ತವೆ; ಯಕೃತ್ ಮತ್ತು ಕೊಬ್ಬಿನ ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಂಡು ಗ್ಲೈಕೋಜನ್ ಆಗಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ; ರಕ್ತದ ಸಕ್ಕರೆ ಇಳಿಯುತ್ತದೆ. ಹಸಿವಾದಾಗ α-ಕೋಶಗಳು [[ಗ್ಲುಕಗಾನ್]] ಕಳುಹಿಸುತ್ತವೆ; ಗ್ಲೈಕೋಜನ್ ಮತ್ತೆ ಗ್ಲೂಕೋಸ್ ಆಗಿ ಸಕ್ಕರೆ ಏರುತ್ತದೆ. ಹೆಚ್ಚು ಸಕ್ಕರೆ ದೀರ್ಘಕಾಲ ಉಳಿದರೆ ಅದು [[ಡಯಾಬಿಟಿಸ್ ಮೆಲ್ಲಿಟಸ್]]."','β-ಕೋಶ: ಇನ್ಸುಲಿನ್ (ಸಕ್ಕರೆ ಇಳಿಕೆ); α-ಕೋಶ: ಗ್ಲುಕಗಾನ್ (ಸಕ್ಕರೆ ಏರಿಕೆ).'],
  ['ಬೆಳೆಯುವ ವಯಸ್ಸು','"ಅಣ್ಣನ ಧ್ವನಿ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಗಡುಸಾಗಿದ್ದು ಏಕೆ?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "ಟೆಸ್ಟೋಸ್ಟಿರೋನ್," ಎಂದರು ಪ್ರೊ. BAIO. "ವೃಷಣದ [[ಲೇಡಿಗ್ ಕೋಶಗಳು]] ಆಂಡ್ರೋಜನ್‌ಗಳನ್ನು ಮಾಡುತ್ತವೆ. ಅವು ಸ್ನಾಯು, ಮುಖದ ಕೂದಲು ಬೆಳೆಸುತ್ತವೆ, ಧ್ವನಿ ಗಡುಸು ಮಾಡುತ್ತವೆ, ವೀರ್ಯಾಣು ಉತ್ಪಾದನೆಗೆ ನೆರವಾಗುತ್ತವೆ. ಹುಡುಗಿಯರಲ್ಲಿ ಅಂಡಾಶಯ ಬೆಳೆಯುವ ಕೋಶಕಗಳಿಂದ [[ಈಸ್ಟ್ರೋಜನ್]] ಮಾಡುತ್ತದೆ. ಅಂಡೋತ್ಸರ್ಗದ ನಂತರ [[ಕಾರ್ಪಸ್ ಲ್ಯೂಟಿಯಂ]] ಪ್ರೊಜೆಸ್ಟಿರೋನ್ ಮಾಡುತ್ತದೆ; ಇದು ಗರ್ಭಧಾರಣೆಗೆ ಬೆಂಬಲ."','ಲೇಡಿಗ್ ಕೋಶ: ಟೆಸ್ಟೋಸ್ಟಿರೋನ್; ಅಂಡಾಶಯ: ಈಸ್ಟ್ರೋಜನ್; ಕಾರ್ಪಸ್ ಲ್ಯೂಟಿಯಂ: ಪ್ರೊಜೆಸ್ಟಿರೋನ್.'],
  ['ಅನಿರೀಕ್ಷಿತ ಕಳುಹಿಸುವವರು','"ಹಾರ್ಮೋನುಗಳನ್ನು ಗ್ರಂಥಿಗಳು ಮಾತ್ರ ಮಾಡುತ್ತವೆಯೇ?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "ಇಲ್ಲ! ಹೃದಯವೂ ಪತ್ರ ಬರೆಯುತ್ತದೆ," ಎಂದರು ಪ್ರೊ. BAIO. "ರಕ್ತದೊತ್ತಡ ಏರಿದಾಗ ಹೃತ್ಕರ್ಣದ ಗೋಡೆ [[ANF]] ಕಳುಹಿಸಿ ರಕ್ತನಾಳಗಳನ್ನು ಹಿಗ್ಗಿಸಿ ಒತ್ತಡ ಇಳಿಸುತ್ತದೆ. ಮೂತ್ರಪಿಂಡ ಹೆಚ್ಚು ಕೆಂಪು ರಕ್ತಕಣಗಳಿಗಾಗಿ [[ಎರಿಥ್ರೋಪೊಯೆಟಿನ್]] ಕಳುಹಿಸುತ್ತದೆ. ಜಠರಕರುಳು ಆಮ್ಲಕ್ಕೆ ಗ್ಯಾಸ್ಟ್ರಿನ್, ಬೈಕಾರ್ಬೊನೇಟ್‌ಗೆ ಸೆಕ್ರೆಟಿನ್, ಪಿತ್ತರಸ ಮತ್ತು ಕಿಣ್ವಗಳಿಗೆ CCK, ಜಠರ ನಿಧಾನಿಸಲು GIP ಕಳುಹಿಸುತ್ತದೆ."','ಹೃದಯ: ANF; ಮೂತ್ರಪಿಂಡ: ಎರಿಥ್ರೋಪೊಯೆಟಿನ್; GI: ಗ್ಯಾಸ್ಟ್ರಿನ್, ಸೆಕ್ರೆಟಿನ್, CCK, GIP.'],
  ['ಪತ್ರ ಓದುವುದು','"ಕೋಶ ಹಾರ್ಮೋನಿನ ಪತ್ರವನ್ನು ಹೇಗೆ ಓದುತ್ತದೆ?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "[[ಗ್ರಾಹಕ]] ಎಂಬ ಬೀಗದಿಂದ," ಎಂದರು ಪ್ರೊ. BAIO. "ಪ್ರೋಟೀನ್ ಹಾರ್ಮೋನುಗಳು ಒಳಗೆ ಹೋಗಲಾರವು; ಪೊರೆಯ ಮೇಲಿನ ಕರೆಗಂಟೆ ಒತ್ತುತ್ತವೆ, ಸೈಕ್ಲಿಕ್ AMP ನಂತಹ [[ಎರಡನೇ ಸಂದೇಶವಾಹಕ]] ಸುದ್ದಿಯನ್ನು ಒಳಗೆ ಒಯ್ಯುತ್ತದೆ. ಸ್ಟೀರಾಯ್ಡ್ ಮತ್ತು ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನುಗಳು ಪೊರೆ ದಾಟಿ ಒಳಗಿನ ಗ್ರಾಹಕವನ್ನು ಸೇರಿ [[ಜೀನೋಮ್]]ನಲ್ಲಿ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಅಥವಾ ಬಂದ್ ಮಾಡುತ್ತವೆ."','ಪೊರೆ ಗ್ರಾಹಕ: ಎರಡನೇ ಸಂದೇಶವಾಹಕ (cAMP, IP₃, Ca²⁺); ಸ್ಟೀರಾಯ್ಡ್/ಥೈರಾಯ್ಡ್: ಕೋಶದೊಳಗಿನ ಗ್ರಾಹಕ, ಜೀನೋಮ್.']],
 q:[['ಹಾರ್ಮೋನುಗಳು ತಯಾರಾಗುವುದು:',['ಹೆಚ್ಚು ಪ್ರಮಾಣದಲ್ಲಿ','ಅತ್ಯಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ','ರಾತ್ರಿ ಮಾತ್ರ','ಮೆದುಳಿನಲ್ಲಿ ಮಾತ್ರ']],['ಆಕ್ಸಿಟೋಸಿನ್ ಮತ್ತು ವ್ಯಾಸೋಪ್ರೆಸಿನ್ ತಯಾರಿಸುವುದು:',['ಪೀನಿಯಲ್ ಗ್ರಂಥಿ','ಹೈಪೋಥಲಾಮಸ್','ಥೈರಾಯ್ಡ್','ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ']],['ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಹೆಚ್ಚಿಸುವ ಹಾರ್ಮೋನು:',['TCT','PTH','ಇನ್ಸುಲಿನ್','ಮೆಲಟೋನಿನ್']],['ಗ್ಲುಕಗಾನ್ ಸ್ರವಿಸುವುದು:',['β-ಕೋಶಗಳು','α-ಕೋಶಗಳು','ಲೇಡಿಗ್ ಕೋಶಗಳು','ಥೈಮಸ್']],['ANF ಸ್ರವಿಸುವುದು:',['ಮೂತ್ರಪಿಂಡ','ಹೃತ್ಕರ್ಣ ಗೋಡೆ','ಜಠರ','ಅಂಡಾಶಯ']]]};
""")
append('stories/books-pu1-hi.js', r"""
BOOKS_I18N.hi['pu1-ch19'] = { title:'गुप्त डाकघर', ch:'I PUC · अध्याय 19 · रासायनिक समन्वय तथा एकीकरण',
 p:[
  ['रक्त में चिट्ठियाँ','लंबी दौड़ के बाद बिंदु घर आई। "प्रो. BAIO, तंत्रिकाओं ने पल भर में पैरों को दौड़ने को कहा। पर दिन भर शरीर को संतुलित कौन रखता है?" प्रो. BAIO मुस्कुराए। "तंत्रिकाएँ तेज़ हैं, पर उनका संदेश देर तक नहीं टिकता और हर कोशिका तक नहीं पहुँचता। इसलिए शरीर रक्त से चिट्ठियाँ भी भेजता है। ये चिट्ठियाँ [[हार्मोन]] हैं: अपोषक रसायन जो अल्प मात्रा में बनते हैं और अंतराकोशिकीय संदेशवाहक का काम करते हैं। इन्हें भेजने वाली ग्रंथियों में नलिका नहीं होती, इसलिए ये [[अंतःस्रावी ग्रंथियाँ]] कहलाती हैं।"','हार्मोन: अपोषक रसायन, अंतराकोशिकीय संदेशवाहक, नलिकाविहीन ग्रंथियों द्वारा अल्प मात्रा में।'],
  ['मुख्य कार्यालय','प्रो. BAIO ने मस्तिष्क का मॉडल दिखाया। "मस्तिष्क के आधार पर [[हाइपोथैलेमस]] है। इसकी तंत्रिकास्रावी कोशिकाएँ [[GnRH]] जैसे मोचक हार्मोन और [[सोमैटोस्टैटिन]] जैसे निरोधी हार्मोन हाइपोफाइसियल निवाहिका तंत्र से [[पीयूष ग्रंथि]] तक भेजती हैं। पीयूष ग्रंथि सेला टर्सिका नामक हड्डी की कटोरी में रहती है। इसका अग्र भाग GH, प्रोलैक्टिन, TSH, ACTH, LH, FSH बनाता है; मध्य भाग MSH; और पश्च भाग हाइपोथैलेमस में बने ऑक्सीटोसिन और वैसोप्रेसिन को मुक्त करता है।"','हाइपोथैलेमस पीयूष ग्रंथि को नियंत्रित करता है; पार्स डिस्टेलिस: GH, PRL, TSH, ACTH, LH, FSH; पार्स इंटरमीडिया: MSH।'],
  ['तितली ग्रंथि','"गले में यह तितली जैसी आकृति क्या है?" बिंदु ने पूछा। "[[थायरॉइड]]," प्रो. BAIO बोले। "इस्थमस से जुड़े दो पालि। आयोडीन से यह T₄ और T₃ बनाती है, जो आधारी उपापचय दर तय करते हैं। आयोडीन की कमी से गला फूलना [[गलगंड]] है। इसके पीछे चार छोटी [[पैराथायरॉइड]] ग्रंथियाँ छिपी हैं। उनका PTH रक्त में कैल्शियम बढ़ाता है, जबकि थायरॉइड का TCT उसे घटाता है। और मस्तिष्क में [[पीनियल ग्रंथि]] मेलाटोनिन बनाती है, जो शरीर की 24 घंटे की घड़ी है।"','थायरॉइड: T₄, T₃, TCT; PTH रक्त Ca²⁺ बढ़ाता है; पीनियल: मेलाटोनिन।'],
  ['लड़ो या भागो','अचानक एक कुत्ता ज़ोर से भौंका और बिंदु उछल पड़ी। "मेरा दिल धड़क रहा है!" "यह तुम्हारा [[अधिवृक्क मेड्यूला]] है," प्रो. BAIO हँसे। "यह हर वृक्क के ऊपर बैठा है और [[एड्रिनलिन]] तथा नॉरएड्रिनलिन छोड़ता है। पुतलियाँ फैलती हैं, रोंगटे खड़े होते हैं, पसीना आता है और रक्त में शर्करा बढ़ती है। बाहरी [[अधिवृक्क कॉर्टेक्स]] रोज़ काम करता है: कॉर्टिसोल शर्करा संभालता और सूजन घटाता है, एल्डोस्टेरॉन नमक, पानी और रक्तचाप स्थिर रखता है। उरोस्थि के पीछे [[थाइमस]] थाइमोसिन से T-कोशिकाओं को प्रशिक्षित करता है।"','अधिवृक्क मेड्यूला: एड्रिनलिन, नॉरएड्रिनलिन; कॉर्टेक्स: कॉर्टिसोल, एल्डोस्टेरॉन; थाइमस: थाइमोसिन।'],
  ['शर्करा के पहरेदार','बिंदु ने बड़ा लड्डू खाया। "यह सारी शर्करा कहाँ जाती है?" "अग्न्याशय की [[लैंगरहैंस की द्वीपिकाओं]] के पहरेदारों से मिलो," प्रो. BAIO बोले। "β-कोशिकाएँ [[इंसुलिन]] भेजती हैं, जिससे यकृत और वसा कोशिकाएँ ग्लूकोज़ लेकर ग्लाइकोजन बनाती हैं और रक्त शर्करा घटती है। भूख लगने पर α-कोशिकाएँ [[ग्लूकागॉन]] भेजती हैं, जो ग्लाइकोजन को फिर ग्लूकोज़ बनाता है और शर्करा बढ़ती है। ऊँची शर्करा लंबे समय तक रहे तो वह [[डायबिटीज़ मेलिटस]] है।"','β-कोशिका: इंसुलिन (शर्करा घटाता); α-कोशिका: ग्लूकागॉन (शर्करा बढ़ाता)।'],
  ['बड़े होना','"भैया की आवाज़ अचानक भारी क्यों हो गई?" बिंदु ने पूछा। "टेस्टोस्टेरॉन," प्रो. BAIO बोले। "वृषण की [[लेडिग कोशिकाएँ]] एंड्रोजन बनाती हैं। ये पेशियाँ और चेहरे के बाल बढ़ाते हैं, आवाज़ भारी करते हैं और शुक्राणु बनने में मदद करते हैं। लड़कियों में अंडाशय वर्धमान पुटकों से [[एस्ट्रोजन]] बनाता है। अंडोत्सर्ग के बाद [[कॉर्पस ल्यूटियम]] प्रोजेस्टेरॉन बनाता है, जो गर्भावस्था को सहारा देता है।"','लेडिग कोशिका: टेस्टोस्टेरॉन; अंडाशय: एस्ट्रोजन; कॉर्पस ल्यूटियम: प्रोजेस्टेरॉन।'],
  ['अनोखे भेजने वाले','"क्या हार्मोन केवल ग्रंथियाँ बनाती हैं?" बिंदु ने पूछा। "नहीं! हृदय भी चिट्ठी लिखता है," प्रो. BAIO बोले। "रक्तचाप बढ़ने पर अलिंद की भित्ति [[ANF]] भेजती है, जो रक्त वाहिकाएँ फैलाकर दाब घटाता है। वृक्क अधिक लाल रक्त कणिकाओं के लिए [[एरिथ्रोपोइटिन]] भेजता है। आहार नाल अम्ल के लिए गैस्ट्रिन, बाइकार्बोनेट के लिए सेक्रेटिन, पित्त और एंज़ाइम के लिए CCK, और आमाशय धीमा करने के लिए GIP भेजती है।"','हृदय: ANF; वृक्क: एरिथ्रोपोइटिन; आहार नाल: गैस्ट्रिन, सेक्रेटिन, CCK, GIP।'],
  ['चिट्ठी पढ़ना','"कोशिका हार्मोन की चिट्ठी कैसे पढ़ती है?" बिंदु ने पूछा। "[[ग्राही]] नामक ताले से," प्रो. BAIO बोले। "प्रोटीन हार्मोन भीतर नहीं जा सकते, इसलिए वे झिल्ली की घंटी बजाते हैं और चक्रीय AMP जैसा [[द्वितीयक संदेशवाहक]] खबर भीतर ले जाता है। स्टेरॉयड और थायरॉइड हार्मोन झिल्ली पार करके भीतर के ग्राही से मिलते हैं और [[जीनोम]] में जीन चालू या बंद करते हैं।"','झिल्ली ग्राही: द्वितीयक संदेशवाहक (cAMP, IP₃, Ca²⁺); स्टेरॉयड/थायरॉइड: अंतःकोशिकीय ग्राही, जीनोम।']],
 q:[['हार्मोन बनते हैं:',['अधिक मात्रा में','अल्प मात्रा में','केवल रात में','केवल मस्तिष्क में']],['ऑक्सीटोसिन और वैसोप्रेसिन बनाता है:',['पीनियल ग्रंथि','हाइपोथैलेमस','थायरॉइड','अग्न्याशय']],['रक्त कैल्शियम बढ़ाने वाला हार्मोन:',['TCT','PTH','इंसुलिन','मेलाटोनिन']],['ग्लूकागॉन स्रावित करती हैं:',['β-कोशिकाएँ','α-कोशिकाएँ','लेडिग कोशिकाएँ','थाइमस']],['ANF स्रावित करती है:',['वृक्क','हृदय की अलिंद भित्ति','आमाशय','अंडाशय']]]};
""")

# ---------------- Flash cards ----------------
append('flashcards/fc-pu1.js', r"""
FC['pu1-ch19'] = { title:'Chemical Coordination and Integration', ch:'I PUC · Ch 19 · Chemical Coordination and Integration', color:'#AD1457', page:'pu1-ch19.html', cards:[
 {t:'Hormones', p:[['Hormones','Non-nutrient chemical messengers'],['Amount','Produced in trace amounts'],['Endocrine glands','Ductless glands'],['Also produce hormones','GI tract, liver, kidney, heart']], f:{k:'emoji', e:'✉️ 🩸 🎯'}},
 {t:'Hypothalamus & Pituitary', p:[['Hypothalamus','Releasing and inhibiting hormones'],['Pars distalis','GH, PRL, TSH, ACTH, LH, FSH'],['Pars intermedia','MSH'],['Neurohypophysis','Releases oxytocin, vasopressin']], f:{k:'flow', s:['Hypothalamus','Portal system','Anterior pituitary','Target gland']}},
 {t:'Pineal, Thyroid & Parathyroid', p:[['Pineal','Melatonin: 24-hour rhythm'],['Thyroid','T₄, T₃: basal metabolic rate'],['TCT','Lowers blood calcium'],['PTH','Raises blood calcium']], f:{k:'table', h:['Disorder','Cause'], r:[['Goitre','Iodine deficiency'],['Cretinism','Hypothyroidism in pregnancy'],['Graves\' disease','Hyperthyroidism']]}},
 {t:'Thymus & Adrenal', p:[['Thymus','Thymosins: T-lymphocytes'],['Adrenal medulla','Adrenaline, noradrenaline'],['Cortisol','Glucocorticoid: carbohydrate metabolism'],['Aldosterone','Na⁺ and water reabsorption']], f:{k:'flow', s:['Zona glomerulosa','Zona fasciculata','Zona reticularis','Medulla']}},
 {t:'Pancreas', p:[['Islets of Langerhans','Endocrine pancreas'],['α-cells','Glucagon: hyperglycemic'],['β-cells','Insulin: hypoglycemic'],['Diabetes mellitus','Prolonged hyperglycemia']], f:{k:'table', h:['','Insulin','Glucagon'], r:[['Cells','β','α'],['Blood sugar','Lowers','Raises'],['Glycogen','Builds','Breaks']]}},
 {t:'Testis & Ovary', p:[['Leydig cells','Androgens (testosterone)'],['Androgens','Spermatogenesis, male characters'],['Estrogen','Female secondary sex characters'],['Corpus luteum','Progesterone: supports pregnancy']], f:{k:'emoji', e:'🧑 👩 🌱'}},
 {t:'Heart, Kidney & GI', p:[['ANF','Atrial wall; lowers BP'],['Erythropoietin','Kidney JG cells; RBC formation'],['Gastrin','HCl and pepsinogen'],['Secretin','Water and bicarbonate']], f:{k:'table', h:['Hormone','Action'], r:[['CCK','Pancreatic enzymes and bile'],['GIP','Inhibits gastric secretion and motility']]}},
 {t:'Hormone Action', p:[['Receptor','Binds the hormone in the target cell'],['Membrane receptor','Second messenger (cAMP, IP₃, Ca²⁺)'],['Intracellular receptor','Acts on the genome'],['Steroids','Cortisol, testosterone, estradiol, progesterone']], f:{k:'flow', s:['Hormone','Receptor','Hormone-receptor complex','Response']}}]};
""")
append('flashcards/fc-pu1-kn.js', r"""
FC_I18N.kn['pu1-ch19'] = { title:'ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣ', ch:'I PUC · ಅಧ್ಯಾಯ 19 · ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣ', cards:[
 {t:'ಹಾರ್ಮೋನುಗಳು', p:[['ಹಾರ್ಮೋನುಗಳು','ಪೋಷಕವಲ್ಲದ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳು'],['ಪ್ರಮಾಣ','ಅತ್ಯಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ'],['ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳು','ನಾಳರಹಿತ ಗ್ರಂಥಿಗಳು'],['ಇವೂ ಹಾರ್ಮೋನು ಮಾಡುತ್ತವೆ','ಜಠರಕರುಳು, ಯಕೃತ್, ಮೂತ್ರಪಿಂಡ, ಹೃದಯ']]},
 {t:'ಹೈಪೋಥಲಾಮಸ್ ಮತ್ತು ಪಿಟ್ಯುಟರಿ', p:[['ಹೈಪೋಥಲಾಮಸ್','ಬಿಡುಗಡೆ ಮತ್ತು ನಿರೋಧಕ ಹಾರ್ಮೋನುಗಳು'],['ಪಾರ್ಸ್ ಡಿಸ್ಟಾಲಿಸ್','GH, PRL, TSH, ACTH, LH, FSH'],['ಪಾರ್ಸ್ ಇಂಟರ್ಮೀಡಿಯಾ','MSH'],['ನ್ಯೂರೋಹೈಪೋಫಿಸಿಸ್','ಆಕ್ಸಿಟೋಸಿನ್, ವ್ಯಾಸೋಪ್ರೆಸಿನ್ ಬಿಡುಗಡೆ']]},
 {t:'ಪೀನಿಯಲ್, ಥೈರಾಯ್ಡ್, ಪ್ಯಾರಾಥೈರಾಯ್ಡ್', p:[['ಪೀನಿಯಲ್','ಮೆಲಟೋನಿನ್: 24 ಗಂಟೆಯ ಲಯ'],['ಥೈರಾಯ್ಡ್','T₄, T₃: ಮೂಲ ಚಯಾಪಚಯ ದರ'],['TCT','ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಇಳಿಕೆ'],['PTH','ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಏರಿಕೆ']]},
 {t:'ಥೈಮಸ್ ಮತ್ತು ಅಡ್ರಿನಲ್', p:[['ಥೈಮಸ್','ಥೈಮೋಸಿನ್: T-ಲಿಂಫೋಸೈಟ್'],['ಅಡ್ರಿನಲ್ ಮೆಡುಲ್ಲಾ','ಅಡ್ರಿನಲಿನ್, ನಾರ್‌ಅಡ್ರಿನಲಿನ್'],['ಕಾರ್ಟಿಸೋಲ್','ಗ್ಲೂಕೋಕಾರ್ಟಿಕಾಯ್ಡ್: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಚಯಾಪಚಯ'],['ಆಲ್ಡೋಸ್ಟಿರೋನ್','Na⁺ ಮತ್ತು ನೀರಿನ ಪುನರ್ಹೀರಿಕೆ']]},
 {t:'ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ', p:[['ಲ್ಯಾಂಗರ್‌ಹಾನ್ಸ್ ದ್ವೀಪಗಳು','ಅಂತಃಸ್ರಾವಕ ಭಾಗ'],['α-ಕೋಶಗಳು','ಗ್ಲುಕಗಾನ್: ಸಕ್ಕರೆ ಏರಿಕೆ'],['β-ಕೋಶಗಳು','ಇನ್ಸುಲಿನ್: ಸಕ್ಕರೆ ಇಳಿಕೆ'],['ಡಯಾಬಿಟಿಸ್ ಮೆಲ್ಲಿಟಸ್','ದೀರ್ಘ ಹೈಪರ್‌ಗ್ಲೈಸೀಮಿಯಾ']]},
 {t:'ವೃಷಣ ಮತ್ತು ಅಂಡಾಶಯ', p:[['ಲೇಡಿಗ್ ಕೋಶಗಳು','ಆಂಡ್ರೋಜನ್ (ಟೆಸ್ಟೋಸ್ಟಿರೋನ್)'],['ಆಂಡ್ರೋಜನ್','ವೀರ್ಯೋತ್ಪತ್ತಿ, ಪುರುಷ ಲಕ್ಷಣಗಳು'],['ಈಸ್ಟ್ರೋಜನ್','ಸ್ತ್ರೀ ದ್ವಿತೀಯಕ ಲಿಂಗ ಲಕ್ಷಣಗಳು'],['ಕಾರ್ಪಸ್ ಲ್ಯೂಟಿಯಂ','ಪ್ರೊಜೆಸ್ಟಿರೋನ್: ಗರ್ಭಧಾರಣೆಗೆ ಬೆಂಬಲ']]},
 {t:'ಹೃದಯ, ಮೂತ್ರಪಿಂಡ, GI', p:[['ANF','ಹೃತ್ಕರ್ಣ ಗೋಡೆ; ರಕ್ತದೊತ್ತಡ ಇಳಿಕೆ'],['ಎರಿಥ್ರೋಪೊಯೆಟಿನ್','ಮೂತ್ರಪಿಂಡದ JG ಕೋಶ; RBC ಉತ್ಪಾದನೆ'],['ಗ್ಯಾಸ್ಟ್ರಿನ್','HCl ಮತ್ತು ಪೆಪ್ಸಿನೋಜನ್'],['ಸೆಕ್ರೆಟಿನ್','ನೀರು ಮತ್ತು ಬೈಕಾರ್ಬೊನೇಟ್']]},
 {t:'ಹಾರ್ಮೋನು ಕ್ರಿಯೆ', p:[['ಗ್ರಾಹಕ','ಗುರಿ ಕೋಶದಲ್ಲಿ ಹಾರ್ಮೋನನ್ನು ಬಂಧಿಸುತ್ತದೆ'],['ಪೊರೆ ಗ್ರಾಹಕ','ಎರಡನೇ ಸಂದೇಶವಾಹಕ (cAMP, IP₃, Ca²⁺)'],['ಕೋಶದೊಳಗಿನ ಗ್ರಾಹಕ','ಜೀನೋಮ್ ಮೇಲೆ ಕ್ರಿಯೆ'],['ಸ್ಟೀರಾಯ್ಡ್‌ಗಳು','ಕಾರ್ಟಿಸೋಲ್, ಟೆಸ್ಟೋಸ್ಟಿರೋನ್, ಎಸ್ಟ್ರಾಡಿಯೋಲ್, ಪ್ರೊಜೆಸ್ಟಿರೋನ್']]}]};
""")
append('flashcards/fc-pu1-hi.js', r"""
FC_I18N.hi['pu1-ch19'] = { title:'रासायनिक समन्वय तथा एकीकरण', ch:'I PUC · अध्याय 19 · रासायनिक समन्वय तथा एकीकरण', cards:[
 {t:'हार्मोन', p:[['हार्मोन','अपोषक रासायनिक संदेशवाहक'],['मात्रा','अल्प मात्रा में'],['अंतःस्रावी ग्रंथियाँ','नलिकाविहीन ग्रंथियाँ'],['ये भी हार्मोन बनाते हैं','आहार नाल, यकृत, वृक्क, हृदय']]},
 {t:'हाइपोथैलेमस और पीयूष', p:[['हाइपोथैलेमस','मोचक और निरोधी हार्मोन'],['पार्स डिस्टेलिस','GH, PRL, TSH, ACTH, LH, FSH'],['पार्स इंटरमीडिया','MSH'],['न्यूरोहाइपोफाइसिस','ऑक्सीटोसिन, वैसोप्रेसिन मुक्त']]},
 {t:'पीनियल, थायरॉइड, पैराथायरॉइड', p:[['पीनियल','मेलाटोनिन: 24 घंटे की लय'],['थायरॉइड','T₄, T₃: आधारी उपापचय दर'],['TCT','रक्त कैल्शियम घटाता'],['PTH','रक्त कैल्शियम बढ़ाता']]},
 {t:'थाइमस और अधिवृक्क', p:[['थाइमस','थाइमोसिन: T-लसीकाणु'],['अधिवृक्क मेड्यूला','एड्रिनलिन, नॉरएड्रिनलिन'],['कॉर्टिसोल','ग्लूकोकॉर्टिकॉइड: कार्बोहाइड्रेट उपापचय'],['एल्डोस्टेरॉन','Na⁺ और जल का पुनःअवशोषण']]},
 {t:'अग्न्याशय', p:[['लैंगरहैंस की द्वीपिकाएँ','अंतःस्रावी भाग'],['α-कोशिकाएँ','ग्लूकागॉन: शर्करा बढ़ाता'],['β-कोशिकाएँ','इंसुलिन: शर्करा घटाता'],['डायबिटीज़ मेलिटस','लंबा हाइपरग्लाइसीमिया']]},
 {t:'वृषण और अंडाशय', p:[['लेडिग कोशिकाएँ','एंड्रोजन (टेस्टोस्टेरॉन)'],['एंड्रोजन','शुक्राणुजनन, पुरुष लक्षण'],['एस्ट्रोजन','स्त्री द्वितीयक लैंगिक लक्षण'],['कॉर्पस ल्यूटियम','प्रोजेस्टेरॉन: गर्भावस्था को सहारा']]},
 {t:'हृदय, वृक्क, आहार नाल', p:[['ANF','अलिंद भित्ति; रक्तचाप घटाता'],['एरिथ्रोपोइटिन','वृक्क की JG कोशिकाएँ; RBC निर्माण'],['गैस्ट्रिन','HCl और पेप्सिनोजन'],['सेक्रेटिन','जल और बाइकार्बोनेट']]},
 {t:'हार्मोन क्रिया', p:[['ग्राही','लक्ष्य कोशिका में हार्मोन को बाँधता'],['झिल्ली ग्राही','द्वितीयक संदेशवाहक (cAMP, IP₃, Ca²⁺)'],['अंतःकोशिकीय ग्राही','जीनोम पर क्रिया'],['स्टेरॉयड','कॉर्टिसोल, टेस्टोस्टेरॉन, एस्ट्राडायोल, प्रोजेस्टेरॉन']]}]};
""")

# ---------------- Activities ----------------
append('activities/acts-pu1.js', r"""
ACTS['pu1-ch19'] = { title:'Messengers in the Blood', ch:'I PUC · Ch 19 · Chemical Coordination and Integration', cover:'⚗️', color:'#AD1457', page:'pu1-ch19.html',
 hands:[
  {t:'Map the Endocrine Glands', icon:'🗺️', where:'home', time:'25 minutes',
   concept:'Endocrine glands are scattered all over the body, from the brain to the pelvis, yet they work as one system because their hormones travel in the blood.',
   need:['A large sheet of chart paper','A friend to trace your body outline (or draw one)','Coloured pens or sticky notes','Your NCERT textbook (Fig. 19.1)'],
   safety:'Use only washable pens and keep the drawing space clear so no one trips.',
   steps:['Lie on the chart paper and let your friend trace your outline, or draw a body outline.','Mark the brain and place the hypothalamus, pituitary and pineal gland.','In the neck, draw the butterfly-shaped thyroid and four dots behind it for the parathyroids.','Draw the thymus behind the breastbone and the adrenal glands on top of the kidneys.','Add the pancreas below the stomach and the ovary or testis.','Beside each gland write one hormone it makes, then compare with NCERT Fig. 19.1.'],
   cols:['Gland','Where it is','One hormone it makes'], rows:9,
   why:'Each gland releases its hormone straight into the blood, so a gland in the neck can control cells in the toes. The hypothalamus and pituitary at the top regulate many of the other glands.',
   qs:['Which gland sits in a bony cavity called the sella turcica?','Which glands lie on top of the kidneys?','Name two organs that are not endocrine glands but still make hormones.'],
   terms:['endocrine gland','hormone','pituitary','adrenal gland']},
  {t:'The Sugar See-saw Role Play', icon:'⚖️', where:'class', time:'30 minutes',
   concept:'Insulin and glucagon work in opposite directions to keep blood glucose in a narrow range.',
   need:['About 20 paper slips marked "glucose"','Two boxes labelled "Blood" and "Liver store"','Two name cards: "Insulin (β-cells)" and "Glucagon (α-cells)"','A whistle or bell'],
   safety:'Move calmly around the room; no running or pushing during the game.',
   steps:['Put 10 glucose slips in the Blood box and 10 in the Liver store.','The teacher calls "Meal!" and adds 6 glucose slips to the Blood box.','The student holding the Insulin card moves slips from Blood to Liver store until about 10 remain in Blood.','The teacher calls "Fasting!" and removes 6 slips from the Blood box.','The Glucagon student moves slips back from Liver store to Blood until about 10 are there again.','Record the number of slips in Blood after each step.'],
   cols:['Event','Glucose slips in Blood','Hormone that acted'], rows:5,
   why:'After a meal, insulin from β-cells makes liver cells take up glucose and store it as glycogen, so blood glucose falls. During fasting, glucagon from α-cells breaks glycogen into glucose, so blood glucose rises. Without enough insulin, glucose stays high: diabetes mellitus.',
   qs:['Which hormone moved glucose out of the blood?','What happens to blood glucose if insulin is missing?','Name the cells that make glucagon.'],
   terms:['insulin','glucagon','glycogen','diabetes mellitus']}],
 digital:{type:'sort', t:'Which Gland Makes It?', intro:'Tap a hormone, then tap the gland that makes it.',
  bins:['Pituitary','Thyroid','Adrenal','Pancreas','Gonads'],
  items:[['Growth hormone',0],['Prolactin',0],['TSH',0],['Thyroxine (T₄)',1],['Thyrocalcitonin',1],['Adrenaline',2],['Cortisol',2],['Aldosterone',2],['Insulin',3],['Glucagon',3],['Testosterone',4],['Progesterone',4]],
  learn:'The pituitary makes GH, prolactin and TSH; the thyroid makes T₄, T₃ and TCT; the adrenal makes adrenaline (medulla) and cortisol and aldosterone (cortex); the pancreas makes insulin and glucagon; the testis makes testosterone and the ovary makes estrogen and progesterone.',
  qs:['Which part of the adrenal makes adrenaline?','Which pancreatic cells make insulin?']}};
""")
append('activities/acts-pu1-kn.js', r"""
ACTS_I18N.kn['pu1-ch19'] = { title:'ರಕ್ತದಲ್ಲಿನ ಸಂದೇಶವಾಹಕರು', ch:'I PUC · ಅಧ್ಯಾಯ 19 · ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣ',
 hands:[
  {t:'ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳ ನಕ್ಷೆ', time:'25 ನಿಮಿಷ',
   concept:'ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳು ಮೆದುಳಿನಿಂದ ಶ್ರೋಣಿಯವರೆಗೆ ದೇಹದಲ್ಲಿ ಹರಡಿವೆ; ಆದರೂ ಹಾರ್ಮೋನುಗಳು ರಕ್ತದಲ್ಲಿ ಸಾಗುವುದರಿಂದ ಒಂದೇ ವ್ಯವಸ್ಥೆಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.',
   need:['ದೊಡ್ಡ ಚಾರ್ಟ್ ಕಾಗದ','ದೇಹದ ರೂಪರೇಖೆ ಬಿಡಿಸಲು ಗೆಳೆಯ (ಅಥವಾ ನೀವೇ ಬಿಡಿಸಿ)','ಬಣ್ಣದ ಪೆನ್ನುಗಳು ಅಥವಾ ಸ್ಟಿಕಿ ನೋಟ್ಸ್','NCERT ಪಠ್ಯಪುಸ್ತಕ (ಚಿತ್ರ 19.1)'],
   safety:'ತೊಳೆಯಬಹುದಾದ ಪೆನ್ನುಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ; ಯಾರೂ ಎಡವದಂತೆ ಜಾಗ ಸ್ವಚ್ಛವಿರಲಿ.',
   steps:['ಚಾರ್ಟ್ ಮೇಲೆ ಮಲಗಿ ಗೆಳೆಯನಿಂದ ರೂಪರೇಖೆ ಬಿಡಿಸಿ, ಅಥವಾ ದೇಹದ ರೂಪರೇಖೆ ಬಿಡಿಸಿ.','ಮೆದುಳಿನಲ್ಲಿ ಹೈಪೋಥಲಾಮಸ್, ಪಿಟ್ಯುಟರಿ, ಪೀನಿಯಲ್ ಗುರುತಿಸಿ.','ಕುತ್ತಿಗೆಯಲ್ಲಿ ಚಿಟ್ಟೆ ಆಕಾರದ ಥೈರಾಯ್ಡ್ ಮತ್ತು ಹಿಂದೆ ನಾಲ್ಕು ಪ್ಯಾರಾಥೈರಾಯ್ಡ್ ಚುಕ್ಕೆ ಬಿಡಿಸಿ.','ಎದೆಮೂಳೆಯ ಹಿಂದೆ ಥೈಮಸ್, ಮೂತ್ರಪಿಂಡಗಳ ಮೇಲೆ ಅಡ್ರಿನಲ್ ಬಿಡಿಸಿ.','ಜಠರದ ಕೆಳಗೆ ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಮತ್ತು ಅಂಡಾಶಯ ಅಥವಾ ವೃಷಣ ಸೇರಿಸಿ.','ಪ್ರತಿ ಗ್ರಂಥಿಯ ಪಕ್ಕ ಒಂದು ಹಾರ್ಮೋನು ಬರೆದು NCERT ಚಿತ್ರ 19.1 ರೊಂದಿಗೆ ಹೋಲಿಸಿ.'],
   cols:['ಗ್ರಂಥಿ','ಎಲ್ಲಿದೆ','ಮಾಡುವ ಒಂದು ಹಾರ್ಮೋನು'],
   why:'ಪ್ರತಿ ಗ್ರಂಥಿ ಹಾರ್ಮೋನನ್ನು ನೇರವಾಗಿ ರಕ್ತಕ್ಕೆ ಬಿಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಕುತ್ತಿಗೆಯ ಗ್ರಂಥಿ ಕಾಲ್ಬೆರಳ ಕೋಶಗಳನ್ನೂ ನಿಯಂತ್ರಿಸಬಲ್ಲದು. ಹೈಪೋಥಲಾಮಸ್ ಮತ್ತು ಪಿಟ್ಯುಟರಿ ಇತರ ಅನೇಕ ಗ್ರಂಥಿಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ.',
   qs:['ಸೆಲ್ಲಾ ಟರ್ಸಿಕಾ ಎಂಬ ಮೂಳೆಯ ಕುಳಿಯಲ್ಲಿರುವ ಗ್ರಂಥಿ ಯಾವುದು?','ಮೂತ್ರಪಿಂಡಗಳ ಮೇಲಿರುವ ಗ್ರಂಥಿಗಳು ಯಾವುವು?','ಅಂತಃಸ್ರಾವಕ ಗ್ರಂಥಿಗಳಲ್ಲದ ಆದರೂ ಹಾರ್ಮೋನು ಮಾಡುವ ಎರಡು ಅಂಗಗಳನ್ನು ಹೆಸರಿಸಿ.']},
  {t:'ಸಕ್ಕರೆ ತಕ್ಕಡಿ ಪಾತ್ರಾಭಿನಯ', time:'30 ನಿಮಿಷ',
   concept:'ಇನ್ಸುಲಿನ್ ಮತ್ತು ಗ್ಲುಕಗಾನ್ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡಿ ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ಅನ್ನು ಕಿರಿದಾದ ಮಿತಿಯಲ್ಲಿಡುತ್ತವೆ.',
   need:['"ಗ್ಲೂಕೋಸ್" ಎಂದು ಬರೆದ ಸುಮಾರು 20 ಕಾಗದದ ಚೀಟಿಗಳು','"ರಕ್ತ" ಮತ್ತು "ಯಕೃತ್ ಸಂಗ್ರಹ" ಎಂಬ ಎರಡು ಡಬ್ಬಗಳು','"ಇನ್ಸುಲಿನ್ (β-ಕೋಶ)" ಮತ್ತು "ಗ್ಲುಕಗಾನ್ (α-ಕೋಶ)" ಹೆಸರಿನ ಕಾರ್ಡ್‌ಗಳು','ಸೀಟಿ ಅಥವಾ ಗಂಟೆ'],
   safety:'ಕೊಠಡಿಯಲ್ಲಿ ಶಾಂತವಾಗಿ ಚಲಿಸಿ; ಆಟದಲ್ಲಿ ಓಡುವುದು, ತಳ್ಳುವುದು ಬೇಡ.',
   steps:['ರಕ್ತ ಡಬ್ಬದಲ್ಲಿ 10, ಯಕೃತ್ ಸಂಗ್ರಹದಲ್ಲಿ 10 ಚೀಟಿ ಇಡಿ.','ಶಿಕ್ಷಕರು "ಊಟ!" ಎಂದು 6 ಚೀಟಿ ರಕ್ತ ಡಬ್ಬಕ್ಕೆ ಸೇರಿಸುತ್ತಾರೆ.','ಇನ್ಸುಲಿನ್ ವಿದ್ಯಾರ್ಥಿ ರಕ್ತದಲ್ಲಿ ಸುಮಾರು 10 ಉಳಿಯುವವರೆಗೆ ಚೀಟಿಗಳನ್ನು ಯಕೃತ್ ಸಂಗ್ರಹಕ್ಕೆ ಸರಿಸುತ್ತಾನೆ.','ಶಿಕ್ಷಕರು "ಉಪವಾಸ!" ಎಂದು ರಕ್ತ ಡಬ್ಬದಿಂದ 6 ಚೀಟಿ ತೆಗೆಯುತ್ತಾರೆ.','ಗ್ಲುಕಗಾನ್ ವಿದ್ಯಾರ್ಥಿ ಮತ್ತೆ ಸುಮಾರು 10 ಆಗುವವರೆಗೆ ಯಕೃತ್ ಸಂಗ್ರಹದಿಂದ ರಕ್ತಕ್ಕೆ ಸರಿಸುತ್ತಾನೆ.','ಪ್ರತಿ ಹಂತದ ನಂತರ ರಕ್ತದಲ್ಲಿನ ಚೀಟಿಗಳ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.'],
   cols:['ಘಟನೆ','ರಕ್ತದಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಚೀಟಿಗಳು','ಕೆಲಸ ಮಾಡಿದ ಹಾರ್ಮೋನು'],
   why:'ಊಟದ ನಂತರ β-ಕೋಶಗಳ ಇನ್ಸುಲಿನ್ ಯಕೃತ್ ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಂಡು ಗ್ಲೈಕೋಜನ್ ಆಗಿ ಸಂಗ್ರಹಿಸುವಂತೆ ಮಾಡುತ್ತದೆ. ಉಪವಾಸದಲ್ಲಿ α-ಕೋಶಗಳ ಗ್ಲುಕಗಾನ್ ಗ್ಲೈಕೋಜನ್ ಅನ್ನು ಗ್ಲೂಕೋಸ್ ಆಗಿ ಒಡೆಯುತ್ತದೆ. ಇನ್ಸುಲಿನ್ ಕೊರತೆಯಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಹೆಚ್ಚೇ ಉಳಿಯುತ್ತದೆ: ಡಯಾಬಿಟಿಸ್ ಮೆಲ್ಲಿಟಸ್.',
   qs:['ಯಾವ ಹಾರ್ಮೋನು ಗ್ಲೂಕೋಸ್ ಅನ್ನು ರಕ್ತದಿಂದ ಹೊರಗೆ ಸರಿಸಿತು?','ಇನ್ಸುಲಿನ್ ಇಲ್ಲದಿದ್ದರೆ ರಕ್ತದ ಗ್ಲೂಕೋಸ್‌ಗೆ ಏನಾಗುತ್ತದೆ?','ಗ್ಲುಕಗಾನ್ ಮಾಡುವ ಕೋಶಗಳನ್ನು ಹೆಸರಿಸಿ.']}],
 digital:{t:'ಯಾವ ಗ್ರಂಥಿ ಮಾಡುತ್ತದೆ?', intro:'ಒಂದು ಹಾರ್ಮೋನನ್ನು ಒತ್ತಿ, ನಂತರ ಅದನ್ನು ಮಾಡುವ ಗ್ರಂಥಿಯನ್ನು ಒತ್ತಿ.',
  bins:['ಪಿಟ್ಯುಟರಿ','ಥೈರಾಯ್ಡ್','ಅಡ್ರಿನಲ್','ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ','ಜನನಗ್ರಂಥಿಗಳು'],
  items:['ಬೆಳವಣಿಗೆಯ ಹಾರ್ಮೋನು','ಪ್ರೊಲ್ಯಾಕ್ಟಿನ್','TSH','ಥೈರಾಕ್ಸಿನ್ (T₄)','ಥೈರೋಕ್ಯಾಲ್ಸಿಟೋನಿನ್','ಅಡ್ರಿನಲಿನ್','ಕಾರ್ಟಿಸೋಲ್','ಆಲ್ಡೋಸ್ಟಿರೋನ್','ಇನ್ಸುಲಿನ್','ಗ್ಲುಕಗಾನ್','ಟೆಸ್ಟೋಸ್ಟಿರೋನ್','ಪ್ರೊಜೆಸ್ಟಿರೋನ್'],
  learn:'ಪಿಟ್ಯುಟರಿ GH, ಪ್ರೊಲ್ಯಾಕ್ಟಿನ್, TSH ಮಾಡುತ್ತದೆ; ಥೈರಾಯ್ಡ್ T₄, T₃, TCT; ಅಡ್ರಿನಲ್ ಅಡ್ರಿನಲಿನ್ (ಮೆಡುಲ್ಲಾ), ಕಾರ್ಟಿಸೋಲ್ ಮತ್ತು ಆಲ್ಡೋಸ್ಟಿರೋನ್ (ಕಾರ್ಟೆಕ್ಸ್); ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಇನ್ಸುಲಿನ್, ಗ್ಲುಕಗಾನ್; ವೃಷಣ ಟೆಸ್ಟೋಸ್ಟಿರೋನ್, ಅಂಡಾಶಯ ಈಸ್ಟ್ರೋಜನ್ ಮತ್ತು ಪ್ರೊಜೆಸ್ಟಿರೋನ್.',
  qs:['ಅಡ್ರಿನಲ್‌ನ ಯಾವ ಭಾಗ ಅಡ್ರಿನಲಿನ್ ಮಾಡುತ್ತದೆ?','ಮೇದೋಜೀರಕ ಗ್ರಂಥಿಯ ಯಾವ ಕೋಶಗಳು ಇನ್ಸುಲಿನ್ ಮಾಡುತ್ತವೆ?']}};
""")
append('activities/acts-pu1-hi.js', r"""
ACTS_I18N.hi['pu1-ch19'] = { title:'रक्त के संदेशवाहक', ch:'I PUC · अध्याय 19 · रासायनिक समन्वय तथा एकीकरण',
 hands:[
  {t:'अंतःस्रावी ग्रंथियों का नक्शा', time:'25 मिनट',
   concept:'अंतःस्रावी ग्रंथियाँ मस्तिष्क से श्रोणि तक पूरे शरीर में फैली हैं, फिर भी हार्मोन रक्त में बहने के कारण वे एक तंत्र की तरह काम करती हैं।',
   need:['बड़ा चार्ट पेपर','शरीर की रूपरेखा बनाने के लिए एक मित्र (या स्वयं बनाओ)','रंगीन पेन या स्टिकी नोट','NCERT पाठ्यपुस्तक (चित्र 19.1)'],
   safety:'केवल धुलने वाले पेन इस्तेमाल करो और जगह साफ़ रखो ताकि कोई ठोकर न खाए।',
   steps:['चार्ट पर लेटो और मित्र से अपनी रूपरेखा बनवाओ, या शरीर की रूपरेखा बनाओ।','मस्तिष्क में हाइपोथैलेमस, पीयूष और पीनियल ग्रंथि दिखाओ।','गले में तितली जैसी थायरॉइड और उसके पीछे चार पैराथायरॉइड बिंदु बनाओ।','उरोस्थि के पीछे थाइमस और वृक्कों के ऊपर अधिवृक्क ग्रंथियाँ बनाओ।','आमाशय के नीचे अग्न्याशय और अंडाशय या वृषण जोड़ो।','हर ग्रंथि के पास उसका एक हार्मोन लिखो और NCERT चित्र 19.1 से मिलाओ।'],
   cols:['ग्रंथि','कहाँ है','एक हार्मोन जो बनाती है'],
   why:'हर ग्रंथि हार्मोन सीधे रक्त में छोड़ती है, इसलिए गले की ग्रंथि पैर की उँगलियों की कोशिकाओं को भी नियंत्रित कर सकती है। हाइपोथैलेमस और पीयूष ग्रंथि कई दूसरी ग्रंथियों को नियंत्रित करते हैं।',
   qs:['कौन-सी ग्रंथि सेला टर्सिका नामक हड्डी के गड्ढे में रहती है?','वृक्कों के ऊपर कौन-सी ग्रंथियाँ हैं?','दो ऐसे अंग बताओ जो अंतःस्रावी ग्रंथि नहीं पर हार्मोन बनाते हैं।']},
  {t:'शर्करा का झूला: अभिनय', time:'30 मिनट',
   concept:'इंसुलिन और ग्लूकागॉन विपरीत दिशा में काम करके रक्त ग्लूकोज़ को एक सीमित दायरे में रखते हैं।',
   need:['"ग्लूकोज़" लिखी लगभग 20 पर्चियाँ','"रक्त" और "यकृत भंडार" लिखे दो डिब्बे','"इंसुलिन (β-कोशिका)" और "ग्लूकागॉन (α-कोशिका)" नाम कार्ड','सीटी या घंटी'],
   safety:'कक्षा में शांति से चलो; खेल में दौड़ना या धक्का देना नहीं।',
   steps:['रक्त डिब्बे में 10 और यकृत भंडार में 10 पर्चियाँ रखो।','शिक्षक "भोजन!" बोलकर रक्त डिब्बे में 6 पर्चियाँ जोड़ते हैं।','इंसुलिन वाला छात्र रक्त में लगभग 10 बचने तक पर्चियाँ यकृत भंडार में डालता है।','शिक्षक "उपवास!" बोलकर रक्त डिब्बे से 6 पर्चियाँ निकालते हैं।','ग्लूकागॉन वाला छात्र फिर लगभग 10 होने तक यकृत भंडार से रक्त में पर्चियाँ डालता है।','हर चरण के बाद रक्त में पर्चियों की संख्या लिखो।'],
   cols:['घटना','रक्त में ग्लूकोज़ पर्चियाँ','काम करने वाला हार्मोन'],
   why:'भोजन के बाद β-कोशिकाओं का इंसुलिन यकृत कोशिकाओं से ग्लूकोज़ लेकर ग्लाइकोजन बनवाता है, जिससे रक्त ग्लूकोज़ घटता है। उपवास में α-कोशिकाओं का ग्लूकागॉन ग्लाइकोजन को ग्लूकोज़ में तोड़ता है। इंसुलिन की कमी में ग्लूकोज़ ऊँचा रहता है: डायबिटीज़ मेलिटस।',
   qs:['किस हार्मोन ने ग्लूकोज़ को रक्त से बाहर भेजा?','इंसुलिन न हो तो रक्त ग्लूकोज़ का क्या होगा?','ग्लूकागॉन बनाने वाली कोशिकाओं का नाम बताओ।']}],
 digital:{t:'कौन-सी ग्रंथि बनाती है?', intro:'एक हार्मोन पर टैप करो, फिर उसे बनाने वाली ग्रंथि पर टैप करो।',
  bins:['पीयूष','थायरॉइड','अधिवृक्क','अग्न्याशय','जनन ग्रंथियाँ'],
  items:['वृद्धि हार्मोन','प्रोलैक्टिन','TSH','थायरॉक्सिन (T₄)','थायरोकैल्सिटोनिन','एड्रिनलिन','कॉर्टिसोल','एल्डोस्टेरॉन','इंसुलिन','ग्लूकागॉन','टेस्टोस्टेरॉन','प्रोजेस्टेरॉन'],
  learn:'पीयूष GH, प्रोलैक्टिन, TSH बनाती है; थायरॉइड T₄, T₃, TCT; अधिवृक्क एड्रिनलिन (मेड्यूला) तथा कॉर्टिसोल और एल्डोस्टेरॉन (कॉर्टेक्स); अग्न्याशय इंसुलिन और ग्लूकागॉन; वृषण टेस्टोस्टेरॉन तथा अंडाशय एस्ट्रोजन और प्रोजेस्टेरॉन।',
  qs:['अधिवृक्क का कौन-सा भाग एड्रिनलिन बनाता है?','अग्न्याशय की कौन-सी कोशिकाएँ इंसुलिन बनाती हैं?']}};
""")

# ---------------- Game Zone ----------------
insert_before('games/riddles.js', " {id:'pu2-ch1'", r""" {id:'pu1-ch19', pu:1, ch:19, t:'Chemical Coordination and Integration', page:'pu1-ch19.html', r:[
  ['Pituitary',['I sit in the sella turcica.','My front part makes GH, prolactin and TSH.','My middle part makes MSH.'],['Pineal','Thymus','Thyroid']],
  ['Thyroid',['I have two lobes and an isthmus.','I need iodine.','I make T₄ and T₃.'],['Parathyroid','Adrenal','Pancreas']],
  ['Insulin',['I am made by β-cells.','I lower blood sugar.','Without enough of me you get diabetes mellitus.'],['Glucagon','Cortisol','Adrenaline']],
  ['Adrenaline',['I come from the adrenal medulla.','I widen your pupils and raise your heartbeat.','I am a fight or flight hormone.'],['Aldosterone','Melatonin','Thyroxine']],
  ['Melatonin',['I am made by the pineal gland.','I keep your 24-hour rhythm.','I help the sleep-wake cycle.'],['Oxytocin','Prolactin','Insulin']],
  ['Parathyroid hormone',['Four small glands make me.','I raise blood calcium.','I am a hypercalcaemic hormone.'],['Thyrocalcitonin','Glucagon','ANF']],
  ['Oxytocin',['The hypothalamus makes me.','The neurohypophysis releases me.','I contract the uterus at childbirth and eject milk.'],['Vasopressin','Prolactin','MSH']],
  ['Thymus',['I lie behind the sternum.','I make thymosins.','I shrink in old age.'],['Thyroid','Pineal','Adrenal']],
 ]},
""", marker="id:'pu1-ch19'")
insert_before('games/riddles-more.js', " 'pu2-ch1':[", r""" 'pu1-ch19':[
  ['Glucagon',['α-cells make me.','I break glycogen into glucose.','I am a hyperglycemic hormone.'],['Insulin','Secretin','Thymosin']],
  ['Aldosterone',['I am a mineralocorticoid.','I help the kidney reabsorb Na⁺ and water.','I help keep blood pressure.'],['Cortisol','Adrenaline','ANF']],
  ['ANF',['The atrial wall makes me.','I widen blood vessels.','I bring blood pressure down.'],['Erythropoietin','Aldosterone','Gastrin']],
  ['Erythropoietin',['The kidney\'s JG cells make me.','I stimulate erythropoiesis.','More red blood cells are formed because of me.'],['ANF','Renin','Secretin']],
  ['Secretin',['The GI tract makes me.','I act on the exocrine pancreas.','I bring out water and bicarbonate.'],['Gastrin','CCK','GIP']],
  ['Hypothalamus',['I am the base of the diencephalon.','My neurosecretory cells make GnRH and somatostatin.','I control the pituitary.'],['Thalamus','Pineal','Medulla']],
  ['Corpus luteum',['I form from a ruptured follicle.','I make mainly progesterone.','I support pregnancy.'],['Graafian follicle','Leydig cell','Thymus']],
  ['Cyclic AMP',['I am a second messenger.','I carry a protein hormone\'s message inside the cell.','IP₃ and Ca²⁺ do a job like mine.'],['Receptor','Steroid','Genome']],
 ],
""", marker="'pu1-ch19':[")
insert_before('games/words.js', " 'pu2-ch1':[", r""" 'pu1-ch19':[['HORMONE','Chemical messenger made in trace amounts'],['INSULIN','Lowers blood sugar'],['THYROID','Gland with an isthmus'],['PINEAL','Gland that makes melatonin'],['GOITRE','Swollen thyroid'],['CORTISOL','Main glucocorticoid'],['OXYTOCIN','Contracts the uterus at birth'],['THYMUS','Makes thymosins'],['GASTRIN','Starts HCl secretion'],['OVARY','Makes estrogen']],
""", marker="'pu1-ch19':[")
insert_before('games/words-more.js', " 'pu2-ch1':[", r""" 'pu1-ch19':[['GLUCAGON','Raises blood sugar'],['PITUITARY','Gland in the sella turcica'],['ADRENALINE','Fight or flight hormone'],['MELATONIN','Keeps the 24-hour rhythm'],['ALDOSTERONE','Na⁺ and water reabsorption'],['CRETINISM','Hypothyroidism in pregnancy'],['ACROMEGALY','Excess GH in adults'],['SECRETIN','Brings water and bicarbonate'],['RECEPTOR','Binds a hormone in its target'],['TESTOSTERONE','Main androgen']],
""", marker="'pu1-ch19':[")
insert_before('games/sequences.js', " {id:'embryo-sac'", r""" {id:'hypo-pit-axis', ch:'pu1-ch19', t:'Hypothalamus to target gland', s:['The hypothalamus releases a releasing hormone','It travels through the hypophyseal portal system','The anterior pituitary secretes its hormone','The pituitary hormone reaches the target gland in blood','The target gland secretes its own hormone']},
 {id:'membrane-receptor', ch:'pu1-ch19', t:'Action of a protein hormone', s:['The hormone reaches the target cell','It binds a membrane-bound receptor','A hormone-receptor complex forms','A second messenger such as cAMP is made','Cell metabolism changes']},
 {id:'steroid-action', ch:'pu1-ch19', t:'Action of a steroid hormone', s:['The steroid hormone crosses the cell membrane','It binds an intracellular receptor','The hormone-receptor complex enters the nucleus','It acts on the genome','Gene expression changes and proteins form']},
 {id:'cortex-layers', ch:'pu1-ch19', t:'Adrenal gland from outside to centre', s:['Zona glomerulosa','Zona fasciculata','Zona reticularis','Adrenal medulla']},
""", marker="ch:'pu1-ch19'")
insert_before('zone/content.js', " {t:'Robert Brown discovered", r""" {t:'The pituitary gland sits in a small bony cavity of the skull called the sella turcica.', c:'pu1-ch19'},
 {t:'The atrial wall of your heart makes a hormone, ANF, that lowers blood pressure.', c:'pu1-ch19'},
 {t:'The islets of Langerhans make up only 1 to 2 per cent of the pancreas, yet they control blood sugar.', c:'pu1-ch19'},
 {t:'Oxytocin and vasopressin are made in the hypothalamus and only released by the posterior pituitary.', c:'pu1-ch19'},
 {t:'The thymus shrinks in old age, so fewer thymosins are made and immunity becomes weaker.', c:'pu1-ch19'},
 {t:'Your kidneys make erythropoietin, the hormone that tells the body to make more red blood cells.', c:'pu1-ch19'},
""", marker="c:'pu1-ch19'")
s = open('zone/content.js', encoding='utf-8').read()
if "ch:'pu1-ch19'" not in s:
    i = s.index('ZONE.MEMES'); j = s.rindex('];', 0, i)
    add = r""",
 {a:'Insulin', o:['Insulin','Glucagon','Cortisol','Adrenaline'], c:['I am a peptide hormone','β-cells make me','I lower blood sugar','My shortage causes diabetes mellitus'], ch:'pu1-ch19', e:'🍬'},
 {a:'Thyroid', o:['Thyroid','Thymus','Pineal','Adrenal'], c:['I am in the neck','I have two lobes and an isthmus','I need iodine','I make T₄ and T₃'], ch:'pu1-ch19', e:'🦋'},
 {a:'Adrenaline', o:['Adrenaline','Aldosterone','Melatonin','Oxytocin'], c:['I am a catecholamine','The adrenal medulla makes me','I raise your heartbeat','I am a fight or flight hormone'], ch:'pu1-ch19', e:'⚡'},
 {a:'Pituitary', o:['Pituitary','Hypothalamus','Pineal','Thymus'], c:['I sit in the sella turcica','My front part makes GH and TSH','My middle part makes MSH','My back part releases oxytocin'], ch:'pu1-ch19', e:'🧠'}
"""
    k = s.rindex('}', 0, j) + 1
    s = s[:k] + add.rstrip('\n') + s[k:]
    open('zone/content.js', 'w', encoding='utf-8').write(s); print('clues added')
s = open('zone/fact-card.js', encoding='utf-8').read()
if 'pu1-ch19' not in s:
    old = "'pu1-ch18':'Neural Control and Coordination'"
    assert old in s
    s = s.replace(old, old + ",'pu1-ch19':'%s'" % T)
    open('zone/fact-card.js', 'w', encoding='utf-8').write(s); print('fact-card')

# Zone question bank: 60 questions from the Ch19 KCET and MCQ banks (the built page keeps the shuffled answer keys)
B = json.load(open('zone/bank-pu1.json', encoding='utf-8'))
if not any(c['id'] == 'pu1-ch19' for c in B['chapters']):
    page = open('pu1-ch19.html', encoding='utf-8').read()
    kc = json.loads(re.search(r'^const KCET_QUESTIONS = (.*);$', page, re.M).group(1))
    data = json.loads(re.search(r'^const DATA = (.*);$', page, re.M).group(1))
    qs = [{'c': 'pu1-ch19', 'q': x['q'].replace('\n', ' '), 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']} for x in kc if x['format'] not in ('matching', 'diagram')]
    need = 60 - len(qs)
    for t in [x['id'] for x in data['topics']]:
        for x in [m for m in data['mcq'] if m['topic'] == t][14:14 + max(1, need // 8 + 1)]:
            if len(qs) < 60: qs.append({'c': 'pu1-ch19', 'q': x['q'], 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']})
    qs = qs[:60]
    B['chapters'].append({'id': 'pu1-ch19', 'pu': 1, 'ch': 19, 'title': T, 'page': 'pu1-ch19.html', 'n': len(qs)})
    B['q'].extend(qs)
    json.dump(B, open('zone/bank-pu1.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('zone bank +', len(qs))

# cache-bust the host pages so phones fetch the new chapter
for f in ['activities.html', 'flashcards.html', 'games.html', 'games/sequence.html', 'games/who-am-i.html', 'games/words.html', 'stories.html', 'zone.html']:
    s = open(f, encoding='utf-8').read()
    t = re.sub(r'((?:activities/acts-pu1|flashcards/fc-pu1|riddles|riddles-more|sequences|words|words-more|stories/books-pu1|zone/content|zone/fact-card)\.js)\?v=c\d+', r'\1?v=c19', s)
    if t != s: open(f, 'w', encoding='utf-8').write(t); print('version', f)
