#!/usr/bin/env python3
"""Adds PU-I Ch18 (Neural Control and Coordination) to Storybooks, Flash Cards, Activities, the Game Zone and the BAIO Zone.
Idempotent: skips any file that already has a pu1-ch18 entry. Run from the repo root after building pu1-ch18.html:
python3 scripts/pu1-ch18/extras.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)

def append(path, text, marker="'pu1-ch18'"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    open(path, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n\n' + text.strip('\n') + '\n'); print('appended', path)

def insert_before(path, anchor, text, marker="pu1-ch18"):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    i = s.index(anchor)
    open(path, 'w', encoding='utf-8').write(s[:i] + text + s[i:]); print('inserted', path)

# ---------------- Storybooks ----------------
append('stories/books-pu1.js', r"""
BOOKS['pu1-ch18'] = { title:'The Message Runners', ch:'I PUC · Ch 18 · Neural Control and Coordination', cover:'🧠', color:'#3949AB', page:'pu1-ch18.html',
 pages:[
  {t:'The Race', bg:'field', e:'🏃💓🫁', x:'Bindu sprinted across the school ground and stopped, panting. "My heart is racing and I am breathing so fast!" she said. "That is [[coordination]]," smiled Prof. BAIO. "When you run, your muscles need more energy and oxygen, so your lungs, heart and blood vessels all speed up together. When you rest, they slowly return to normal. Organs that work together like this keep you in [[homeostasis]]."', r:'Coordination: organs interact and complement one another to keep homeostasis.'},
  {t:'Two Networks', bg:'city', e:'📡🧠💉', x:'"Who tells all the organs what to do?" asked Bindu. "Two systems," said Prof. BAIO. "The [[neural system]] is like a phone network: quick, point-to-point messages. The [[endocrine system]] sends hormones through the blood, slower but longer lasting. A [[Hydra]] has only a simple network of neurons; an insect has a brain and ganglia; you have the most developed system of all."', r:'Neural system: quick, point-to-point; endocrine system: chemical, through hormones.'},
  {t:'Highways and Side Roads', bg:'city', e:'🛣️🧍↔️', x:'Prof. BAIO drew a map of the body. "Your brain and spinal cord are the [[CNS]], the control room. All the nerves linked to it form the [[PNS]]. [[Afferent]] fibres bring news from the organs to the CNS; [[efferent]] fibres carry orders back out. The somatic system reaches your skeletal muscles, and the [[autonomic]] system, with its sympathetic and parasympathetic parts, runs your heart and gut."', r:'CNS = brain + spinal cord; PNS = all nerves; afferent → CNS, efferent → organs.'},
  {t:'The Long Cell', bg:'cell', e:'🔬🌳➡️', x:'Under the microscope Bindu saw a star-shaped cell with a long tail. "A [[neuron]]," said Prof. BAIO. "Its [[cell body]] holds Nissl’s granules. Short branched [[dendrites]] carry impulses towards it, and the long [[axon]] carries them away to the [[synaptic knob]]. On many axons, [[Schwann cells]] wrap a myelin sheath, leaving gaps called [[nodes of Ranvier]]."', r:'Neuron = cell body + dendrites + axon; myelin sheath by Schwann cells.'},
  {t:'Charged and Ready', bg:'lab', e:'🔋➕➖', x:'"A resting neuron is like a charged battery," said Prof. BAIO. "Inside the axon there is a lot of K⁺ and little Na⁺; outside it is the other way round. The [[sodium-potassium pump]] sends 3 Na⁺ out for every 2 K⁺ it brings in. So the outside is positive and the inside negative: the membrane is [[polarised]], and this is the [[resting potential]]."', r:'Na⁺-K⁺ pump: 3 Na⁺ out, 2 K⁺ in; outside positive, inside negative.'},
  {t:'The Spark Moves', bg:'night', e:'⚡➡️🔁', x:'Prof. BAIO touched the model axon at point A. "A stimulus makes the membrane here freely permeable to Na⁺. Na⁺ rushes in, the inside turns positive: the membrane is [[depolarised]] and an [[action potential]] is born. A current flows from A to B inside and back from B to A outside, so B fires next. Then K⁺ moves out and A returns to rest, ready for the next message."', r:'Na⁺ influx → depolarisation → action potential conducted from A to B.'},
  {t:'Crossing the Gap', bg:'cell', e:'🌉💧🔑', x:'"How does the message jump to the next neuron?" asked Bindu. "Across a [[synapse]]," said Prof. BAIO. "In an [[electrical synapse]] the two membranes almost touch and the current flows straight across: very fast, but rare. Most are [[chemical synapses]]: vesicles release [[neurotransmitters]] into the synaptic cleft; they bind receptors and open ion channels, making a new potential, excitatory or inhibitory."', r:'Electrical synapse: direct, faster; chemical synapse: neurotransmitters across the cleft.'},
  {t:'The Control Room', bg:'sky', e:'🧠🌡️🎭', x:'Prof. BAIO held up a brain model. "The [[cerebrum]] has two hemispheres joined by the [[corpus callosum]]; its folded grey cortex thinks, remembers and talks. The [[thalamus]] relays sensory and motor signals. The [[hypothalamus]] controls body temperature, hunger and thirst. Lower down, the [[medulla]] keeps you breathing and your heart beating, and the midbrain, pons and medulla together form the [[brain stem]]."', r:'Forebrain: cerebrum, thalamus, hypothalamus; brain stem = midbrain + pons + medulla.'}],
 quiz:[['Quick, point-to-point coordination is provided by the:',['Endocrine system','Neural system','Digestive system','Skeletal system'],1],['Fibres that carry impulses from organs to the CNS are:',['Efferent','Afferent','Somatic','Autonomic'],1],['The Na⁺-K⁺ pump moves:',['2 Na⁺ out, 3 K⁺ in','3 Na⁺ out, 2 K⁺ in','3 K⁺ out, 2 Na⁺ in','Only Na⁺'],1],['Neurotransmitters are released at a:',['Node of Ranvier','Chemical synapse','Cell body','Dendrite tip'],1],['Body temperature, hunger and thirst are controlled by the:',['Cerebellum','Hypothalamus','Pons','Corpus callosum'],1]]};
""")
append('stories/books-pu1-kn.js', r"""
BOOKS_I18N.kn['pu1-ch18'] = { title:'ಸಂದೇಶ ಓಟಗಾರರು', ch:'I PUC · ಅಧ್ಯಾಯ 18 · ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಹಭಾಗಿತ್ವ',
 p:[
  ['ಓಟದ ಸ್ಪರ್ಧೆ','ಬಿಂದು ಶಾಲೆಯ ಮೈದಾನದಲ್ಲಿ ವೇಗವಾಗಿ ಓಡಿ ಏದುಸಿರು ಬಿಡುತ್ತಾ ನಿಂತಳು. "ನನ್ನ ಹೃದಯ ಜೋರಾಗಿ ಬಡಿಯುತ್ತಿದೆ, ಉಸಿರಾಟವೂ ವೇಗವಾಗಿದೆ!" ಎಂದಳು. "ಅದೇ [[ಸಹಭಾಗಿತ್ವ]]," ಎಂದು ಪ್ರೊ. BAIO ನಕ್ಕರು. "ಓಡುವಾಗ ಸ್ನಾಯುಗಳಿಗೆ ಹೆಚ್ಚು ಶಕ್ತಿ ಮತ್ತು ಆಮ್ಲಜನಕ ಬೇಕು, ಆದ್ದರಿಂದ ಶ್ವಾಸಕೋಶ, ಹೃದಯ ಮತ್ತು ರಕ್ತನಾಳಗಳು ಒಟ್ಟಿಗೆ ವೇಗ ಹೆಚ್ಚಿಸುತ್ತವೆ. ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ನಿಧಾನವಾಗಿ ಸಾಮಾನ್ಯ ಸ್ಥಿತಿಗೆ ಮರಳುತ್ತವೆ. ಹೀಗೆ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವ ಅಂಗಗಳು ನಿಮ್ಮನ್ನು [[ಸಮಸ್ಥಿತಿ]]ಯಲ್ಲಿ ಇಡುತ್ತವೆ."','ಸಹಭಾಗಿತ್ವ: ಸಮಸ್ಥಿತಿ ಕಾಪಾಡಲು ಅಂಗಗಳು ಪರಸ್ಪರ ಕ್ರಿಯೆ ನಡೆಸಿ ಪೂರಕವಾಗುತ್ತವೆ.'],
  ['ಎರಡು ಜಾಲಗಳು','"ಎಲ್ಲ ಅಂಗಗಳಿಗೆ ಏನು ಮಾಡಬೇಕೆಂದು ಯಾರು ಹೇಳುತ್ತಾರೆ?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "ಎರಡು ವ್ಯವಸ್ಥೆಗಳು," ಎಂದರು ಪ್ರೊ. BAIO. "[[ನರವ್ಯೂಹ]] ಫೋನ್ ಜಾಲದಂತೆ: ವೇಗದ, ಬಿಂದುವಿನಿಂದ ಬಿಂದುವಿಗೆ ಸಂದೇಶಗಳು. [[ಅಂತಃಸ್ರಾವಕ ವ್ಯವಸ್ಥೆ]] ರಕ್ತದ ಮೂಲಕ ಹಾರ್ಮೋನುಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ; ನಿಧಾನ ಆದರೆ ದೀರ್ಘಕಾಲ ಇರುತ್ತದೆ. [[ಹೈಡ್ರಾ]]ದಲ್ಲಿ ಕೇವಲ ನರಕೋಶಗಳ ಸರಳ ಜಾಲವಿದೆ; ಕೀಟದಲ್ಲಿ ಮೆದುಳು ಮತ್ತು ನರಗ್ರಂಥಿಗಳಿವೆ; ನಿಮ್ಮಲ್ಲಿ ಅತ್ಯಂತ ವಿಕಸಿತ ವ್ಯವಸ್ಥೆ ಇದೆ."','ನರವ್ಯೂಹ: ವೇಗದ, ಬಿಂದುವಿನಿಂದ ಬಿಂದುವಿಗೆ; ಅಂತಃಸ್ರಾವಕ ವ್ಯವಸ್ಥೆ: ಹಾರ್ಮೋನುಗಳ ಮೂಲಕ ರಾಸಾಯನಿಕ.'],
  ['ಹೆದ್ದಾರಿಗಳು ಮತ್ತು ಒಳರಸ್ತೆಗಳು','ಪ್ರೊ. BAIO ದೇಹದ ನಕ್ಷೆ ಬಿಡಿಸಿದರು. "ನಿಮ್ಮ ಮೆದುಳು ಮತ್ತು ಮಿದುಳುಬಳ್ಳಿ [[CNS]], ನಿಯಂತ್ರಣ ಕೊಠಡಿ. ಅದಕ್ಕೆ ಜೋಡಿಸಿದ ಎಲ್ಲ ನರಗಳು [[PNS]]. [[ಅಭಿವಾಹಿ]] ತಂತುಗಳು ಅಂಗಗಳಿಂದ CNS ಗೆ ಸುದ್ದಿ ತರುತ್ತವೆ; [[ಅಪವಾಹಿ]] ತಂತುಗಳು ಆದೇಶಗಳನ್ನು ಹೊರಗೆ ಒಯ್ಯುತ್ತವೆ. ದೈಹಿಕ ವ್ಯವಸ್ಥೆ ಅಸ್ಥಿಸ್ನಾಯುಗಳಿಗೆ ತಲುಪುತ್ತದೆ; ಅನುವೇದನಾ ಮತ್ತು ಪರಾನುವೇದನಾ ಭಾಗಗಳಿರುವ [[ಸ್ವಯಂಚಾಲಿತ]] ವ್ಯವಸ್ಥೆ ಹೃದಯ ಮತ್ತು ಕರುಳನ್ನು ನಡೆಸುತ್ತದೆ."','CNS = ಮೆದುಳು + ಮಿದುಳುಬಳ್ಳಿ; PNS = ಎಲ್ಲ ನರಗಳು; ಅಭಿವಾಹಿ → CNS, ಅಪವಾಹಿ → ಅಂಗಗಳು.'],
  ['ಉದ್ದನೆಯ ಕೋಶ','ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಬಿಂದು ಉದ್ದ ಬಾಲವಿರುವ ನಕ್ಷತ್ರಾಕಾರದ ಕೋಶ ನೋಡಿದಳು. "ಇದು [[ನರಕೋಶ]]," ಎಂದರು ಪ್ರೊ. BAIO. "ಇದರ [[ಕೋಶಕಾಯ]]ದಲ್ಲಿ ನಿಸ್ಸಲ್‌ನ ಕಣಗಳಿವೆ. ಸಣ್ಣ ಕವಲೊಡೆದ [[ಡೆಂಡ್ರೈಟ್‌ಗಳು]] ಆವೇಗವನ್ನು ಅದರ ಕಡೆಗೆ ತರುತ್ತವೆ; ಉದ್ದನೆಯ [[ಆಕ್ಸಾನ್]] ಅದನ್ನು ದೂರಕ್ಕೆ [[ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿ]]ಗೆ ಒಯ್ಯುತ್ತದೆ. ಅನೇಕ ಆಕ್ಸಾನ್‌ಗಳ ಮೇಲೆ [[ಶ್ವಾನ್ ಕೋಶಗಳು]] ಮೈಲಿನ್ ಕವಚ ಸುತ್ತುತ್ತವೆ; ನಡುವಿನ ಅಂತರಗಳು [[ರಾನ್ವಿಯರ್ ಗಂಟುಗಳು]]."','ನರಕೋಶ = ಕೋಶಕಾಯ + ಡೆಂಡ್ರೈಟ್‌ಗಳು + ಆಕ್ಸಾನ್; ಶ್ವಾನ್ ಕೋಶಗಳಿಂದ ಮೈಲಿನ್ ಕವಚ.'],
  ['ಚಾರ್ಜ್ ಆಗಿ ಸಿದ್ಧ','"ವಿಶ್ರಾಂತ ನರಕೋಶ ಚಾರ್ಜ್ ಮಾಡಿದ ಬ್ಯಾಟರಿಯಂತೆ," ಎಂದರು ಪ್ರೊ. BAIO. "ಆಕ್ಸಾನ್ ಒಳಗೆ K⁺ ಹೆಚ್ಚು, Na⁺ ಕಡಿಮೆ; ಹೊರಗೆ ಅದರ ವಿರುದ್ಧ. [[ಸೋಡಿಯಂ-ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್]] ಒಳಗೆ ತರುವ ಪ್ರತಿ 2 K⁺ ಗೆ 3 Na⁺ ಹೊರಗೆ ಕಳುಹಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ ಹೊರಗೆ ಧನ, ಒಳಗೆ ಋಣ: ಪೊರೆ [[ಧ್ರುವೀಕೃತ]]; ಇದೇ [[ವಿಶ್ರಾಂತ ವಿಭವ]]."','Na⁺-K⁺ ಪಂಪ್: 3 Na⁺ ಹೊರಗೆ, 2 K⁺ ಒಳಗೆ; ಹೊರಗೆ ಧನ, ಒಳಗೆ ಋಣ.'],
  ['ಕಿಡಿ ಚಲಿಸುತ್ತದೆ','ಪ್ರೊ. BAIO ಮಾದರಿ ಆಕ್ಸಾನ್‌ನ A ಬಿಂದುವನ್ನು ಮುಟ್ಟಿದರು. "ಪ್ರಚೋದನೆ ಇಲ್ಲಿನ ಪೊರೆಯನ್ನು Na⁺ ಗೆ ಮುಕ್ತವಾಗಿ ಪ್ರವೇಶಸಾಧ್ಯ ಮಾಡುತ್ತದೆ. Na⁺ ಒಳನುಗ್ಗುತ್ತದೆ, ಒಳಭಾಗ ಧನವಾಗುತ್ತದೆ: ಪೊರೆ [[ವಿಧ್ರುವೀಕೃತ]], ಮತ್ತು [[ಕ್ರಿಯಾ ವಿಭವ]] ಹುಟ್ಟುತ್ತದೆ. ಒಳಗೆ A ಯಿಂದ B ಗೆ, ಹೊರಗೆ B ಯಿಂದ A ಗೆ ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ; ಹೀಗೆ ಮುಂದೆ B ಸಕ್ರಿಯವಾಗುತ್ತದೆ. ನಂತರ K⁺ ಹೊರಹೋಗಿ A ವಿಶ್ರಾಂತಿಗೆ ಮರಳುತ್ತದೆ."','Na⁺ ಒಳಹರಿವು → ವಿಧ್ರುವೀಕರಣ → ಕ್ರಿಯಾ ವಿಭವ A ಯಿಂದ B ಗೆ ಸಾಗುತ್ತದೆ.'],
  ['ಅಂತರ ದಾಟುವುದು','"ಸಂದೇಶ ಮುಂದಿನ ನರಕೋಶಕ್ಕೆ ಹೇಗೆ ಜಿಗಿಯುತ್ತದೆ?" ಎಂದು ಬಿಂದು ಕೇಳಿದಳು. "[[ಸಿನಾಪ್ಸ್]] ಮೂಲಕ," ಎಂದರು ಪ್ರೊ. BAIO. "[[ವಿದ್ಯುತ್ ಸಿನಾಪ್ಸ್]]‌ನಲ್ಲಿ ಎರಡು ಪೊರೆಗಳು ಬಹುತೇಕ ತಾಗಿರುತ್ತವೆ, ವಿದ್ಯುತ್ ನೇರವಾಗಿ ಹರಿಯುತ್ತದೆ: ತುಂಬಾ ವೇಗ, ಆದರೆ ಅಪರೂಪ. ಹೆಚ್ಚಿನವು [[ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್‌ಗಳು]]: ಕೋಶಕಗಳು [[ನರಪ್ರೇಷಕಗಳನ್ನು]] ಸಿನಾಪ್ಟಿಕ್ ಸೀಳಿಗೆ ಬಿಡುತ್ತವೆ; ಅವು ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟಿ ಅಯಾನು ಕಾಲುವೆಗಳನ್ನು ತೆರೆಯುತ್ತವೆ, ಉದ್ರೇಕಕ ಅಥವಾ ನಿರೋಧಕ ಹೊಸ ವಿಭವ ಉಂಟಾಗುತ್ತದೆ."','ವಿದ್ಯುತ್ ಸಿನಾಪ್ಸ್: ನೇರ, ವೇಗ; ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್: ಸೀಳಿನ ಮೂಲಕ ನರಪ್ರೇಷಕಗಳು.'],
  ['ನಿಯಂತ್ರಣ ಕೊಠಡಿ','ಪ್ರೊ. BAIO ಮೆದುಳಿನ ಮಾದರಿ ಎತ್ತಿ ಹಿಡಿದರು. "[[ಮಹಾಮಸ್ತಿಷ್ಕ]]ದಲ್ಲಿ [[ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್]] ಜೋಡಿಸಿದ ಎರಡು ಗೋಳಾರ್ಧಗಳಿವೆ; ಅದರ ಮಡಿಕೆಯ ಬೂದು ವಲ್ಕ ಯೋಚಿಸುತ್ತದೆ, ನೆನಪಿಡುತ್ತದೆ, ಮಾತಾಡುತ್ತದೆ. [[ಥಲಾಮಸ್]] ಸಂವೇದನಾ ಮತ್ತು ಚಲನಾ ಸಂಕೇತಗಳನ್ನು ಸಾಗಿಸುತ್ತದೆ. [[ಹೈಪೋಥಲಾಮಸ್]] ದೇಹದ ತಾಪಮಾನ, ಹಸಿವು ಮತ್ತು ಬಾಯಾರಿಕೆ ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಕೆಳಗೆ [[ಮೆಡುಲ್ಲಾ]] ಉಸಿರಾಟ ಮತ್ತು ಹೃದಯ ಬಡಿತ ನಡೆಸುತ್ತದೆ; ಮಧ್ಯಮೆದುಳು, ಪಾನ್ಸ್ ಮತ್ತು ಮೆಡುಲ್ಲಾ ಸೇರಿ [[ಮೆದುಳಿನ ಕಾಂಡ]]."','ಮುಮ್ಮೆದುಳು: ಮಹಾಮಸ್ತಿಷ್ಕ, ಥಲಾಮಸ್, ಹೈಪೋಥಲಾಮಸ್; ಮೆದುಳಿನ ಕಾಂಡ = ಮಧ್ಯಮೆದುಳು + ಪಾನ್ಸ್ + ಮೆಡುಲ್ಲಾ.']],
 q:[['ವೇಗದ, ಬಿಂದುವಿನಿಂದ ಬಿಂದುವಿಗೆ ಸಹಭಾಗಿತ್ವ ನೀಡುವುದು:',['ಅಂತಃಸ್ರಾವಕ ವ್ಯವಸ್ಥೆ','ನರವ್ಯೂಹ','ಜೀರ್ಣಾಂಗ ವ್ಯವಸ್ಥೆ','ಅಸ್ಥಿ ವ್ಯವಸ್ಥೆ']],['ಅಂಗಗಳಿಂದ CNS ಗೆ ಆವೇಗ ಒಯ್ಯುವ ತಂತುಗಳು:',['ಅಪವಾಹಿ','ಅಭಿವಾಹಿ','ದೈಹಿಕ','ಸ್ವಯಂಚಾಲಿತ']],['Na⁺-K⁺ ಪಂಪ್ ಸಾಗಿಸುವುದು:',['2 Na⁺ ಹೊರಗೆ, 3 K⁺ ಒಳಗೆ','3 Na⁺ ಹೊರಗೆ, 2 K⁺ ಒಳಗೆ','3 K⁺ ಹೊರಗೆ, 2 Na⁺ ಒಳಗೆ','Na⁺ ಮಾತ್ರ']],['ನರಪ್ರೇಷಕಗಳು ಬಿಡುಗಡೆಯಾಗುವುದು:',['ರಾನ್ವಿಯರ್ ಗಂಟು','ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್','ಕೋಶಕಾಯ','ಡೆಂಡ್ರೈಟ್ ತುದಿ']],['ದೇಹದ ತಾಪಮಾನ, ಹಸಿವು, ಬಾಯಾರಿಕೆ ನಿಯಂತ್ರಿಸುವುದು:',['ಅನುಮಸ್ತಿಷ್ಕ','ಹೈಪೋಥಲಾಮಸ್','ಪಾನ್ಸ್','ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್']]]};
""")
append('stories/books-pu1-hi.js', r"""
BOOKS_I18N.hi['pu1-ch18'] = { title:'संदेश के धावक', ch:'I PUC · अध्याय 18 · तंत्रिकीय नियंत्रण एवं समन्वय',
 p:[
  ['दौड़','बिंदु स्कूल के मैदान में तेज़ दौड़ी और हाँफती हुई रुकी। "मेरा दिल तेज़ धड़क रहा है और साँस भी तेज़ चल रही है!" उसने कहा। "यही [[समन्वय]] है," प्रो. BAIO मुस्कुराए। "दौड़ते समय पेशियों को अधिक ऊर्जा और ऑक्सीजन चाहिए, इसलिए फेफड़े, हृदय और रक्त वाहिकाएँ एक साथ तेज़ हो जाते हैं। आराम करने पर वे धीरे-धीरे सामान्य हो जाते हैं। ऐसे मिलकर काम करने वाले अंग तुम्हें [[समस्थापन]] में रखते हैं।"','समन्वय: समस्थापन बनाए रखने के लिए अंग परस्पर क्रिया कर एक-दूसरे के पूरक बनते हैं।'],
  ['दो जाल','"सभी अंगों को कौन बताता है कि क्या करना है?" बिंदु ने पूछा। "दो तंत्र," प्रो. BAIO बोले। "[[तंत्रिका तंत्र]] फ़ोन नेटवर्क जैसा है: तेज़, बिंदु-से-बिंदु संदेश। [[अंतःस्रावी तंत्र]] रक्त के द्वारा हार्मोन भेजता है, धीमा पर देर तक असर करता है। [[हाइड्रा]] में केवल न्यूरॉनों का सरल जाल है; कीट में मस्तिष्क और गुच्छिकाएँ हैं; तुम्हारे पास सबसे विकसित तंत्र है।"','तंत्रिका तंत्र: तेज़, बिंदु-से-बिंदु; अंतःस्रावी तंत्र: हार्मोनों द्वारा रासायनिक।'],
  ['राजमार्ग और गलियाँ','प्रो. BAIO ने शरीर का नक्शा बनाया। "तुम्हारा मस्तिष्क और मेरुरज्जु [[CNS]] है, नियंत्रण कक्ष। इससे जुड़ी सभी तंत्रिकाएँ [[PNS]] हैं। [[अभिवाही]] तंतु अंगों से CNS तक ख़बर लाते हैं; [[अपवाही]] तंतु आदेश बाहर ले जाते हैं। कायिक तंत्र कंकाल पेशियों तक पहुँचता है, और अनुकंपी व परानुकंपी भागों वाला [[स्वायत्त]] तंत्र हृदय और आँत को चलाता है।"','CNS = मस्तिष्क + मेरुरज्जु; PNS = सभी तंत्रिकाएँ; अभिवाही → CNS, अपवाही → अंग।'],
  ['लंबी कोशिका','सूक्ष्मदर्शी में बिंदु ने लंबी पूँछ वाली तारे जैसी कोशिका देखी। "यह [[न्यूरॉन]] है," प्रो. BAIO बोले। "इसके [[कोशिका काय]] में निसल कण हैं। छोटे शाखित [[द्रुमिकाएँ]] आवेग को इसकी ओर लाती हैं, और लंबा [[तंत्रिकाक्ष]] उसे दूर [[सिनैप्टिक घुंडी]] तक ले जाता है। कई तंत्रिकाक्षों पर [[श्वान कोशिकाएँ]] माइलिन आवरण लपेटती हैं, बीच के अंतराल [[रैनवियर के नोड]] कहलाते हैं।"','न्यूरॉन = कोशिका काय + द्रुमिकाएँ + तंत्रिकाक्ष; श्वान कोशिकाओं से माइलिन आवरण।'],
  ['चार्ज और तैयार','"विश्राम में न्यूरॉन चार्ज की हुई बैटरी जैसा है," प्रो. BAIO बोले। "तंत्रिकाक्ष के अंदर K⁺ अधिक और Na⁺ कम है; बाहर इसका उलटा। [[सोडियम-पोटैशियम पंप]] हर 2 K⁺ अंदर लाने पर 3 Na⁺ बाहर भेजता है। इसलिए बाहर धन, अंदर ऋण: झिल्ली [[ध्रुवित]] है, और यही [[विराम विभव]] है।"','Na⁺-K⁺ पंप: 3 Na⁺ बाहर, 2 K⁺ अंदर; बाहर धन, अंदर ऋण।'],
  ['चिंगारी चलती है','प्रो. BAIO ने मॉडल तंत्रिकाक्ष के बिंदु A को छुआ। "उद्दीपन यहाँ की झिल्ली को Na⁺ के लिए मुक्त रूप से पारगम्य बना देता है। Na⁺ अंदर दौड़ता है, अंदर का भाग धन हो जाता है: झिल्ली [[विध्रुवित]] होती है और [[क्रिया विभव]] बनता है। अंदर A से B और बाहर B से A धारा बहती है, इसलिए अगला B सक्रिय होता है। फिर K⁺ बाहर जाता है और A विराम में लौट आता है।"','Na⁺ प्रवेश → विध्रुवण → क्रिया विभव A से B तक संचारित।'],
  ['अंतराल पार करना','"संदेश अगले न्यूरॉन तक कैसे कूदता है?" बिंदु ने पूछा। "[[सिनैप्स]] के पार," प्रो. BAIO बोले। "[[विद्युत सिनैप्स]] में दोनों झिल्लियाँ लगभग छूती हैं और धारा सीधे बहती है: बहुत तेज़, पर दुर्लभ। अधिकतर [[रासायनिक सिनैप्स]] होते हैं: पुटिकाएँ [[तंत्रिकाप्रेषी]] को सिनैप्टिक दरार में छोड़ती हैं; वे ग्राहियों से जुड़कर आयन चैनल खोलते हैं, और उत्तेजक या निरोधी नया विभव बनता है।"','विद्युत सिनैप्स: सीधा, तेज़; रासायनिक सिनैप्स: दरार के पार तंत्रिकाप्रेषी।'],
  ['नियंत्रण कक्ष','प्रो. BAIO ने मस्तिष्क का मॉडल उठाया। "[[प्रमस्तिष्क]] के दो गोलार्ध [[कॉर्पस कैलोसम]] से जुड़े हैं; इसका सिलवटों वाला धूसर वल्कुट सोचता, याद रखता और बोलता है। [[थैलेमस]] संवेदी और प्रेरक संकेत आगे भेजता है। [[हाइपोथैलेमस]] शरीर का ताप, भूख और प्यास नियंत्रित करता है। नीचे [[मेडुला]] साँस और दिल की धड़कन चलाता है, और मध्यमस्तिष्क, पोंस व मेडुला मिलकर [[मस्तिष्क स्तंभ]] बनाते हैं।"','अग्रमस्तिष्क: प्रमस्तिष्क, थैलेमस, हाइपोथैलेमस; मस्तिष्क स्तंभ = मध्यमस्तिष्क + पोंस + मेडुला।']],
 q:[['तेज़, बिंदु-से-बिंदु समन्वय देता है:',['अंतःस्रावी तंत्र','तंत्रिका तंत्र','पाचन तंत्र','कंकाल तंत्र']],['अंगों से CNS तक आवेग ले जाने वाले तंतु:',['अपवाही','अभिवाही','कायिक','स्वायत्त']],['Na⁺-K⁺ पंप भेजता है:',['2 Na⁺ बाहर, 3 K⁺ अंदर','3 Na⁺ बाहर, 2 K⁺ अंदर','3 K⁺ बाहर, 2 Na⁺ अंदर','केवल Na⁺']],['तंत्रिकाप्रेषी मुक्त होते हैं:',['रैनवियर के नोड पर','रासायनिक सिनैप्स पर','कोशिका काय में','द्रुमिका के सिरे पर']],['शरीर का ताप, भूख और प्यास नियंत्रित करता है:',['अनुमस्तिष्क','हाइपोथैलेमस','पोंस','कॉर्पस कैलोसम']]]};
""")

# ---------------- Flash cards ----------------
append('flashcards/fc-pu1.js', r"""
FC['pu1-ch18'] = { title:'Neural Control and Coordination', ch:'I PUC · Ch 18 · Neural Control and Coordination', color:'#3949AB', page:'pu1-ch18.html', cards:[
 {t:'Coordination', p:[['Coordination','Organs interact and complement one another'],['Purpose','Keeps homeostasis'],['Neural system','Quick, point-to-point'],['Endocrine system','Chemical, through hormones']], f:{k:'emoji', e:'🏃 💓 🫁'}},
 {t:'Human Neural System', p:[['CNS','Brain + spinal cord'],['PNS','All nerves linked to the CNS'],['Afferent','Organs → CNS'],['Efferent','CNS → organs']], f:{k:'flow', s:['Neural system','CNS + PNS','Somatic + Autonomic','Sympathetic + Parasympathetic']}},
 {t:'Neuron', p:[['Cell body','Cytoplasm, organelles, Nissl’s granules'],['Dendrites','Carry impulses towards the cell body'],['Axon','Carries impulses away; ends in synaptic knob'],['Myelin sheath','Made by Schwann cells; gaps = nodes of Ranvier']], f:{k:'table', h:['Type','Found in'], r:[['Multipolar','Cerebral cortex'],['Bipolar','Retina of eye'],['Unipolar','Embryonic stage']]}},
 {t:'Resting Potential', p:[['Resting membrane','More permeable to K⁺'],['Axoplasm','High K⁺, low Na⁺, negative proteins'],['Na⁺-K⁺ pump','3 Na⁺ out for 2 K⁺ in'],['Polarised','Outside positive, inside negative']], f:{k:'emoji', e:'🔋 ➕ ➖'}},
 {t:'Impulse Conduction', p:[['Stimulus','Membrane at A freely permeable to Na⁺'],['Depolarised','Outside negative, inside positive'],['Local current','Inside A → B; outside B → A'],['Repolarisation','K⁺ diffuses out; resting potential restored']], f:{k:'flow', s:['Stimulus','Na⁺ in','Action potential','Current A → B','K⁺ out']}},
 {t:'Synapse', p:[['Synapse','Pre-synaptic + post-synaptic membranes'],['Electrical','Membranes very close; direct current'],['Chemical','Synaptic cleft; neurotransmitters'],['New potential','Excitatory or inhibitory']], f:{k:'table', h:['','Electrical','Chemical'], r:[['Gap','Very narrow','Synaptic cleft'],['Carrier','Current','Neurotransmitter'],['Speed','Faster','Slower'],['Frequency','Rare','Common']]}},
 {t:'Forebrain', p:[['Parts','Cerebrum, thalamus, hypothalamus'],['Corpus callosum','Joins the two cerebral hemispheres'],['Thalamus','Coordinates sensory and motor signals'],['Hypothalamus','Body temperature, hunger, thirst']], f:{k:'emoji', e:'🧠 🌡️ 🎭'}},
 {t:'Midbrain & Hindbrain', p:[['Midbrain','Cerebral aqueduct; corpora quadrigemina'],['Hindbrain','Pons, cerebellum, medulla'],['Medulla','Breathing, heart reflexes, gastric secretions'],['Brain stem','Midbrain + pons + medulla']], f:{k:'flow', s:['Midbrain','Pons','Medulla','Spinal cord']}}]}
""")
append('flashcards/fc-pu1-kn.js', r"""
FC_I18N.kn['pu1-ch18'] = { title:'ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಹಭಾಗಿತ್ವ', ch:'I PUC · ಅಧ್ಯಾಯ 18 · ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಹಭಾಗಿತ್ವ', cards:[
 {t:'ಸಹಭಾಗಿತ್ವ', p:[['ಸಹಭಾಗಿತ್ವ','ಅಂಗಗಳು ಪರಸ್ಪರ ಕ್ರಿಯೆ ನಡೆಸಿ ಪೂರಕವಾಗುತ್ತವೆ'],['ಉದ್ದೇಶ','ಸಮಸ್ಥಿತಿ ಕಾಪಾಡುವುದು'],['ನರವ್ಯೂಹ','ವೇಗದ, ಬಿಂದುವಿನಿಂದ ಬಿಂದುವಿಗೆ'],['ಅಂತಃಸ್ರಾವಕ ವ್ಯವಸ್ಥೆ','ಹಾರ್ಮೋನುಗಳ ಮೂಲಕ ರಾಸಾಯನಿಕ']]},
 {t:'ಮಾನವ ನರವ್ಯೂಹ', p:[['CNS','ಮೆದುಳು + ಮಿದುಳುಬಳ್ಳಿ'],['PNS','CNS ಗೆ ಜೋಡಿಸಿದ ಎಲ್ಲ ನರಗಳು'],['ಅಭಿವಾಹಿ','ಅಂಗಗಳು → CNS'],['ಅಪವಾಹಿ','CNS → ಅಂಗಗಳು']], f:{s:['ನರವ್ಯೂಹ','CNS + PNS','ದೈಹಿಕ + ಸ್ವಯಂಚಾಲಿತ','ಅನುವೇದನಾ + ಪರಾನುವೇದನಾ']}},
 {t:'ನರಕೋಶ', p:[['ಕೋಶಕಾಯ','ಕೋಶದ್ರವ್ಯ, ಕೋಶಾಂಗಗಳು, ನಿಸ್ಸಲ್‌ನ ಕಣಗಳು'],['ಡೆಂಡ್ರೈಟ್‌ಗಳು','ಆವೇಗವನ್ನು ಕೋಶಕಾಯದ ಕಡೆಗೆ ಒಯ್ಯುತ್ತವೆ'],['ಆಕ್ಸಾನ್','ಆವೇಗವನ್ನು ದೂರಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ; ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿಯಲ್ಲಿ ಕೊನೆ'],['ಮೈಲಿನ್ ಕವಚ','ಶ್ವಾನ್ ಕೋಶಗಳಿಂದ; ಅಂತರಗಳು = ರಾನ್ವಿಯರ್ ಗಂಟುಗಳು']], f:{h:['ಪ್ರಕಾರ','ಕಂಡುಬರುವುದು'], r:[['ಬಹುಧ್ರುವೀಯ','ಮಹಾಮಸ್ತಿಷ್ಕ ವಲ್ಕ'],['ದ್ವಿಧ್ರುವೀಯ','ಕಣ್ಣಿನ ಅಕ್ಷಿಪಟಲ'],['ಏಕಧ್ರುವೀಯ','ಭ್ರೂಣ ಹಂತ']]}},
 {t:'ವಿಶ್ರಾಂತ ವಿಭವ', p:[['ವಿಶ್ರಾಂತ ಪೊರೆ','K⁺ ಗೆ ಹೆಚ್ಚು ಪ್ರವೇಶಸಾಧ್ಯ'],['ಆಕ್ಸೋಪ್ಲಾಸಂ','ಹೆಚ್ಚು K⁺, ಕಡಿಮೆ Na⁺, ಋಣ ಪ್ರೋಟೀನುಗಳು'],['Na⁺-K⁺ ಪಂಪ್','2 K⁺ ಒಳಗೆ, 3 Na⁺ ಹೊರಗೆ'],['ಧ್ರುವೀಕೃತ','ಹೊರಗೆ ಧನ, ಒಳಗೆ ಋಣ']]},
 {t:'ಆವೇಗ ವಹನ', p:[['ಪ್ರಚೋದನೆ','A ಯ ಪೊರೆ Na⁺ ಗೆ ಮುಕ್ತವಾಗಿ ಪ್ರವೇಶಸಾಧ್ಯ'],['ವಿಧ್ರುವೀಕೃತ','ಹೊರಗೆ ಋಣ, ಒಳಗೆ ಧನ'],['ಸ್ಥಳೀಯ ವಿದ್ಯುತ್','ಒಳಗೆ A → B; ಹೊರಗೆ B → A'],['ಪುನರ್ಧ್ರುವೀಕರಣ','K⁺ ಹೊರಕ್ಕೆ; ವಿಶ್ರಾಂತ ವಿಭವ ಮರಳುತ್ತದೆ']], f:{s:['ಪ್ರಚೋದನೆ','Na⁺ ಒಳಗೆ','ಕ್ರಿಯಾ ವಿಭವ','ವಿದ್ಯುತ್ A → B','K⁺ ಹೊರಗೆ']}},
 {t:'ಸಿನಾಪ್ಸ್', p:[['ಸಿನಾಪ್ಸ್','ಪೂರ್ವ-ಸಿನಾಪ್ಟಿಕ್ + ಉತ್ತರ-ಸಿನಾಪ್ಟಿಕ್ ಪೊರೆಗಳು'],['ವಿದ್ಯುತ್','ಪೊರೆಗಳು ತುಂಬಾ ಹತ್ತಿರ; ನೇರ ವಿದ್ಯುತ್'],['ರಾಸಾಯನಿಕ','ಸಿನಾಪ್ಟಿಕ್ ಸೀಳು; ನರಪ್ರೇಷಕಗಳು'],['ಹೊಸ ವಿಭವ','ಉದ್ರೇಕಕ ಅಥವಾ ನಿರೋಧಕ']], f:{h:['','ವಿದ್ಯುತ್','ರಾಸಾಯನಿಕ'], r:[['ಅಂತರ','ತುಂಬಾ ಕಿರಿದು','ಸಿನಾಪ್ಟಿಕ್ ಸೀಳು'],['ವಾಹಕ','ವಿದ್ಯುತ್','ನರಪ್ರೇಷಕ'],['ವೇಗ','ಹೆಚ್ಚು','ಕಡಿಮೆ'],['ಆವರ್ತನ','ಅಪರೂಪ','ಸಾಮಾನ್ಯ']]}},
 {t:'ಮುಮ್ಮೆದುಳು', p:[['ಭಾಗಗಳು','ಮಹಾಮಸ್ತಿಷ್ಕ, ಥಲಾಮಸ್, ಹೈಪೋಥಲಾಮಸ್'],['ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್','ಎರಡು ಮಹಾಮಸ್ತಿಷ್ಕ ಗೋಳಾರ್ಧಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ'],['ಥಲಾಮಸ್','ಸಂವೇದನಾ ಮತ್ತು ಚಲನಾ ಸಂಕೇತಗಳ ಸಮನ್ವಯ'],['ಹೈಪೋಥಲಾಮಸ್','ದೇಹದ ತಾಪಮಾನ, ಹಸಿವು, ಬಾಯಾರಿಕೆ']]},
 {t:'ಮಧ್ಯ ಮತ್ತು ಹಿಮ್ಮೆದುಳು', p:[['ಮಧ್ಯಮೆದುಳು','ಮಸ್ತಿಷ್ಕ ನಾಳ; ಕಾರ್ಪೋರಾ ಕ್ವಾಡ್ರಿಜೆಮಿನಾ'],['ಹಿಮ್ಮೆದುಳು','ಪಾನ್ಸ್, ಅನುಮಸ್ತಿಷ್ಕ, ಮೆಡುಲ್ಲಾ'],['ಮೆಡುಲ್ಲಾ','ಉಸಿರಾಟ, ಹೃದಯ ಪ್ರತಿವರ್ತನ, ಜಠರ ಸ್ರಾವ'],['ಮೆದುಳಿನ ಕಾಂಡ','ಮಧ್ಯಮೆದುಳು + ಪಾನ್ಸ್ + ಮೆಡುಲ್ಲಾ']], f:{s:['ಮಧ್ಯಮೆದುಳು','ಪಾನ್ಸ್','ಮೆಡುಲ್ಲಾ','ಮಿದುಳುಬಳ್ಳಿ']}}]}
""")
append('flashcards/fc-pu1-hi.js', r"""
FC_I18N.hi['pu1-ch18'] = { title:'तंत्रिकीय नियंत्रण एवं समन्वय', ch:'I PUC · अध्याय 18 · तंत्रिकीय नियंत्रण एवं समन्वय', cards:[
 {t:'समन्वय', p:[['समन्वय','अंग परस्पर क्रिया कर एक-दूसरे के पूरक बनते हैं'],['उद्देश्य','समस्थापन बनाए रखना'],['तंत्रिका तंत्र','तेज़, बिंदु-से-बिंदु'],['अंतःस्रावी तंत्र','हार्मोनों द्वारा रासायनिक']]},
 {t:'मानव तंत्रिका तंत्र', p:[['CNS','मस्तिष्क + मेरुरज्जु'],['PNS','CNS से जुड़ी सभी तंत्रिकाएँ'],['अभिवाही','अंग → CNS'],['अपवाही','CNS → अंग']], f:{s:['तंत्रिका तंत्र','CNS + PNS','कायिक + स्वायत्त','अनुकंपी + परानुकंपी']}},
 {t:'न्यूरॉन', p:[['कोशिका काय','कोशिकाद्रव्य, कोशिकांग, निसल कण'],['द्रुमिकाएँ','आवेग को कोशिका काय की ओर लाती हैं'],['तंत्रिकाक्ष','आवेग को दूर ले जाता है; सिनैप्टिक घुंडी पर अंत'],['माइलिन आवरण','श्वान कोशिकाओं से; अंतराल = रैनवियर के नोड']], f:{h:['प्रकार','कहाँ मिलता है'], r:[['बहुध्रुवी','प्रमस्तिष्क वल्कुट'],['द्विध्रुवी','आँख का दृष्टिपटल'],['एकध्रुवी','भ्रूणीय अवस्था']]}},
 {t:'विराम विभव', p:[['विराम झिल्ली','K⁺ के लिए अधिक पारगम्य'],['तंत्रिकाक्षद्रव्य','अधिक K⁺, कम Na⁺, ऋणात्मक प्रोटीन'],['Na⁺-K⁺ पंप','2 K⁺ अंदर पर 3 Na⁺ बाहर'],['ध्रुवित','बाहर धन, अंदर ऋण']]},
 {t:'आवेग संचरण', p:[['उद्दीपन','A पर झिल्ली Na⁺ के लिए मुक्त पारगम्य'],['विध्रुवित','बाहर ऋण, अंदर धन'],['स्थानीय धारा','अंदर A → B; बाहर B → A'],['पुनर्ध्रुवण','K⁺ बाहर; विराम विभव लौटता है']], f:{s:['उद्दीपन','Na⁺ अंदर','क्रिया विभव','धारा A → B','K⁺ बाहर']}},
 {t:'सिनैप्स', p:[['सिनैप्स','पूर्व-सिनैप्टिक + पश्च-सिनैप्टिक झिल्लियाँ'],['विद्युत','झिल्लियाँ बहुत पास; सीधी धारा'],['रासायनिक','सिनैप्टिक दरार; तंत्रिकाप्रेषी'],['नया विभव','उत्तेजक या निरोधी']], f:{h:['','विद्युत','रासायनिक'], r:[['अंतराल','बहुत संकरा','सिनैप्टिक दरार'],['वाहक','धारा','तंत्रिकाप्रेषी'],['गति','तेज़','धीमी'],['आवृत्ति','दुर्लभ','सामान्य']]}},
 {t:'अग्रमस्तिष्क', p:[['भाग','प्रमस्तिष्क, थैलेमस, हाइपोथैलेमस'],['कॉर्पस कैलोसम','दोनों प्रमस्तिष्क गोलार्धों को जोड़ता है'],['थैलेमस','संवेदी और प्रेरक संकेतों का समन्वय'],['हाइपोथैलेमस','शरीर का ताप, भूख, प्यास']]},
 {t:'मध्य और पश्चमस्तिष्क', p:[['मध्यमस्तिष्क','प्रमस्तिष्क तरल नलिका; कॉर्पोरा क्वाड्रिजेमिना'],['पश्चमस्तिष्क','पोंस, अनुमस्तिष्क, मेडुला'],['मेडुला','श्वसन, हृद प्रतिवर्त, जठर स्राव'],['मस्तिष्क स्तंभ','मध्यमस्तिष्क + पोंस + मेडुला']], f:{s:['मध्यमस्तिष्क','पोंस','मेडुला','मेरुरज्जु']}}]}
""")

# ---------------- Activities ----------------
append('activities/acts-pu1.js', r"""
ACTS['pu1-ch18'] = { title:'How Fast Are Your Nerves?', ch:'I PUC · Ch 18 · Neural Control and Coordination', cover:'🧠', color:'#3949AB', page:'pu1-ch18.html',
 hands:[
  {t:'The Ruler Drop Reaction Test', icon:'📏', where:'home', time:'15 minutes',
   concept:'A message has to travel from your eyes to the brain and then out to your finger muscles. The time this takes is your reaction time.',
   need:['A 30 cm ruler','A partner','A table and chair','A notebook to record results'],
   safety:'Catch the ruler gently with your thumb and finger; do not snatch at it or let it hit anyone.',
   steps:['Sit with your forearm resting on the table and your hand just over the edge.','Your partner holds the ruler vertically, with the 0 cm mark between your open thumb and finger.','Without warning, your partner lets go of the ruler.','Catch it as fast as you can and read the cm mark just above your thumb.','Repeat five times, then five more times while counting backwards from 50 aloud.'],
   cols:['Trial','Distance (cm), just catching','Distance (cm), while counting'], rows:5,
   why:'Light from the falling ruler reaches the eye; afferent fibres carry the message to the brain, the brain decides, and efferent fibres carry an order to the muscles of the hand. Each step, including every synapse, takes a little time. Counting aloud keeps the cerebrum busy, so the reaction becomes slower. Reaction time (in seconds) = √(2 × distance in metres ÷ 9.8).',
   qs:['Was your reaction faster with practice? Why?','Why did counting backwards slow you down?','Name the fibres that carry the order from the brain to the finger muscles.'],
   terms:['afferent fibres','efferent fibres','synapse','cerebrum']},
  {t:'Build a Model Neuron', icon:'🔬', where:'lab', time:'30 minutes',
   concept:'A neuron has a cell body, short branched dendrites and one long axon wrapped in a myelin sheath with gaps called nodes of Ranvier.',
   need:['Modelling clay in four colours','Six pipe cleaners or pieces of thick wool','Small beads or grains of rice','A sheet of chart paper and labels'],
   safety:'Keep clay and beads away from your mouth, and wash your hands after the activity.',
   steps:['Roll a ball of clay for the cell body and press a small dark ball into it for the nucleus.','Push in short pipe cleaners with branches on one side for the dendrites.','Attach one long pipe cleaner on the other side for the axon.','Wrap short rolls of a second colour around the axon, leaving small gaps between them.','Split the end of the axon into branches with tiny clay knobs, and press rice grains into the cell body for Nissl’s granules. Label every part.'],
   cols:['Part of the model','What it stands for','Its job'], rows:6,
   why:'Dendrites carry impulses towards the cell body and the axon carries them away to the synaptic knobs. The rolls around the axon stand for the myelin sheath made by Schwann cells, and the gaps are nodes of Ranvier. In a myelinated fibre the impulse jumps from node to node, which makes conduction faster.',
   qs:['Which part carries impulses towards the cell body?','What do the gaps between the rolls stand for?','Where does the axon end, and what is stored there?'],
   terms:['dendrites','axon','myelin sheath','node of Ranvier']}],
 digital:{type:'sort', t:'Which Part of the Brain?', intro:'Tap a job, then tap the part of the brain that does it.',
  bins:['Cerebrum','Thalamus','Hypothalamus','Medulla','Cerebellum'],
  items:[['Memory and communication (association areas)',0],['Two hemispheres joined by the corpus callosum',0],['Outer grey matter with folds',0],['Coordinating centre for sensory and motor signalling',1],['Relays signals to the cerebral cortex',1],['Controls body temperature',2],['Urge for eating and drinking',2],['Contains neurosecretory cells',2],['Controls breathing',3],['Cardiovascular reflexes and gastric secretions',3],['Very convoluted, with space for many more neurons',4],['Part of the hindbrain behind the pons',4]],
  learn:'The cerebrum thinks, remembers and communicates; the thalamus relays sensory and motor signals; the hypothalamus controls temperature, hunger and thirst; the medulla runs breathing, heart reflexes and gastric secretions; the folded cerebellum packs in many more neurons.',
  qs:['Which three parts make up the brain stem?','Which part joins the two cerebral hemispheres?']}};
""")
append('activities/acts-pu1-kn.js', r"""
ACTS_I18N.kn['pu1-ch18'] = { title:'ನಿಮ್ಮ ನರಗಳು ಎಷ್ಟು ವೇಗ?', ch:'I PUC · ಅಧ್ಯಾಯ 18 · ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಹಭಾಗಿತ್ವ',
 hands:[
  {t:'ಅಳತೆಪಟ್ಟಿ ಬೀಳಿಸುವ ಪ್ರತಿಕ್ರಿಯಾ ಪರೀಕ್ಷೆ', time:'15 ನಿಮಿಷ',
   concept:'ಸಂದೇಶ ಕಣ್ಣಿನಿಂದ ಮೆದುಳಿಗೆ, ನಂತರ ಬೆರಳಿನ ಸ್ನಾಯುಗಳಿಗೆ ಹೋಗಬೇಕು. ಇದಕ್ಕೆ ತಗಲುವ ಸಮಯವೇ ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ.',
   need:['30 cm ಅಳತೆಪಟ್ಟಿ','ಒಬ್ಬ ಜೊತೆಗಾರ','ಮೇಜು ಮತ್ತು ಕುರ್ಚಿ','ಫಲಿತಾಂಶ ಬರೆಯಲು ನೋಟ್‌ಬುಕ್'],
   safety:'ಅಳತೆಪಟ್ಟಿಯನ್ನು ಹೆಬ್ಬೆರಳು ಮತ್ತು ಬೆರಳಿನಿಂದ ನಿಧಾನವಾಗಿ ಹಿಡಿಯಿರಿ; ಕಿತ್ತುಕೊಳ್ಳಬೇಡಿ, ಯಾರಿಗೂ ತಾಗದಂತೆ ನೋಡಿ.',
   steps:['ಮುಂದೋಳನ್ನು ಮೇಜಿನ ಮೇಲಿಟ್ಟು, ಕೈ ಅಂಚಿನಿಂದ ಸ್ವಲ್ಪ ಹೊರಗಿರುವಂತೆ ಕುಳಿತುಕೊಳ್ಳಿ.','ಜೊತೆಗಾರ ಅಳತೆಪಟ್ಟಿಯನ್ನು ನೇರವಾಗಿ ಹಿಡಿಯಲಿ; 0 cm ಗುರುತು ನಿಮ್ಮ ತೆರೆದ ಹೆಬ್ಬೆರಳು ಮತ್ತು ಬೆರಳಿನ ನಡುವೆ ಇರಲಿ.','ಮುನ್ಸೂಚನೆ ಇಲ್ಲದೆ ಜೊತೆಗಾರ ಅಳತೆಪಟ್ಟಿ ಬಿಡಲಿ.','ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ ಹಿಡಿದು, ಹೆಬ್ಬೆರಳಿನ ಮೇಲಿನ cm ಗುರುತು ಓದಿ.','ಐದು ಬಾರಿ ಮಾಡಿ; ನಂತರ 50 ರಿಂದ ಹಿಮ್ಮುಖವಾಗಿ ಜೋರಾಗಿ ಎಣಿಸುತ್ತಾ ಇನ್ನೈದು ಬಾರಿ ಮಾಡಿ.'],
   cols:['ಪ್ರಯತ್ನ','ದೂರ (cm), ಕೇವಲ ಹಿಡಿಯುವಾಗ','ದೂರ (cm), ಎಣಿಸುವಾಗ'],
   why:'ಬೀಳುವ ಅಳತೆಪಟ್ಟಿಯ ಬೆಳಕು ಕಣ್ಣಿಗೆ ತಲುಪುತ್ತದೆ; ಅಭಿವಾಹಿ ತಂತುಗಳು ಸಂದೇಶವನ್ನು ಮೆದುಳಿಗೆ ಒಯ್ಯುತ್ತವೆ, ಮೆದುಳು ನಿರ್ಧರಿಸುತ್ತದೆ, ಅಪವಾಹಿ ತಂತುಗಳು ಕೈ ಸ್ನಾಯುಗಳಿಗೆ ಆದೇಶ ಒಯ್ಯುತ್ತವೆ. ಪ್ರತಿ ಹಂತಕ್ಕೂ, ಪ್ರತಿ ಸಿನಾಪ್ಸ್‌ಗೂ ಸ್ವಲ್ಪ ಸಮಯ ಬೇಕು. ಜೋರಾಗಿ ಎಣಿಸುವುದು ಮಹಾಮಸ್ತಿಷ್ಕವನ್ನು ಕಾರ್ಯನಿರತವಾಗಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಕ್ರಿಯೆ ನಿಧಾನವಾಗುತ್ತದೆ. ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ (ಸೆಕೆಂಡು) = √(2 × ಮೀಟರ್‌ನಲ್ಲಿ ದೂರ ÷ 9.8).',
   qs:['ಅಭ್ಯಾಸದಿಂದ ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ವೇಗವಾಯಿತೇ? ಏಕೆ?','ಹಿಮ್ಮುಖ ಎಣಿಕೆ ನಿಮ್ಮನ್ನು ಏಕೆ ನಿಧಾನಗೊಳಿಸಿತು?','ಮೆದುಳಿನಿಂದ ಬೆರಳಿನ ಸ್ನಾಯುಗಳಿಗೆ ಆದೇಶ ಒಯ್ಯುವ ತಂತುಗಳನ್ನು ಹೆಸರಿಸಿ.']},
  {t:'ಮಾದರಿ ನರಕೋಶ ರಚಿಸಿ', time:'30 ನಿಮಿಷ',
   concept:'ನರಕೋಶದಲ್ಲಿ ಕೋಶಕಾಯ, ಸಣ್ಣ ಕವಲೊಡೆದ ಡೆಂಡ್ರೈಟ್‌ಗಳು ಮತ್ತು ಮೈಲಿನ್ ಕವಚ ಸುತ್ತಿದ ಒಂದು ಉದ್ದ ಆಕ್ಸಾನ್ ಇದೆ; ಕವಚದ ಅಂತರಗಳು ರಾನ್ವಿಯರ್ ಗಂಟುಗಳು.',
   need:['ನಾಲ್ಕು ಬಣ್ಣಗಳ ಮಾಡೆಲಿಂಗ್ ಮಣ್ಣು','ಆರು ಪೈಪ್ ಕ್ಲೀನರ್ ಅಥವಾ ದಪ್ಪ ಉಣ್ಣೆಯ ತುಂಡುಗಳು','ಸಣ್ಣ ಮಣಿಗಳು ಅಥವಾ ಅಕ್ಕಿ ಕಾಳುಗಳು','ಚಾರ್ಟ್ ಕಾಗದ ಮತ್ತು ಲೇಬಲ್‌ಗಳು'],
   safety:'ಮಣ್ಣು ಮತ್ತು ಮಣಿಗಳನ್ನು ಬಾಯಿಗೆ ಹಾಕಬೇಡಿ; ಚಟುವಟಿಕೆಯ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.',
   steps:['ಕೋಶಕಾಯಕ್ಕಾಗಿ ಮಣ್ಣಿನ ಉಂಡೆ ಮಾಡಿ, ಕೋಶಕೇಂದ್ರಕ್ಕಾಗಿ ಸಣ್ಣ ಕಪ್ಪು ಉಂಡೆ ಒತ್ತಿ.','ಒಂದು ಬದಿಯಲ್ಲಿ ಡೆಂಡ್ರೈಟ್‌ಗಳಿಗಾಗಿ ಕವಲುಗಳಿರುವ ಸಣ್ಣ ಪೈಪ್ ಕ್ಲೀನರ್ ಚುಚ್ಚಿ.','ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ ಆಕ್ಸಾನ್‌ಗಾಗಿ ಒಂದು ಉದ್ದ ಪೈಪ್ ಕ್ಲೀನರ್ ಜೋಡಿಸಿ.','ಆಕ್ಸಾನ್ ಸುತ್ತ ಎರಡನೇ ಬಣ್ಣದ ಸಣ್ಣ ಸುರುಳಿಗಳನ್ನು ಸುತ್ತಿ, ನಡುವೆ ಸಣ್ಣ ಅಂತರ ಬಿಡಿ.','ಆಕ್ಸಾನ್ ತುದಿಯನ್ನು ಸಣ್ಣ ಮಣ್ಣಿನ ಗುಬ್ಬಿಗಳಿರುವ ಕವಲುಗಳಾಗಿ ಮಾಡಿ; ನಿಸ್ಸಲ್‌ನ ಕಣಗಳಿಗಾಗಿ ಕೋಶಕಾಯದಲ್ಲಿ ಅಕ್ಕಿ ಕಾಳು ಒತ್ತಿ. ಎಲ್ಲ ಭಾಗಗಳಿಗೆ ಹೆಸರು ಬರೆಯಿರಿ.'],
   cols:['ಮಾದರಿಯ ಭಾಗ','ಅದು ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ','ಅದರ ಕೆಲಸ'],
   why:'ಡೆಂಡ್ರೈಟ್‌ಗಳು ಆವೇಗವನ್ನು ಕೋಶಕಾಯದ ಕಡೆಗೆ, ಆಕ್ಸಾನ್ ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿಗಳ ಕಡೆಗೆ ಒಯ್ಯುತ್ತವೆ. ಆಕ್ಸಾನ್ ಸುತ್ತಲಿನ ಸುರುಳಿಗಳು ಶ್ವಾನ್ ಕೋಶಗಳು ಮಾಡಿದ ಮೈಲಿನ್ ಕವಚ; ಅಂತರಗಳು ರಾನ್ವಿಯರ್ ಗಂಟುಗಳು. ಮೈಲಿನ್ ಇರುವ ತಂತುವಿನಲ್ಲಿ ಆವೇಗ ಗಂಟಿನಿಂದ ಗಂಟಿಗೆ ಜಿಗಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ವಹನ ವೇಗವಾಗುತ್ತದೆ.',
   qs:['ಯಾವ ಭಾಗ ಆವೇಗವನ್ನು ಕೋಶಕಾಯದ ಕಡೆಗೆ ಒಯ್ಯುತ್ತದೆ?','ಸುರುಳಿಗಳ ನಡುವಿನ ಅಂತರಗಳು ಏನನ್ನು ಸೂಚಿಸುತ್ತವೆ?','ಆಕ್ಸಾನ್ ಎಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ, ಅಲ್ಲಿ ಏನು ಸಂಗ್ರಹವಾಗಿದೆ?']}],
 digital:{t:'ಮೆದುಳಿನ ಯಾವ ಭಾಗ?', intro:'ಒಂದು ಕೆಲಸವನ್ನು ಒತ್ತಿ, ನಂತರ ಅದನ್ನು ಮಾಡುವ ಮೆದುಳಿನ ಭಾಗವನ್ನು ಒತ್ತಿ.',
  bins:['ಮಹಾಮಸ್ತಿಷ್ಕ','ಥಲಾಮಸ್','ಹೈಪೋಥಲಾಮಸ್','ಮೆಡುಲ್ಲಾ','ಅನುಮಸ್ತಿಷ್ಕ'],
  items:['ನೆನಪು ಮತ್ತು ಸಂವಹನ (ಸಹಯೋಗ ಪ್ರದೇಶಗಳು)','ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್ ಜೋಡಿಸಿದ ಎರಡು ಗೋಳಾರ್ಧಗಳು','ಮಡಿಕೆಗಳಿರುವ ಹೊರಗಿನ ಬೂದು ದ್ರವ್ಯ','ಸಂವೇದನಾ ಮತ್ತು ಚಲನಾ ಸಂಕೇತಗಳ ಸಮನ್ವಯ ಕೇಂದ್ರ','ಸಂಕೇತಗಳನ್ನು ಮಹಾಮಸ್ತಿಷ್ಕ ವಲ್ಕಕ್ಕೆ ಸಾಗಿಸುತ್ತದೆ','ದೇಹದ ತಾಪಮಾನ ನಿಯಂತ್ರಿಸುತ್ತದೆ','ತಿನ್ನುವ ಮತ್ತು ಕುಡಿಯುವ ಬಯಕೆ','ನರಸ್ರಾವಕ ಕೋಶಗಳಿವೆ','ಉಸಿರಾಟ ನಿಯಂತ್ರಿಸುತ್ತದೆ','ಹೃದಯ ಪ್ರತಿವರ್ತನಗಳು ಮತ್ತು ಜಠರ ಸ್ರಾವಗಳು','ತುಂಬಾ ಮಡಿಕೆಯಾಗಿದೆ, ಹೆಚ್ಚು ನರಕೋಶಗಳಿಗೆ ಸ್ಥಳ','ಪಾನ್ಸ್‌ನ ಹಿಂದಿರುವ ಹಿಮ್ಮೆದುಳಿನ ಭಾಗ'],
  learn:'ಮಹಾಮಸ್ತಿಷ್ಕ ಯೋಚಿಸುತ್ತದೆ, ನೆನಪಿಡುತ್ತದೆ, ಸಂವಹನ ಮಾಡುತ್ತದೆ; ಥಲಾಮಸ್ ಸಂವೇದನಾ ಮತ್ತು ಚಲನಾ ಸಂಕೇತಗಳನ್ನು ಸಾಗಿಸುತ್ತದೆ; ಹೈಪೋಥಲಾಮಸ್ ತಾಪಮಾನ, ಹಸಿವು, ಬಾಯಾರಿಕೆ ನಿಯಂತ್ರಿಸುತ್ತದೆ; ಮೆಡುಲ್ಲಾ ಉಸಿರಾಟ, ಹೃದಯ ಪ್ರತಿವರ್ತನ ಮತ್ತು ಜಠರ ಸ್ರಾವ ನಡೆಸುತ್ತದೆ; ಮಡಿಕೆಯ ಅನುಮಸ್ತಿಷ್ಕದಲ್ಲಿ ಹೆಚ್ಚು ನರಕೋಶಗಳಿವೆ.',
  qs:['ಮೆದುಳಿನ ಕಾಂಡವನ್ನು ರೂಪಿಸುವ ಮೂರು ಭಾಗಗಳು ಯಾವುವು?','ಎರಡು ಮಹಾಮಸ್ತಿಷ್ಕ ಗೋಳಾರ್ಧಗಳನ್ನು ಜೋಡಿಸುವ ಭಾಗ ಯಾವುದು?']}};
""")
append('activities/acts-pu1-hi.js', r"""
ACTS_I18N.hi['pu1-ch18'] = { title:'तुम्हारी तंत्रिकाएँ कितनी तेज़ हैं?', ch:'I PUC · अध्याय 18 · तंत्रिकीय नियंत्रण एवं समन्वय',
 hands:[
  {t:'पैमाना गिराकर प्रतिक्रिया परीक्षण', time:'15 मिनट',
   concept:'संदेश को आँख से मस्तिष्क और फिर उँगली की पेशियों तक जाना होता है। इसमें लगने वाला समय तुम्हारा प्रतिक्रिया समय है।',
   need:['30 cm का पैमाना','एक साथी','मेज़ और कुर्सी','परिणाम लिखने के लिए नोटबुक'],
   safety:'पैमाने को अँगूठे और उँगली से धीरे से पकड़ो; झपटो मत, और ध्यान रखो कि किसी को न लगे।',
   steps:['अग्रबाहु मेज़ पर टिकाकर बैठो, हाथ किनारे से थोड़ा बाहर रहे।','साथी पैमाना सीधा पकड़े, 0 cm का निशान तुम्हारे खुले अँगूठे और उँगली के बीच हो।','बिना बताए साथी पैमाना छोड़ दे।','जितनी जल्दी हो सके पकड़ो और अँगूठे के ठीक ऊपर का cm निशान पढ़ो।','पाँच बार करो, फिर 50 से उल्टी गिनती ज़ोर से बोलते हुए पाँच बार और करो।'],
   cols:['प्रयास','दूरी (cm), केवल पकड़ते समय','दूरी (cm), गिनती बोलते समय'],
   why:'गिरते पैमाने का प्रकाश आँख तक पहुँचता है; अभिवाही तंतु संदेश मस्तिष्क तक ले जाते हैं, मस्तिष्क निर्णय लेता है, और अपवाही तंतु हाथ की पेशियों तक आदेश ले जाते हैं। हर चरण, हर सिनैप्स में थोड़ा समय लगता है। ज़ोर से गिनती बोलना प्रमस्तिष्क को व्यस्त रखता है, इसलिए प्रतिक्रिया धीमी हो जाती है। प्रतिक्रिया समय (सेकंड) = √(2 × मीटर में दूरी ÷ 9.8)।',
   qs:['क्या अभ्यास से तुम्हारी प्रतिक्रिया तेज़ हुई? क्यों?','उल्टी गिनती ने तुम्हें धीमा क्यों किया?','मस्तिष्क से उँगली की पेशियों तक आदेश ले जाने वाले तंतुओं का नाम बताओ।']},
  {t:'न्यूरॉन का मॉडल बनाओ', time:'30 मिनट',
   concept:'न्यूरॉन में कोशिका काय, छोटी शाखित द्रुमिकाएँ और माइलिन आवरण से ढका एक लंबा तंत्रिकाक्ष होता है; आवरण के अंतराल रैनवियर के नोड हैं।',
   need:['चार रंगों की मॉडलिंग क्ले','छह पाइप क्लीनर या मोटे ऊन के टुकड़े','छोटे मोती या चावल के दाने','चार्ट पेपर और लेबल'],
   safety:'क्ले और मोती मुँह में न डालें; गतिविधि के बाद हाथ धोएँ।',
   steps:['कोशिका काय के लिए क्ले की गेंद बनाओ और केंद्रक के लिए उसमें छोटी गहरी गेंद दबाओ।','एक ओर द्रुमिकाओं के लिए शाखाओं वाले छोटे पाइप क्लीनर लगाओ।','दूसरी ओर तंत्रिकाक्ष के लिए एक लंबा पाइप क्लीनर जोड़ो।','तंत्रिकाक्ष पर दूसरे रंग के छोटे रोल लपेटो, बीच में छोटे अंतराल छोड़ो।','तंत्रिकाक्ष के सिरे को छोटी क्ले घुंडियों वाली शाखाओं में बाँटो, और निसल कणों के लिए कोशिका काय में चावल दबाओ। हर भाग पर लेबल लगाओ।'],
   cols:['मॉडल का भाग','यह किसे दर्शाता है','इसका काम'],
   why:'द्रुमिकाएँ आवेग को कोशिका काय की ओर, और तंत्रिकाक्ष उसे सिनैप्टिक घुंडियों की ओर ले जाता है। तंत्रिकाक्ष के रोल श्वान कोशिकाओं से बने माइलिन आवरण को, और अंतराल रैनवियर के नोड को दर्शाते हैं। माइलिनित तंतु में आवेग एक नोड से दूसरे नोड पर कूदता है, इसलिए संचरण तेज़ होता है।',
   qs:['कौन-सा भाग आवेग को कोशिका काय की ओर लाता है?','रोलों के बीच के अंतराल किसे दर्शाते हैं?','तंत्रिकाक्ष कहाँ समाप्त होता है, और वहाँ क्या संग्रहित है?']}],
 digital:{t:'मस्तिष्क का कौन-सा भाग?', intro:'एक काम पर टैप करो, फिर उसे करने वाले मस्तिष्क के भाग पर टैप करो।',
  bins:['प्रमस्तिष्क','थैलेमस','हाइपोथैलेमस','मेडुला','अनुमस्तिष्क'],
  items:['स्मृति और संचार (साहचर्य क्षेत्र)','कॉर्पस कैलोसम से जुड़े दो गोलार्ध','सिलवटों वाला बाहरी धूसर द्रव्य','संवेदी और प्रेरक संकेतों का समन्वय केंद्र','संकेतों को प्रमस्तिष्क वल्कुट तक पहुँचाता है','शरीर का ताप नियंत्रित करता है','खाने और पीने की इच्छा','तंत्रिकास्रावी कोशिकाएँ होती हैं','श्वसन नियंत्रित करता है','हृद प्रतिवर्त और जठर स्राव','बहुत सिलवटदार, अधिक न्यूरॉनों के लिए स्थान','पोंस के पीछे पश्चमस्तिष्क का भाग'],
  learn:'प्रमस्तिष्क सोचता, याद रखता और संचार करता है; थैलेमस संवेदी और प्रेरक संकेत आगे भेजता है; हाइपोथैलेमस ताप, भूख और प्यास नियंत्रित करता है; मेडुला श्वसन, हृद प्रतिवर्त और जठर स्राव चलाता है; सिलवटदार अनुमस्तिष्क में बहुत अधिक न्यूरॉन होते हैं।',
  qs:['मस्तिष्क स्तंभ किन तीन भागों से बनता है?','कौन-सा भाग दोनों प्रमस्तिष्क गोलार्धों को जोड़ता है?']}};
""")

# ---------------- Game Zone ----------------
insert_before('games/riddles.js', " {id:'pu2-ch1'", r""" {id:'pu1-ch18', pu:1, ch:18, t:'Neural Control and Coordination', page:'pu1-ch18.html', r:[
  ['Neuron',['I am a cell.','I can detect, receive and transmit stimuli.','I have dendrites and an axon.'],['Nephron','Schwann cell','Muscle fibre']],
  ['Axon',['I am the long fibre of a neuron.','I carry impulses away from the cell body.','I end in synaptic knobs.'],['Dendrite','Cell body','Nucleus']],
  ['Dendrites',['We are short and branched.','We carry impulses towards the cell body.','We contain Nissl’s granules.'],['Axon','Myelin sheath','Synaptic knob']],
  ['Schwann cell',['I wrap around an axon.','I make the myelin sheath.','Gaps between us are nodes of Ranvier.'],['Neuron','Nissl’s granule','Receptor']],
  ['Synapse',['I am a junction between two neurons.','I may have a cleft.','I can be electrical or chemical.'],['Node of Ranvier','Ganglion','Axon hillock']],
  ['Hypothalamus',['I lie at the base of the thalamus.','I control body temperature.','I make you hungry and thirsty.'],['Cerebellum','Pons','Medulla']],
  ['Medulla',['I am part of the hindbrain.','I connect to the spinal cord.','I control breathing and heart reflexes.'],['Thalamus','Cerebrum','Midbrain']],
  ['Corpus callosum',['I am a band of nerve fibres.','I join the two cerebral hemispheres.','I lie deep in the cerebrum.'],['Cerebral aqueduct','Pons','Spinal cord']],
 ]},
""", marker="id:'pu1-ch18'")
insert_before('games/riddles-more.js', " 'pu2-ch1':[", r""" 'pu1-ch18':[
  ['Node of Ranvier',['I am a gap.','I lie between two myelin sheaths.','Impulses jump from one of me to the next.'],['Synaptic cleft','Schwann cell','Axon terminal']],
  ['Neurotransmitter',['I am a chemical.','Synaptic vesicles release me.','I bind to receptors on the next neuron.'],['Hormone','Enzyme','Myelin']],
  ['Bipolar neuron',['I have one axon and one dendrite.','I am found in the retina of the eye.','I am neither multipolar nor unipolar.'],['Multipolar neuron','Unipolar neuron','Schwann cell']],
  ['Sodium-potassium pump',['I am a membrane protein.','I send 3 Na⁺ out for 2 K⁺ in.','I keep the resting potential.'],['Proton pump','Calcium channel','Receptor']],
  ['Action potential',['I appear when Na⁺ rushes in.','The inside of the axon turns positive in me.','I am also called the nerve impulse.'],['Resting potential','Synaptic delay','Osmosis']],
  ['Thalamus',['I am part of the forebrain.','I am wrapped by the cerebrum.','I coordinate sensory and motor signals.'],['Hypothalamus','Medulla','Pons']],
  ['Cerebellum',['I am part of the hindbrain.','My surface is very convoluted.','I hold space for many more neurons.'],['Cerebrum','Thalamus','Midbrain']],
  ['Limbic system',['I include the amygdala and hippocampus.','I am in the inner parts of the cerebrum.','I deal with emotions and motivation.'],['Brain stem','Corpora quadrigemina','Cerebral aqueduct']],
 ],
""", marker="'pu1-ch18':[")
insert_before('games/words.js', " 'pu2-ch1':[", r""" 'pu1-ch18':[['NEURON','Cell that detects and transmits stimuli'],['AXON','Long fibre that carries impulses away'],['SYNAPSE','Junction between two neurons'],['MYELIN','Sheath made by Schwann cells'],['MEDULLA','Controls breathing and heart reflexes'],['THALAMUS','Sensory and motor relay centre'],['CEREBRUM','Largest part of the forebrain'],['PONS','Fibre tracts of the hindbrain'],['AFFERENT','Fibres that carry impulses to the CNS'],['RETINA','Has bipolar neurons']],
""", marker="'pu1-ch18':[")
insert_before('games/words-more.js', " 'pu2-ch1':[", r""" 'pu1-ch18':[['DENDRITE','Branch that carries impulses towards the cell body'],['EFFERENT','Fibres that carry orders from the CNS'],['CEREBELLUM','Very convoluted part of the hindbrain'],['HYPOTHALAMUS','Controls temperature, hunger and thirst'],['HOMEOSTASIS','Steady internal state'],['GANGLIA','Insects have these with the brain'],['DEPOLARISED','Inside positive, outside negative'],['AUTONOMIC','Runs involuntary organs'],['HYDRA','Has just a network of neurons'],['SODIUM','Ion that rushes in at site A']],
""", marker="'pu1-ch18':[")
insert_before('games/sequences.js', " {id:'embryo-sac'", r""" {id:'impulse-steps', ch:'pu1-ch18', t:'A nerve impulse at one site', s:['The membrane is polarised at rest','A stimulus makes it permeable to Na⁺','Na⁺ rushes in and the membrane depolarises','An action potential is generated','K⁺ moves out and the resting potential is restored']},
 {id:'impulse-path', ch:'pu1-ch18', t:'Path of an impulse through a neuron', s:['Dendrites receive the stimulus','The cell body passes it on','The axon conducts the impulse','The impulse reaches the axon terminal','The synaptic knob releases neurotransmitters']},
 {id:'chemical-synapse', ch:'pu1-ch18', t:'Transmission across a chemical synapse', s:['The impulse arrives at the axon terminal','Synaptic vesicles move to the membrane','Neurotransmitters are released into the cleft','They bind to receptors on the post-synaptic membrane','Ion channels open and a new potential forms']},
 {id:'brain-top-down', ch:'pu1-ch18', t:'Brain parts from top to spinal cord', s:['Cerebrum','Thalamus and hypothalamus','Midbrain','Pons','Medulla oblongata','Spinal cord']},
""", marker="ch:'pu1-ch18'")
insert_before('zone/content.js', " {t:'Robert Brown discovered", r""" {t:'The Na⁺-K⁺ pump sends out 3 sodium ions for every 2 potassium ions it brings into a neuron.', c:'pu1-ch18'},
 {t:'In a myelinated fibre the impulse jumps from one node of Ranvier to the next, which makes conduction faster.', c:'pu1-ch18'},
 {t:'The neural system of Hydra is just a network of neurons, with no brain at all.', c:'pu1-ch18'},
 {t:'Bipolar neurons, with one axon and one dendrite, are found in the retina of the eye.', c:'pu1-ch18'},
 {t:'The corpus callosum is a thick band of nerve fibres that joins the left and right cerebral hemispheres.', c:'pu1-ch18'},
 {t:'The cerebellum is so deeply folded that it gives extra space for many more neurons.', c:'pu1-ch18'},
""", marker="c:'pu1-ch18'")
s = open('zone/content.js', encoding='utf-8').read()
if "ch:'pu1-ch18'" not in s:
    i = s.index('ZONE.MEMES'); j = s.rindex('];', 0, i)
    add = r""",
 {a:'Neuron', o:['Neuron','Nephron','Alveolus','Muscle fibre'], c:['I am a cell','I detect, receive and transmit stimuli','I have dendrites and an axon','I am the unit of the neural system'], ch:'pu1-ch18', e:'🔬'},
 {a:'Synapse', o:['Synapse','Node of Ranvier','Ganglion','Myelin'], c:['I am a junction','I link two neurons','I can be electrical or chemical','Neurotransmitters cross me'], ch:'pu1-ch18', e:'🔌'},
 {a:'Hypothalamus', o:['Hypothalamus','Cerebellum','Pons','Medulla'], c:['I am part of the forebrain','I lie at the base of the thalamus','I control body temperature','I make you hungry and thirsty'], ch:'pu1-ch18', e:'🌡️'},
 {a:'Medulla', o:['Medulla','Thalamus','Cerebrum','Corpus callosum'], c:['I am part of the hindbrain','I connect to the spinal cord','I control breathing','I run cardiovascular reflexes'], ch:'pu1-ch18', e:'🫁'}
"""
    k = s.rindex('}', 0, j) + 1
    s = s[:k] + add.rstrip('\n') + s[k:]
    open('zone/content.js', 'w', encoding='utf-8').write(s); print('clues added')
s = open('zone/fact-card.js', encoding='utf-8').read()
if 'pu1-ch18' not in s:
    old = "'pu1-ch13':'Plant Growth and Development'"
    assert old in s
    s = s.replace(old, old + ",'pu1-ch18':'Neural Control and Coordination'")
    open('zone/fact-card.js', 'w', encoding='utf-8').write(s); print('fact-card')

# Zone question bank: 60 questions from the Ch18 KCET and MCQ banks (the built page keeps the shuffled answer keys)
B = json.load(open('zone/bank-pu1.json', encoding='utf-8'))
if not any(c['id'] == 'pu1-ch18' for c in B['chapters']):
    page = open('pu1-ch18.html', encoding='utf-8').read()
    kc = json.loads(re.search(r'^const KCET_QUESTIONS = (.*);$', page, re.M).group(1))
    data = json.loads(re.search(r'^const DATA = (.*);$', page, re.M).group(1))
    qs = [{'c': 'pu1-ch18', 'q': x['q'].replace('\n', ' '), 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']} for x in kc if x['format'] not in ('matching', 'diagram')]
    need = 60 - len(qs)
    for t in [x['id'] for x in data['topics']]:
        for x in [m for m in data['mcq'] if m['topic'] == t][14:14 + max(1, need // 8 + 1)]:
            if len(qs) < 60: qs.append({'c': 'pu1-ch18', 'q': x['q'], 'o': x['options'], 'a': x['answer'], 'e': x['exp'], 'd': x['difficulty']})
    qs = qs[:60]
    B['chapters'].append({'id': 'pu1-ch18', 'pu': 1, 'ch': 18, 'title': 'Neural Control and Coordination', 'page': 'pu1-ch18.html', 'n': len(qs)})
    B['q'].extend(qs)
    json.dump(B, open('zone/bank-pu1.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('zone bank +', len(qs))
