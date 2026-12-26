"""Build the II PUC One-Shot Revision / Colour Notes data for the app.
Writes pu2-extras/<id>.json (topics -> sections with EN/KN/HI heading + points, and the NCERT figure placed on the section)
and pu2-extras/<id>/fig-N-M.jpg (figures, long side <= 1100 px).
Usage: python3 scripts/pu2-extras/build.py <figure dir from figs.py>"""
import sys, os, json, re
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(D, '..', '..')); FIG = sys.argv[1]
OUT = os.path.join(ROOT, 'pu2-extras'); os.makedirs(OUT, exist_ok=True)
CH = {c['id']: c for c in json.loads(os.popen('node -e "console.log(JSON.stringify(require(\'%s/chapters.js\')))"' % D).read())}
FM = json.load(open(os.path.join(D, 'figmap.json')))
def merge(items):
    """The extractor splits a table into one item per row: join the pieces back into one item."""
    out, buf = [], None
    for x in items:
        if buf is not None:
            buf += x
            if '</table>' in x: out.append(buf); buf = None
        elif re.match(r'\s*(<div class="cmp-scroll">\s*)?<table', x) and '</table>' not in x: buf = x
        elif x.strip().startswith('</div>') and out and '</table>' in out[-1]: out[-1] += x
        elif re.sub(r'<[^>]+>', '', x).strip(): out.append(x)
    if buf: out.append(buf)
    return out

for cid, meta in CH.items():
    C = json.load(open(os.path.join(D, 'content', cid + '.json'))); ch = C['ch']
    figs = json.load(open(os.path.join(FIG, str(ch), 'figs.json'))); fm = FM.get(cid, {})
    od = os.path.join(OUT, cid); os.makedirs(od, exist_ok=True)
    for f in os.listdir(od):
        if f.endswith('.jpg') and f[:-4] not in ['fig-' + v.replace('.', '-') for v in fm.values()]: os.remove(os.path.join(od, f))
    topics = []
    for t in C['topics']:
        secs = []
        for i, s in enumerate(t['sections']):
            o = {'h': s['h'], 'p': {L: merge(v) for L, v in s['items'].items()}}
            fid = fm.get('%s#%d' % (t['id'], i))
            if fid:
                fn = 'fig-' + fid.replace('.', '-') + '.jpg'; im = Image.open(os.path.join(FIG, str(ch), figs[fid]['file'])).convert('RGB')
                im.thumbnail((1100, 1100), Image.LANCZOS); im.save(os.path.join(od, fn), quality=84, optimize=True, progressive=True)
                cap = re.sub(r'\s+', ' ', figs[fid]['cap']).strip()
                o['fig'] = {'src': cid + '/' + fn, 'n': fid, 'cap': cap, 'w': im.width, 'h': im.height}
            secs.append(o)
        topics.append({'id': t['id'], 't': t['title'], 's': secs, 'r': t.get('rev') or []})
    data = {'id': cid, 'ch': ch, 'title': meta['title'], 'topics': topics}
    json.dump(data, open(os.path.join(OUT, cid + '.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(cid, len(topics), 'topics', sum(len(t['s']) for t in topics), 'sections', len(fm), 'figures', os.path.getsize(os.path.join(OUT, cid + '.json')) // 1024, 'KB')
