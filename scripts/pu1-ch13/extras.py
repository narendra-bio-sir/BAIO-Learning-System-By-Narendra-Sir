#!/usr/bin/env python3
"""Adds PU-I Ch13 (Plant Growth and Development) to Storybooks, Flash Cards, Activities, the Game Zone and the BAIO Zone.
Idempotent: skips any file that already has a pu1-ch13 entry. Run from the repo root after building pu1-ch13.html:
python3 scripts/pu1-ch13/extras.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)

def append(path, text, marker="'pu1-ch13'"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    open(path, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n\n' + text.strip('\n') + '\n'); print('appended', path)

def insert_before(path, anchor, text, marker="pu1-ch13"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    i = s.index(anchor)
    open(path, 'w', encoding='utf-8').write(s[:i] + text + s[i:]); print('inserted', path)

# ---------------- Storybooks ----------------
append('stories/books-pu1.js', r"""
BOOKS['pu1-ch13'] = { title:'The Plant That Never Stops Growing', ch:'I PUC · Ch 13 · Plant Growth and Development', cover:'🌱', color:'#689F38', page:'pu1-ch13.html',
 pages:[
  {t:'A Seed Wakes Up', bg:'garden', e:'🌰💧🌱', x:'Bindu planted a bean seed and watered it. A week later a tiny shoot pushed out of the soil. "Is it growing, or just swelling?" she asked. "Swelling in water can be undone," said Prof. BAIO, "but [[growth]] is an irreversible, permanent increase in size. And unlike you, a plant never really stops: its [[meristems]] keep adding new cells all its life. That is the [[open form of growth]]."', r:'Growth is an irreversible, permanent increase in size; plant growth is indeterminate.'},
  {t:'Counting the New Cells', bg:'lab', e:'🌽🔬🍉', x:'Under the microscope, a maize root tip was packed with small, busy cells. "This one [[root apical meristem]] makes more than 17,500 new cells every hour," said Prof. BAIO. "In a watermelon, cells can grow up to 3,50,000 times in size. So we can measure growth as cell number, weight, length, area or volume, whichever suits the organ."', r:'Growth is measurable: cell number, fresh or dry weight, length, area, volume.'},
  {t:'Lines on a Root', bg:'lab', e:'🖊️📏🌱', x:'Bindu drew ink lines at equal gaps on a young root. Two days later the lines near the tip had spread far apart. "You have used the [[parallel line technique]]," smiled Prof. BAIO. "At the very tip is the [[meristematic]] zone; just behind it the [[elongation]] zone, where cells fill with vacuoles and stretch; further back the [[maturation]] zone, where cells reach their final size."', r:'Three phases: meristematic → elongation → maturation.'},
  {t:'One Divides, or Both?', bg:'field', e:'📈➗🌿', x:'Prof. BAIO drew two graphs. "If only one daughter cell keeps dividing, length rises in a straight line: [[arithmetic growth]], Lt = L0 + rt. If both divide, growth is slow, then explosive, then levels off: [[geometric growth]], W1 = W0 e^rt, the S-shaped [[sigmoid curve]]." "And r?" "The relative growth rate, the [[efficiency index]]."', r:'Arithmetic: linear curve; geometric: sigmoid curve (lag, log, stationary).'},
  {t:'Cells That Change Their Minds', bg:'cell', e:'🔄🪵🍃', x:'In a woody stem, Bindu found cells that had stopped dividing and then started again. "That is [[dedifferentiation]]," said Prof. BAIO, "like the interfascicular cambium and the cork cambium. The cells they make mature again: [[redifferentiation]]." Outside, a buttercup in a pond had narrow leaves under water and broad leaves above it. "[[Heterophylly]], a sign of the plant\'s [[plasticity]]."', r:'Differentiation → dedifferentiation → redifferentiation; development = growth + differentiation.'},
  {t:'The Shoot That Bent', bg:'sky', e:'🌾☀️🧪', x:'"Long ago Charles and Francis Darwin saw canary grass shoots bend towards light," said Prof. BAIO. "F.W. Went cut the tip of an oat coleoptile and found the chemical behind it: [[auxin]]. Today we use it to root stem cuttings, make pineapples flower and grow seedless tomatoes. A gardener who pinches the top of a tea bush is breaking [[apical dominance]], so the side buds grow."', r:'Auxin: rooting, apical dominance, parthenocarpy, 2,4-D weedicide.'},
  {t:'The Foolish Rice Seedlings', bg:'field', e:'🌾🍇🥥', x:'In a paddy field some rice seedlings were weirdly tall and weak. "Bakanae," said Prof. BAIO. "Kurosawa traced it to a fungus that makes [[gibberellins]]. GA makes grape stalks longer, sugarcane taller and cabbages bolt." Then he cracked open a coconut. "Its milk holds [[zeatin]], a natural [[cytokinin]]. Cytokinins make new shoots and keep leaves green longer."', r:'GA: elongation and bolting; cytokinin: cell division, delays senescence.'},
  {t:'The Banana Secret', bg:'city', e:'🍌🍊⛔', x:'Bindu kept a ripe orange near green bananas, and they ripened fast. "The orange gave off [[ethylene]], a gas," said Prof. BAIO. "It ripens fruits and raises their respiration, the [[respiratory climacteric]]." On a hot afternoon the leaves had closed their stomata. "That is [[abscisic acid]], the [[stress hormone]]. It closes stomata, keeps seeds dormant and works against GA."', r:'Ethylene: ripening, abscission; ABA: stomatal closure, dormancy, stress.'}],
 quiz:[['Growth in plants is open because of:',['Hormones','Meristems','Leaves','Roots only'],1],['A sigmoid growth curve is seen in:',['Arithmetic growth','Geometric growth','Swelling of seeds','Only fruits'],1],['Interfascicular cambium forms by:',['Differentiation','Dedifferentiation','Redifferentiation','Senescence'],1],['Bakanae disease of rice led to the discovery of:',['Auxin','Gibberellin','Ethylene','ABA'],1],['The PGR that closes stomata under stress is:',['Cytokinin','Auxin','Abscisic acid','Gibberellin'],2]]};
""")
append('stories/books-pu1-kn.js', r"""
BOOKS_I18N.kn['pu1-ch13'] = { title:'ಎಂದೂ ಬೆಳೆಯುವುದನ್ನು ನಿಲ್ಲಿಸದ ಸಸ್ಯ', ch:'I PUC · ಅಧ್ಯಾಯ 13 · ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಭಿವರ್ಧನೆ',
 p:[
  ['ಬೀಜ ಎಚ್ಚರಗೊಳ್ಳುತ್ತದೆ','ಬಿಂದು ಒಂದು ಹುರುಳಿ ಬೀಜ ನೆಟ್ಟು ನೀರು ಹಾಕಿದಳು. ಒಂದು ವಾರದ ನಂತರ ಮಣ್ಣಿನಿಂದ ಪುಟ್ಟ ಚಿಗುರು ಹೊರಬಂತು. "ಇದು ಬೆಳೆಯುತ್ತಿದೆಯೇ, ಅಥವಾ ಉಬ್ಬುತ್ತಿದೆಯೇ?" ಎಂದು ಕೇಳಿದಳು. "ನೀರಿನಲ್ಲಿ ಉಬ್ಬುವುದು ಹಿಂತಿರುಗಬಹುದು," ಎಂದರು ಪ್ರೊ. BAIO, "ಆದರೆ [[ಬೆಳವಣಿಗೆ]] ಗಾತ್ರದಲ್ಲಿ ಹಿಂತಿರುಗಲಾಗದ, ಶಾಶ್ವತ ಹೆಚ್ಚಳ. ನಿನ್ನಂತೆ ಅಲ್ಲ, ಸಸ್ಯ ಎಂದಿಗೂ ನಿಲ್ಲುವುದಿಲ್ಲ: ಅದರ [[ವರ್ಧನಾ ಅಂಗಾಂಶಗಳು]] ಜೀವನಪೂರ್ತಿ ಹೊಸ ಕೋಶಗಳನ್ನು ಸೇರಿಸುತ್ತವೆ. ಇದೇ [[ಮುಕ್ತ ಬೆಳವಣಿಗೆ]]."','ಬೆಳವಣಿಗೆ ಗಾತ್ರದಲ್ಲಿ ಹಿಂತಿರುಗಲಾಗದ ಶಾಶ್ವತ ಹೆಚ್ಚಳ; ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆ ಅನಿರ್ದಿಷ್ಟ.'],
  ['ಹೊಸ ಕೋಶಗಳ ಎಣಿಕೆ','ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಮೆಕ್ಕೆಜೋಳದ ಬೇರಿನ ತುದಿ ಸಣ್ಣ, ಚುರುಕಾದ ಕೋಶಗಳಿಂದ ತುಂಬಿತ್ತು. "ಈ ಒಂದು [[ಬೇರಿನ ಅಗ್ರ ವರ್ಧನಾ ಅಂಗಾಂಶ]] ಪ್ರತಿ ಗಂಟೆಗೆ 17,500 ಕ್ಕೂ ಹೆಚ್ಚು ಹೊಸ ಕೋಶಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ," ಎಂದರು ಪ್ರೊ. BAIO. "ಕಲ್ಲಂಗಡಿಯಲ್ಲಿ ಕೋಶಗಳು 3,50,000 ಪಟ್ಟು ದೊಡ್ಡದಾಗಬಹುದು. ಹಾಗಾಗಿ ಬೆಳವಣಿಗೆಯನ್ನು ಕೋಶಗಳ ಸಂಖ್ಯೆ, ತೂಕ, ಉದ್ದ, ವಿಸ್ತೀರ್ಣ ಅಥವಾ ಘನಫಲದಲ್ಲಿ ಅಳೆಯಬಹುದು."','ಬೆಳವಣಿಗೆಯನ್ನು ಅಳೆಯಬಹುದು: ಕೋಶಗಳ ಸಂಖ್ಯೆ, ತೂಕ, ಉದ್ದ, ವಿಸ್ತೀರ್ಣ, ಘನಫಲ.'],
  ['ಬೇರಿನ ಮೇಲಿನ ಗೆರೆಗಳು','ಬಿಂದು ಎಳೆಯ ಬೇರಿನ ಮೇಲೆ ಸಮಾನ ಅಂತರದಲ್ಲಿ ಶಾಯಿ ಗೆರೆಗಳನ್ನು ಎಳೆದಳು. ಎರಡು ದಿನದ ನಂತರ ತುದಿಯ ಹತ್ತಿರದ ಗೆರೆಗಳು ದೂರ ದೂರವಾಗಿದ್ದವು. "ನೀನು [[ಸಮಾಂತರ ರೇಖೆ ತಂತ್ರ]] ಬಳಸಿದೆ," ಎಂದು ನಕ್ಕರು ಪ್ರೊ. BAIO. "ತುದಿಯಲ್ಲಿ [[ವರ್ಧನಾ ವಲಯ]]; ಅದರ ಹಿಂದೆ [[ಉದ್ದಳಿಕೆ ವಲಯ]], ಇಲ್ಲಿ ಕೋಶಗಳು ರಸಧಾನಿ ತುಂಬಿ ಉದ್ದವಾಗುತ್ತವೆ; ಇನ್ನೂ ಹಿಂದೆ [[ಪಕ್ವತೆಯ ವಲಯ]], ಇಲ್ಲಿ ಕೋಶಗಳು ಅಂತಿಮ ಗಾತ್ರ ತಲುಪುತ್ತವೆ."','ಮೂರು ಹಂತಗಳು: ವರ್ಧನಾ → ಉದ್ದಳಿಕೆ → ಪಕ್ವತೆ.'],
  ['ಒಂದೇ ವಿಭಜನೆಯೋ, ಎರಡೂ?','ಪ್ರೊ. BAIO ಎರಡು ಗ್ರಾಫ್ ಬಿಡಿಸಿದರು. "ಒಂದೇ ಮರಿಕೋಶ ವಿಭಜನೆ ಮುಂದುವರಿಸಿದರೆ ಉದ್ದ ನೇರ ರೇಖೆಯಲ್ಲಿ ಏರುತ್ತದೆ: [[ಅಂಕಗಣಿತೀಯ ಬೆಳವಣಿಗೆ]], Lt = L0 + rt. ಎರಡೂ ವಿಭಜಿಸಿದರೆ ಮೊದಲು ನಿಧಾನ, ನಂತರ ವೇಗ, ಆಮೇಲೆ ಸ್ಥಿರ: [[ಜ್ಯಾಮಿತೀಯ ಬೆಳವಣಿಗೆ]], W1 = W0 e^rt, S-ಆಕಾರದ [[ಸಿಗ್ಮಾಯ್ಡ್ ವಕ್ರ]]." "ಮತ್ತು r?" "ಸಾಪೇಕ್ಷ ಬೆಳವಣಿಗೆ ದರ, ಅಂದರೆ [[ದಕ್ಷತೆಯ ಸೂಚ್ಯಂಕ]]."','ಅಂಕಗಣಿತೀಯ: ರೇಖೀಯ ವಕ್ರ; ಜ್ಯಾಮಿತೀಯ: ಸಿಗ್ಮಾಯ್ಡ್ ವಕ್ರ (ವಿಳಂಬ, ಘಾತೀಯ, ಸ್ಥಿರ).'],
  ['ಮನಸ್ಸು ಬದಲಿಸುವ ಕೋಶಗಳು','ಮರದ ಕಾಂಡದಲ್ಲಿ ವಿಭಜನೆ ನಿಲ್ಲಿಸಿ ಮತ್ತೆ ಆರಂಭಿಸಿದ ಕೋಶಗಳನ್ನು ಬಿಂದು ಕಂಡಳು. "ಇದೇ [[ಅವಿಭೇದನ]]," ಎಂದರು ಪ್ರೊ. BAIO, "ಅಂತರ್ಪುಂಜ ಕ್ಯಾಂಬಿಯಂ ಮತ್ತು ಕಾರ್ಕ್ ಕ್ಯಾಂಬಿಯಂನಂತೆ. ಅವು ಮಾಡಿದ ಕೋಶಗಳು ಮತ್ತೆ ಪಕ್ವವಾಗುತ್ತವೆ: [[ಪುನರ್ವಿಭೇದನ]]." ಹೊರಗೆ ಕೊಳದಲ್ಲಿನ ಬಟರ್‌ಕಪ್ ನೀರಿನೊಳಗೆ ಕಿರಿದಾದ, ಮೇಲೆ ಅಗಲವಾದ ಎಲೆಗಳನ್ನು ಹೊಂದಿತ್ತು. "[[ವಿಷಮಪರ್ಣತೆ]], ಸಸ್ಯದ [[ನಮ್ಯತೆ]]ಯ ಗುರುತು."','ವಿಭೇದನ → ಅವಿಭೇದನ → ಪುನರ್ವಿಭೇದನ; ಅಭಿವರ್ಧನೆ = ಬೆಳವಣಿಗೆ + ವಿಭೇದನ.'],
  ['ಬಾಗಿದ ಚಿಗುರು','"ಬಹಳ ಹಿಂದೆ ಚಾರ್ಲ್ಸ್ ಮತ್ತು ಫ್ರಾನ್ಸಿಸ್ ಡಾರ್ವಿನ್ ಕ್ಯಾನರಿ ಹುಲ್ಲಿನ ಚಿಗುರುಗಳು ಬೆಳಕಿನ ಕಡೆ ಬಾಗುವುದನ್ನು ಕಂಡರು," ಎಂದರು ಪ್ರೊ. BAIO. "F.W. ವೆಂಟ್ ಓಟ್ ಕೋಲಿಯಾಪ್ಟೈಲ್‌ನ ತುದಿಯಿಂದ ಅದರ ಹಿಂದಿನ ರಾಸಾಯನಿಕ ಕಂಡುಹಿಡಿದರು: [[ಆಕ್ಸಿನ್]]. ಇಂದು ಅದನ್ನು ಕಾಂಡದ ತುಂಡುಗಳಿಗೆ ಬೇರು ಬರಿಸಲು, ಅನಾನಸ್ ಹೂಬಿಡಲು, ಬೀಜರಹಿತ ಟೊಮೆಟೊ ಬೆಳೆಸಲು ಬಳಸುತ್ತೇವೆ. ಚಹಾ ಗಿಡದ ತುದಿ ಚಿವುಟುವ ತೋಟಗಾರ [[ಅಗ್ರ ಪ್ರಾಬಲ್ಯ]] ಮುರಿಯುತ್ತಾನೆ, ಆಗ ಪಾರ್ಶ್ವ ಮೊಗ್ಗುಗಳು ಬೆಳೆಯುತ್ತವೆ."','ಆಕ್ಸಿನ್: ಬೇರು ಬರಿಸುವಿಕೆ, ಅಗ್ರ ಪ್ರಾಬಲ್ಯ, ಅನಿಷೇಕ ಫಲ, 2,4-D ಕಳೆನಾಶಕ.'],
  ['ಮೂರ್ಖ ಭತ್ತದ ಸಸಿಗಳು','ಭತ್ತದ ಗದ್ದೆಯಲ್ಲಿ ಕೆಲವು ಸಸಿಗಳು ವಿಚಿತ್ರವಾಗಿ ಎತ್ತರ ಮತ್ತು ದುರ್ಬಲವಾಗಿದ್ದವು. "ಬಕಾನೆ," ಎಂದರು ಪ್ರೊ. BAIO. "ಕುರೋಸಾವಾ ಇದನ್ನು [[ಜಿಬ್ಬರೆಲಿನ್]] ತಯಾರಿಸುವ ಶಿಲೀಂಧ್ರಕ್ಕೆ ಜೋಡಿಸಿದರು. GA ದ್ರಾಕ್ಷಿ ತೊಟ್ಟುಗಳನ್ನು ಉದ್ದ, ಕಬ್ಬನ್ನು ಎತ್ತರ ಮಾಡುತ್ತದೆ, ಎಲೆಕೋಸು ಬೋಲ್ಟ್ ಆಗುತ್ತದೆ." ನಂತರ ಅವರು ತೆಂಗಿನಕಾಯಿ ಒಡೆದರು. "ಇದರ ನೀರಿನಲ್ಲಿ [[ಜಿಯಾಟಿನ್]], ನೈಸರ್ಗಿಕ [[ಸೈಟೋಕೈನಿನ್]] ಇದೆ. ಸೈಟೋಕೈನಿನ್ ಹೊಸ ಚಿಗುರು ತರುತ್ತದೆ, ಎಲೆಗಳನ್ನು ಹೆಚ್ಚು ಕಾಲ ಹಸಿರಾಗಿಡುತ್ತದೆ."','GA: ಉದ್ದಳಿಕೆ ಮತ್ತು ಬೋಲ್ಟಿಂಗ್; ಸೈಟೋಕೈನಿನ್: ಕೋಶ ವಿಭಜನೆ, ವೃದ್ಧಾಪ್ಯ ವಿಳಂಬ.'],
  ['ಬಾಳೆಹಣ್ಣಿನ ರಹಸ್ಯ','ಬಿಂದು ಹಸಿರು ಬಾಳೆಕಾಯಿಗಳ ಹತ್ತಿರ ಮಾಗಿದ ಕಿತ್ತಳೆ ಇಟ್ಟಳು, ಅವು ಬೇಗ ಮಾಗಿದವು. "ಕಿತ್ತಳೆ [[ಎಥಿಲೀನ್]] ಎಂಬ ಅನಿಲ ಬಿಟ್ಟಿತು," ಎಂದರು ಪ್ರೊ. BAIO. "ಅದು ಹಣ್ಣು ಮಾಗಿಸುತ್ತದೆ, ಅವುಗಳ ಉಸಿರಾಟ ಹೆಚ್ಚಿಸುತ್ತದೆ: [[ಶ್ವಸನ ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್]]." ಬಿಸಿ ಮಧ್ಯಾಹ್ನ ಎಲೆಗಳು ಪತ್ರರಂಧ್ರ ಮುಚ್ಚಿದ್ದವು. "ಇದು [[ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ]], [[ಒತ್ತಡದ ಹಾರ್ಮೋನ್]]. ಇದು ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ, ಬೀಜಗಳನ್ನು ಸುಪ್ತವಾಗಿಡುತ್ತದೆ, GA ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುತ್ತದೆ."','ಎಥಿಲೀನ್: ಮಾಗುವಿಕೆ, ಉದುರುವಿಕೆ; ABA: ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುವಿಕೆ, ಸುಪ್ತಾವಸ್ಥೆ, ಒತ್ತಡ.']],
 q:[['ಸಸ್ಯಗಳಲ್ಲಿ ಬೆಳವಣಿಗೆ ಮುಕ್ತವಾಗಿರಲು ಕಾರಣ:',['ಹಾರ್ಮೋನುಗಳು','ವರ್ಧನಾ ಅಂಗಾಂಶಗಳು','ಎಲೆಗಳು','ಬೇರುಗಳು ಮಾತ್ರ']],['ಸಿಗ್ಮಾಯ್ಡ್ ಬೆಳವಣಿಗೆ ವಕ್ರ ಕಾಣುವುದು:',['ಅಂಕಗಣಿತೀಯ ಬೆಳವಣಿಗೆ','ಜ್ಯಾಮಿತೀಯ ಬೆಳವಣಿಗೆ','ಬೀಜ ಉಬ್ಬುವಿಕೆ','ಹಣ್ಣುಗಳಲ್ಲಿ ಮಾತ್ರ']],['ಅಂತರ್ಪುಂಜ ಕ್ಯಾಂಬಿಯಂ ಉಂಟಾಗುವುದು:',['ವಿಭೇದನ','ಅವಿಭೇದನ','ಪುನರ್ವಿಭೇದನ','ವೃದ್ಧಾಪ್ಯ']],['ಭತ್ತದ ಬಕಾನೆ ರೋಗದಿಂದ ಕಂಡುಹಿಡಿದದ್ದು:',['ಆಕ್ಸಿನ್','ಜಿಬ್ಬರೆಲಿನ್','ಎಥಿಲೀನ್','ABA']],['ಒತ್ತಡದಲ್ಲಿ ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುವ PGR:',['ಸೈಟೋಕೈನಿನ್','ಆಕ್ಸಿನ್','ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ','ಜಿಬ್ಬರೆಲಿನ್']]]};
""")
append('stories/books-pu1-hi.js', r"""
BOOKS_I18N.hi['pu1-ch13'] = { title:'कभी न रुकने वाला पौधा', ch:'I PUC · अध्याय 13 · पादप वृद्धि एवं परिवर्धन',
 p:[
  ['बीज जाग उठा','बिंदु ने सेम का एक बीज बोया और पानी दिया। एक हफ़्ते बाद मिट्टी से नन्हा अंकुर निकला। "यह बढ़ रहा है या सिर्फ़ फूल रहा है?" उसने पूछा। "पानी में फूलना वापस हो सकता है," प्रो. BAIO बोले, "पर [[वृद्धि]] आकार में अपरिवर्तनीय, स्थायी बढ़ोतरी है। और तुम्हारी तरह पौधा कभी रुकता नहीं: उसके [[विभज्योतक]] जीवन भर नई कोशिकाएँ जोड़ते रहते हैं। यही [[खुली वृद्धि]] है।"','वृद्धि आकार में अपरिवर्तनीय, स्थायी बढ़ोतरी है; पौधों की वृद्धि अनिश्चित होती है।'],
  ['नई कोशिकाओं की गिनती','सूक्ष्मदर्शी में मक्के की जड़ का सिरा छोटी, व्यस्त कोशिकाओं से भरा था। "यह एक [[मूल शीर्षस्थ विभज्योतक]] हर घंटे 17,500 से अधिक नई कोशिकाएँ बनाता है," प्रो. BAIO ने कहा। "तरबूज़ में कोशिकाएँ 3,50,000 गुना तक बड़ी हो सकती हैं। इसलिए वृद्धि को कोशिका संख्या, भार, लंबाई, क्षेत्रफल या आयतन में मापते हैं।"','वृद्धि मापी जा सकती है: कोशिका संख्या, ताज़ा या शुष्क भार, लंबाई, क्षेत्रफल, आयतन।'],
  ['जड़ पर रेखाएँ','बिंदु ने एक नई जड़ पर बराबर दूरी पर स्याही की रेखाएँ खींचीं। दो दिन बाद सिरे के पास की रेखाएँ दूर-दूर हो गई थीं। "तुमने [[समांतर रेखा तकनीक]] अपनाई," प्रो. BAIO मुस्कुराए। "सिरे पर [[विभज्योतकी क्षेत्र]] है; उसके ठीक पीछे [[दीर्घीकरण क्षेत्र]], जहाँ कोशिकाएँ रिक्तिकाओं से भरकर लंबी होती हैं; और पीछे [[परिपक्वन क्षेत्र]], जहाँ कोशिकाएँ अपना अंतिम आकार पाती हैं।"','तीन प्रावस्थाएँ: विभज्योतकी → दीर्घीकरण → परिपक्वन।'],
  ['एक बँटे या दोनों?','प्रो. BAIO ने दो ग्राफ़ बनाए। "अगर केवल एक संतति कोशिका बँटती रहे तो लंबाई सीधी रेखा में बढ़ती है: [[अंकगणितीय वृद्धि]], Lt = L0 + rt। अगर दोनों बँटें तो पहले धीमी, फिर तेज़, फिर स्थिर: [[ज्यामितीय वृद्धि]], W1 = W0 e^rt, S-आकार का [[सिग्मॉइड वक्र]]।" "और r?" "सापेक्ष वृद्धि दर, यानी [[दक्षता सूचकांक]]।"','अंकगणितीय: रैखिक वक्र; ज्यामितीय: सिग्मॉइड वक्र (पश्चता, लॉग, स्थिर)।'],
  ['मन बदलने वाली कोशिकाएँ','लकड़ी वाले तने में बिंदु को ऐसी कोशिकाएँ मिलीं जो बँटना बंद करके फिर से बँटने लगी थीं। "यह [[निर्विभेदन]] है," प्रो. BAIO ने कहा, "जैसे अंतरापूलीय कैंबियम और कॉर्क कैंबियम। इनसे बनी कोशिकाएँ फिर परिपक्व होती हैं: [[पुनर्विभेदन]]।" बाहर तालाब में बटरकप की पत्तियाँ पानी के अंदर पतली और ऊपर चौड़ी थीं। "[[विषमपर्णता]], पौधे की [[सुघट्यता]] का चिह्न।"','विभेदन → निर्विभेदन → पुनर्विभेदन; परिवर्धन = वृद्धि + विभेदन।'],
  ['झुकता अंकुर','"बहुत पहले चार्ल्स और फ्रांसिस डार्विन ने कैनरी घास के अंकुरों को प्रकाश की ओर झुकते देखा," प्रो. BAIO ने बताया। "F.W. वेंट ने जई के प्रांकुरचोल के सिरे से इसके पीछे का रसायन खोजा: [[ऑक्सिन]]। आज इससे तने की कलमों में जड़ें निकालते हैं, अनानास में फूल लाते हैं और बीजरहित टमाटर उगाते हैं। चाय की झाड़ी का सिरा तोड़ने वाला माली [[शीर्ष प्रभाविता]] तोड़ता है, ताकि पार्श्व कलियाँ बढ़ें।"','ऑक्सिन: जड़ें निकालना, शीर्ष प्रभाविता, अनिषेकफलन, 2,4-D खरपतवारनाशी।'],
  ['मूर्ख धान के पौधे','धान के खेत में कुछ पौधे अजीब तरह से लंबे और कमज़ोर थे। "बकाने," प्रो. BAIO बोले। "कुरोसावा ने इसे [[जिबरेलिन]] बनाने वाले कवक से जोड़ा। GA अंगूर के डंठल लंबे करता है, गन्ने को ऊँचा करता है और पत्तागोभी में बोल्टिंग लाता है।" फिर उन्होंने नारियल तोड़ा। "इसके पानी में [[ज़ीएटिन]] है, एक प्राकृतिक [[साइटोकाइनिन]]। साइटोकाइनिन नए प्ररोह लाता है और पत्तियों को देर तक हरा रखता है।"','GA: दीर्घीकरण और बोल्टिंग; साइटोकाइनिन: कोशिका विभाजन, जीर्णता में देरी।'],
  ['केले का रहस्य','बिंदु ने कच्चे केलों के पास पका संतरा रखा, और वे जल्दी पक गए। "संतरे ने [[एथिलीन]] नाम की गैस छोड़ी," प्रो. BAIO ने कहा। "यह फल पकाती है और उनका श्वसन बढ़ाती है: [[श्वसन क्लाइमेक्टेरिक]]।" गर्म दोपहर में पत्तियों ने रंध्र बंद कर लिए थे। "यह [[ऐब्सिसिक अम्ल]] है, [[प्रतिबल हार्मोन]]। यह रंध्र बंद करता है, बीजों को प्रसुप्त रखता है और GA के विरुद्ध काम करता है।"','एथिलीन: पकना, विलगन; ABA: रंध्र बंद, प्रसुप्ति, प्रतिबल।']],
 q:[['पौधों में वृद्धि खुली होती है क्योंकि उनमें होते हैं:',['हार्मोन','विभज्योतक','पत्तियाँ','केवल जड़ें']],['सिग्मॉइड वृद्धि वक्र दिखता है:',['अंकगणितीय वृद्धि में','ज्यामितीय वृद्धि में','बीज के फूलने में','केवल फलों में']],['अंतरापूलीय कैंबियम बनता है:',['विभेदन से','निर्विभेदन से','पुनर्विभेदन से','जीर्णता से']],['धान के बकाने रोग से खोज हुई:',['ऑक्सिन की','जिबरेलिन की','एथिलीन की','ABA की']],['प्रतिबल में रंध्र बंद करने वाला PGR:',['साइटोकाइनिन','ऑक्सिन','ऐब्सिसिक अम्ल','जिबरेलिन']]]};
""")

# ---------------- Flash cards ----------------
append('flashcards/fc-pu1.js', r"""
FC['pu1-ch13'] = { title:'Plant Growth and Development', ch:'I PUC · Ch 13 · Plant Growth and Development', color:'#689F38', page:'pu1-ch13.html', cards:[
 {t:'Growth', p:[['Growth','Irreversible, permanent increase in size'],['Open form','Meristems add cells all life'],['Measured as','Cell number, weight, length, area, volume'],['Maize root tip','> 17,500 new cells per hour']], f:{k:'emoji', e:'🌰 🌱 🌳'}},
 {t:'Phases of Growth', p:[['Meristematic','Rich protoplasm, large nuclei, thin walls'],['Elongation','Vacuolation, cell enlargement'],['Maturation','Maximal size, wall thickening'],['Shown by','Parallel line technique']], f:{k:'flow', s:['Meristematic','Elongation','Maturation']}},
 {t:'Growth Rates', p:[['Arithmetic','Lt = L0 + rt · linear curve'],['Geometric','W1 = W0 e^rt · sigmoid curve'],['r','Relative growth rate = efficiency index'],['Sigmoid phases','Lag → log → stationary']], f:{k:'table', h:['','Arithmetic','Geometric'], r:[['Divides','One daughter','Both daughters'],['Curve','Linear','Sigmoid']]}},
 {t:'Differentiation & Development', p:[['Dedifferentiation','Mature cells divide again'],['Examples','Interfascicular and cork cambium'],['Redifferentiation','They lose division again and mature'],['Plasticity','Heterophylly: cotton, buttercup']], f:{k:'flow', s:['Meristem','Differentiation','Dedifferentiation','Redifferentiation']}},
 {t:'PGRs & Discovery', p:[['Promoters','Auxin, GA, cytokinin'],['Inhibitor','ABA (ethylene mostly)'],['Auxin','Darwins → Went (oat coleoptile)'],['GA · kinetin · ethylene','Kurosawa · Skoog & Miller · Cousins']], f:{k:'table', h:['PGR','Chemical nature'], r:[['IAA','Indole'],['Kinetin','Adenine'],['ABA','Carotenoid'],['GA₃','Terpene'],['Ethylene','Gas']]}},
 {t:'Auxins', p:[['Natural','IAA, IBA'],['Synthetic','NAA, 2,4-D'],['Uses','Rooting, pineapple flowering, parthenocarpy'],['Apical dominance','Decapitation → lateral buds grow']], f:{k:'emoji', e:'🌿 ✂️ 🍅'}},
 {t:'Gibberellins & Cytokinins', p:[['GAs','> 100, all acidic'],['GA uses','Grapes, apples, sugarcane, malting, bolting'],['Kinetin','From autoclaved herring sperm DNA'],['Zeatin','Natural; corn kernels, coconut milk']], f:{k:'table', h:['','GA','Cytokinin'], r:[['Main job','Elongation','Cell division'],['Senescence','Delays','Delays'],['Apical dominance','—','Overcomes']]}},
 {t:'Ethylene & ABA', p:[['Ethylene','Gas; ripening, climacteric, abscission'],['Ethephon','Ripens fruit, female flowers in cucumber'],['ABA','Stress hormone; closes stomata'],['ABA also','Seed dormancy; antagonist of GA']], f:{k:'emoji', e:'🍌 💨 ⛔'}}]};
""")
append('flashcards/fc-pu1-kn.js', r"""
FC_I18N.kn['pu1-ch13'] = { title:'ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಭಿವರ್ಧನೆ', ch:'I PUC · ಅಧ್ಯಾಯ 13 · ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಭಿವರ್ಧನೆ', cards:[
 {t:'ಬೆಳವಣಿಗೆ', p:[['ಬೆಳವಣಿಗೆ','ಗಾತ್ರದಲ್ಲಿ ಹಿಂತಿರುಗಲಾಗದ, ಶಾಶ್ವತ ಹೆಚ್ಚಳ'],['ಮುಕ್ತ ರೂಪ','ವರ್ಧನಾ ಅಂಗಾಂಶಗಳು ಜೀವನಪೂರ್ತಿ ಕೋಶ ಸೇರಿಸುತ್ತವೆ'],['ಅಳತೆ','ಕೋಶ ಸಂಖ್ಯೆ, ತೂಕ, ಉದ್ದ, ವಿಸ್ತೀರ್ಣ, ಘನಫಲ'],['ಮೆಕ್ಕೆಜೋಳದ ಬೇರು ತುದಿ','ಗಂಟೆಗೆ 17,500 ಕ್ಕೂ ಹೆಚ್ಚು ಕೋಶ']]},
 {t:'ಬೆಳವಣಿಗೆಯ ಹಂತಗಳು', p:[['ವರ್ಧನಾ','ಸಮೃದ್ಧ ಜೀವದ್ರವ್ಯ, ದೊಡ್ಡ ಕೋಶಕೇಂದ್ರ, ತೆಳು ಭಿತ್ತಿ'],['ಉದ್ದಳಿಕೆ','ರಸಧಾನೀಕರಣ, ಕೋಶ ಹಿಗ್ಗುವಿಕೆ'],['ಪಕ್ವತೆ','ಗರಿಷ್ಠ ಗಾತ್ರ, ಭಿತ್ತಿ ದಪ್ಪವಾಗುವಿಕೆ'],['ತೋರಿಸುವ ವಿಧಾನ','ಸಮಾಂತರ ರೇಖೆ ತಂತ್ರ']], f:{s:['ವರ್ಧನಾ','ಉದ್ದಳಿಕೆ','ಪಕ್ವತೆ']}},
 {t:'ಬೆಳವಣಿಗೆ ದರಗಳು', p:[['ಅಂಕಗಣಿತೀಯ','Lt = L0 + rt · ರೇಖೀಯ ವಕ್ರ'],['ಜ್ಯಾಮಿತೀಯ','W1 = W0 e^rt · ಸಿಗ್ಮಾಯ್ಡ್ ವಕ್ರ'],['r','ಸಾಪೇಕ್ಷ ಬೆಳವಣಿಗೆ ದರ = ದಕ್ಷತೆಯ ಸೂಚ್ಯಂಕ'],['ಸಿಗ್ಮಾಯ್ಡ್ ಹಂತಗಳು','ವಿಳಂಬ → ಘಾತೀಯ → ಸ್ಥಿರ']], f:{h:['','ಅಂಕಗಣಿತೀಯ','ಜ್ಯಾಮಿತೀಯ'], r:[['ವಿಭಜನೆ','ಒಂದು ಮರಿಕೋಶ','ಎರಡೂ ಮರಿಕೋಶ'],['ವಕ್ರ','ರೇಖೀಯ','ಸಿಗ್ಮಾಯ್ಡ್']]}},
 {t:'ವಿಭೇದನ ಮತ್ತು ಅಭಿವರ್ಧನೆ', p:[['ಅವಿಭೇದನ','ಪಕ್ವ ಕೋಶಗಳು ಮತ್ತೆ ವಿಭಜಿಸುತ್ತವೆ'],['ಉದಾಹರಣೆ','ಅಂತರ್ಪುಂಜ ಮತ್ತು ಕಾರ್ಕ್ ಕ್ಯಾಂಬಿಯಂ'],['ಪುನರ್ವಿಭೇದನ','ಮತ್ತೆ ವಿಭಜನಾ ಸಾಮರ್ಥ್ಯ ಕಳೆದು ಪಕ್ವ'],['ನಮ್ಯತೆ','ವಿಷಮಪರ್ಣತೆ: ಹತ್ತಿ, ಬಟರ್‌ಕಪ್']], f:{s:['ವರ್ಧನಾ ಅಂಗಾಂಶ','ವಿಭೇದನ','ಅವಿಭೇದನ','ಪುನರ್ವಿಭೇದನ']}},
 {t:'PGR ಗಳು ಮತ್ತು ಆವಿಷ್ಕಾರ', p:[['ಪ್ರವರ್ಧಕಗಳು','ಆಕ್ಸಿನ್, GA, ಸೈಟೋಕೈನಿನ್'],['ನಿರೋಧಕ','ABA (ಎಥಿಲೀನ್ ಹೆಚ್ಚಾಗಿ)'],['ಆಕ್ಸಿನ್','ಡಾರ್ವಿನ್ → ವೆಂಟ್ (ಓಟ್ ಕೋಲಿಯಾಪ್ಟೈಲ್)'],['GA · ಕೈನೆಟಿನ್ · ಎಥಿಲೀನ್','ಕುರೋಸಾವಾ · ಸ್ಕೂಗ್ ಮತ್ತು ಮಿಲ್ಲರ್ · ಕಸಿನ್ಸ್']], f:{h:['PGR','ರಾಸಾಯನಿಕ ಸ್ವರೂಪ'], r:[['IAA','ಇಂಡೋಲ್'],['ಕೈನೆಟಿನ್','ಅಡೆನಿನ್'],['ABA','ಕ್ಯಾರೊಟಿನಾಯ್ಡ್'],['GA₃','ಟರ್ಪೀನ್'],['ಎಥಿಲೀನ್','ಅನಿಲ']]}},
 {t:'ಆಕ್ಸಿನ್‌ಗಳು', p:[['ನೈಸರ್ಗಿಕ','IAA, IBA'],['ಕೃತಕ','NAA, 2,4-D'],['ಉಪಯೋಗ','ಬೇರು ಬರಿಸುವಿಕೆ, ಅನಾನಸ್ ಹೂಬಿಡುವಿಕೆ, ಅನಿಷೇಕ ಫಲ'],['ಅಗ್ರ ಪ್ರಾಬಲ್ಯ','ತುದಿ ಕತ್ತರಿಸಿದರೆ ಪಾರ್ಶ್ವ ಮೊಗ್ಗು ಬೆಳೆಯುತ್ತವೆ']]},
 {t:'ಜಿಬ್ಬರೆಲಿನ್ ಮತ್ತು ಸೈಟೋಕೈನಿನ್', p:[['GA ಗಳು','100 ಕ್ಕೂ ಹೆಚ್ಚು, ಎಲ್ಲವೂ ಆಮ್ಲೀಯ'],['GA ಉಪಯೋಗ','ದ್ರಾಕ್ಷಿ, ಸೇಬು, ಕಬ್ಬು, ಮಾಲ್ಟಿಂಗ್, ಬೋಲ್ಟಿಂಗ್'],['ಕೈನೆಟಿನ್','ಆಟೋಕ್ಲೇವ್ ಮಾಡಿದ ಹೆರಿಂಗ್ ವೀರ್ಯ DNA'],['ಜಿಯಾಟಿನ್','ನೈಸರ್ಗಿಕ; ಜೋಳ, ತೆಂಗಿನ ನೀರು']], f:{h:['','GA','ಸೈಟೋಕೈನಿನ್'], r:[['ಮುಖ್ಯ ಕೆಲಸ','ಉದ್ದಳಿಕೆ','ಕೋಶ ವಿಭಜನೆ'],['ವೃದ್ಧಾಪ್ಯ','ವಿಳಂಬ','ವಿಳಂಬ'],['ಅಗ್ರ ಪ್ರಾಬಲ್ಯ','—','ನಿವಾರಣೆ']]}},
 {t:'ಎಥಿಲೀನ್ ಮತ್ತು ABA', p:[['ಎಥಿಲೀನ್','ಅನಿಲ; ಮಾಗುವಿಕೆ, ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್, ಉದುರುವಿಕೆ'],['ಎಥೆಫಾನ್','ಹಣ್ಣು ಮಾಗಿಸುತ್ತದೆ, ಸೌತೆಯಲ್ಲಿ ಹೆಣ್ಣು ಹೂಗಳು'],['ABA','ಒತ್ತಡದ ಹಾರ್ಮೋನ್; ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತದೆ'],['ABA ಮತ್ತೂ','ಬೀಜ ಸುಪ್ತಾವಸ್ಥೆ; GA ವಿರೋಧಿ']]}]};
""")
append('flashcards/fc-pu1-hi.js', r"""
FC_I18N.hi['pu1-ch13'] = { title:'पादप वृद्धि एवं परिवर्धन', ch:'I PUC · अध्याय 13 · पादप वृद्धि एवं परिवर्धन', cards:[
 {t:'वृद्धि', p:[['वृद्धि','आकार में अपरिवर्तनीय, स्थायी बढ़ोतरी'],['खुला रूप','विभज्योतक जीवन भर कोशिकाएँ जोड़ते हैं'],['माप','कोशिका संख्या, भार, लंबाई, क्षेत्रफल, आयतन'],['मक्के की जड़ का सिरा','हर घंटे 17,500 से अधिक कोशिकाएँ']]},
 {t:'वृद्धि की प्रावस्थाएँ', p:[['विभज्योतकी','प्रचुर जीवद्रव्य, बड़ा केंद्रक, पतली भित्ति'],['दीर्घीकरण','रिक्तिकायन, कोशिका का बढ़ना'],['परिपक्वन','अधिकतम आकार, भित्ति का मोटा होना'],['दिखाने की विधि','समांतर रेखा तकनीक']], f:{s:['विभज्योतकी','दीर्घीकरण','परिपक्वन']}},
 {t:'वृद्धि दर', p:[['अंकगणितीय','Lt = L0 + rt · रैखिक वक्र'],['ज्यामितीय','W1 = W0 e^rt · सिग्मॉइड वक्र'],['r','सापेक्ष वृद्धि दर = दक्षता सूचकांक'],['सिग्मॉइड प्रावस्थाएँ','पश्चता → लॉग → स्थिर']], f:{h:['','अंकगणितीय','ज्यामितीय'], r:[['विभाजन','एक संतति कोशिका','दोनों संतति कोशिकाएँ'],['वक्र','रैखिक','सिग्मॉइड']]}},
 {t:'विभेदन और परिवर्धन', p:[['निर्विभेदन','परिपक्व कोशिकाएँ फिर बँटती हैं'],['उदाहरण','अंतरापूलीय और कॉर्क कैंबियम'],['पुनर्विभेदन','फिर विभाजन क्षमता खोकर परिपक्व'],['सुघट्यता','विषमपर्णता: कपास, बटरकप']], f:{s:['विभज्योतक','विभेदन','निर्विभेदन','पुनर्विभेदन']}},
 {t:'PGR और उनकी खोज', p:[['वर्धक','ऑक्सिन, GA, साइटोकाइनिन'],['निरोधक','ABA (एथिलीन अधिकतर)'],['ऑक्सिन','डार्विन → वेंट (जई प्रांकुरचोल)'],['GA · काइनेटिन · एथिलीन','कुरोसावा · स्कूग और मिलर · कज़िन्स']], f:{h:['PGR','रासायनिक प्रकृति'], r:[['IAA','इंडोल'],['काइनेटिन','एडेनिन'],['ABA','कैरोटिनॉइड'],['GA₃','टर्पीन'],['एथिलीन','गैस']]}},
 {t:'ऑक्सिन', p:[['प्राकृतिक','IAA, IBA'],['संश्लेषित','NAA, 2,4-D'],['उपयोग','कलमों में जड़ें, अनानास में पुष्पन, अनिषेकफलन'],['शीर्ष प्रभाविता','सिरा काटने पर पार्श्व कलियाँ बढ़ती हैं']]},
 {t:'जिबरेलिन और साइटोकाइनिन', p:[['GA','100 से अधिक, सभी अम्लीय'],['GA के उपयोग','अंगूर, सेब, गन्ना, माल्टिंग, बोल्टिंग'],['काइनेटिन','ऑटोक्लेव किए हेरिंग शुक्राणु DNA से'],['ज़ीएटिन','प्राकृतिक; मक्का, नारियल पानी']], f:{h:['','GA','साइटोकाइनिन'], r:[['मुख्य काम','दीर्घीकरण','कोशिका विभाजन'],['जीर्णता','देरी','देरी'],['शीर्ष प्रभाविता','—','हटाता है']]}},
 {t:'एथिलीन और ABA', p:[['एथिलीन','गैस; पकना, क्लाइमेक्टेरिक, विलगन'],['एथेफॉन','फल पकाता है, खीरे में मादा फूल'],['ABA','प्रतिबल हार्मोन; रंध्र बंद करता है'],['ABA और','बीज प्रसुप्ति; GA का विरोधी']]}]};
""")

# ---------------- Activities ----------------
append('activities/acts-pu1.js', r"""
ACTS['pu1-ch13'] = { title:'Watch a Plant Grow', ch:'I PUC · Ch 13 · Plant Growth and Development', cover:'🌱', color:'#689F38', page:'pu1-ch13.html',
 hands:[
  {t:'Find the Growing Zone of a Root', icon:'📏', where:'lab', time:'15 minutes + 2 days (seeds soaked 3 days before)',
   concept:'A root does not grow evenly: the region just behind the tip (the elongation zone) lengthens the most.',
   need:['Three or four germinating bean or gram seeds with straight roots about 2 cm long','A fine marker pen or Indian ink with a thin brush','A ruler marked in millimetres','Moist blotting paper or cotton in a petri dish or glass jar'],
   safety:'Handle the roots gently so they do not break, and keep the blotting paper moist but not flooded.',
   steps:['Lay a seedling on dry paper and gently blot the root.','Starting from the root tip, mark lines exactly 2 mm apart along the root with the marker.','Place the seedling on moist blotting paper, root pointing downwards, and cover the dish.','After 24 and 48 hours, measure the gap between each pair of lines.','Record which gaps grew the most and how far they are from the tip.'],
   cols:['Gap number (from the tip)','Gap at start (mm)','Gap after 48 h (mm)'], rows:5,
   why:'Cells at the very tip are meristematic: they divide but stay small. Just behind them, in the elongation zone, cells take up water, form vacuoles and stretch, so these marks move apart the most. Further back the cells have matured and the gaps hardly change. This is the parallel line technique of NCERT Fig. 13.3.',
   qs:['Which gaps grew the most, and why?','Why did the marks far from the tip barely move?','What happens to cells in the maturation zone?'],
   terms:['meristematic zone','elongation zone','maturation zone','parallel line technique']},
  {t:'One Ripe Fruit Ripens the Rest', icon:'🍌', where:'home', time:'10 minutes to set up, 3–4 days to watch',
   concept:'Ripening fruits release ethylene gas, which speeds up the ripening of other fruits kept near them.',
   need:['Four green (unripe) bananas or tomatoes of the same size','One fully ripe apple or banana','Two paper bags','A marker to label the bags'],
   safety:'Do not eat fruit that has turned mouldy. Wash your hands after handling the fruit.',
   steps:['Label the bags A and B.','Put two unripe bananas and the ripe apple in bag A and close it loosely.','Put the other two unripe bananas alone in bag B and close it the same way.','Keep both bags side by side at room temperature.','Each day, note the colour and softness of the bananas in both bags.'],
   cols:['Day','Bag A (with ripe fruit)','Bag B (alone)'], rows:4,
   why:'The ripe apple gives off ethylene, a gaseous plant growth regulator. Trapped in bag A, the ethylene makes the green bananas ripen faster, with a rise in their respiration (the respiratory climacteric). Farmers use ethephon, which releases ethylene, to ripen fruits evenly.',
   qs:['Which bag ripened first?','Name the gas that caused this.','Which chemical do farmers use to release this gas?'],
   terms:['ethylene','ripening','respiratory climacteric','ethephon']}],
 digital:{type:'sort', t:'Which PGR Does It?', intro:'Tap an effect, then tap the plant growth regulator that causes it.',
  bins:['Auxin','Gibberellin','Cytokinin','Ethylene','Abscisic acid'],
  items:[['Stem cuttings form roots',0],['Apical bud suppresses lateral buds',0],['2,4-D kills dicot weeds',0],['Grape stalks grow longer',1],['Cabbage bolts before flowering',1],['Sugarcane stems lengthen',1],['Lateral shoots grow and apical dominance ends',2],['Leaf senescence is delayed',2],['Unripe bananas ripen fast',3],['More female flowers in cucumber',3],['Stomata close during water stress',4],['Seeds stay dormant',4]],
  learn:'Auxins act on rooting and apical dominance; gibberellins lengthen stems and cause bolting; cytokinins drive cell division and keep leaves young; ethylene ripens fruits and drives abscission; ABA closes stomata and keeps seeds dormant.',
  qs:['Which two PGRs work against each other in seed dormancy and germination?','Why does pinching the tip of a plant make it bushy?']}};
""")
append('activities/acts-pu1-kn.js', r"""
ACTS_I18N.kn['pu1-ch13'] = { title:'ಸಸ್ಯ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ', ch:'I PUC · ಅಧ್ಯಾಯ 13 · ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಭಿವರ್ಧನೆ',
 hands:[
  {t:'ಬೇರಿನ ಬೆಳೆಯುವ ವಲಯ ಕಂಡುಹಿಡಿಯಿರಿ', time:'15 ನಿಮಿಷ + 2 ದಿನ (3 ದಿನ ಮೊದಲು ನೆನೆಸಿದ ಬೀಜಗಳು)',
   concept:'ಬೇರು ಸಮವಾಗಿ ಬೆಳೆಯುವುದಿಲ್ಲ: ತುದಿಯ ಸ್ವಲ್ಪ ಹಿಂದಿನ ಭಾಗ (ಉದ್ದಳಿಕೆ ವಲಯ) ಹೆಚ್ಚು ಉದ್ದವಾಗುತ್ತದೆ.',
   need:['ಸುಮಾರು 2 cm ನೇರ ಬೇರಿರುವ ಮೂರು-ನಾಲ್ಕು ಮೊಳಕೆಯೊಡೆದ ಹುರುಳಿ ಅಥವಾ ಕಡಲೆ ಬೀಜಗಳು','ಸಣ್ಣ ಮಾರ್ಕರ್ ಪೆನ್ ಅಥವಾ ತೆಳು ಕುಂಚದೊಂದಿಗೆ ಇಂಡಿಯನ್ ಇಂಕ್','ಮಿಲಿಮೀಟರ್ ಗುರುತಿರುವ ಅಳತೆಪಟ್ಟಿ','ಪೆಟ್ರಿ ಡಿಶ್ ಅಥವಾ ಗಾಜಿನ ಜಾಡಿಯಲ್ಲಿ ತೇವವಾದ ಬ್ಲಾಟಿಂಗ್ ಕಾಗದ ಅಥವಾ ಹತ್ತಿ'],
   safety:'ಬೇರುಗಳು ಮುರಿಯದಂತೆ ನಿಧಾನವಾಗಿ ಹಿಡಿಯಿರಿ; ಬ್ಲಾಟಿಂಗ್ ಕಾಗದ ತೇವವಾಗಿರಲಿ, ನೀರು ತುಂಬಿರಬಾರದು.',
   steps:['ಒಂದು ಸಸಿಯನ್ನು ಒಣ ಕಾಗದದ ಮೇಲಿಟ್ಟು ಬೇರನ್ನು ನಿಧಾನವಾಗಿ ಒರೆಸಿ.','ಬೇರಿನ ತುದಿಯಿಂದ ಆರಂಭಿಸಿ, ಬೇರಿನುದ್ದಕ್ಕೂ ಸರಿಯಾಗಿ 2 mm ಅಂತರದಲ್ಲಿ ಗೆರೆ ಹಾಕಿ.','ಸಸಿಯನ್ನು ತೇವ ಬ್ಲಾಟಿಂಗ್ ಕಾಗದದ ಮೇಲೆ, ಬೇರು ಕೆಳಮುಖವಾಗಿ ಇಟ್ಟು ಡಿಶ್ ಮುಚ್ಚಿ.','24 ಮತ್ತು 48 ಗಂಟೆಗಳ ನಂತರ ಪ್ರತಿ ಜೋಡಿ ಗೆರೆಗಳ ನಡುವಿನ ಅಂತರ ಅಳೆಯಿರಿ.','ಯಾವ ಅಂತರಗಳು ಹೆಚ್ಚು ಬೆಳೆದವು, ಅವು ತುದಿಯಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿವೆ ಎಂದು ದಾಖಲಿಸಿ.'],
   cols:['ಅಂತರ ಸಂಖ್ಯೆ (ತುದಿಯಿಂದ)','ಆರಂಭದ ಅಂತರ (mm)','48 ಗಂಟೆ ನಂತರ ಅಂತರ (mm)'],
   why:'ತುದಿಯಲ್ಲಿನ ಕೋಶಗಳು ವರ್ಧನಾ ಕೋಶಗಳು: ವಿಭಜಿಸುತ್ತವೆ ಆದರೆ ಸಣ್ಣದಾಗಿಯೇ ಇರುತ್ತವೆ. ಅವುಗಳ ಹಿಂದಿನ ಉದ್ದಳಿಕೆ ವಲಯದಲ್ಲಿ ಕೋಶಗಳು ನೀರು ಹೀರಿ, ರಸಧಾನಿ ರಚಿಸಿ ಉದ್ದವಾಗುತ್ತವೆ, ಹಾಗಾಗಿ ಈ ಗೆರೆಗಳು ಹೆಚ್ಚು ದೂರ ಸರಿಯುತ್ತವೆ. ಇನ್ನೂ ಹಿಂದೆ ಕೋಶಗಳು ಪಕ್ವವಾಗಿರುವುದರಿಂದ ಅಂತರ ಬದಲಾಗುವುದಿಲ್ಲ. ಇದೇ NCERT ಚಿತ್ರ 13.3 ರ ಸಮಾಂತರ ರೇಖೆ ತಂತ್ರ.',
   qs:['ಯಾವ ಅಂತರಗಳು ಹೆಚ್ಚು ಬೆಳೆದವು, ಏಕೆ?','ತುದಿಯಿಂದ ದೂರದ ಗೆರೆಗಳು ಏಕೆ ಸರಿಯಲಿಲ್ಲ?','ಪಕ್ವತೆಯ ವಲಯದ ಕೋಶಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?']},
  {t:'ಒಂದು ಮಾಗಿದ ಹಣ್ಣು ಉಳಿದವನ್ನು ಮಾಗಿಸುತ್ತದೆ', time:'ಸಿದ್ಧಪಡಿಸಲು 10 ನಿಮಿಷ, ಗಮನಿಸಲು 3–4 ದಿನ',
   concept:'ಮಾಗುತ್ತಿರುವ ಹಣ್ಣುಗಳು ಎಥಿಲೀನ್ ಅನಿಲ ಬಿಡುತ್ತವೆ; ಅದು ಹತ್ತಿರದ ಇತರ ಹಣ್ಣುಗಳ ಮಾಗುವಿಕೆಯನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ.',
   need:['ಒಂದೇ ಗಾತ್ರದ ನಾಲ್ಕು ಹಸಿರು (ಮಾಗದ) ಬಾಳೆಕಾಯಿ ಅಥವಾ ಟೊಮೆಟೊ','ಒಂದು ಚೆನ್ನಾಗಿ ಮಾಗಿದ ಸೇಬು ಅಥವಾ ಬಾಳೆಹಣ್ಣು','ಎರಡು ಕಾಗದದ ಚೀಲಗಳು','ಚೀಲಗಳಿಗೆ ಹೆಸರು ಬರೆಯಲು ಮಾರ್ಕರ್'],
   safety:'ಬೂಸ್ಟ್ ಹಿಡಿದ ಹಣ್ಣು ತಿನ್ನಬೇಡಿ. ಹಣ್ಣು ಮುಟ್ಟಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.',
   steps:['ಚೀಲಗಳಿಗೆ A ಮತ್ತು B ಎಂದು ಬರೆಯಿರಿ.','ಚೀಲ A ಯಲ್ಲಿ ಎರಡು ಮಾಗದ ಬಾಳೆಕಾಯಿ ಮತ್ತು ಮಾಗಿದ ಸೇಬು ಹಾಕಿ ಸಡಿಲವಾಗಿ ಮುಚ್ಚಿ.','ಉಳಿದ ಎರಡು ಬಾಳೆಕಾಯಿಗಳನ್ನು ಮಾತ್ರ ಚೀಲ B ಯಲ್ಲಿ ಹಾಕಿ ಅದೇ ರೀತಿ ಮುಚ್ಚಿ.','ಎರಡೂ ಚೀಲಗಳನ್ನು ಕೋಣೆಯ ಉಷ್ಣತೆಯಲ್ಲಿ ಪಕ್ಕಪಕ್ಕ ಇಡಿ.','ಪ್ರತಿದಿನ ಎರಡೂ ಚೀಲಗಳ ಬಾಳೆಯ ಬಣ್ಣ ಮತ್ತು ಮೃದುತ್ವ ದಾಖಲಿಸಿ.'],
   cols:['ದಿನ','ಚೀಲ A (ಮಾಗಿದ ಹಣ್ಣಿನೊಂದಿಗೆ)','ಚೀಲ B (ಒಂಟಿಯಾಗಿ)'],
   why:'ಮಾಗಿದ ಸೇಬು ಎಥಿಲೀನ್ ಎಂಬ ಅನಿಲ ರೂಪದ ಸಸ್ಯ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕ ಬಿಡುತ್ತದೆ. ಚೀಲ A ಯಲ್ಲಿ ಸಿಕ್ಕಿಬಿದ್ದ ಎಥಿಲೀನ್ ಹಸಿರು ಬಾಳೆಯನ್ನು ವೇಗವಾಗಿ ಮಾಗಿಸುತ್ತದೆ, ಅವುಗಳ ಉಸಿರಾಟ ಹೆಚ್ಚುತ್ತದೆ (ಶ್ವಸನ ಕ್ಲೈಮ್ಯಾಕ್ಟರಿಕ್). ರೈತರು ಹಣ್ಣುಗಳನ್ನು ಸಮವಾಗಿ ಮಾಗಿಸಲು ಎಥಿಲೀನ್ ಬಿಡುಗಡೆ ಮಾಡುವ ಎಥೆಫಾನ್ ಬಳಸುತ್ತಾರೆ.',
   qs:['ಯಾವ ಚೀಲದ ಹಣ್ಣು ಮೊದಲು ಮಾಗಿತು?','ಇದಕ್ಕೆ ಕಾರಣವಾದ ಅನಿಲ ಹೆಸರಿಸಿ.','ಈ ಅನಿಲ ಬಿಡುಗಡೆಗೆ ರೈತರು ಯಾವ ರಾಸಾಯನಿಕ ಬಳಸುತ್ತಾರೆ?']}],
 digital:{t:'ಇದನ್ನು ಯಾವ PGR ಮಾಡುತ್ತದೆ?', intro:'ಒಂದು ಪರಿಣಾಮವನ್ನು ಒತ್ತಿ, ನಂತರ ಅದಕ್ಕೆ ಕಾರಣವಾದ ಸಸ್ಯ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕವನ್ನು ಒತ್ತಿ.',
  bins:['ಆಕ್ಸಿನ್','ಜಿಬ್ಬರೆಲಿನ್','ಸೈಟೋಕೈನಿನ್','ಎಥಿಲೀನ್','ಅಬ್ಸಿಸಿಕ್ ಆಮ್ಲ'],
  items:['ಕಾಂಡದ ತುಂಡುಗಳಿಗೆ ಬೇರು ಬರುತ್ತದೆ','ಅಗ್ರ ಮೊಗ್ಗು ಪಾರ್ಶ್ವ ಮೊಗ್ಗುಗಳನ್ನು ತಡೆಯುತ್ತದೆ','2,4-D ದ್ವಿದಳ ಕಳೆಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ','ದ್ರಾಕ್ಷಿ ತೊಟ್ಟುಗಳು ಉದ್ದವಾಗುತ್ತವೆ','ಹೂಬಿಡುವ ಮೊದಲು ಎಲೆಕೋಸು ಬೋಲ್ಟ್ ಆಗುತ್ತದೆ','ಕಬ್ಬಿನ ಕಾಂಡ ಉದ್ದವಾಗುತ್ತದೆ','ಪಾರ್ಶ್ವ ಚಿಗುರು ಬೆಳೆದು ಅಗ್ರ ಪ್ರಾಬಲ್ಯ ಕೊನೆಯಾಗುತ್ತದೆ','ಎಲೆಯ ವೃದ್ಧಾಪ್ಯ ತಡವಾಗುತ್ತದೆ','ಮಾಗದ ಬಾಳೆ ಬೇಗ ಮಾಗುತ್ತದೆ','ಸೌತೆಕಾಯಿಯಲ್ಲಿ ಹೆಚ್ಚು ಹೆಣ್ಣು ಹೂಗಳು','ನೀರಿನ ಒತ್ತಡದಲ್ಲಿ ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುತ್ತವೆ','ಬೀಜಗಳು ಸುಪ್ತವಾಗಿರುತ್ತವೆ'],
  learn:'ಆಕ್ಸಿನ್ ಬೇರು ಬರಿಸುವಿಕೆ ಮತ್ತು ಅಗ್ರ ಪ್ರಾಬಲ್ಯದ ಮೇಲೆ; ಜಿಬ್ಬರೆಲಿನ್ ಕಾಂಡ ಉದ್ದಳಿಕೆ ಮತ್ತು ಬೋಲ್ಟಿಂಗ್; ಸೈಟೋಕೈನಿನ್ ಕೋಶ ವಿಭಜನೆ ಮತ್ತು ಎಲೆಗಳನ್ನು ಎಳೆಯದಾಗಿಡುವುದು; ಎಥಿಲೀನ್ ಹಣ್ಣು ಮಾಗಿಸುವಿಕೆ ಮತ್ತು ಉದುರುವಿಕೆ; ABA ಪತ್ರರಂಧ್ರ ಮುಚ್ಚುವಿಕೆ ಮತ್ತು ಬೀಜ ಸುಪ್ತಾವಸ್ಥೆ.',
  qs:['ಬೀಜದ ಸುಪ್ತಾವಸ್ಥೆ ಮತ್ತು ಮೊಳಕೆಯಲ್ಲಿ ಪರಸ್ಪರ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುವ ಎರಡು PGR ಯಾವುವು?','ಸಸ್ಯದ ತುದಿ ಚಿವುಟಿದರೆ ಅದು ಏಕೆ ಪೊದೆಯಾಗುತ್ತದೆ?']}};
""")
append('activities/acts-pu1-hi.js', r"""
ACTS_I18N.hi['pu1-ch13'] = { title:'पौधे को बढ़ते देखो', ch:'I PUC · अध्याय 13 · पादप वृद्धि एवं परिवर्धन',
 hands:[
  {t:'जड़ का बढ़ने वाला क्षेत्र खोजो', time:'15 मिनट + 2 दिन (बीज 3 दिन पहले भिगोए)',
   concept:'जड़ एक समान नहीं बढ़ती: सिरे के ठीक पीछे का भाग (दीर्घीकरण क्षेत्र) सबसे अधिक लंबा होता है।',
   need:['लगभग 2 cm सीधी जड़ वाले तीन-चार अंकुरित सेम या चने के बीज','बारीक मार्कर पेन या पतले ब्रश के साथ इंडियन इंक','मिलीमीटर निशान वाला स्केल','पेट्री डिश या काँच के जार में नम ब्लॉटिंग पेपर या रुई'],
   safety:'जड़ों को धीरे से पकड़ें ताकि वे टूटें नहीं; ब्लॉटिंग पेपर नम रहे, पानी से भरा न हो।',
   steps:['एक पौध को सूखे कागज़ पर रखकर जड़ को धीरे से सुखाएँ।','जड़ के सिरे से शुरू करके जड़ पर ठीक 2 mm की दूरी पर रेखाएँ बनाएँ।','पौध को नम ब्लॉटिंग पेपर पर, जड़ नीचे की ओर, रखें और डिश ढक दें।','24 और 48 घंटे बाद हर जोड़ी रेखाओं के बीच की दूरी मापें।','लिखें कि कौन-सी दूरियाँ सबसे अधिक बढ़ीं और वे सिरे से कितनी दूर हैं।'],
   cols:['अंतराल संख्या (सिरे से)','शुरू में अंतराल (mm)','48 घंटे बाद अंतराल (mm)'],
   why:'सिरे की कोशिकाएँ विभज्योतकी होती हैं: वे बँटती हैं पर छोटी रहती हैं। उनके ठीक पीछे दीर्घीकरण क्षेत्र में कोशिकाएँ पानी लेकर, रिक्तिकाएँ बनाकर लंबी होती हैं, इसलिए यहाँ की रेखाएँ सबसे अधिक दूर होती हैं। और पीछे कोशिकाएँ परिपक्व हो चुकी होती हैं, इसलिए अंतराल लगभग नहीं बदलता। यही NCERT चित्र 13.3 की समांतर रेखा तकनीक है।',
   qs:['कौन-से अंतराल सबसे अधिक बढ़े, और क्यों?','सिरे से दूर की रेखाएँ क्यों नहीं खिसकीं?','परिपक्वन क्षेत्र की कोशिकाओं के साथ क्या होता है?']},
  {t:'एक पका फल बाकी को पकाता है', time:'तैयारी 10 मिनट, देखने में 3–4 दिन',
   concept:'पकते हुए फल एथिलीन गैस छोड़ते हैं, जो पास रखे दूसरे फलों के पकने की गति बढ़ाती है।',
   need:['एक ही आकार के चार हरे (कच्चे) केले या टमाटर','एक पूरा पका सेब या केला','दो काग़ज़ के थैले','थैलों पर नाम लिखने के लिए मार्कर'],
   safety:'फफूँद लगा फल न खाएँ। फल छूने के बाद हाथ धोएँ।',
   steps:['थैलों पर A और B लिखें।','थैले A में दो कच्चे केले और पका सेब रखकर ढीला बंद करें।','बाकी दो कच्चे केले अकेले थैले B में रखकर उसी तरह बंद करें।','दोनों थैले कमरे के तापमान पर साथ-साथ रखें।','हर दिन दोनों थैलों के केलों का रंग और नरमी लिखें।'],
   cols:['दिन','थैला A (पके फल के साथ)','थैला B (अकेले)'],
   why:'पका सेब एथिलीन छोड़ता है, जो एक गैसीय पादप वृद्धि नियामक है। थैले A में बंद एथिलीन हरे केलों को जल्दी पकाती है और उनका श्वसन बढ़ाती है (श्वसन क्लाइमेक्टेरिक)। किसान फलों को एक साथ पकाने के लिए एथेफॉन का उपयोग करते हैं, जो एथिलीन छोड़ता है।',
   qs:['किस थैले के फल पहले पके?','इसका कारण बनी गैस का नाम बताओ।','किसान इस गैस को छोड़ने के लिए कौन-सा रसायन उपयोग करते हैं?']}],
 digital:{t:'यह कौन-सा PGR करता है?', intro:'एक प्रभाव पर टैप करें, फिर उसे करने वाले पादप वृद्धि नियामक पर टैप करें।',
  bins:['ऑक्सिन','जिबरेलिन','साइटोकाइनिन','एथिलीन','ऐब्सिसिक अम्ल'],
  items:['तने की कलमों में जड़ें निकलती हैं','शीर्ष कली पार्श्व कलियों को रोकती है','2,4-D द्विबीजपत्री खरपतवार मारता है','अंगूर के डंठल लंबे होते हैं','फूल आने से पहले पत्तागोभी में बोल्टिंग','गन्ने का तना लंबा होता है','पार्श्व प्ररोह बढ़ते हैं और शीर्ष प्रभाविता खत्म होती है','पत्ती की जीर्णता देर से होती है','कच्चे केले जल्दी पकते हैं','खीरे में अधिक मादा फूल','जल प्रतिबल में रंध्र बंद होते हैं','बीज प्रसुप्त रहते हैं'],
  learn:'ऑक्सिन जड़ें निकालने और शीर्ष प्रभाविता पर; जिबरेलिन तने के दीर्घीकरण और बोल्टिंग पर; साइटोकाइनिन कोशिका विभाजन और पत्तियों को युवा रखने पर; एथिलीन फल पकाने और विलगन पर; ABA रंध्र बंद करने और बीज प्रसुप्ति पर काम करता है।',
  qs:['बीज प्रसुप्ति और अंकुरण में कौन-से दो PGR एक-दूसरे के विरुद्ध काम करते हैं?','पौधे का सिरा तोड़ने पर वह झाड़ीदार क्यों हो जाता है?']}};
""")

# ---------------- Game Zone ----------------
insert_before('games/riddles.js', " {id:'pu2-ch1'", r""" {id:'pu1-ch13', pu:1, ch:13, t:'Plant Growth and Development', page:'pu1-ch13.html', r:[
  ['Meristem',['I am a tissue.','My cells keep dividing.','Because of me plant growth is open.'],['Xylem','Epidermis','Cork']],
  ['Elongation zone',['I lie just behind the root tip.','My cells fill with vacuoles.','Ink marks on me move apart the most.'],['Maturation zone','Root cap','Meristematic zone']],
  ['Sigmoid curve',['I am S-shaped.','I have lag, log and stationary phases.','I show geometric growth.'],['Linear curve','Bell curve','Action spectrum']],
  ['Dedifferentiation',['I happen in living mature cells.','I give them back the power to divide.','Interfascicular cambium forms by me.'],['Redifferentiation','Senescence','Abscission']],
  ['Auxin',['I was first isolated from human urine.','Went found me in oat tips.','I cause apical dominance.'],['Gibberellin','Cytokinin','Ethylene']],
  ['Gibberellin',['There are more than 100 of me.','All of us are acidic.','I make cabbage bolt.'],['Auxin','ABA','Zeatin']],
  ['Ethylene',['I am a gas.','I ripen fruits.','Ethephon releases me.'],['Oxygen','ABA','Kinetin']],
  ['Abscisic acid',['I am the stress hormone.','I close stomata.','I keep seeds dormant.'],['Auxin','Gibberellin','Cytokinin']],
 ]},
""")
insert_before('games/riddles-more.js', " 'pu2-ch1':[", r""" 'pu1-ch13':[
  ['Heterophylly',['I am many leaf shapes on one plant.','Cotton, coriander and larkspur show me.','Buttercup shows me in water.'],['Phyllotaxy','Apical dominance','Bolting']],
  ['Kinetin',['I am a modified adenine.','Skoog and Miller found me.','I came from autoclaved herring sperm DNA.'],['Zeatin','IAA','GA₃']],
  ['Zeatin',['I am a natural cytokinin.','I am found in corn kernels.','Coconut milk has me too.'],['Kinetin','Ethephon','NAA']],
  ['2,4-D',['I am a synthetic auxin.','Farmers spray me on lawns.','I kill dicot weeds but not grasses.'],['IAA','GA₃','ABA']],
  ['Bakanae',['I am a disease of rice.','My name means foolish seedling.','Gibberella fujikuroi causes me.'],['Rust','Blight','Smut']],
  ['Apical dominance',['The top bud wins over the side buds.','Auxin causes me.','Pinching the tip ends me.'],['Heterophylly','Bolting','Parthenocarpy']],
  ['Bolting',['I am sudden internode elongation.','I happen just before flowering.','Gibberellins cause me in cabbage and beet.'],['Abscission','Ripening','Dormancy']],
  ['Respiratory climacteric',['I am a rise in respiration.','I happen while fruits ripen.','Ethylene brings me on.'],['Photorespiration','Glycolysis','Dormancy']],
 ],
""")
insert_before('games/words.js', " 'pu2-ch1':[", r""" 'pu1-ch13':[['GROWTH','Irreversible increase in size'],['MERISTEM','Tissue that keeps dividing'],['AUXIN','First isolated from human urine'],['ETHYLENE','Gaseous plant hormone'],['SIGMOID','S-shaped growth curve'],['ZEATIN','Natural cytokinin in corn'],['BOLTING','Stem elongation before flowering'],['KINETIN','Cytokinin from herring sperm DNA'],['DORMANCY','Seed rest kept by ABA'],['CAMBIUM','Lateral meristem for girth']],
""")
insert_before('games/words-more.js', " 'pu2-ch1':[", r""" 'pu1-ch13':[['GIBBERELLIN','Hormone found through bakanae disease'],['CYTOKININ','Hormone that drives cytokinesis'],['ELONGATION','Phase with vacuolation and stretching'],['MATURATION','Phase where cells reach full size'],['PLASTICITY','Forming different structures as needed'],['HETEROPHYLLY','Different leaf shapes on one plant'],['ETHEPHON','Liquid that releases ethylene'],['SENESCENCE','Ageing of leaves and plants'],['ABSCISSION','Shedding of leaves and fruits'],['PARTHENOCARPY','Seedless fruit formation']],
""")
insert_before('games/sequences.js', " {id:'embryo-sac'", r""" {id:'growth-phases', ch:'pu1-ch13', t:'Phases of growth in a root', s:['Cells divide in the meristematic zone','Cells take up water and form vacuoles','Cells elongate and enlarge','New cell wall material is laid down','Cells reach maximal size in the maturation zone']},
 {id:'sigmoid-phases', ch:'pu1-ch13', t:'Phases of a sigmoid growth curve', s:['Lag phase: growth is slow','Log phase: growth is fastest','Growth slows as nutrients become limited','Stationary phase: growth stops']},
 {id:'cambium-cycle', ch:'pu1-ch13', t:'From meristem to secondary tissue', s:['Meristem cells divide','Cells differentiate into parenchyma','Parenchyma dedifferentiates into interfascicular cambium','The cambium divides','Its cells redifferentiate into secondary xylem and phloem']},
 {id:'pgr-discovery', ch:'pu1-ch13', t:'Discovery of auxin', s:['The Darwins see canary grass bend towards light','They find the tip senses the light','Went places oat tips on agar blocks','The agar makes a decapitated coleoptile bend','The substance is named auxin']},
""")
insert_before('zone/content.js', " {t:'Robert Brown discovered", r""" {t:'One maize root apical meristem can make more than 17,500 new cells every hour.', c:'pu1-ch13'},
 {t:'Cells of a watermelon can grow up to 3,50,000 times in size.', c:'pu1-ch13'},
 {t:'Bakanae, the foolish seedling disease of rice, led to the discovery of gibberellins.', c:'pu1-ch13'},
 {t:'Spraying gibberellins on sugarcane can raise the yield by up to 20 tonnes per acre.', c:'pu1-ch13'},
 {t:'Kinetin, the first cytokinin, was found in autoclaved herring sperm DNA and does not occur naturally in plants.', c:'pu1-ch13'},
 {t:'Ethylene is the most widely used plant growth regulator in agriculture.', c:'pu1-ch13'},
""", marker="c:'pu1-ch13'")
s = open('zone/content.js', encoding='utf-8').read()
if "ch:'pu1-ch13'" not in s:
    i = s.index('ZONE.MEMES'); j = s.rindex('];', 0, i)
    add = r""",
 {a:'Meristem', o:['Meristem','Xylem','Cork','Epidermis'], c:['I am a plant tissue','My cells keep dividing','I am found at root and shoot tips','I make plant growth open'], ch:'pu1-ch13', e:'🌱'},
 {a:'Auxin', o:['Auxin','Gibberellin','Cytokinin','Ethylene'], c:['I am a plant hormone','I was first isolated from human urine','Went found me in oat tips','I cause apical dominance'], ch:'pu1-ch13', e:'🌿'},
 {a:'Ethylene', o:['Ethylene','Oxygen','ABA','Zeatin'], c:['I am a plant hormone','I am a gas','Ripening fruits release me','Ethephon releases me slowly'], ch:'pu1-ch13', e:'🍌'},
 {a:'Abscisic acid', o:['Abscisic acid','Gibberellin','Auxin','Kinetin'], c:['I am a plant hormone','I am a growth inhibitor','I close stomata in stress','I keep seeds dormant'], ch:'pu1-ch13', e:'⛔'}
"""
    k = s.rindex('}', 0, j) + 1
    s = s[:k] + add.rstrip('\n') + s[k:]
    open('zone/content.js', 'w', encoding='utf-8').write(s); print('clues added')
s = open('zone/fact-card.js', encoding='utf-8').read()
if 'pu1-ch13' not in s:
    s = s.replace("'pu1-ch12':'Respiration in Plants',", "'pu1-ch12':'Respiration in Plants','pu1-ch13':'Plant Growth and Development',")
    open('zone/fact-card.js', 'w', encoding='utf-8').write(s); print('fact-card')

# Zone question bank: 60 questions from the Ch13 KCET and MCQ banks (the built page keeps the shuffled answer keys)
B = json.load(open('zone/bank-pu1.json', encoding='utf-8'))
if not any(c['id'] == 'pu1-ch13' for c in B['chapters']):
    page = open('pu1-ch13.html', encoding='utf-8').read()
    kc = json.loads(re.search(r'^const KCET_QUESTIONS = (.*);$', page, re.M).group(1))
    data = json.loads(re.search(r'^const DATA = (.*);$', page, re.M).group(1))
    qs = [{'c': 'pu1-ch13', 'q': x['q'].replace('\n', ' '), 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']} for x in kc if x['format'] not in ('matching', 'diagram')]
    need = 60 - len(qs)
    for t in [x['id'] for x in data['topics']]:
        for x in [m for m in data['mcq'] if m['topic'] == t][14:14 + max(1, need // 8 + 1)]:
            if len(qs) < 60: qs.append({'c': 'pu1-ch13', 'q': x['q'], 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']})
    qs = qs[:60]
    B['chapters'].append({'id': 'pu1-ch13', 'pu': 1, 'ch': 13, 'title': 'Plant Growth and Development', 'page': 'pu1-ch13.html', 'n': len(qs)})
    B['q'].extend(qs)
    json.dump(B, open('zone/bank-pu1.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('zone bank +', len(qs))
