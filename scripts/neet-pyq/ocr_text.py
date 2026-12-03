"""OCR scanned question crops -> text/<key>.json drafts. usage: ocr_text.py <key>..."""
import sys, os, re, json, subprocess, tempfile
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
ENV = dict(os.environ, OMP_THREAD_LIMIT='1')

def ocr(path):
    im = Image.open(path).convert('L'); im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    fd, tmp = tempfile.mkstemp(suffix='.png'); os.close(fd); im.save(tmp)
    out = subprocess.run(['tesseract', tmp, '-', '--psm', '6'], capture_output=True, text=True, env=ENV).stdout
    os.remove(tmp); return out

MK = re.compile(r'(?:(?<=\s)|^)\(?([a-d])[.)]\s+')
def parse(txt, n):
    lines = [l.strip() for l in txt.splitlines() if l.strip()]
    if lines: lines[0] = re.sub(r'^\W{0,2}%d\s*[.,]\s*' % n, '', lines[0])
    stem, opts, cur = [], {}, None
    for l in lines:
        ms = list(MK.finditer(l))
        ms = [m for m in ms if m.start() == 0 or m.group(1) not in opts]
        if not ms or (ms[0].start() > 0 and cur is None and not opts and ms[0].group(1) != 'a'):
            (opts.__setitem__(cur, opts[cur] + ' ' + l) if cur else stem.append(l)); continue
        if ms[0].start() > 0:
            pre = l[:ms[0].start()].strip()
            if cur: opts[cur] += ' ' + pre
            else: stem.append(pre)
        for i, m in enumerate(ms):
            end = ms[i + 1].start() if i + 1 < len(ms) else len(l)
            cur = m.group(1); opts[cur] = (opts.get(cur, '') + ' ' + l[m.end():end]).strip()
    q = ' '.join(stem)
    o = [opts.get(c, '').strip() for c in 'abcd']
    flags = [] if all(o) else ['noopts']
    return {'n': n, 'q': q, 'o': o if all(o) else None, 'figs': [], 'flags': flags, 'raw': txt}

for key in sys.argv[1:]:
    d = os.path.join(HERE, 'out', key); fs = sorted(f for f in os.listdir(d) if re.match(r'q\d{3}\.png$', f))
    with ThreadPoolExecutor(4) as ex: txts = list(ex.map(lambda f: ocr(os.path.join(d, f)), fs))
    res = [parse(t, int(f[1:4])) for f, t in zip(fs, txts)]
    json.dump(res, open(os.path.join(HERE, 'text', key + '.json'), 'w'), ensure_ascii=False, indent=0)
    print(key, len(res), 'noopts', [r['n'] for r in res if r['flags']])
