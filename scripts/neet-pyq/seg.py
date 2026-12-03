"""Segment a two-column NEET paper into questions.
pages: list of dicts {w,h,words:[(x0,y0,x1,y1,text)]}
returns list of {n, segs:[(pi,x0,y0,x1,y1)]}"""
import re
SUBJ = {'PHYSICS', 'CHEMISTRY', 'BOTANY', 'ZOOLOGY', 'BIOLOGY'}
HEAD = re.compile(r'^(SECTION|PHYSICS|CHEMISTRY|BOTANY|ZOOLOGY|BIOLOGY|Section|[a-z]{0,3}-?B\)?$|ection)')


def lines_of(words):
    ws = sorted(words, key=lambda w: ((w[1] + w[3]) / 2, w[0]))
    L = []
    for w in ws:
        yc = (w[1] + w[3]) / 2
        if L and abs(L[-1]['yc'] - yc) < 4:
            L[-1]['ws'].append(w); L[-1]['y1'] = max(L[-1]['y1'], w[3]); L[-1]['y0'] = min(L[-1]['y0'], w[1])
        else:
            L.append({'yc': yc, 'ws': [w], 'y0': w[1], 'y1': w[3]})
    for l in L:
        l['text'] = ' '.join(x[4] for x in sorted(l['ws'], key=lambda w: w[0]))
    return L


def columns(pages, numre, top, bottom, split, lmarg, tol, stop, bandfn=None):
    nr = re.compile(numre); cols = []
    for pi, p in enumerate(pages):
        bt = bottom(p) if callable(bottom) else (bottom if bottom is not None else p['h'])
        tp = top(p) if callable(top) else top
        mid = split if split else p.get('mid', p['w'] / 2)
        bars = p.get('bars', [])
        ws = [w for w in p['words'] if w[1] >= tp and w[3] <= bt and not any(b[1]-1 <= (w[1]+w[3])/2 <= b[3]+1 for b in bars)]
        bands = [tp] + [b[1] - 1 for b in bars if tp < b[1] < bt] + [b[3] + 1 for b in bars if tp < b[3] < bt]
        for w in ws:
            t = w[4].strip(':')
            if t in SUBJ and abs((w[0] + w[2]) / 2 - mid) < 60 and w[1] > tp + 40:
                bands.append(w[1] - 2)
        if bandfn: bands += bandfn(p, ws)
        bands = sorted(set(bands)) + [bt + 1]
        for bi in range(len(bands) - 1):
            for ci, (a, b) in enumerate([(0, mid), (mid, p['w'])]):
                cw = [w for w in ws if a <= w[0] < b and bands[bi] <= w[1] < bands[bi + 1]]
                if not cw: continue
                lm = min(w[0] for w in cw) if lmarg is None else lmarg[ci]
                cands = sorted([(w[1], int(nr.match(w[4]).group(1)), w) for w in cw if nr.match(w[4]) and w[0] < lm + tol])
                L = lines_of(cw)
                heads = [l for l in L if HEAD.match(l['text']) and len(l['text']) < 40]
                stops = [l for l in L if stop and re.search(stop, l['text'])]
                chs = sorted([ch for ch in p.get('chaps', []) if a <= (ch[0]+ch[2])/2 < b and bands[bi] <= ch[1] < bands[bi + 1]], key=lambda ch: ch[1])
                stops += [{'y0': ch[1] - 2} for ch in chs]
                for st in stops: st['y0'] -= 0
                cols.append({'ws': cw, 'pi': pi, 'x0': a, 'x1': b, 'top': bands[bi], 'bot': bands[bi + 1] - 3,
                             'cands': cands, 'chs': chs, 'cuts': sorted([h['y0'] for h in heads] + [s['y0'] for s in stops])})
    return cols


def segment(pages, numre=r'^(\d{1,3})\.$', top=0, bottom=None, first=1, last=200, split=None, lmarg=None, tol=14,
            stop=None, bandfn=None, skip=0, pad=3):
    cols = columns(pages, numre, top, bottom, split, lmarg, tol, stop, bandfn)
    keep = None
    if skip:
        seq = [(ci, cy, num) for ci, c in enumerate(cols) for (cy, num, w) in c['cands'] if num <= last]
        n = len(seq); best = [1] * n; prev = [-1] * n
        for i in range(n):
            if seq[i][2] - first > 3 and best[i] == 1: best[i] = 0
            for j in range(i):
                d = seq[i][2] - seq[j][2]
                if best[j] and 0 <= d <= skip + 1 and (d > 0 or seq[i][:2] != seq[j][:2]) and best[j] + 1 > best[i]:
                    best[i] = best[j] + 1; prev[i] = j
        i = max(range(n), key=lambda k: best[k]) if n else -1
        keep = set()
        while i >= 0: keep.add(seq[i]); i = prev[i]
    qs = []; exp = first; cur = None; chap = None
    for c in cols:
        y = c['top']
        def end_before(y0, y1):
            for s in c['cuts']:
                if y0 - 2 < s < y1: return s
            return y1
        for (cy, num, w) in c['cands']:
            if keep is not None:
                if (cols.index(c), cy, num) not in keep: continue
            elif num != exp: continue
            if cur is not None:
                up = [v[1] for v in c['ws'] if v[3] > cy - 1 and cy - 14 <= v[1] < cy and v[0] > w[2] + 30]
                ys = min([cy] + up) - pad
                e = end_before(y, ys)
                if e - y > 6: cur['segs'].append((c['pi'], c['x0'], y, c['x1'], e))
            hs = [ch for ch in c['chs'] if ch[1] < cy]
            if hs: chap = hs[-1][4]
            cur = {'n': num, 'segs': [], 'chap': chap, 'raw': num}
            up = [v[1] for v in c['ws'] if v[3] > cy - 1 and cy - 14 <= v[1] < cy and v[0] > w[2] + 30]
            qs.append(cur); y = min([cy] + up) - pad; exp = num + 1
            if hs and hs[-1][3] < cy: y = max(y, hs[-1][3] + pad * 0.9)
        if c['chs']: chap = c['chs'][-1][4]
        if cur is not None:
            e = end_before(y, c['bot'] + 2)
            if e - y > 6:
                cur['segs'].append((c['pi'], c['x0'], y, c['x1'], e))
            if e < c['bot']:
                cur = None  # question closed by a heading / stop line / end
    if skip:
        for k, q in enumerate(qs): q['n'] = first + k
    return qs
