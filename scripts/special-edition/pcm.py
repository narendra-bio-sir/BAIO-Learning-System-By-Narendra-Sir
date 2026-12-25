# Automatic parts of a PCM (Physics / Chemistry / Maths) Special Edition chapter, from the NCERT chapter PDF
# (kept locally, never committed): printed page numbers, section titles and short "Mark in your book" cues.
# The PCM books use other fonts than the Biology books, so this is separate from auto.py / digest.py.
# Usage: python3 pcm.py <leph1NN.pdf | lech1NN.pdf | lemh1NN.pdf> pu2-phy-chN   → writes auto/<id>.json
#        python3 pcm.py <pdf> --digest                                         → per-page digest for writing notes
import pymupdf, re, sys, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SUBJ = r'(?:MATHEMATICS|Mathematics|Physics|PHYSICS|Chemistry|CHEMISTRY)'
def is_bold(f): return any(k in f for k in ('Demi', 'Bold', 'bold', 'Black'))
def is_ital(f): return 'Italic' in f or 'Oblique' in f
def clean(t): return ' '.join(t.replace('\u00ad', '').split())
def digest(path):
    d = pymupdf.open(path); out = []
    for i, page in enumerate(d):
        H = page.rect.height; pno = None; heads = []; terms = []; caps = []; exs = []; paras = []
        for b in page.get_text('dict')['blocks']:
            if 'lines' not in b: continue
            btxt = clean(' '.join(''.join(s['text'] for s in l['spans']) for l in b['lines']))
            for l in b['lines']:
                sp = [s for s in l['spans'] if s['text'].strip()]
                if not sp: continue
                lt = clean(''.join(s['text'] for s in l['spans']))
                y = sp[0]['bbox'][1]
                if (y < 100 or y > H - 140) and 'Reprint' not in lt:
                    m = re.fullmatch(r'(\d{1,3})', lt) or re.fullmatch(r'(\d{1,3})\s+' + SUBJ, lt) or re.fullmatch(r'[A-Z][A-Za-z ,\-]+\s+(\d{1,3})', lt)
                    if m and 7.5 < sp[0]['size'] < 13.5 and (not pno): pno = int(m.group(1)); continue
                if re.match(r'^\d{1,2}\.\d{1,2}(\.\d{1,2})?\s+\S', lt) and (is_bold(sp[0]['font']) or sp[0]['size'] > 11.4):
                    heads.append(lt[:80]); continue
                if re.match(r'^(Example|EXAMPLE)\s*\d', lt): exs.append(re.match(r'^(Example|EXAMPLE)\s*[\d.]+', lt).group(0).title())
                if re.match(r'^(EXERCISE|Exercise)\s*[\d.]*\s*$|^Miscellaneous (Exercise|Examples)|^(Summary|SUMMARY|POINTS TO PONDER|Points to Ponder|Answers|ANSWERS)$|^Intext Questions?', lt) and (is_bold(sp[0]['font']) or sp[0]['size'] > 10.6):
                    heads.append(lt[:40])
                if re.match(r'^(Fig\.?|FIGURE|Figure|Table|TABLE)\s*\d', lt): caps.append(lt[:70])
            run = ''; kind = ''
            for l in b['lines']:
                for s in l['spans']:
                    f, t = s['font'], s['text']
                    k = 'b' if is_bold(f) else 'i' if is_ital(f) else ''
                    if k and s['size'] > 9.4 and t.strip():
                        if kind and k != kind and run.strip(): terms.append((run.strip(), kind)); run = ''
                        run += t; kind = k
                    elif t.strip():
                        if run.strip(): terms.append((run.strip(), kind))
                        run = ''; kind = ''
                    else: run += t
                run = run + ' ' if run else run
            if run.strip(): terms.append((run.strip(), kind))
            if len(btxt) > 140 and not re.match(r'^(Fig|FIGURE|Table)', btxt): paras.append(' '.join(btxt.split()[:16]))
        txt = page.get_text()
        good = []
        for t, k in terms:
            t = clean(t).strip(' ,.;:()[]')
            if not (3 <= len(t) <= 60) or re.match(r'^(Fig|FIGURE|Table|Example|EXAMPLE|Solution|Answer|Note|Exercise|EXERCISE)', t): continue
            if re.fullmatch(r'[\d.\s]+', t) or re.match(r'^\d+\.\d+', t): continue
            words = re.findall(r'[A-Za-z]{3,}', t)
            if not words or (k == 'i' and not (len(words) >= 2 or max(len(w) for w in words) >= 5)): continue
            good.append((t, k))
        good = list(dict.fromkeys(good))
        out.append({'i': i, 'pg': pno, 'heads': heads, 'terms': good, 'caps': caps, 'ex': list(dict.fromkeys(exs)), 'paras': paras,
                    'words': len(txt.split()), 'text': txt})
    known = [(p['i'], p['pg']) for p in out if p['pg']]
    # keep only page numbers that agree with their neighbours (running heads sometimes carry other numbers)
    good = [(i, g) for i, g in known if sum(1 for j, h in known if h - g == j - i) >= max(2, len(known) // 3)]
    for p in out:
        if good:
            k = min(good, key=lambda q: abs(q[0] - p['i'])); p['pg'] = k[1] + p['i'] - k[0]
    return out
DEF = re.compile(r'([A-Za-z][^.;:]{10,140}?) (?:is|are) (?:called|known as|termed|referred to as|defined as) ((?:the |an? )?[\w\-’\']+(?: [\w\-’\']+){0,3})')
def build(path, chid):
    pages = digest(path); cur = ''
    for p in pages:
        heads = [h for h in p['heads']]
        p['sec'] = ' · '.join(([cur] if cur and (not heads or p['words'] > 60) else []) + heads)[:90] or cur
        if heads: cur = [h for h in heads if re.match(r'^\d', h)][-1] if any(re.match(r'^\d', h) for h in heads) else heads[-1]
        mk = [[t, 'y'] for t, k in p['terms'] if len(t.split()) <= 6][:10]
        t = clean(p['text'].replace('-\n', ''))
        for m in DEF.finditer(t):
            w = (m.group(1) + ' ' + m.group(0)[len(m.group(1)):].strip()).split()
            c = ' '.join(w[-9:]).strip(' ,')
            if '__' not in c and '?' not in c: mk.append([c, 'p'])
        seen = set(); p['mark'] = [m for m in mk if not (m[0].lower() in seen or seen.add(m[0].lower()))]
    return {'pages': [{k: p[k] for k in ('i', 'pg', 'sec', 'mark')} for p in pages], 'pyq': []}
if __name__ == '__main__':
    if sys.argv[2] == '--digest':
        for p in digest(sys.argv[1]):
            print('== i%d p%s w%d' % (p['i'], p['pg'], p['words']), '| H:', ' / '.join(p['heads']), '| Ex:', ', '.join(p['ex']))
            if p['terms']: print('  T:', '; '.join(t for t, k in p['terms'])[:400])
            if p['caps']: print('  F:', '; '.join(p['caps']))
            for x in p['paras'][:6]: print('  >', x)
    else:
        out = build(sys.argv[1], sys.argv[2])
        os.makedirs(os.path.join(HERE, 'auto'), exist_ok=True)
        json.dump(out, open(os.path.join(HERE, 'auto', sys.argv[2] + '.json'), 'w'), ensure_ascii=False, indent=0)
        print(sys.argv[2], len(out['pages']), 'pages', out['pages'][0]['pg'], '-', out['pages'][-1]['pg'])
