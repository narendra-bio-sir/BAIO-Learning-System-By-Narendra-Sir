"""Put the typed questions from typed.py into pyq/pyq-kcet-papers.js (after build.py).

usage: python apply-typed.py <typed-out-dir> [FIGNAME=replacement.webp ...]
For every question typed.py could read, the crop (qi / qw / qh) is replaced by q (HTML) and o (four options);
its images go to pyq-assets/kcet/. The worked-solution crop stays and is named by xi. Questions typed.py
could not read keep their crop. FIGNAME=file swaps a figure typed.py cut from the paper for a cleaner one
(e.g. bio_2022-q07-f1.webp=/path/nucleosome.webp, the NCERT figures used for the Biology diagrams)."""
import json, os, re, sys, shutil
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
JS = os.path.join(ROOT, 'pyq', 'pyq-kcet-papers.js')
IMG = os.path.join(ROOT, 'pyq-assets', 'kcet')
SRC = sys.argv[1]
SWAP = dict(a.split('=', 1) for a in sys.argv[2:])

txt = open(JS, encoding='utf-8').read()
m = re.search(r'window\.PYQ = \(window\.PYQ \|\| \[\]\)\.concat\((\[.*\])\.map\(', txt, re.S)
data = json.loads(m.group(1))
typed = {}
for f in os.listdir(SRC):
    if f.endswith('.json') and re.match(r'[A-Z]{3}_\d{4}\.json$', f):
        for q in json.load(open(os.path.join(SRC, f), encoding='utf-8')):
            typed[(f[:-5].lower(), q['n'])] = q

done = kept = 0
for q in data:
    base = q.get('qi') or q.get('xi')
    if not base: continue
    paper, n = base.rsplit('-q', 1)
    t = typed.get((paper, int(n)))
    if not t or t['st'] == 'fail':
        kept += 1; continue
    qh, oh = t['q'], t['o']
    for fn in t['imgs']:
        dst = os.path.join(IMG, fn)
        if fn in SWAP:
            im = Image.open(SWAP[fn]); im.save(dst, 'WEBP', quality=88, method=6)
            w = min(360, round(im.width / 2)); h = round(im.height * w / im.width)
            pat = re.compile(r'(src="pyq-assets/kcet/%s" width=")\d+(" height=")\d+' % re.escape(fn))
            qh = pat.sub(r'\g<1>%d\g<2>%d' % (w, h), qh)
        else:
            shutil.copy(os.path.join(SRC, 'img', fn), dst)
    q['q'], q['o'] = qh, oh
    if q.get('xw'): q['xi'] = base
    for k in ('qi', 'qw', 'qh'): q.pop(k, None)
    done += 1

# crops no longer shown
used = set()
for q in data:
    if q.get('qi'): used.add(q['qi'] + '.webp')
    if q.get('xw'): used.add((q.get('xi') or q.get('qi')) + '-s.webp')
    for s in [q.get('q', '')] + q.get('o', []):
        used.update(re.findall(r'pyq-assets/kcet/([^"]+)', s))
for f in os.listdir(IMG):
    if f not in used: os.remove(os.path.join(IMG, f))

head = txt[:m.start()]
head = re.sub(r'/\*.*?\*/', '''/* BAIO PYQs · KCET Physics, Chemistry, Mathematics 2019-2026 and Biology 2022-2026.
   Questions are typed (q, o: HTML) from the solved KCET papers; diagrams are pyq-assets/kcet/<paper>-qNN-fK.webp
   (class qf) and the few lines of maths that could not be typed are small images (class qm). A question that could
   not be typed is shown as its crop (qi, size qw x qh). When the paper has a worked solution it is shown under the
   answer (<xi or qi>-s.webp, size xw x xh). a = index/indices of the correct option (two where both were accepted).
   Grace / no-option questions and topics outside the rationalised NCERT syllabus are left out.
   Built by scripts/kcet-pyq/build.py + typed.py + apply-typed.py - do not edit by hand. */''', head, count=1, flags=re.S)
out = head + 'window.PYQ = (window.PYQ || []).concat(' + json.dumps(data, separators=(',', ':'), ensure_ascii=False) + \
    '.map(q => Object.assign(q, {ex: "KCET", pk: "k" + q.y, pl: "KCET " + q.y}, q.q ? {} : {q: "", o: ["", "", "", ""]})));\n'
open(JS, 'w', encoding='utf-8').write(out)
print('typed %d, kept as crop %d; js %.0f KB; %d images' % (done, kept, len(out.encode()) / 1024, len(os.listdir(IMG))))
