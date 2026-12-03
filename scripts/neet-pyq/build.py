"""Build pyq/pyq-neet-papers.js (typed questions) and copy figures to pyq-assets/neet-fig/.
Question text comes from final/<key>.json (merge.py: drafted text + hand fixes in fixes/<key>.py).
Usage: python build.py <repo-root>"""
import json, os, re, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chapters import match

REPO = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
OUT_IMG = os.path.join(REPO, 'pyq-assets', 'neet-fig')
os.makedirs(OUT_IMG, exist_ok=True)
import shutil
FINAL = {}
def final(key):
    if key not in FINAL: FINAL[key] = {q['n']: q for q in json.load(open(os.path.join(HERE, 'final', key + '.json')))}
    return FINAL[key]
used_figs = set()
SUBJ = {'b': 'bio', 'c': 'che', 'p': 'phy'}
CODE = {'P1': 'pu1-phy-ch', 'P2': 'pu2-phy-ch', 'C1': 'pu1-che-ch', 'C2': 'pu2-che-ch', 'B1': 'pu1-ch', 'B2': 'pu2-ch'}
EXTRA = {'PB': 'neet-che-pb', 'PR': 'neet-che-pr'}


def tag_id(t):
    if t in EXTRA: return EXTRA[t]
    a, n = t.split('-'); return CODE[a] + n


def letters(s):
    return [c for c in s if c in 'abcdN']


k21 = json.load(open(os.path.join(HERE, 'keys/k2021.json')))
k22 = json.load(open(os.path.join(HERE, 'keys/k2022.json')))
k23 = json.load(open(os.path.join(HERE, 'keys/k2023.json')))
k24 = dict(x.split(':') for x in open(os.path.join(HERE, 'keys/k2024.txt')).read().split())
k25 = json.load(open(os.path.join(HERE, 'keys/k2025.json')))
t24 = open(os.path.join(HERE, 'tags/n2024.txt')).read().split()
t25 = open(os.path.join(HERE, 'tags/n2025.txt')).read().split()


def book_key(seq):
    v = seq.replace(' ', '')
    return [None if c == 'N' else 'abcd'.index(c) for c in v]


PARTS = []  # (outkey, pk, year, subject, ol, src)
for y, keys in ((2021, k21), (2022, k22)):
    for s in 'bcp':
        PARTS.append(('n%d%s' % (y, s), 'n%d' % y, y, SUBJ[s], 'abcd', 'book', book_key(keys['n%d%s' % (y, s)])))
for s in 'bcp':
    ks = k23['n2023' + s]
    PARTS.append(('n2023' + s, 'n2023', 2023, SUBJ[s], 'abcd', 'book', [None if ks[str(i)] == 'None' else 'abcd'.index(ks[str(i)]) for i in range(1, len(ks) + 1)]))

entries = []; dropped = {}
def emit(pk, y, s, n, ch, ans, ol, src, key, note=None):
    t = final(key)[n]
    for f in re.findall(r'pyq-assets/neet-fig/([\w.-]+\.(?:webp|svg))', t['q'] + ''.join(t['o'])):
        if f not in used_figs: shutil.copy(os.path.join(HERE, 'figout', f), os.path.join(OUT_IMG, f)); used_figs.add(f)
    e = {'id': '%s-%s%d' % (pk, s[0], n), 'ex': 'NEET', 'pk': pk, 'pl': 'NEET %d' % y, 'y': y, 'n': n, 's': s, 'ch': ch,
         'q': t['q'].replace('alt="Figure"', 'alt="Diagram for NEET %d %s question %d"' % (y, {'bio': 'Biology', 'che': 'Chemistry', 'phy': 'Physics'}[s], n)),
         'o': [x.replace('alt="Figure"', 'alt="Option %s"' % ol[i]) for i, x in enumerate(t['o'])], 'ol': ol, 'a': ans, 'src': src}
    notes = [x for x in (t.get('note'), note) if x]
    if notes: e['x'] = ' '.join(notes)
    entries.append(e)

BONUS = 'This question was treated as a bonus: no single option is correct as printed, so every option is accepted.'
for key, pk, y, s, ol, src, ans in PARTS:
    qs = json.load(open(os.path.join(HERE, 'out', key, 'qs.json')))
    assert len(qs) == len(ans), (key, len(qs), len(ans))
    for q, a in zip(qs, ans):
        cid, _ = match(s, q['chap'] or '', 0.75)
        if cid == '?': raise SystemExit('unmatched chapter %s %s %r' % (key, q['n'], q['chap']))
        if cid is None: dropped[pk + s] = dropped.get(pk + s, 0) + 1; continue
        if a is None: emit(pk, y, s, q['n'], cid, [0, 1, 2, 3], ol, src, key, BONUS)
        else: emit(pk, y, s, q['n'], cid, [a], ol, src, key)

# full papers in original order: 2024 (code T3) and 2025 (code 45)
def subj24(n): return 'phy' if n <= 50 else 'che' if n <= 100 else 'bio'
def subj25(n): return 'phy' if n <= 45 else 'che' if n <= 90 else 'bio'
for pk, y, tags, keyf, subj, key, src in (('n2024', 2024, t24, lambda n: k24[str(n)], subj24, 'n2024', 'baio'),
                                          ('n2025', 2025, t25, lambda n: k25[str(n)], subj25, 'n2025', 'key')):
    qs = json.load(open(os.path.join(HERE, 'out', key, 'qs.json')))
    assert len(qs) == len(tags)
    for q, t in zip(qs, tags):
        n = q['n']; v = keyf(n); note = None
        if v == '*': ans = [0, 1, 2, 3]; note = BONUS
        else: ans = [int(c) - 1 for c in v.split(',')]
        emit(pk, y, subj(n), n, tag_id(t), ans, '1234', src, key, note)

for f in os.listdir(OUT_IMG):
    if f not in used_figs: os.remove(os.path.join(OUT_IMG, f))
# 2026 papers typed from scans: answers (red-box key printed on the paper) and chapter tags live in the fixes files
import runpy
for pk, key, pl in (('n2026', 'n2026', 'NEET 2026'), ('nre2026', 'nre2026', 'RE-NEET 2026')):
    d = runpy.run_path(os.path.join(HERE, 'fixes', key + '.py'))
    for n in range(1, 181):
        v = d['A'][n]; note = None
        if v == '*': ans = [0, 1, 2, 3]; note = BONUS
        else: ans = [int(c) - 1 for c in v.split(',')]
        emit(pk, 2026, subj25(n), n, tag_id(d['T'][n]), ans, '1234', 'key', key, note)
        entries[-1]['pl'] = pl

js = ('/* BAIO PYQs · NEET 2021–2026 (and RE-NEET 2026), all three subjects, typed out (q, o as HTML; figures in pyq-assets/neet-fig/).\n'
      '   ol = option labels, s = subject, ch = NCERT chapter (rationalised syllabus).\n'
      '   2021–2023: answers from the solved-paper answer keys · 2024 (Test Booklet T3): answers worked out by BAIO ·\n'
      '   2025 (code 45) and 2026 / RE-NEET 2026: answer keys supplied with the papers. Questions on topics dropped from the NCERT/NEET syllabus are left out.\n'
      '   Generated by scripts/neet-pyq/build.py. */\n'
      'window.PYQ = (window.PYQ || []).concat(' + json.dumps(entries, ensure_ascii=False, separators=(',', ':')).replace('},{', '},\n{') + ');\n')
open(os.path.join(REPO, 'pyq', 'pyq-neet-papers.js'), 'w').write(js)
import collections
print(len(entries), 'questions', collections.Counter((e['pk'], e['s']) for e in entries))
print('dropped (out of syllabus):', dropped); print('figures:', len(used_figs))
