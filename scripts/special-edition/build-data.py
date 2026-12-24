# Narendra Sir's Special Edition: NCERT page-by-page notes, without the NCERT text.
# Builds special-edition/<id>.js for each chapter and special-edition/chapters.js (the chapter list).
#   Chapter 3 uses its hand-made file pu2_ch3.py.
#   The others combine auto/<id>.json (made by auto.py from the NCERT PDF: section titles, short cues, PYQ page ranks)
#   with notes/<module>.py (written notes, section titles, SKIP / NOPYQ pages, MOVE = PYQ id → page).
import importlib, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(HERE, 'notes'))
MEDIA = 'https://narendra-bio-sir.github.io/BAIO-Media/special-edition/'
CHAPTERS = [   # v = PDF version, bump it when the chapter's PDF is regenerated
  (1, 'Sexual Reproduction in Flowering Plants', 1), (2, 'Human Reproduction', 1), (3, 'Reproductive Health', 3),
  (4, 'Principles of Inheritance and Variation', 1), (5, 'Molecular Basis of Inheritance', 1), (6, 'Evolution', 1),
  (7, 'Human Health and Disease', 1), (8, 'Microbes in Human Welfare', 1), (9, 'Biotechnology: Principles and Processes', 1),
  (10, 'Biotechnology and its Applications', 1), (11, 'Organisms and Populations', 1), (12, 'Ecosystem', 1), (13, 'Biodiversity and Conservation', 1)]
def slug(t): return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')
def cue(s, n=8):
    s = re.sub(r'\s+', ' ', s.strip(' ‘’\',.;'))
    if s.startswith('(') and s.endswith(')'): s = s[1:-1]
    if s.count(')') > s.count('('): s = '(' + s
    w = s.split(' ')
    if len(w) <= n:
        return s + ')' if s.count('(') > s.count(')') else s
    t = ' '.join(w[:n])
    if t.count('(') > t.count(')'): t = t[:t.rfind('(')].rstrip(' ,')
    return t + ' …'
def legacy_ch3():
    P = importlib.import_module('pu2_ch3').PAGES
    sec = ['Introduction · 3.1 Problems and strategies', '3.1 RCH programmes · Amniocentesis', '3.1 Improved RH · 3.2 Population and birth control',
           '3.2 Natural, barrier methods · IUDs', '3.2 IUDs · Pills · Injectables · Emergency', '3.2 Sterilisation · 3.3 MTP',
           '3.4 Sexually transmitted infections', '3.5 Infertility · ART', 'Summary', 'Exercises']
    return [{'pg': 41 + i, 'pi': i + 1, 'sec': sec[i], 'mark': [[cue(t), c] for t, c in p['hl']],
             'pyq': [[q[1], q[2]] for q in p['pyq']], 'notes': [n for n in p['notes'] if not n.get('legend')]} for i, p in enumerate(P)]
# Words the PDF text joins or splits wrongly
FIX = {'Primaryproduction': 'Primary production', 'labiamajora': 'labia majora', 'Theplacenta': 'The placenta', 'PestResistant': 'Pest Resistant',
       'TandemRepeats': 'Tandem Repeats', 'diseasecausing': 'disease-causing', 'mucosaassociated': 'mucosa-associated', '5srRNA': '5S rRNA',
       'post-fertilisationevents': 'post-fertilisation events', 'sickle cellanemia': 'sickle-cell anaemia', 'Lawof': 'Law of', 'amoebiasis(amoebic dysentery': 'amoebiasis (amoebic dysentery)'}
def auto_mark(t, c):
    for a, b in FIX.items(): t = t.replace(a, b)
    t = t.strip(' -–,:;')
    if len(t) < 3 or t.startswith('RAM HAS'): return None
    if c == 'g' and re.match(r'10\d', t): return None        # 10⁶ / 10⁹ lose their superscripts in the PDF text
    if c == 'p':                                             # keep the defined term: "… X is called Y"
        m = re.search(r'((?:\S+\s+){0,3})(is |are )?(called|known as|termed|referred to as)\s+(.*)$', t)
        if m:
            term = re.split(r'[,;(]|\s(?:which|that|and|or|for|from|is|are)\b', m.group(4))[0]
            term = ' '.join(term.split()[:4]).rstrip(' .')
            t = '… ' + (m.group(1) + (m.group(2) or '') + m.group(3)).strip() + ' ' + term
    return [cue(t), c] if not t.startswith('… ') else [t, c]
def chapter(n):
    mod = importlib.import_module('pu2_ch%d' % n)
    auto = json.load(open(os.path.join(HERE, 'auto', 'pu2-ch%d.json' % n)))
    skip, nopyq, move = set(getattr(mod, 'SKIP', [])), set(getattr(mod, 'NOPYQ', [])), getattr(mod, 'MOVE', {})
    marks = getattr(mod, 'MARK', {})
    pages = []
    for a in auto['pages']:
        if a['pg'] in skip: continue
        if a['pg'] not in mod.NOTES: raise SystemExit('pu2-ch%d: no notes for page %d' % (n, a['pg']))
        pages.append({'pg': a['pg'], 'pi': a['i'] + 1, 'sec': mod.SEC.get(a['pg'], a['sec']),
                      'mark': [m for m in (auto_mark(t, c) for t, c in marks.get(a['pg'], a['mark'])) if m][:14], 'pyq': [], 'notes': mod.NOTES[a['pg']]})
    by = {p['pg']: p for p in pages}
    for q in auto['pyq']:
        pg = move.get(q['id']) or next((r for r in q['rank'] if r in by and r not in nopyq), None)
        if pg is None: pg = next(p['pg'] for p in pages if p['pg'] not in nopyq)
        by[pg]['pyq'].append([q['lab'], q['topic']])
    extra = set(mod.NOTES) - set(by)
    if extra: raise SystemExit('pu2-ch%d: notes for pages not in the chapter: %s' % (n, sorted(extra)))
    return pages
index = []
for n, title, v in CHAPTERS:
    cid = 'pu2-ch%d' % n
    try:
        pages = legacy_ch3() if n == 3 else chapter(n)
    except ModuleNotFoundError:
        continue   # notes not written yet
    data = {'id': cid, 'cls': 'II PUC', 'n': n, 'title': title,
            'pdf': '%s%s-%s-special-edition.pdf?v=%d' % (MEDIA, cid, slug(title), v),
            'ncert': 'https://ncert.nic.in/textbook/pdf/lebo1%02d.pdf' % n, 'pages': pages}
    js = '/* Generated by scripts/special-edition/build-data.py: do not edit by hand. */\nwindow.SE_DATA = window.SE_DATA || {};\nwindow.SE_DATA[%s] = %s;\n' % (json.dumps(cid), json.dumps(data, ensure_ascii=False))
    open(os.path.join(ROOT, 'special-edition', cid + '.js'), 'w').write(js)
    index.append({'id': cid, 'cls': 'II PUC', 'n': n, 'title': title, 'pages': '%d–%d' % (pages[0]['pg'], pages[-1]['pg']),
                  'pyq': sum(len(p['pyq']) for p in pages)})
    print(cid, len(pages), 'pages', index[-1]['pyq'], 'PYQs')
open(os.path.join(ROOT, 'special-edition', 'chapters.js'), 'w').write(
    '/* Generated by scripts/special-edition/build-data.py: the chapters of Narendra Sir\'s Special Edition. */\nwindow.SE_CHAPTERS = %s;\n' % json.dumps(index, ensure_ascii=False))
