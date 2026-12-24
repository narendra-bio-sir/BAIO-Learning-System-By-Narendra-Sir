# Per-page digest of an NCERT chapter PDF: printed page number, headings, bold terms, captions, numbers, paragraph starts.
# Needs the NCERT chapter PDF locally (it is never committed). Usage: python3 digest.py <lebo1NN.pdf | kebo1NN.pdf>
import fitz, re, sys, json
def digest(path):
    d = fitz.open(path); out = []
    for i, pg in enumerate(d):
        D = pg.get_text('dict'); pno = None; heads = []; subs = []; bold = []; caps = []; paras = []
        for b in D['blocks']:
            if 'lines' not in b: continue
            btxt = ' '.join(''.join(s['text'] for s in l['spans']) for l in b['lines']).strip()
            for l in b['lines']:
                sp = [s for s in l['spans'] if s['text'].strip()]
                if not sp: continue
                lt = ''.join(s['text'] for s in l['spans']).strip()
                if sp[0]['font'].startswith('AvantGarde-Demi') and sp[0]['size'] > 12 and lt.isdigit(): pno = int(lt); continue
                # Class XI books (kebo1NN): the page number is 11 pt Bookman-Demi in the top margin
                if 'Demi' in sp[0]['font'] and 10.5 < sp[0]['size'] < 11.5 and sp[0]['bbox'][1] < 85 and lt.isdigit(): pno = int(lt); continue
                if any('Demi' in s['font'] and s['size'] > 11.5 for s in sp) and not lt.isdigit(): heads.append(lt); continue
                if re.match(r'^\d+\.\d+\.\d+\s', lt): subs.append(lt[:70])
                if re.match(r'^(Figure|Table)\s+\d', lt): caps.append(lt[:80])
            run = ''
            for l in b['lines']:
                for s in l['spans']:
                    if 'Demi' in s['font'] and abs(s['size'] - 10.5) < .6 and not re.match(r'^(Figure|Table)\b', s['text'].strip()): run += s['text']
                    elif s['text'].strip():
                        if run.strip(): bold.append(run.strip())
                        run = ''
                run = run.rstrip('-') if run.endswith('-') else run + ' '
            if run.strip(): bold.append(run.strip())
            if len(btxt) > 120 and not btxt.startswith(('Figure', 'Table')): paras.append(' '.join(btxt.split()[:14]))
        txt = pg.get_text().replace('-\n', '')
        nums = sorted(set(re.findall(r'\b\d[\d.,]*\s?(?:per cent|%|million|billion|days|years|weeks|hours|bp|kb|μm|nm|cm|kg|°C|mg)\b|\b1[89]\d\d\b|\b20[0-2]\d\b', txt)) - {'2026'})
        bold = [b for b in dict.fromkeys(' '.join(x.split()).strip(' ,.;:()') for x in bold) if 2 < len(b) < 60 and not re.match(r'^(Figure|Table)\s', b)]
        out.append({'i': i, 'pg': pno, 'heads': heads, 'subs': subs, 'bold': bold, 'caps': caps, 'nums': nums, 'paras': paras, 'words': len(txt.split())})
    known = [(p['i'], p['pg']) for p in out if p['pg']]
    for p in out:
        if not p['pg'] and known:
            k = min(known, key=lambda q: abs(q[0] - p['i'])); p['pg'] = k[1] + p['i'] - k[0]
    return out
if __name__ == '__main__':
    for p in digest(sys.argv[1]):
        print('== i%d p%s w%d' % (p['i'], p['pg'], p['words']), '| H:', ' / '.join(p['heads']), '| S:', ' / '.join(p['subs']))
        if p['bold']: print('  B:', '; '.join(p['bold']))
        if p['caps']: print('  F:', '; '.join(p['caps']))
        if p['nums']: print('  N:', ', '.join(p['nums']))
        for x in p['paras']: print('  >', x)
