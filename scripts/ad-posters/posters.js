/* Copy for each ad poster (poster.html?p=<id>). lines = headline (mark = index of the highlighted line),
   feats = [icon, title, sub] (icons: doc, repeat, pencil, target, chart, book), shot = app screenshot from shots.js,
   cta = [title, sub, pill]. Numbers come from the app pages they advertise. */
window.POSTERS = {
  'board-pyq': {
    tag: 'II PUC · BOARD 2027',
    lines: ['Read NCERT 3 times.', 'Still scared of', 'the board paper?'], mark: 1,
    sub: 'Practise what the board <em>actually asks.</em>',
    feats: [['doc', 'Free board papers', 'March 2024 · 2025 · 2026 PDFs'],
            ['repeat', 'Topics that repeat', '10 came in all 3 papers'],
            ['pencil', 'Answers with diagrams', 'NCERT figures · ₹50 a paper']],
    shot: 'shot-board-pyq.png', badge: '135<small>BOARD PYQs</small>',
    cta: ['Board PYQs Analysis', 'II PUC Biology · in the BAIO app', 'FREE'],
    foot: 'II PUC Biology<i>|</i>KSEAB 2026-27 blueprint'
  },
  'neet-pyq': {
    tag: 'NEET · KCET 2027',
    lines: ['Solved 1000 MCQs.', 'Still guessing', 'what NEET will ask?'], mark: 1,
    sub: 'Study the topics NEET &amp; KCET <em>keep asking.</em>',
    feats: [['chart', '2,117 PYQs · 30 papers', 'NEET 2013–26 · KCET 2015–26'],
            ['book', 'Mapped to NCERT', 'topic and page for every question'],
            ['target', 'Topic weightage', 'see what is asked most']],
    shot: 'shot-pyq.png', badge: '2,117<small>PYQs MAPPED</small>',
    cta: ['PYQ Analysis', 'NEET + KCET Biology · in the BAIO app', 'FREE'],
    foot: 'I PUC + II PUC Biology<i>|</i>NEET · KCET'
  }
};
