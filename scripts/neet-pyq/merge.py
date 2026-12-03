"""Merge drafted text (text/<key>.json) with hand fixes (fixes/<key>.py) -> final/<key>.json + figure webps in figout/.
usage: merge.py <key> [<key> ...]"""
import json, os, re, sys, runpy
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
FIGDIR = os.path.join(HERE, 'figout'); os.makedirs(FIGDIR, exist_ok=True)
os.makedirs(os.path.join(HERE, 'final'), exist_ok=True)
FIGURL = os.environ.get('FIGURL', 'pyq-assets/neet-fig/')


def tidy(t):
    if t is None: return t
    t = t.replace('■', '').replace('­', '')
    t = re.sub(r'\s+', ' ', t)
    t = re.sub(r'<i>\s*</i>', ' ', t)
    t = re.sub(r'\s+</i>', '</i> ', t)
    t = re.sub(r'<i>\s+', ' <i>', t)
    t = re.sub(r'\s+<(sub|sup)>', r'<\1>', t)
    # chemistry: no space after a subscript/superscript before ) ] , ; . : or a formula fragment
    t = re.sub(r'</(sub|sup)>\s+(?=[)\],;.:])', r'</\1>', t)
    t = re.sub(r'</sub>\s+(?=(?:[A-Z][a-z]?(?:<sub>|\(|\)|\]|[A-Z]|\b))|\()', '</sub>', t)
    t = re.sub(r'\(\s+', '(', t); t = re.sub(r'\s+\)', ')', t)
    t = re.sub(r'\[\s+', '[', t); t = re.sub(r'\s+\]', ']', t)
    t = re.sub(r'\s+([,.;:?])(?=\s|$|<)', r'\1', t)
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'(<br>\s*)+$', '', t); t = re.sub(r'</table>\s*<br>', '</table>', t)
    return t


def save_fig(key, src_png, crop=None):
    im = Image.open(src_png).convert('L')
    if crop:
        W, H = im.size; x0, y0, x1, y1 = crop
        im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
    # trim white margins
    import numpy as np
    a = np.array(im); ys = np.where((a < 200).any(axis=1))[0]; xs = np.where((a < 200).any(axis=0))[0]
    if len(ys) and len(xs): im = im.crop((max(0, xs[0] - 6), max(0, ys[0] - 6), min(a.shape[1], xs[-1] + 7), min(a.shape[0], ys[-1] + 7)))
    if im.width > 700: im = im.resize((700, round(im.height * 700 / im.width)), Image.LANCZOS)
    name = key + '-' + os.path.basename(src_png).replace('.png', '') + '.webp'
    im.quantize(8).convert('L').save(os.path.join(FIGDIR, name), 'WEBP', lossless=True)
    return name


def merge(key):
    draft = {q['n']: q for q in json.load(open(os.path.join(HERE, 'text', key + '.json')))}
    fx = os.path.join(HERE, 'fixes', key + '.py')
    F = runpy.run_path(fx)['F'] if os.path.exists(fx) else {}
    out = []; problems = []
    for n in sorted(draft):
        d = draft[n]; f = F.get(n, {})
        if f.get('drop'): continue
        q = f.get('q') or d['q']; o = f.get('o') or d['o']
        for a, b in f.get('sub', []):
            if a in q: q = q.replace(a, b)
            elif o and any(a in x for x in o): o = [x.replace(a, b) for x in o]
        if f.get('brk'):
            q = re.sub(r'\s+(?=(?:[A-E]\.\s?[A-Z‘\'(]|Statement I{1,2}\s?:|Assertion\s?\(?A|Reason\s?\(?R|Choose the|Select the correct answer|In the light))', '<br>', q)
            q = re.sub(r'^<br>', '', q)
        figs = f.get('figs', d['figs'])
        for extra in list(f.get('figq', {})) + list(f.get('figpdf', {})) + list(f.get('figpage', {})) + list(f.get('figsvg', {})):
            if extra not in figs: figs = figs + [extra]
        # figure files
        names = {}
        for fn in figs:
            if fn in f.get('figsvg', {}):
                newn = key + '-' + fn.replace('.png', '') + '.svg'
                open(os.path.join(FIGDIR, newn), 'w').write(f['figsvg'][fn]); names[fn] = newn
            elif fn in f.get('figpage', {}):
                src, x0, y0, x1, y1 = f['figpage'][fn][:5]
                tmp = os.path.join(FIGDIR, '_tmp_' + fn)
                im = Image.open(os.path.join(HERE, src))
                if '/n2026/' in src or '/nre/' in src:  # scans with red answer boxes + red watermark: keep the red channel only
                    import numpy as np
                    r = np.array(im.convert('RGB'))[:, :, 0].astype(int)
                    r = np.clip((r - 70) * 255 // 150, 0, 255)  # lift paper tint, keep print black
                    r[r > 200] = 255
                    im = Image.fromarray(r.astype('uint8'))
                im = im.crop((x0, y0, x1, y1))
                if len(f['figpage'][fn]) > 5:  # erase pen marks: boxes in page pixels
                    from PIL import ImageDraw
                    dr = ImageDraw.Draw(im)
                    for ex0, ey0, ex1, ey1 in f['figpage'][fn][5]: dr.rectangle((ex0 - x0, ey0 - y0, ex1 - x0, ey1 - y0), fill=255)
                im.save(tmp)
                nm = save_fig(key, tmp); os.remove(tmp)
                newn = key + '-' + fn.replace('.png', '') + '.webp'
                os.replace(os.path.join(FIGDIR, nm), os.path.join(FIGDIR, newn)); names[fn] = newn
            elif fn in f.get('figpdf', {}):
                import pymupdf as fitz
                pg, x0, y0, x1, y1 = f['figpdf'][fn]
                yr = re.search(r'20\d\d', key).group(0)
                doc = fitz.open(os.path.join(HERE, '..', 'neet', 'neet-%s.pdf' % yr))
                tmp = os.path.join(FIGDIR, '_tmp_' + fn)
                doc[pg].get_pixmap(dpi=220, clip=fitz.Rect(x0, y0, x1, y1)).save(tmp)
                nm = save_fig(key, tmp); os.remove(tmp)
                newn = key + '-' + fn.replace('.png', '') + '.webp'
                os.replace(os.path.join(FIGDIR, nm), os.path.join(FIGDIR, newn)); names[fn] = newn
            elif fn in f.get('figq', {}):
                src = os.path.join(HERE, 'out', key, 'q%03d.png' % n); names[fn] = save_fig(key, src, f['figq'][fn])
                names[fn] = os.path.basename(names[fn]).replace('q%03d' % n, fn.replace('.png', '')) if False else names[fn]
                # rename to the requested figure name
                newn = key + '-' + fn.replace('.png', '') + '.webp'
                os.replace(os.path.join(FIGDIR, names[fn]), os.path.join(FIGDIR, newn)); names[fn] = newn
            else:
                names[fn] = save_fig(key, os.path.join(HERE, 'fig', key, fn), f.get('crop', {}).get(fn))
        def subfig(t):
            if t is None: return t
            def rep(m):
                fn = m.group(1)
                return '<img class="qf" src="%s%s" alt="Figure" loading="lazy">' % (FIGURL, names[fn]) if fn in names else ''
            return re.sub(r'\[FIG:([^\]]+)\]', rep, t)
        used = set(re.findall(r'\[FIG:([^\]]+)\]', q + ''.join(o or [])))
        for fn in figs:
            if fn not in used: q = q + ' [FIG:%s]' % fn
        q = tidy(subfig(q)); o = [tidy(subfig(x)) for x in o] if o else None
        if not o or len(o) != 4 or any(not x for x in o): problems.append((n, 'options'))
        if re.search('[-]', q + ''.join(o or [])): problems.append((n, 'glyph'))
        out.append({'n': n, 'q': q, 'o': o, 'fixed': bool(f), **({'note': f['note']} if f.get('note') else {})})
    json.dump(out, open(os.path.join(HERE, 'final', key + '.json'), 'w'), ensure_ascii=False, indent=0)
    print(key, len(out), 'problems:', problems)


for k in sys.argv[1:]: merge(k)
