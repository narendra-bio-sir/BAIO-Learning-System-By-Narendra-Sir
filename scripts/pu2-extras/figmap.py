"""Match each cropped NCERT figure to the Study section it illustrates (keyword overlap between the caption and the
section's heading + points; the heading counts double). A section gets at most one figure. Hand corrections in FIGMAP_FIX.
Writes scripts/pu2-extras/figmap.json { "pu2-chN": { "<topic id>#<section index>": "N.M" } }.
Usage: python3 scripts/pu2-extras/figmap.py <figure dir>"""
import sys, os, re, json
D = os.path.dirname(os.path.abspath(__file__)); FIG = sys.argv[1]
STOP = set('the of and in a an to is are for by with from on as at its it be or that this which their into than also has have was were figure showing shows diagrammatic representation sectional view schematic typical structure stages some few different one two'.split())
def toks(s):
    s = re.sub(r'<[^>]+>|&[a-z]+;', ' ', s).lower()
    return [w.rstrip('s') if len(w) > 4 else w for w in re.findall(r'[a-z][a-z0-9\-]+', s) if w not in STOP]
FIGMAP_FIX = {  # 'pu2-chN': {'N.M': 'topic#section' or None to leave the figure out}
    'pu2-ch1': {'1.6': None, '1.10': 't5#2'},
    'pu2-ch2': {'2.5': 't1#1', '2.7': 't2#0'},
    'pu2-ch3': {'3.1': None, '3.2': 't4#1'},
    'pu2-ch4': {'4.10': 't5#1', '4.3': 't2#0'},
    'pu2-ch5': {'5.5': 't3#2', '5.6': 't4#0', '5.8': 't4#3', '5.7': 't4#1', '5.4b': None},
    'pu2-ch6': {'6.5': 't6#1', '6.6': 't4#5', '6.10': 't7#4'},
    'pu2-ch7': {'7.7': 't10#0'},
    'pu2-ch8': {'8.4': 't2#0'},
    'pu2-ch10': {'10.3': 't3#1'},
    'pu2-ch11': {'11.2': 't4#0', '11.5': 't6#2'},
}
out = {}
for f in sorted(os.listdir(os.path.join(D, 'content')), key=lambda x: int(re.findall(r'\d+', x)[-1])):
    C = json.load(open(os.path.join(D, 'content', f))); cid = C['id']; ch = C['ch']
    fj = os.path.join(FIG, str(ch), 'figs.json')
    if not os.path.exists(fj): continue
    figs = json.load(open(fj)); fix = FIGMAP_FIX.get(cid, {})
    secs = []
    for t in C['topics']:
        for i, s in enumerate(t['sections']):
            secs.append((t['id'] + '#' + i.__str__(), toks(s['h']['en']), toks(' '.join(s['items']['en'])), toks(t['title']['en'])))
    cand = []
    for fid, m in figs.items():
        if fid in fix:
            if fix[fid]: cand.append((99, fid, fix[fid]))
            continue
        cap = set(toks(re.sub(r'^Figure\s+\S+', '', m['cap'])))
        if not cap: continue
        for key, h, body, tt in secs:
            bs, hs = set(body), set(h)
            sc = (len(cap & hs) * 2 + len(cap & bs) + 0.5 * len(cap & set(tt))) / (len(cap) ** .5)
            if sc > 0: cand.append((sc, fid, key))
    cand.sort(reverse=True); used_f, used_s, M = set(), set(), {}
    for sc, fid, key in cand:
        if fid in used_f or key in used_s or sc < 0.9: continue
        used_f.add(fid); used_s.add(key); M[key] = fid
    out[cid] = M
    print(cid, len(M), '/', len(figs), 'figures placed; unplaced:', sorted(set(figs) - used_f - {k for k, v in fix.items() if v is None}))
json.dump(out, open(os.path.join(D, 'figmap.json'), 'w'), indent=1)
