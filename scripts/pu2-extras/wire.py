"""Add the Colour Notes + One-Shot Revision tabs to the 13 II PUC chapter pages (safe to run again).
Page counts come from cn-pages.json (render-cn.js). Also adds the Colour Notes download codes to ns-gen.html.
Usage: python3 scripts/pu2-extras/wire.py"""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D, '..', '..'))
PAGES = json.load(open(os.path.join(D, 'cn-pages.json')))
V = 1   # bump to refresh cached data / pages


def sub1(s, old, new, label):
    if old not in s: raise SystemExit('not found: ' + label)
    return s.replace(old, new, 1)


def cfg(n, base):
    cid = 'pu2-ch%d' % n
    return f"""<script>
/* Colour Notes (free to read, \u20b9100 PDF download) + One-Shot Revision: chapter-ui/pu2-extras.js; data in pu2-extras/ (scripts/pu2-extras/) */
const COLOUR_NOTES_PAGES = {PAGES[cid]};
const CN_UNLOCK_KEY = 'pu2ch{n}_colour_notes_unlock';
const CN_CONTENT_KEY = 'PU2-CH{n}-COLOURNOTES';
const CN_PRICE_RUPEES = 100;
const CN_RAZORPAY_LINK = 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=100&cu=INR&tn=PU-II%20Ch%20{n}%20Colour%20Notes';
window.PU2X_CFG = {{id:'{cid}', base:'{base}', key:'pu2ch{n}', v:{V}, cn:{{pages:COLOUR_NOTES_PAGES, unlockKey:CN_UNLOCK_KEY, contentKey:CN_CONTENT_KEY, price:CN_PRICE_RUPEES, upi:CN_RAZORPAY_LINK, v:{V}}}}};
</script>
<script src="{base}chapter-ui/pu2-extras.js?v={V}"></script>
"""


def common(s, n, base):
    s = re.sub(r'<link rel="stylesheet" href="[./]*chapter-ui/pu2-extras\.css\?v=\d+">\n', '', s)
    s = sub1(s, '</head>', f'<link rel="stylesheet" href="{base}chapter-ui/pu2-extras.css?v={V}">\n</head>', 'head')
    s = re.sub(r'<script>\n/\* Colour Notes \(free to read.*?<script src="[./]*chapter-ui/pu2-extras\.js\?v=\d+"></script>\n', '', s, flags=re.S)
    i = s.rindex('</body>'); s = s[:i] + cfg(n, base) + s[i:]   # the last one: earlier ones sit inside JS print templates
    if "'oneshot'" not in re.search(r'PREMIUM_LOCKED_TABS = \[[^\]]*\]', s).group(0):
        s = re.sub(r"(PREMIUM_LOCKED_TABS = \[[^\]]*?)'classppt'", r"\1'classppt', 'oneshot'", s, count=1)
    if 'oneshot:' not in re.search(r'PREMIUM_TAB_LABELS = \{[^}]*\}', s).group(0):
        s = re.sub(r"(PREMIUM_TAB_LABELS = \{[^}]*?)classppt:'Class Presentation', ", r"\1classppt:'Class Presentation', oneshot:'One-Shot Revision', ", s, count=1)
    return s


for n in range(1, 14):
    if n == 9:
        f = os.path.join(R, 'ch9', 'index.html'); s = open(f, encoding='utf-8').read()
        if "{id:'colournotes'" not in s:
            s = sub1(s, "  {id:'study', label:'Study Mode'},\n", "  {id:'study', label:'Study Mode'},\n  {id:'colournotes', label:'\U0001F3A8 Colour Notes'},\n  {id:'oneshot', label:'One-Shot Revision'},\n", 'ch9 TABS')
            s = sub1(s, "tabs:['study','concepts',", "tabs:['study','colournotes','oneshot','concepts',", 'ch9 categories')
            s = sub1(s, "  currentTab = id;\n  try{ localStorage.setItem(LAST_TAB_KEY, id); }catch(e){}",
                     "  if(window.PU2X) PU2X.stop();\n  currentTab = id;\n  try{ localStorage.setItem(LAST_TAB_KEY, id); }catch(e){}", 'ch9 switchTab')
            s = sub1(s, "  if(currentTab==='study') renderStudy();\n",
                     "  if(currentTab==='study') renderStudy();\n  else if(currentTab==='colournotes'){ if(window.PU2X) PU2X.mountColourNotes(document.getElementById('content')); }\n  else if(currentTab==='oneshot'){ if(window.PU2X) PU2X.mountOneShot(document.getElementById('content')); }\n", 'ch9 renderContent')
        s = common(s, 9, '../')
    else:
        f = os.path.join(R, 'pu2-ch%d.html' % n); s = open(f, encoding='utf-8').read()
        if 'data-tab="colournotes"' not in s:
            s = re.sub(r'(<button class="tab-btn[^"]*" data-tab="study">Study Mode</button>)',
                       lambda m: m.group(1) + '\n    <button class="tab-btn" data-tab="colournotes">\U0001F3A8 Colour Notes</button>\n    <button class="tab-btn" data-tab="oneshot">One-Shot Revision</button>', s, count=1)
            s = sub1(s, '  <div class="panel" id="panel-concept">',
                     '  <!-- ===================== COLOUR NOTES + ONE-SHOT REVISION (chapter-ui/pu2-extras.js) ===================== -->\n'
                     '  <div class="panel" id="panel-colournotes"><div id="pu2xCn"></div></div>\n'
                     '  <div class="panel" id="panel-oneshot"><div class="premium-lock-overlay" id="premLock_oneshot"></div><div id="pu2xOs"></div></div>\n\n'
                     '  <div class="panel" id="panel-concept">', 'panel-concept')
            s = sub1(s, "tabs:['study','concept',", "tabs:['study','colournotes','oneshot','concept',", 'categories')
        s = common(s, n, '')
    open(f, 'w', encoding='utf-8').write(s); print('wired', os.path.relpath(f, R), PAGES['pu2-ch%d' % n], 'pages')

# Colour Notes download codes in the code generator (after the PU2 Maths colour notes entry)
f = os.path.join(R, 'ns-gen.html'); s = open(f, encoding='utf-8').read()
if "'PU2-CH1-COLOURNOTES'" not in s:
    anchor = re.search(r"\n  \{ key: *'[^']*', *label: 'PU2 Maths \\u2014 Colour Notes, all 13 chapters \(\\u20B9100\)' \},", s)
    if not anchor: raise SystemExit('ns-gen anchor not found')
    add = ''.join("\n  { key: 'PU2-CH%d-COLOURNOTES',  label: 'PU2 Chapter %d \\u2014 Colour Notes Download (\\u20B9100)' }," % (n, n) for n in range(1, 14))
    s = s[:anchor.end()] + add + s[anchor.end():]
    open(f, 'w', encoding='utf-8').write(s); print('ns-gen: added 13 Colour Notes entries')
