# Automatic parts of a Special Edition chapter, from the NCERT chapter PDF (kept locally, never committed):
# section titles, "Mark in your book" cues (short phrases only) and, for every PYQ of the chapter, its best-matching pages.
# Usage: python3 auto.py <path/to/lebo1NN.pdf or kebo1NN.pdf> pu2-chN | pu1-chN   → writes auto/<id>.json
import fitz, re, sys, json, math, subprocess, collections
from digest import digest
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
PYQ = json.loads(subprocess.check_output(['node', '-e', """
global.window={}; for (const f of ['pyq-neet.js','pyq-neet-old.js','pyq-kcet.js']) require('%s/pyq/'+f);
console.log(JSON.stringify(window.PYQ.filter(x=>/^pu[12]-ch/.test(x.ch)).map(x=>({id:x.id,ch:x.ch,ex:x.ex,y:x.y,pl:x.pl,q:x.q,o:x.o,a:x.a}))))""" % ROOT]))
STOP = set('which following these those their there with from that this have been were what does into also than more most only each other they then when where about between called known statement statements correct incorrect select option options choose given below match column true false both none above shown figure respectively given'.split())
CAPS = ['Mendel', 'Darwin', 'Lamarck', 'Morgan', 'Watson', 'Crick', 'Griffith', 'Avery', 'MacLeod', 'McCarty', 'Hershey', 'Chase', 'Meselson', 'Stahl', 'Jacob', 'Monod', 'Hardy', 'Weinberg', 'Miller', 'Oparin', 'Haldane', 'Wallace', 'Malthus', 'Pasteur', 'Fleming', 'Chain', 'Florey', 'Cohen', 'Boyer', 'Alec', 'Jeffreys', 'Sutton', 'Boveri', 'Bateson', 'Punnett', 'Correns', 'de Vries', 'Tschermak', 'Sturtevant', 'Henking', 'Humboldt', 'Darwinian', 'Mendelian', 'Indian', 'India', 'Ti', 'E. coli', 'Bt', 'PCR', 'ELISA', 'DNA', 'RNA', 'mRNA', 'tRNA', 'rRNA', 'HIV', 'AIDS', 'ABO', 'HGP', 'VNTR', 'BOD', 'LAB', 'Rh', 'X', 'Y', 'XO', 'XY', 'ZW', 'ZZ', 'ART', 'IUCN', 'RNAi', 'GM', 'GEAC', 'ADA', 'STI', 'II', 'I']
def sentence(h):
    m = re.match(r'^([\d.]+)\s+(.*)$', h.strip())
    num, t = (m.group(1) + ' ', m.group(2)) if m else ('', h.strip())
    t = t.capitalize()
    for w in CAPS:
        t = re.sub(r'(?<![A-Za-z])' + re.escape(w.lower()) + r'(?![A-Za-z])', w, t)
    return num + t
def toks(s):
    s = re.sub(r'<[^>]+>|&\w+;', ' ', s.lower())
    return [w for w in re.findall(r'[a-z][a-z\-]{3,}', s) if w not in STOP]
def build(path, chid):
    pages = digest(path); doc = fitz.open(path)
    def clean(t):
        t = t.replace('-\n', '').replace('Reprint 2026-27', ' ')
        t = re.sub(r'\b[A-Z][A-Z\-]+(?: [A-Z][A-Z\-]+)+\b', ' ', t)   # running headers and capitalised headings
        return ' '.join(t.replace('BIOLOGY', ' ').split())
    texts = [clean(doc[i].get_text()) for i in range(len(doc))]
    df = collections.Counter(w for t in texts for w in set(toks(t)))
    N = len(texts); cur = ''
    for p, t in zip(pages, texts):
        heads = []
        for h in p['heads']:   # headings can come split over lines: join a number-only piece with what follows
            if heads and not re.match(r'^\d+\.\d+', h) and not heads[-1].endswith(('.',)): heads[-1] += ' ' + h
            else: heads.append(h)
        heads = [sentence(h) for h in heads if re.match(r'^\d+\.\d+', h) or h.upper() in ('SUMMARY', 'EXERCISES')]
        p['sec'] = ' · '.join(([cur] if cur and (not heads or p['words'] > 0 and not t.startswith(heads[0][:8])) else []) + heads)[:90] or cur
        if heads: cur = heads[-1]
        mk = [[b, 'y'] for b in p['bold'] if len(b.split()) <= 6][:12]
        for m in re.finditer(r'([A-Za-z][^.;:]{10,140}?) (?:is|are) (?:called|known as|termed|referred to as) ((?:the )?[\w\-’\']+(?: [\w\-’\']+){0,3})', t):
            w = (m.group(1) + ' ' + m.group(0)[len(m.group(1)):].strip()).split()
            c = ' '.join(w[-9:]).strip(' ,')
            if '__' not in c and '?' not in c: mk.append([c, 'p'])
        mk += [[n.replace('\n', ' '), 'g'] for n in p['nums']][:4]
        seen = set(); p['mark'] = [m for m in mk if not (m[0].lower() in seen or seen.add(m[0].lower()))]
    pyq = []
    for q in [x for x in PYQ if x['ch'] == chid]:
        ans = ' '.join(q['o'][i] for i in (q['a'] or []) if i < len(q['o']))
        ws = toks(q['q']) + toks(ans) * 2
        sc = [sum(math.log(N / df[w]) for w in ws if w in set(toks(t)) and df[w]) for t in texts]
        rank = [pages[i]['pg'] for i in sorted(range(N), key=lambda i: (-sc[i], i))[:6]]
        lab = q.get('pl') or ('%s %s' % (q['ex'], q['y']))
        topic = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|&nbsp;', ' ', q['q'])).strip()
        topic = re.split(r'(?<=[a-z\)])(?=1\. )|(?<=\.)\s*(?=[A-D]\.|\(i\))', topic)[0]
        if len(topic) < 75 and re.search(r'statement|following|identify the (?:correct|mismatch|incorrect)|select the (?:correct|incorrect)|choose the correct|is (?:not )?(?:correct|true)', topic, re.I) and ans:
            topic = 'Ans: ' + re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|&nbsp;', ' ', ans)).strip()
        if len(topic) > 95: topic = topic[:92].rsplit(' ', 1)[0] + ' …'
        pyq.append({'id': q['id'], 'lab': lab, 'topic': topic, 'y': q['y'], 'rank': rank})
    pages = [{k: p[k] for k in ('i', 'pg', 'sec', 'mark')} for p in pages]
    return {'pages': pages, 'pyq': sorted(pyq, key=lambda q: (q['y'], q['id']))}
if __name__ == '__main__':
    out = build(sys.argv[1], sys.argv[2])
    os.makedirs(os.path.join(HERE, 'auto'), exist_ok=True)
    json.dump(out, open(os.path.join(HERE, 'auto', sys.argv[2] + '.json'), 'w'), ensure_ascii=False, indent=0)
    print(sys.argv[2], len(out['pages']), 'pages', len(out['pyq']), 'PYQs')
