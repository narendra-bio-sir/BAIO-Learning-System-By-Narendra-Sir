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
  (1, 'Sexual Reproduction in Flowering Plants', 2), (2, 'Human Reproduction', 2), (3, 'Reproductive Health', 4),
  (4, 'Principles of Inheritance and Variation', 2), (5, 'Molecular Basis of Inheritance', 2), (6, 'Evolution', 2),
  (7, 'Human Health and Disease', 2), (8, 'Microbes in Human Welfare', 2), (9, 'Biotechnology: Principles and Processes', 2),
  (10, 'Biotechnology and its Applications', 2), (11, 'Organisms and Populations', 2), (12, 'Ecosystem', 2), (13, 'Biodiversity and Conservation', 2)]
CHAPTERS_PU1 = [
  (1, 'The Living World', 2), (2, 'Biological Classification', 2), (3, 'Plant Kingdom', 2), (4, 'Animal Kingdom', 2),
  (5, 'Morphology of Flowering Plants', 2), (6, 'Anatomy of Flowering Plants', 2), (7, 'Structural Organisation in Animals', 2),
  (8, 'Cell: The Unit of Life', 2), (9, 'Biomolecules', 2), (10, 'Cell Cycle and Cell Division', 2), (11, 'Photosynthesis in Higher Plants', 2),
  (12, 'Respiration in Plants', 2), (13, 'Plant Growth and Development', 2), (14, 'Breathing and Exchange of Gases', 2),
  (15, 'Body Fluids and Circulation', 2), (16, 'Excretory Products and their Elimination', 2), (17, 'Locomotion and Movement', 2),
  (18, 'Neural Control and Coordination', 2), (19, 'Chemical Coordination and Integration', 2)]
# The app's NEET / KCET question bank: every PYQ line gets its answer, options and explanation.
import subprocess
BANK = {q['id']: q for q in json.loads(subprocess.check_output(['node', '-e', """
global.window={}; for (const f of ['pyq-neet.js','pyq-kcet.js']) require('%s/pyq/'+f);
console.log(JSON.stringify(window.PYQ.filter(x=>/^pu[12]-ch/.test(x.ch)).map(x=>({id:x.id,ch:x.ch,ex:x.ex,y:x.y,pl:x.pl,q:x.q,o:x.o,a:x.a,x:x.x,img:x.img||''}))))""" % ROOT]))}
def plain(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|&nbsp;', ' ', h)).strip()
def stem(h):
    t = re.split(r'(?<=[a-z\)])(?=1\. )|(?<=\.)\s*(?=[A-D]\.|\(i\))', plain(h))[0]
    return t[:92].rsplit(' ', 1)[0] + ' …' if len(t) > 95 else t
def answered(lab, topic, q):
    """[label, question line, answer, full question] for one PYQ line."""
    ans = ' / '.join(q['o'][i] for i in q['a'] if i < len(q['o']))
    if topic.startswith('Ans: '): topic = stem(q['q'])
    return [lab, topic, ans, {'q': q['q'], 'o': q['o'], 'a': q['a'], 'x': q['x'], 'img': q['img']}]
CH3_IDS = {'Vasectomy: which statement is wrong': 'n2016b-48'}   # where word overlap picks the wrong NEET 2016 paper
def match_ch3(phrase, lab, topic):
    """The legacy Ch 3 file names PYQs by label and topic only: find the bank question they describe."""
    if topic in CH3_IDS: return BANK[CH3_IDS[topic]]
    ex, yr = lab.split()[0], lab.split()[-1]           # e.g. 'NEET 2014·16' names two years
    yrs = {yr.split('·')[0]} | {yr[:2] + y for y in yr.split('·')[1:]}
    kcet = ex == 'KCET'
    words = lambda t: set(w for w in re.findall(r'[a-z0-9]+', plain(t).lower()) if len(w) > 2)
    want = words(phrase + ' ' + topic)
    cands = [q for q in BANK.values() if q['ch'] == 'pu2-ch3' and str(q['y']) in yrs and (q['ex'] == 'KCET') == kcet]
    best = max(cands, key=lambda q: len(want & words(q['q'] + ' ' + ' '.join(q['o'][i] for i in q['a']))))
    return best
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
             'pyq': [answered(q[1], q[2], match_ch3(*q)) for q in p['pyq']], 'notes': [n for n in p['notes'] if not n.get('legend')]} for i, p in enumerate(P)]
# Words the PDF text joins or splits wrongly
FIX = {'Primaryproduction': 'Primary production', 'labiamajora': 'labia majora', 'Theplacenta': 'The placenta', 'PestResistant': 'Pest Resistant',
       'TandemRepeats': 'Tandem Repeats', 'diseasecausing': 'disease-causing', 'mucosaassociated': 'mucosa-associated', '5srRNA': '5S rRNA',
       'post-fertilisationevents': 'post-fertilisation events', 'sickle cellanemia': 'sickle-cell anaemia', 'Lawof': 'Law of', 'amoebiasis(amoebic dysentery': 'amoebiasis (amoebic dysentery)',
       'specificepithet': 'specific epithet', 'vascularbundles': 'vascular bundles', 'starch sheath.Pericycle': 'starch sheath', 'conjuctive': 'conjunctive'}
def auto_mark(t, c):
    for a, b in FIX.items(): t = t.replace(a, b)
    t = t.strip(' -–,:;')
    if len(t) < 3 or t.startswith('RAM HAS'): return None
    if c == 'y' and re.fullmatch(r'[\d. ]+|Chapter \d+|Column I Column II|Hormones Target gland|In Out', t): return None   # page, table and chapter numbers in bold
    if c == 'g' and re.match(r'10\d', t): return None        # 10⁶ / 10⁹ lose their superscripts in the PDF text
    if c == 'p':                                             # keep the defined term: "… X is called Y"
        m = re.search(r'((?:\S+\s+){0,3})(is |are )?(called|known as|termed|referred to as)\s+(.*)$', t)
        if m:
            term = re.split(r'[,;(]|\s(?:which|that|and|or|for|from|is|are)\b', m.group(4))[0]
            term = ' '.join(term.split()[:4]).rstrip(' .')
            t = '… ' + (m.group(1) + (m.group(2) or '') + m.group(3)).strip() + ' ' + term
    return [cue(t), c] if not t.startswith('… ') else [t, c]
def chapter(n, k=2):
    cid = 'pu%d-ch%d' % (k, n)
    mod = importlib.import_module('pu%d_ch%d' % (k, n))
    auto = json.load(open(os.path.join(HERE, 'auto', cid + '.json')))
    skip, nopyq, move = set(getattr(mod, 'SKIP', [])), set(getattr(mod, 'NOPYQ', [])), getattr(mod, 'MOVE', {})
    marks = getattr(mod, 'MARK', {})
    pages = []
    for a in auto['pages']:
        if a['pg'] in skip: continue
        if a['pg'] not in mod.NOTES: raise SystemExit('%s: no notes for page %d' % (cid, a['pg']))
        pages.append({'pg': a['pg'], 'pi': a['i'] + 1, 'sec': mod.SEC.get(a['pg'], a['sec']),
                      'mark': [m for m in (auto_mark(t, c) for t, c in marks.get(a['pg'], a['mark'])) if m][:14], 'pyq': [], 'notes': mod.NOTES[a['pg']]})
    by = {p['pg']: p for p in pages}
    for q in auto['pyq']:
        pg = move.get(q['id']) or next((r for r in q['rank'] if r in by and r not in nopyq), None)
        if pg is None: pg = next(p['pg'] for p in pages if p['pg'] not in nopyq)
        by[pg]['pyq'].append(answered(q['lab'], q['topic'], BANK[q['id']]))
    extra = set(mod.NOTES) - set(by)
    if extra: raise SystemExit('%s: notes for pages not in the chapter: %s' % (cid, sorted(extra)))
    return pages
index = []
for k, n, title, v in [(1,) + c for c in CHAPTERS_PU1] + [(2,) + c for c in CHAPTERS]:
    cid, cls = 'pu%d-ch%d' % (k, n), ('I PUC', 'II PUC')[k - 1]
    try:
        pages = legacy_ch3() if cid == 'pu2-ch3' else chapter(n, k)
    except ModuleNotFoundError:
        continue   # notes not written yet
    data = {'id': cid, 'cls': cls, 'n': n, 'title': title,
            'pdf': '%s%s-%s-special-edition.pdf?v=%d' % (MEDIA, cid, slug(title), v),
            'ncert': 'https://ncert.nic.in/textbook/pdf/%sbo1%02d.pdf' % (('ke', 'le')[k - 1], n), 'pages': pages}
    js = '/* Generated by scripts/special-edition/build-data.py: do not edit by hand. */\nwindow.SE_DATA = window.SE_DATA || {};\nwindow.SE_DATA[%s] = %s;\n' % (json.dumps(cid), json.dumps(data, ensure_ascii=False))
    open(os.path.join(ROOT, 'special-edition', cid + '.js'), 'w').write(js)
    index.append({'id': cid, 'cls': cls, 'n': n, 'title': title, 'pages': '%d–%d' % (pages[0]['pg'], pages[-1]['pg']),
                  'pyq': sum(len(p['pyq']) for p in pages)})
    print(cid, len(pages), 'pages', index[-1]['pyq'], 'PYQs')
open(os.path.join(ROOT, 'special-edition', 'chapters.js'), 'w').write(
    '/* Generated by scripts/special-edition/build-data.py: the chapters of Narendra Sir\'s Special Edition. */\nwindow.SE_CHAPTERS = %s;\n' % json.dumps(index, ensure_ascii=False))
