"""Build pyq/pyq-kcet-papers.js + pyq-assets/kcet/*.webp from extract.py output.

usage: python build.py <extract-out-dir>

Each question is shown as its crop from the solved paper (qi) with the worked solution crop (xi)
under the answer. Answers come from the solved papers' "Ans" lines; chapter tags from tags.py.
Left out: grace / no-option questions and questions on topics outside the rationalised NCERT
syllabus (tag DROP). Biology 2015-2021 is already in pyq-kcet.js (official KEA papers), so only
Biology 2022+ is taken here."""
import json, os, re, shutil, sys, glob, collections
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from tags import load_fixes, tag

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1]
OUT_JS = os.path.join(ROOT, 'pyq', 'pyq-kcet-papers.js')
OUT_IMG = os.path.join(ROOT, 'pyq-assets', 'kcet')
SUBJ = {'PHY': 'phy', 'CHE': 'che', 'MAT': 'mat', 'BIO': 'bio'}
LET = {'phy': 'p', 'che': 'c', 'mat': 'm', 'bio': 'b'}
# answers the solved papers print without a usable "Ans" line (worked out from their solutions)
MANUAL = {('PHY_2022', 49): [3], ('PHY_2026', 30): [3], ('MAT_2020', 26): [3]}
DROP_Q = {('PHY_2020', 47), ('PHY_2022', 20)}           # no answer / bonus
SKIP_FILES = {'PHY_2022_a', 'MAT_2023_b'}                # duplicate copies of a paper
GRACE = re.compile(r'grace|no\s*option|no\s*answer', re.I)


def ol_of(q, ans):
    t = q['q']
    c = {'1234': len(re.findall(r'(?:^|\s)\(?[1-4]\)', t)),
         'ABCD': len(re.findall(r'\(([A-D])\)|(?:^|\s)([A-D])\)', t)),
         'abcd': len(re.findall(r'\(([a-d])\)|(?:^|\s)([a-d])\)', t))}
    best = max(c, key=c.get)
    if c[best] >= 2: return best
    a = (ans or '').strip()[:1]
    return '1234' if a.isdigit() else 'ABCD' if a.isupper() else 'abcd' if a.islower() else '1234'


def parse_ans(a):
    a = (a or '').strip()
    if not a or GRACE.search(a): return None
    toks = re.findall(r'\b([1-4A-Da-d])\b', a)
    if not toks: return None
    idx = sorted({('1234'.index(t) if t.isdigit() else 'abcd'.index(t.lower())) for t in toks})
    return idx if len(idx) <= 2 else None


def main():
    fx = load_fixes()
    if os.path.isdir(OUT_IMG): shutil.rmtree(OUT_IMG)
    os.makedirs(OUT_IMG)
    out, stats, dropped = [], collections.Counter(), collections.Counter()
    for f in sorted(glob.glob(os.path.join(SRC, '*.json'))):
        paper = os.path.basename(f)[:-5]
        if paper in SKIP_FILES: continue
        sj, y = paper.split('_')[0], int(paper.split('_')[1])
        s = SUBJ[sj]
        if s == 'bio' and y < 2022: continue
        for q in json.load(open(f)):
            n, key = q['n'], (paper, q['n'])
            if key in DROP_Q: dropped['no answer'] += 1; continue
            a = MANUAL.get(key) or parse_ans(q['ans'])
            if a is None: dropped['grace / no option'] += 1; continue
            ch = tag(paper, q, fx)
            if ch == 'DROP': dropped['outside syllabus'] += 1; continue
            assert ch and ch != '?', (paper, n, ch)
            e = {'id': 'k%d%s-%d' % (y, LET[s], n), 'y': y, 's': s, 'n': n, 'ch': ch, 'ol': ol_of(q, q['ans']), 'a': a,
                 'qi': q['qimg'][:-5], 'qw': q['qsize'][0], 'qh': q['qsize'][1]}
            shutil.copy(os.path.join(SRC, 'img', q['qimg']), OUT_IMG)
            sol = re.sub(r'\s+', ' ', q.get('sol') or '').strip()
            if q.get('simg') and len(re.sub(r'(?i)sol\.?|conceptual|\W', '', sol)) > 0:
                e.update(xw=q['ssize'][0], xh=q['ssize'][1])
                shutil.copy(os.path.join(SRC, 'img', q['simg']), OUT_IMG)
            out.append(e)
            stats[(s, y)] += 1
        # one label style per paper (match-the-column items like (a)/(b) can fool the per-question guess)
        mine = [e for e in out if e['s'] == s and e['y'] == y]
        if mine:
            mode = collections.Counter(e['ol'] for e in mine).most_common(1)[0][0]
            for e in mine: e['ol'] = mode
    head = ('/* BAIO PYQs · KCET Physics, Chemistry, Mathematics 2019-2026 and Biology 2022-2026.\n'
            '   Each question is a crop from the solved KCET paper (pyq-assets/kcet/<qi>.webp); when the paper has a worked\n'
            '   solution it is shown under the answer (<qi>-s.webp, size xw x xh). a = index/indices of the correct option\n'
            '   (two where both were accepted). Grace / no-option questions and topics outside the rationalised NCERT\n'
            '   syllabus are left out. Built by scripts/kcet-pyq/build.py - do not edit by hand. */\n')
    with open(OUT_JS, 'w') as fh:
        fh.write(head + 'window.PYQ = (window.PYQ || []).concat(' + json.dumps(out, separators=(',', ':')) + '.map(q => Object.assign(q, {ex: "KCET", pk: "k" + q.y, pl: "KCET " + q.y, q: "", o: ["", "", "", ""]})));\n')
    tot = collections.Counter()
    for (s, y), c in sorted(stats.items()): tot[s] += c
    print('questions', len(out), dict(tot), 'dropped', dict(dropped))
    print('js %.0f KB, images %.1f MB (%d files)' % (os.path.getsize(OUT_JS) / 1024, sum(os.path.getsize(os.path.join(OUT_IMG, x)) for x in os.listdir(OUT_IMG)) / 1e6, len(os.listdir(OUT_IMG))))


if __name__ == '__main__':
    main()
