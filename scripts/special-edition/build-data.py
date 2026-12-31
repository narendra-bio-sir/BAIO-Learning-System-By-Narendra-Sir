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
  (1, 'Sexual Reproduction in Flowering Plants', 4), (2, 'Human Reproduction', 3), (3, 'Reproductive Health', 5),
  (4, 'Principles of Inheritance and Variation', 4), (5, 'Molecular Basis of Inheritance', 3), (6, 'Evolution', 3),
  (7, 'Human Health and Disease', 3), (8, 'Microbes in Human Welfare', 3), (9, 'Biotechnology: Principles and Processes', 4),
  (10, 'Biotechnology and its Applications', 4), (11, 'Organisms and Populations', 3), (12, 'Ecosystem', 3), (13, 'Biodiversity and Conservation', 3)]
CHAPTERS_PU1 = [
  (1, 'The Living World', 3), (2, 'Biological Classification', 3), (3, 'Plant Kingdom', 3), (4, 'Animal Kingdom', 3),
  (5, 'Morphology of Flowering Plants', 4), (6, 'Anatomy of Flowering Plants', 3), (7, 'Structural Organisation in Animals', 3),
  (8, 'Cell: The Unit of Life', 3), (9, 'Biomolecules', 3), (10, 'Cell Cycle and Cell Division', 3), (11, 'Photosynthesis in Higher Plants', 3),
  (12, 'Respiration in Plants', 3), (13, 'Plant Growth and Development', 3), (14, 'Breathing and Exchange of Gases', 3),
  (15, 'Body Fluids and Circulation', 3), (16, 'Excretory Products and their Elimination', 4), (17, 'Locomotion and Movement', 3),
  (18, 'Neural Control and Coordination', 3), (19, 'Chemical Coordination and Integration', 3)]
# II PUC Physics, Chemistry and Maths: (chapter, title, NCERT file, PDF version). Notes in notes/pu2_<sub>_ch<N>.py,
# auto parts from pcm.py. No PYQ bank for PCM yet: these chapters carry formula boxes and quick checks instead.
PCM = {
 'phy': [(1, 'Electric Charges and Fields', 'leph101', 1), (2, 'Electrostatic Potential and Capacitance', 'leph102', 1), (3, 'Current Electricity', 'leph103', 1),
         (4, 'Moving Charges and Magnetism', 'leph104', 1), (5, 'Magnetism and Matter', 'leph105', 1), (6, 'Electromagnetic Induction', 'leph106', 1),
         (7, 'Alternating Current', 'leph107', 1), (8, 'Electromagnetic Waves', 'leph108', 1), (9, 'Ray Optics and Optical Instruments', 'leph201', 1),
         (10, 'Wave Optics', 'leph202', 1), (11, 'Dual Nature of Radiation and Matter', 'leph203', 1), (12, 'Atoms', 'leph204', 1), (13, 'Nuclei', 'leph205', 1),
         (14, 'Semiconductor Electronics: Materials, Devices and Simple Circuits', 'leph206', 1)],
 'che': [(1, 'Solutions', 'lech101', 1), (2, 'Electrochemistry', 'lech102', 1), (3, 'Chemical Kinetics', 'lech103', 1), (4, 'The d- and f-Block Elements', 'lech104', 1),
         (5, 'Coordination Compounds', 'lech105', 2), (6, 'Haloalkanes and Haloarenes', 'lech201', 1), (7, 'Alcohols, Phenols and Ethers', 'lech202', 1),
         (8, 'Aldehydes, Ketones and Carboxylic Acids', 'lech203', 1), (9, 'Amines', 'lech204', 2), (10, 'Biomolecules', 'lech205', 1)],
 'mat': [(1, 'Relations and Functions', 'lemh101', 1), (2, 'Inverse Trigonometric Functions', 'lemh102', 2), (3, 'Matrices', 'lemh103', 1), (4, 'Determinants', 'lemh104', 2),
         (5, 'Continuity and Differentiability', 'lemh105', 2), (6, 'Application of Derivatives', 'lemh106', 1), (7, 'Integrals', 'lemh201', 1),
         (8, 'Application of Integrals', 'lemh202', 1), (9, 'Differential Equations', 'lemh203', 1), (10, 'Vector Algebra', 'lemh204', 1),
         (11, 'Three Dimensional Geometry', 'lemh205', 1), (12, 'Linear Programming', 'lemh206', 1), (13, 'Probability', 'lemh207', 1)]}
# I PUC Physics, Chemistry and Maths (NCERT Class XI): notes in notes/pu1_<sub>_ch<N>.py.
PCM_PU1 = {
 'phy': [(1, 'Units and Measurement', 'keph101', 1), (2, 'Motion in a Straight Line', 'keph102', 1), (3, 'Motion in a Plane', 'keph103', 1),
         (4, 'Laws of Motion', 'keph104', 1), (5, 'Work, Energy and Power', 'keph105', 1), (6, 'System of Particles and Rotational Motion', 'keph106', 1),
         (7, 'Gravitation', 'keph107', 1), (8, 'Mechanical Properties of Solids', 'keph201', 1), (9, 'Mechanical Properties of Fluids', 'keph202', 1),
         (10, 'Thermal Properties of Matter', 'keph203', 1), (11, 'Thermodynamics', 'keph204', 1), (12, 'Kinetic Theory', 'keph205', 1),
         (13, 'Oscillations', 'keph206', 1), (14, 'Waves', 'keph207', 1)],
 'che': [(1, 'Some Basic Concepts of Chemistry', 'kech101', 1), (2, 'Structure of Atom', 'kech102', 1),
         (3, 'Classification of Elements and Periodicity in Properties', 'kech103', 1), (4, 'Chemical Bonding and Molecular Structure', 'kech104', 1),
         (5, 'Thermodynamics', 'kech105', 1), (6, 'Equilibrium', 'kech106', 1), (7, 'Redox Reactions', 'kech201', 1),
         (8, 'Organic Chemistry: Some Basic Principles and Techniques', 'kech202', 1), (9, 'Hydrocarbons', 'kech203', 1)],
 'mat': [(1, 'Sets', 'kemh101', 1), (2, 'Relations and Functions', 'kemh102', 1), (3, 'Trigonometric Functions', 'kemh103', 1),
         (4, 'Complex Numbers and Quadratic Equations', 'kemh104', 1), (5, 'Linear Inequalities', 'kemh105', 1), (6, 'Permutations and Combinations', 'kemh106', 1),
         (7, 'Binomial Theorem', 'kemh107', 1), (8, 'Sequences and Series', 'kemh108', 1), (9, 'Straight Lines', 'kemh109', 1), (10, 'Conic Sections', 'kemh110', 1),
         (11, 'Introduction to Three Dimensional Geometry', 'kemh111', 1), (12, 'Limits and Derivatives', 'kemh112', 1), (13, 'Statistics', 'kemh113', 1),
         (14, 'Probability', 'kemh114', 1)]}
SUBNAME = {'bio': 'Biology', 'phy': 'Physics', 'che': 'Chemistry', 'mat': 'Maths'}
# The app's NEET / KCET question bank: every PYQ line gets its answer, options and explanation.
import subprocess
BANK = {q['id']: q for q in json.loads(subprocess.check_output(['node', '-e', """
global.window={}; for (const f of ['pyq-neet.js','pyq-neet-old.js','pyq-kcet.js']) require('%s/pyq/'+f);
console.log(JSON.stringify(window.PYQ.filter(x=>/^pu[12]-ch/.test(x.ch)).map(x=>({id:x.id,ch:x.ch,ex:x.ex,y:x.y,pl:x.pl,q:x.q,o:x.o,a:x.a,x:x.x,img:x.img||''}))))""" % ROOT]))}
def plain(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|&nbsp;', ' ', h)).strip()
def stem(h):
    t = re.split(r'(?<=[a-z\)])(?=1\. )|(?<=\.)\s*(?=[A-D]\.|\(i\))', plain(h))[0]
    return t[:92].rsplit(' ', 1)[0] + ' …' if len(t) > 95 else t
def answered(lab, topic, q):
    """[label, question line, answer, full question] for one PYQ line."""
    ans = ' / '.join(q['o'][i] for i in q['a'] if i < len(q['o']))
    if topic.startswith('Ans: '): topic = stem(q['q'])
    return [lab, topic, ans, {'q': q['q'], 'o': q['o'], 'a': q['a'], 'x': q.get('x', ''), 'img': q.get('img', '')}]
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
    pages = [{'pg': 41 + i, 'pi': i + 1, 'sec': sec[i], 'mark': [[cue(t), c] for t, c in p['hl']],
              'pyq': [answered(q[1], q[2], match_ch3(*q)) for q in p['pyq']], 'notes': [n for n in p['notes'] if not n.get('legend')]} for i, p in enumerate(P)]
    # PYQs added to the bank after this file was written (NEET 2015 re-exam, 2017-2020): placed on their best-matching
    # page by auto/pu2-ch3.json, never on the Summary or Exercises pages.
    have = {plain(x[3]['q']) for pg in pages for x in pg['pyq']}
    by = {pg['pg']: pg for pg in pages if pg['pg'] <= 48}
    for q in json.load(open(os.path.join(HERE, 'auto', 'pu2-ch3.json')))['pyq']:
        b = BANK[q['id']]
        if plain(b['q']) in have: continue
        pg = next((r for r in q['rank'] if r in by), 48)
        by[pg]['pyq'].append(answered(q['lab'], q['topic'], b))
    return pages
# Words the PDF text joins or splits wrongly
FIX = {'Primaryproduction': 'Primary production', 'labiamajora': 'labia majora', 'Theplacenta': 'The placenta', 'PestResistant': 'Pest Resistant',
       'TandemRepeats': 'Tandem Repeats', 'diseasecausing': 'disease-causing', 'mucosaassociated': 'mucosa-associated', '5srRNA': '5S rRNA',
       'post-fertilisationevents': 'post-fertilisation events', 'sickle cellanemia': 'sickle-cell anaemia', 'Lawof': 'Law of', 'amoebiasis(amoebic dysentery': 'amoebiasis (amoebic dysentery)',
       'specificepithet': 'specific epithet', 'vascularbundles': 'vascular bundles', 'starch sheath.Pericycle': 'starch sheath', 'conjuctive': 'conjunctive',
       # formulas set in the PDF's math fonts come out as private-use glyphs (they show as empty boxes)
       'The 2 N \uf02b group': 'The N₂⁺ group', 'SCN \uf02d \uf0e9 \uf0f9 \uf0eb \uf0fb is called': 'is called'}
PUA = re.compile(r'\s*[\ue000-\uf8ff]\s*')
def auto_mark(t, c):
    for a, b in FIX.items(): t = t.replace(a, b)
    t = PUA.sub(' ', t).strip(' -–,:;')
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
SMALL = set('a an and as at by for in of on or the to with from into via vs'.split())
def tidy(sec):
    """PCM books print section titles in capitals: '1.5 COULOMB’S LAW' → '1.5 Coulomb’s Law'."""
    def part(t):
        if sum(c.isupper() for c in t) < .6 * max(1, sum(c.isalpha() for c in t)): return t
        out = []
        for j, w in enumerate(t.split(' ')):
            lw = w.lower()
            if j and lw in SMALL: out.append(lw)
            elif re.fullmatch(r'[A-Z]{2,3}S?', w) and lw not in ('its', 'law', 'one', 'two', 'all', 'how', 'why', 'use', 'ray', 'gas'): out.append(w)
            else: out.append(w[:1].upper() + w[1:].lower())
        return ' '.join(out)
    return ' · '.join(part(x) for x in sec.split(' · '))
def chapter(n, k=2, sub=None):
    cid = 'pu%d-%sch%d' % (k, sub + '-' if sub else '', n)
    mod = importlib.import_module(cid.replace('-', '_'))
    auto = json.load(open(os.path.join(HERE, 'auto', cid + '.json')))
    skip, nopyq, move = set(getattr(mod, 'SKIP', [])), set(getattr(mod, 'NOPYQ', [])), getattr(mod, 'MOVE', {})
    marks = getattr(mod, 'MARK', {})
    pages = []
    for a in auto['pages']:
        if a['pg'] in skip: continue
        if sub and a['pg'] not in mod.NOTES and a['pg'] in getattr(mod, 'JOIN', {}): continue   # PCM: a page covered by the notes of the page before
        if a['pg'] not in mod.NOTES: raise SystemExit('%s: no notes for page %d' % (cid, a['pg']))
        pages.append({'pg': a['pg'], 'pi': a['i'] + 1, 'sec': mod.SEC.get(a['pg'], tidy(a['sec']) if sub else a['sec']),
                      'mark': [m for m in (auto_mark(t, c) for t, c in marks.get(a['pg'], a['mark'])) if m][:(10 if sub else 14)], 'pyq': [], 'notes': mod.NOTES[a['pg']]})
        if sub and a['pg'] in getattr(mod, 'JOIN', {}).values(): pages[-1]['to'] = max(k for k, v in mod.JOIN.items() if v == a['pg'])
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
for k, sub, n, title, code, v in [(1, s) + c for s, l in PCM_PU1.items() for c in l] + [(2, s) + c for s, l in PCM.items() for c in l]:
        cid, cls = 'pu%d-%s-ch%d' % (k, sub, n), ('I PUC', 'II PUC')[k - 1]
        try:
            pages = chapter(n, k, sub)
        except ModuleNotFoundError:
            continue   # notes not written yet
        data = {'id': cid, 'cls': cls, 'sub': sub, 'n': n, 'title': title,
                'pdf': '%s%s-%s-special-edition.pdf?v=%d' % (MEDIA, cid, slug(title), v),
                'ncert': 'https://ncert.nic.in/textbook/pdf/%s.pdf' % code, 'pages': pages}
        js = '/* Generated by scripts/special-edition/build-data.py: do not edit by hand. */\nwindow.SE_DATA = window.SE_DATA || {};\nwindow.SE_DATA[%s] = %s;\n' % (json.dumps(cid), json.dumps(data, ensure_ascii=False))
        open(os.path.join(ROOT, 'special-edition', cid + '.js'), 'w').write(js)
        index.append({'id': cid, 'cls': cls, 'sub': sub, 'n': n, 'title': title, 'pages': '%d–%d' % (pages[0]['pg'], pages[-1].get('to', pages[-1]['pg'])),
                      'fx': sum(len(b.get('fx', [])) for p in pages for b in p['notes']), 'qa': sum(len(b.get('qa', [])) for p in pages for b in p['notes'])})
        print(cid, len(pages), 'pages', index[-1]['fx'], 'formulas', index[-1]['qa'], 'quick checks')
open(os.path.join(ROOT, 'special-edition', 'chapters.js'), 'w').write(
    '/* Generated by scripts/special-edition/build-data.py: the chapters of Narendra Sir\'s Special Edition. */\nwindow.SE_CHAPTERS = %s;\n' % json.dumps(index, ensure_ascii=False))
