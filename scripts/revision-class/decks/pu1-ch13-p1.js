/* PU-I Biology Chapter 13 (Plant Growth and Development), revision class Part 1 of 2: growth, differentiation and development (13.1 to 13.3).
   Facts follow NCERT Biology Class XI, Chapter 13 (2026-27 reprint). PYQs are the app's own transcribed NEET/KCET questions (pyq/*.js).
   Each slide: type + content + `min` (minutes to spend) + `note` (speaker notes); clock times are filled in by deck-util.finish(). */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch13', n: 13, name: 'Plant Growth and Development', part: 'Part 1',
  title: 'Plant Growth and Development · Part 1', sub: 'Growth, phases, growth rates, differentiation and development',
  date: '2026-12-26', dateLabel: 'Sat 26 Dec',
  desc: 'Part 1 of the Chapter 13 revision class: growth and how it is measured, phases of growth, arithmetic and geometric growth, the sigmoid curve, conditions for growth, differentiation, development and plasticity.',
  t1: 'Plant Growth &', t2: 'Development · Part 1', big: 112, coverSub: '1-Hour Revision', coverFig: 'fig-13-1',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Board questions'],
  next: 'Part 2 · PGRs · Tue 29 Dec'
};
const PARTS = [
  { n: 1, title: 'Growth: The Basics', ic: '🌱' },
  { n: 2, title: 'Phases of Growth', ic: '📏' },
  { n: 3, title: 'Arithmetic & Geometric Growth', ic: '🧮' },
  { n: 4, title: 'Sigmoid Curve & Growth Conditions', ic: '📈' },
  { n: 5, title: 'Differentiation & Its Types', ic: '🔁' },
  { n: 6, title: 'Development & Plasticity', ic: '🍃' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Chapter 13 is done in two classes. Today, Part 1: growth, how we measure it, its phases and rates, then differentiation, development and plasticity. Next class: the five plant growth regulators. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 1, parts: PARTS,
    note: 'Show the seven parts and their times. There are three recall rounds, a PYQ after most parts, one numerical, and a rapid-fire round at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['What growth is', 'Open form of growth: meristems', 'How growth is measured'],
    'Part 1, about eight minutes.'),
  { type: 'fig', title: 'From Seed to', hl: 'Seedling', part: 1, min: 1.5, fig: 'fig-13-1', cap: 'NCERT · FIG. 13.1 · BEAN',
    pts: [
      ['🌱', 'Germination → <b>seedling</b> in bean'],
      ['🪝', 'Labels: <b>epicotyl hook</b>, hypocotyl'],
      ['🫘', '<b>Cotyledons</b> and seed coat'],
      ['🧩', 'Organs form in <b>order</b>, step by step']
    ],
    note: 'Open with the NCERT figure. A plant starts from a zygote, grows into roots, stems, leaves, flowers and fruits in a definite order. Point to the soil line, cotyledon, hypocotyl, seed coat, epicotyl hook, epicotyl. These labels can come in a diagram question.' },
  { type: 'pts', title: 'What is', hl: 'Growth?', part: 1, min: 1.5,
    pts: [
      ['📈', '<b>Irreversible permanent increase</b> in size'],
      ['🧱', 'Of an organ, its parts or one <b>cell</b>'],
      ['⚡', 'Uses energy: <b>anabolic + catabolic</b>'],
      ['🍃', 'Leaf expansion <b>is</b> growth']
    ],
    note: 'Write the definition on the board; it is a one-mark board question. The key words are irreversible and permanent. NCERT asks: is the swelling of a piece of wood in water growth? No: it is reversible swelling, with no increase in living material. Growth is accompanied by metabolic processes that use energy.' },
  { type: 'pts', title: 'Growth is', hl: 'Indeterminate', part: 1, min: 2, fig: 'fig-13-2', cap: 'NCERT · FIG. 13.2',
    pts: [
      ['♾️', 'Plants grow <b>throughout life</b>'],
      ['🔁', '<b>Meristems</b>: divide and self-perpetuate'],
      ['🆕', 'New cells always added = <b>open form</b>'],
      ['↕️', '<b>Primary</b>: apical meristems · <b>secondary</b>: cambium']
    ],
    note: 'Point to the figure: shoot apical meristem, root apical meristem, vascular cambium; arrows show direction of growth. Primary growth: root and shoot apical meristems elongate the plant along its axis. Secondary growth: in dicots and gymnosperms the lateral meristems, vascular cambium and cork cambium, appear later and increase the girth.' },
  { type: 'pts', title: 'Growth is', hl: 'Measurable', part: 1, min: 1.5,
    pts: [
      ['⚖️', '<b>Fresh weight, dry weight</b>, length'],
      ['📐', '<b>Area, volume, cell number</b>'],
      ['🌽', 'Maize root tip: <b>17,500+ cells/hour</b>'],
      ['🍉', 'Watermelon cells: <b>3,50,000×</b> bigger']
    ],
    note: 'At cell level growth is an increase in protoplasm. That is hard to measure directly, so we measure something proportional to it. Maize root apical meristem: cell number. Watermelon: cell size. Pollen tube: length. Dorsiventral leaf: surface area. These two numbers are favourite MCQ facts.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['Meristematic, elongation, maturation', 'The parallel line technique', 'Features of each phase'],
    'Part 2, about seven minutes.'),
  { type: 'fig', title: 'Detecting the', hl: 'Elongation Zone', part: 2, min: 1.5, fig: 'fig-13-3', cap: 'NCERT · FIG. 13.3',
    pts: [
      ['📏', '<b>Parallel line technique</b>'],
      ['🔤', 'Zones <b>A–D</b> just behind the apex'],
      ['📈', 'A–D <b>elongated the most</b>'],
      ['🌱', 'Three phases seen at <b>root tips</b>']
    ],
    note: 'Lines are drawn at equal spaces on a young root and checked later. The spaces just behind the apex (A, B, C, D) have stretched the most: that is the zone of elongation. Use this figure to introduce the three phases on the next slide.' },
  { type: 'table', title: 'Three Phases', hl: 'of Growth', part: 2, min: 2.5,
    head: ['Phase', 'Where', 'Cell features'],
    rows: [
      ['Meristematic', 'Root and shoot <b>apex</b>', 'Rich protoplasm, <b>large nuclei</b>, thin walls, plasmodesmata'],
      ['Elongation', 'Just behind the meristem', '<b>Vacuolation</b>, enlargement, new wall deposition'],
      ['Maturation', 'Further from the apex', '<b>Maximal size</b>: wall thickening']
    ],
    tip: 'Walls in the meristematic phase are <b>primary</b>, thin and cellulosic.',
    note: 'Meristematic cells: constantly dividing, rich in protoplasm, large conspicuous nuclei, thin primary cellulosic walls with abundant plasmodesmatal connections. Elongation: increased vacuolation, cell enlargement, new cell wall deposition. Maturation: cells reach maximal size by wall thickening and protoplasmic changes; most tissues you studied are in this phase.' },
  ...pyq({ part: 2, min: 0.75, ex: 'NEET 2026',
    q: 'Which one of the following is <b>not</b> a characteristic of plant cells in the phase of elongation?',
    o: ['New cell wall deposition', 'Cell enlargement', 'Increased vacuolation', 'Large conspicuous nuclei'], a: 3,
    x: 'Large conspicuous nuclei belong to the <b>meristematic</b> phase.',
    note: '30 seconds. Point back at the table.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Growth rate', 'Arithmetic vs geometric growth', 'The two equations', 'A numerical from RE-NEET 2026'],
    'Part 3, the biggest part: about eleven minutes.'),
  { type: 'pts', title: 'Growth Rate:', hl: 'Two Ways', part: 3, min: 2, fig: 'fig-13-4', cap: 'NCERT · FIG. 13.4',
    pts: [
      ['⏱', 'Growth per unit time = <b>growth rate</b>'],
      ['➕', '<b>Arithmetic</b>: one daughter cell divides'],
      ['✖️', '<b>Geometric</b>: <b>both</b> daughter cells divide'],
      ['🧫', 'Embryo: geometric phase, then arithmetic']
    ],
    note: 'Figure 13.4: (a) arithmetic, (b) geometric, (c) embryo. In arithmetic growth, after mitosis only one daughter cell continues to divide while the other differentiates and matures. In geometric growth both progeny cells keep dividing. In the embryo, first all cells divide (geometric phase), then some lose the capacity to divide (arithmetic phase). KCET 2019 asked exactly this figure.' },
  { type: 'formula', title: 'The Two', hl: 'Growth Equations', part: 3, min: 3,
    cards: [
      { h: 'Arithmetic growth', f: 'L<sub>t</sub> = L<sub>0</sub> + rt', pts: [['L<sub>t</sub>', 'length at time t'], ['L<sub>0</sub>', 'length at time zero'], ['r', 'growth rate per unit time'], ['📈', 'Plot: a <b>straight line</b>']] },
      { h: 'Geometric growth', f: 'W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>', pts: [['W<sub>1</sub>', 'final size'], ['W<sub>0</sub>', 'initial size'], ['r', '<b>relative growth rate</b>'], ['e', 'base of natural logarithms']] }
    ],
    tip: 'In geometric growth r is also called the <b>efficiency index</b>; W<sub>1</sub> depends on W<sub>0</sub>.',
    note: 'Write both equations on the board. Arithmetic: simplest example is a root elongating at a constant rate; length against time gives a linear curve. Geometric (exponential): r is the relative growth rate, the ability of the plant to produce new plant material, called the efficiency index. So the final size depends on the initial size.' },
  { type: 'figs', title: 'Linear vs', hl: 'Sigmoid Curve', part: 3, min: 1.5,
    figs: [['fig-13-5', 'NCERT · FIG. 13.5 · ARITHMETIC: LINEAR'], ['fig-13-6', 'NCERT · FIG. 13.6 · GEOMETRIC: SIGMOID']],
    note: 'Compare the two shapes. Arithmetic growth gives a straight line of length against time. Geometric growth gives an S-shaped (sigmoid) curve: lag, exponential, stationary. This comparison is a 2-mark board question: arithmetic vs geometric growth.' },
  ...pyq({ part: 3, min: 1.25, ex: 'RE-NEET 2026',
    q: 'Length of the stem at time 0 is <b>20 cm</b>. The arithmetic growth rate is <b>30 cm per day</b>. What is the length of the stem at the end of the <b>7th day</b>?',
    o: ['230 cm', '460 cm', '50 cm', '170 cm'], a: 0,
    x: 'L<sub>t</sub> = L<sub>0</sub> + rt = 20 + 30 × 7 = <b>230 cm</b>.',
    note: 'One minute. Let students work it in the notebook with the formula.', anote: 'Answer A. Show the substitution on the board: 20 + 210 = 230.' }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Lag, log and stationary phases', 'Absolute vs relative growth rate', 'Conditions for growth'],
    'Part 4, about ten minutes.'),
  { type: 'pts', title: 'The Sigmoid', hl: 'Growth Curve', part: 4, min: 2.5, fig: 'fig-13-6', cap: 'NCERT · FIG. 13.6',
    pts: [
      ['🐢', '<b>Lag phase</b>: slow at first'],
      ['🚀', '<b>Log</b> (exponential) phase: rapid'],
      ['⏸', '<b>Stationary phase</b>: nutrients limited'],
      ['🌳', 'Typical of cells, tissues, organs']
    ],
    note: 'Draw the S-curve with the class: size or weight of the organ on the Y-axis, time on the X-axis. In the log phase both progeny cells keep dividing; with limited nutrient supply growth slows to a stationary phase. A sigmoid curve is characteristic of a living organism growing in a natural environment. Board 3-mark: sigmoid curve with diagram.' },
  ...pyq({ part: 4, min: 0.5, ex: 'AIPMT 2015',
    q: 'The typical growth curve in plants is',
    o: ['Stair-step shaped', 'Parabolic', 'Sigmoid', 'Linear'], a: 2,
    x: 'Lag → log → stationary gives an <b>S-shaped</b> curve.',
    note: '15 seconds.' }),
  { type: 'pts', title: 'Absolute vs', hl: 'Relative Growth Rate', part: 4, min: 2, fig: 'fig-13-7', cap: 'NCERT · FIG. 13.7',
    pts: [
      ['📏', '<b>Absolute</b>: total growth per unit time'],
      ['⚖️', '<b>Relative</b>: per unit initial size'],
      ['🍃', 'A and B both gain <b>5 cm²</b>'],
      ['🏆', 'A (5 → 10 cm²) has higher <b>relative</b> rate']
    ],
    note: 'NCERT asks: which leaf has the higher relative growth rate and why? Both leaves gain the same 5 square centimetres, so absolute growth is equal. Leaf A doubled from 5 to 10, but leaf B went from 50 to 55, only one tenth more. So A has the much higher relative growth rate.' },
  { type: 'pts', title: 'Conditions', hl: 'for Growth', part: 4, min: 1.5,
    pts: [
      ['💧', '<b>Water</b>: enlargement, turgidity, enzyme medium'],
      ['🫁', '<b>Oxygen</b>: releases metabolic energy'],
      ['🧪', '<b>Nutrients</b>: protoplasm synthesis, energy'],
      ['🌡', '<b>Optimum temperature</b>; light, gravity']
    ],
    note: 'Turgidity of cells helps extension growth, so growth is linked to the water status of the plant. Nutrients means macro and micro essential elements. Every plant has an optimum temperature range; deviation can harm survival. Light and gravity are environmental signals that affect certain stages of growth.' },
  ...recall({ round: 1, part: 4, min: 1,
    qs: ['Define growth in one line.', 'Name the three phases of growth.', 'Which leaf in Fig 13.7 has the higher relative growth rate?', 'Write the equation for arithmetic growth.'],
    as: ['An <b>irreversible permanent increase</b> in size', '<b>Meristematic, elongation, maturation</b>', 'Leaf <b>A</b> (it doubled, 5 → 10 cm²)', 'L<sub>t</sub> = L<sub>0</sub> + rt'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Differentiation', 'Dedifferentiation and redifferentiation', 'Open differentiation'],
    'Part 5, about eight minutes.'),
  { type: 'layers', title: 'Three', hl: 'Key Terms', part: 5, min: 2.5,
    items: [
      ['Differentiation', 'Meristem cells <b>mature</b> for specific functions'],
      ['Dedifferentiation', 'Differentiated cells <b>regain</b> power to divide'],
      ['Redifferentiation', 'They <b>lose</b> it again and mature']
    ],
    tip: 'Dedifferentiation <b>first</b>, then redifferentiation.',
    note: 'Cells from root apical meristem, shoot apical meristem and cambium differentiate and mature. Under certain conditions living differentiated cells that lost the capacity to divide regain it: dedifferentiation. The new meristem then produces cells that again lose the capacity to divide and mature: redifferentiation. All three definitions are one-mark board questions.' },
  { type: 'pts', title: 'Examples to', hl: 'Remember', part: 5, min: 2,
    pts: [
      ['🚰', 'Tracheary element: <b>loses protoplasm</b>'],
      ['🧱', 'Strong, elastic <b>lignocellulosic</b> secondary walls'],
      ['🔁', 'Parenchyma → <b>interfascicular cambium</b>, <b>cork cambium</b>'],
      ['🧫', 'Tissue culture <b>callus</b> = dedifferentiation']
    ],
    note: 'Tracheary elements carry water long distances even under extreme tension: an example of differentiation. Interfascicular cambium and cork cambium form from fully differentiated parenchyma: dedifferentiation (NEET 2024). NCERT asks what to call parenchyma cells made to divide in tissue culture: they have dedifferentiated (NEET 2023 asked the callus version). Products of these meristems are redifferentiated tissues.' },
  { type: 'pts', title: 'Differentiation', hl: 'is Open', part: 5, min: 1.5,
    pts: [
      ['🔀', 'Same meristem → <b>different structures</b>'],
      ['📍', 'Final form depends on <b>position</b>'],
      ['🧢', 'Cells pushed away from root tip → <b>root cap</b>'],
      ['🧱', 'Cells pushed to periphery → <b>epidermis</b>']
    ],
    note: 'Growth is open, and differentiation is open too, because cells and tissues from the same meristem have different structures at maturity, decided by their location. NCERT exercise 6: "Both growth and differentiation in higher plants are open. Comment." That is a 3-mark board favourite: open growth from meristems, plus open differentiation by position.' },
  ...pyq({ part: 5, min: 0.75, ex: 'NEET 2024',
    q: 'Formation of interfascicular cambium from fully developed parenchyma cells is an example for',
    o: ['Dedifferentiation', 'Maturation', 'Differentiation', 'Redifferentiation'], a: 0,
    x: 'Parenchyma <b>regains</b> the power to divide: <b>dedifferentiation</b>.',
    note: '20 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Development: the sequence in a cell', 'Intrinsic and extrinsic control', 'Plasticity and heterophylly'],
    'Part 6, about seven minutes.'),
  { type: 'figw', title: 'Development in', hl: 'a Plant Cell', part: 6, min: 2, fig: 'fig-13-8', cap: 'NCERT · FIG. 13.8',
    pts: [
      ['🔁', 'Meristematic cell → <b>cell division</b>'],
      ['🫧', '<b>Plasmatic growth</b> → expansion'],
      ['🧬', '<b>Differentiation</b> → maturation'],
      ['🍂', 'Mature cell → <b>senescence</b> → death']
    ],
    note: 'Development is all the changes an organism goes through in its life cycle, from germination of the seed to senescence. Walk the arrows of Figure 13.8 in order: meristematic cell, cell division, plasmatic growth, expansion (elongation), differentiation, maturation, mature cell, senescence, death. The same sequence applies to tissues and organs.' },
  { type: 'layers', title: 'Development =', hl: 'Growth + Differentiation', part: 6, min: 1.25,
    items: [
      ['Intrinsic', '<b>Genetic</b> (intracellular) + <b>PGRs</b> (intercellular)'],
      ['Extrinsic', '<b>Light, temperature, water, oxygen, nutrition</b>']
    ],
    tip: 'PGRs are the <b>intercellular</b> intrinsic factors: Part 2 of this chapter.',
    note: 'Growth, differentiation and development are closely related. Broadly, development is the sum of growth and differentiation, and it is controlled by intrinsic and extrinsic factors. This slide is the bridge to the next class on plant growth regulators.' },
  { type: 'fig', title: 'Plasticity:', hl: 'Heterophylly', part: 6, min: 1.75, fig: 'fig-13-9', cap: 'NCERT · FIG. 13.9',
    pts: [
      ['🔀', '<b>Plasticity</b>: different paths, different structures'],
      ['🌿', 'Phase of life: <b>cotton, coriander, larkspur</b>'],
      ['💧', 'Environment: <b>buttercup</b> (air vs water)'],
      ['🍃', 'Heterophylly is an example of <b>plasticity</b>']
    ],
    note: 'Plants follow different pathways in response to environment or phases of life to form different kinds of structures. In cotton, coriander and larkspur the juvenile leaves differ in shape from the mature leaves. In buttercup, leaves formed in air differ from leaves formed in water. Figure: (a) larkspur juvenile and adult; (b) buttercup terrestrial and water habitat.' },
  ...pyq({ part: 6, min: 0.75, ex: 'NEET 2022',
    q: 'Which one of the following plants does <b>not</b> show plasticity?',
    o: ['Maize', 'Cotton', 'Coriander', 'Buttercup'], a: 0,
    x: 'NCERT examples: <b>cotton, coriander, larkspur, buttercup</b>. Not maize.',
    note: '20 seconds.' }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Define dedifferentiation.', 'Name two meristems formed by dedifferentiation.', 'Development is the sum of which two processes?', 'Heterophylly due to environment is seen in?'],
    as: ['Differentiated cells <b>regain</b> the capacity to divide', '<b>Interfascicular cambium</b>, <b>cork cambium</b>', '<b>Growth + differentiation</b>', '<b>Buttercup</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Numbers and equations', 'Rapid fire: 10 questions', 'Board exam favourites', 'One-slide summary'],
    'Part 7, the final round.'),
  { type: 'nums', title: 'Numbers &', hl: 'Equations', part: 7, min: 1.5,
    items: [
      ['17,500+', 'Maize root cells / hour'], ['3,50,000×', 'Watermelon cell size'], ['3', 'Phases of growth'], ['A – D', 'Zones that elongate most'],
      ['L<sub>t</sub> = L<sub>0</sub> + rt', 'Arithmetic growth'], ['W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup>', 'Geometric growth'], ['r', 'Efficiency index'], ['S', 'Sigmoid curve'],
      ['5 cm²', 'Gain by leaves A and B'], ['5 → 10', 'Leaf A: higher relative rate'], ['2', 'Lateral meristems'], ['20 + 30×7', '= 230 cm']
    ],
    note: 'Read the twelve tiles once. Students copy this slide.' },
  ...rapid({ part: 7, min: 1.5,
    qs: ['New cells added all the time = ?', 'Two lateral meristems?', 'Maize root tip: growth measured as?', 'Phase with large nuclei?', 'Method to find the elongation zone?',
      'Only one daughter cell divides?', 'S-shaped growth curve?', 'r in W₁ = W₀eʳᵗ is called?', 'Callus from mesophyll is?', 'Buttercup leaves in air vs water?'],
    as: ['Open form of growth', 'Vascular, cork cambium', 'Cell number', 'Meristematic', 'Parallel line technique', 'Arithmetic growth', 'Sigmoid curve', 'Efficiency index', 'Dedifferentiation', 'Plasticity (heterophylly)'] }),
  { type: 'board', title: 'Board Exam', hl: 'Favourites', part: 7, min: 2,
    items: [
      [1, 'Define growth.'],
      [1, 'Define dedifferentiation.'],
      [1, 'What is plasticity? Give an example.'],
      [2, 'Arithmetic vs geometric growth.'],
      [2, 'Absolute vs relative growth rate.'],
      [3, 'Sigmoid growth curve with diagram.'],
      [3, 'Three phases of growth.'],
      [3, '"Growth and differentiation are open." Comment.']
    ],
    note: 'In the I PUC Blue Print 2026-27, Chapter 13 carries 7 marks: two 1-mark, one 2-mark and one 3-mark question, across both parts of the chapter. Diagram to practise: the sigmoid curve.' },
  { type: 'summary', title: 'Part 1 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Growth: <b>irreversible permanent</b> increase in size',
      '<b>Meristems</b> → open form of growth',
      'Measured by weight, length, area, <b>cell number</b>',
      'Phases: <b>meristematic → elongation → maturation</b>',
      'Arithmetic L<sub>t</sub> = L<sub>0</sub> + rt · <b>linear</b>',
      'Geometric W<sub>1</sub> = W<sub>0</sub>e<sup>rt</sup> · <b>sigmoid</b>',
      '<b>De</b>- then <b>re</b>differentiation',
      'Development = growth + differentiation; <b>plasticity</b>'
    ],
    note: 'Read the eight lines with the class. Homework: draw Fig 13.6 (sigmoid curve) and Fig 13.8 from memory, and solve: L0 = 10 cm, r = 5 cm/day, length after 6 days? (40 cm).' },
  { type: 'close', min: 1, note: 'Thank the class. Notes, MCQs and PYQs for Chapter 13 are in the BAIO app. Next class, Tuesday 29 December: Part 2, the five plant growth regulators.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
