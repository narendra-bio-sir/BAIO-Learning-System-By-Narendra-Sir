#!/usr/bin/env python3
"""Wires PU-I Ch19 (Chemical Coordination and Integration) into the hub pages: Audio Podcasts, Board Important,
Mind Maps, Handwritten Notes, NEET Tricks, Short Notes & Tricks, Chapter Quick Cards, careers report, planner and
the Home premium list. Each Ch19 entry is made from the matching Ch18 one, so the format always follows the page.
Idempotent: a file that already names pu1-ch19 is skipped. Run from the repo root: python3 scripts/pu1-ch19/wire.py
Then: python3 scripts/build-store-data.py, node scripts/board-important/build.js pu1-ch19,
the premium preview builder, and python3 scripts/build-offline-manifest.py."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
T = 'Chemical Coordination and Integration'

def edit(path, fn, marker='pu1-ch19'):
    s = open(path, encoding='utf-8').read()
    if marker in s: print('skip', path); return
    t = fn(s)
    assert t != s, path
    open(path, 'w', encoding='utf-8').write(t); print('wired', path)

def clone_after(s, pattern, sub, flags=0):
    """Find the Ch18 entry by regex, append a Ch19 copy made by sub() right after it."""
    m = re.search(pattern, s, flags)
    assert m, pattern
    return s[:m.end()] + sub(m.group(0)) + s[m.end():]

def to19(x):
    return (x.replace('pu1-ch18', 'pu1-ch19').replace('pu1ch18', 'pu1ch19').replace('CH18', 'CH19')
             .replace('Neural Control and Coordination', T).replace('Chapter 18', 'Chapter 19'))

KEY = r"\n(\s*)'pu1-ch18':\['pu1ch18_premium_unlock','[^']+'\],"
def key_line(s):
    return clone_after(s, KEY, to19)

# Audio Podcasts: episode list + premium key
def pod(s):
    s = clone_after(s, r'\n\s*"pu1-ch18":\{"t":"Neural Control and Coordination".*?\},', lambda x: to19(x).replace('"ic":"🧠"', '"ic":"⚗️"').replace('#7B1FA2', '#AD1457'))
    return key_line(s)
edit('audio-podcasts.html', pod)

# Board Important: chapter weightage (from the planner: 6 marks, 1×1M + 1×5M) + premium key
def bi(s):
    s = s.replace('"pu1-ch18":[4,[1,0,1,0],5]', '"pu1-ch18":[4,[1,0,1,0],5],"pu1-ch19":[6,[1,0,0,1],5]')
    return key_line(s)
edit('board-important.html', bi)

edit('mind-maps.html', key_line)
edit('mind-maps/mm-data.js', lambda s: clone_after(s, r'\n"pu1-ch18":\[[^\]]*\],', to19))

# Handwritten Notes: premium key list + PDF entry (12 pages)
edit('handwritten-notes.html', lambda s: s.replace("'pu1ch18_premium_unlock'", "'pu1ch18_premium_unlock','pu1ch19_premium_unlock'", 1))
kb = round(os.path.getsize('pu1-ch19-assets/pdf-handwritten_notes.pdf') / 1024)
edit('handwritten-notes/hw-data.js', lambda s: clone_after(s, r'\n"pu1-ch18":\{[^}]*\},', lambda x: re.sub(r'"kb":\d+', '"kb":%d' % kb, re.sub(r'"pages":\d+', '"pages":12', to19(x)))))

# Chapter Quick Cards
edit('important-cards.html', lambda s: s.replace('"title": "Neural Control and Coordination"}',
     '"title": "Neural Control and Coordination"}, {"id": "pu1-ch19", "pu": 1, "ch": 19, "page": "pu1-ch19.html", "title": "%s"}' % T, 1))

# Short Notes & Tricks
def tricks(s):
    s = s.replace('<script src="tricks/pu1-ch18.js?v=1"></script>', '<script src="tricks/pu1-ch18.js?v=1"></script>\n<script src="tricks/pu1-ch19.js?v=1"></script>')
    return s.replace("['pu1-ch18','pu1-ch18.html','Neural Control and Coordination',18]", "['pu1-ch18','pu1-ch18.html','Neural Control and Coordination',18],['pu1-ch19','pu1-ch19.html','%s',19]" % T)
edit('tricks.html', tricks)

# Careers report chapter list, planner, Home premium list
edit('careers/report.js', lambda s: s.replace("[18,'🧠','Neural Control and Coordination','pu1-ch18.html']]", "[18,'🧠','Neural Control and Coordination','pu1-ch18.html'],\n      [19,'⚗️','%s','pu1-ch19.html']]" % T))
edit('pu1-planner/data.js', lambda s: s.replace("[19,'⚗️','%s',7,6,[1,0,0,1],5,'']" % T, "[19,'⚗️','%s',7,6,[1,0,0,1],5,'pu1-ch19.html']" % T), marker="'pu1-ch19.html'")
edit('index.html', lambda s: s.replace("['pu1-ch18','pu1-ch18.html','Neural Control and Coordination']", "['pu1-ch18','pu1-ch18.html','Neural Control and Coordination'],['pu1-ch19','pu1-ch19.html','%s']" % T, 1),
     marker="['pu1-ch19','pu1-ch19.html'")

# NEET Tricks: premium key, cache-bust, chapter
def nt_page(s):
    s = key_line(s)
    return re.sub(r'neet-tricks/nt-pu1\.js\?v=c\d+', 'neet-tricks/nt-pu1.js?v=c19', s)
edit('neet-tricks.html', nt_page)

NT = r"""'pu1-ch19': {
  title:'Chemical Coordination and Integration', ch:'I PUC · Chapter 19', icon:'⚗️', color:'#AD1457', href:'pu1-ch19.html',
  intro:'Which gland makes which hormone, the pituitary list, opposite pairs that NEET loves (insulin vs glucagon, PTH vs TCT), the adrenal cortex layers, GI tract hormones and the two ways hormones act on cells.',
  tricks:[
    {t:'Pituitary in one table', h:'<div class="tb"><table><tr><th>Part</th><th>Hormones</th></tr><tr><td>Pars distalis</td><td><b>GH, PRL, TSH, ACTH, LH, FSH</b></td></tr><tr><td>Pars intermedia</td><td><b>MSH</b></td></tr><tr><td>Pars nervosa (neurohypophysis)</td><td>Stores and releases <b>oxytocin, vasopressin</b> (made in the hypothalamus)</td></tr></table></div><p>"<b>Go Prepare To Act Like Friends</b>" = GH, PRL, TSH, ACTH, LH, FSH.</p>'},
    {t:'Disorders to match', h:'<div class="tb"><table><tr><th>Disorder</th><th>Cause</th></tr><tr><td>Gigantism</td><td>Excess GH in childhood</td></tr><tr><td>Pituitary dwarfism</td><td>Low GH in childhood</td></tr><tr><td>Acromegaly</td><td>Excess GH in adults</td></tr><tr><td>Diabetes insipidus</td><td>Low ADH</td></tr><tr><td>Cretinism</td><td>Hypothyroidism during pregnancy</td></tr><tr><td>Graves\' disease</td><td>Hyperthyroidism (exophthalmic goitre)</td></tr><tr><td>Diabetes mellitus</td><td>Prolonged hyperglycemia (insulin)</td></tr><tr><td>Addison\'s disease</td><td>Low adrenal cortex hormones (weakness, fatigue)</td></tr></table></div>'},
    {t:'Opposite pairs', h:'<ul><li><b>Insulin</b> (β-cells, hypoglycemic) vs <b>glucagon</b> (α-cells, hyperglycemic).</li><li><b>PTH</b> raises blood Ca²⁺ vs <b>TCT</b> lowers it.</li><li><b>ANF</b> lowers BP by dilating vessels vs <b>aldosterone</b> keeps BP up by retaining Na⁺ and water.</li><li><b>GnRH</b> releases gonadotrophins vs <b>somatostatin</b> inhibits GH release.</li></ul>'},
    {t:'Adrenal gland', h:'<p>Cortex, outside to inside: <b>glomerulosa → fasciculata → reticularis</b> ("GFR").</p><ul><li><b>Medulla</b>: adrenaline, noradrenaline (catecholamines) = fight or flight: pupil dilation, piloerection, sweating, faster heart and breathing, glycogen breakdown.</li><li><b>Cortisol</b>: gluconeogenesis, lipolysis, proteolysis, anti-inflammatory, suppresses immunity, more RBCs.</li><li><b>Aldosterone</b>: Na⁺ and water reabsorbed, K⁺ and phosphate excreted.</li></ul>'},
    {t:'Heart, kidney and gut', h:'<div class="tb"><table><tr><th>Hormone</th><th>Source</th><th>Action</th></tr><tr><td>ANF</td><td>Atrial wall</td><td>Lowers BP</td></tr><tr><td>Erythropoietin</td><td>JG cells of kidney</td><td>RBC formation</td></tr><tr><td>Gastrin</td><td>GI tract</td><td>HCl and pepsinogen</td></tr><tr><td>Secretin</td><td>GI tract</td><td>Water and bicarbonate from pancreas</td></tr><tr><td>CCK</td><td>GI tract</td><td>Pancreatic enzymes and bile</td></tr><tr><td>GIP</td><td>GI tract</td><td>Inhibits gastric secretion and motility</td></tr></table></div>'},
    {t:'How hormones act', h:'<ul><li><b>Membrane-bound receptors</b>: protein/peptide hormones and epinephrine; they do not enter the cell and make <b>second messengers</b> (cAMP, IP₃, Ca²⁺).</li><li><b>Intracellular receptors</b>: steroids and iodothyronines; the hormone-receptor complex acts on the <b>genome</b> (gene expression).</li><li>Classes: peptide (insulin, glucagon), steroid (cortisol, testosterone, estradiol, progesterone), iodothyronine (thyroid), amino acid derivative (epinephrine).</li></ul>'}
  ],
  traps:['Oxytocin and vasopressin are <b>made</b> in the hypothalamus; the posterior pituitary only stores and releases them.','MSH is from the <b>pars intermedia</b>.','TCT comes from the <b>thyroid</b>, PTH from the parathyroid.','Zona <b>reticularis</b> is the innermost cortex layer.','Diabetes <b>insipidus</b> = low ADH; diabetes <b>mellitus</b> = insulin problem.','Epinephrine is an amino acid derivative, not a steroid.'],
  quiz:[
    {q:'Which hormone is released by the neurohypophysis but made in the hypothalamus?', o:['Prolactin','Oxytocin','MSH','TSH'], a:1, x:'Oxytocin and vasopressin are made by the hypothalamus and released from the neurohypophysis.'},
    {q:'Excess growth hormone in adults causes:', o:['Gigantism','Dwarfism','Acromegaly','Cretinism'], a:2, x:'Excess GH in adults, especially in middle age, causes acromegaly.'},
    {q:'MSH is secreted by the:', o:['Pars distalis','Pars nervosa','Pars intermedia','Hypothalamus'], a:2, x:'The pars intermedia secretes MSH.'},
    {q:'Which hormone raises blood calcium?', o:['Thyrocalcitonin','Parathyroid hormone','Thymosin','Melatonin'], a:1, x:'PTH is a hypercalcaemic hormone; TCT lowers blood calcium.'},
    {q:'The innermost layer of the adrenal cortex is the:', o:['Zona glomerulosa','Zona fasciculata','Zona reticularis','Adrenal medulla'], a:2, x:'Inside to outside: reticularis, fasciculata, glomerulosa.'},
    {q:'Glucagon is secreted by:', o:['β-cells','α-cells','Leydig cells','JG cells'], a:1, x:'α-cells of the islets of Langerhans secrete glucagon.'},
    {q:'ANF is secreted by the:', o:['Kidney','Atrial wall of the heart','Adrenal cortex','Stomach'], a:1, x:'The atrial wall secretes ANF, which lowers blood pressure.'},
    {q:'Which GI hormone stimulates secretion of water and bicarbonate from the pancreas?', o:['Gastrin','Secretin','GIP','CCK'], a:1, x:'Secretin acts on the exocrine pancreas.'},
    {q:'Which hormone acts through an intracellular receptor?', o:['Insulin','Glucagon','Cortisol','FSH'], a:2, x:'Steroids such as cortisol act on intracellular receptors and the genome.'}
  ]
}"""
def nt_data(s):
    i = s.rindex('\n});')
    j = s.rindex('}', 0, i)
    return s[:j + 1] + ',\n' + NT + s[j + 1:]
edit('neet-tricks/nt-pu1.js', nt_data)
