# Crops the 20 colour NCERT figures used by Board PYQs Analysis and the board paper PDFs (board-pyq/fig/*.webp)
# from the NCERT Class XII Biology chapter PDFs (lebo1NN.pdf), without the NCERT watermark.
# The watermark is an optional-content layer named "Watermark"; MuPDF still draws it when the layer is set off,
# so every object drawn in that layer is emptied before rendering.
# Run: python3 scripts/board-pyq/crop-figs.py <folder with lebo101.pdf … lebo113.pdf> [figure keys to redo, default all]
# A figure shows only what its question asks: embryo-d / embryo-m are the two halves of Fig 1.14, pollen2 is the mature
# pollen grain alone, pedigree-23 stacks the two pedigree symbols asked in 2026 Q23,
# pedigree-7 is the consanguineous mating symbol of 2025 Q7 (a list of rects is stacked top to bottom).
import pymupdf as fitz, io, os, sys
NC = sys.argv[1] if len(sys.argv) > 1 else 'nc'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'board-pyq', 'fig')
from PIL import Image
C={
 'embryo':('lebo101',18,(358,84,515,556)),'esac':('lebo101',9,(55,84,540,492)),
 'pistil':('lebo101',15,(48,78,556,452)),'wind':('lebo101',12,(268,84,502,408)),
 'female':('lebo102',3,(38,482,428,690)),'mammary':('lebo102',4,(138,438,522,692)),'male':('lebo102',1,(222,303,502,522)),
 'snap':('lebo104',9,(52,84,286,563)),'bee':('lebo104',20,(253,476,522,592)),'pedigree':('lebo104',21,(58,224,267,546)),
 'tu':('lebo105',13,(74,310,502,414)),'lac':('lebo105',22,(76,84,472,360)),'fp':('lebo105',28,(53,76,502,504)),
 'hiv':('lebo107',12,(84,78,502,533)),'rdna':('lebo109',6,(28,343,408,690)),'pbr':('lebo109',8,(303,328,502,506)),
 'pcr':('lebo109',11,(100,316,498,672)),'pyrb':('lebo112',7,(93,386,512,553)),'pyrc':('lebo112',7,(148,598,422,662)),
 'pollen':('lebo101',6,(346,236,522,563)),
 'embryo-d':('lebo101',18,(358,84,515,260)),'embryo-m':('lebo101',18,(358,288,515,540)),
 'pollen2':('lebo101',6,(346,482,522,556)),
 'pedigree-23':('lebo104',21,[(58,282,267,309),(58,336,267,359)]),
 'pedigree-7':('lebo104',21,(58,365,267,391)),
}
ONLY=set(sys.argv[2:])
def doc(f):
    d=fitz.open(os.path.join(NC, f + '.pdf'))
    # MuPDF ignores the layer's off state here, so empty every object drawn in the Watermark layer
    wm=[x for x,o in d.get_ocgs().items() if o['name']=='Watermark']
    oc=set(wm)|{x for x in range(1,d.xref_length()) if d.xref_get_key(x,'Type')==('name','/OCMD') and any('%d 0 R'%w in d.xref_get_key(x,'OCGs')[1] for w in wm)}
    for x in range(1,d.xref_length()):
        t,v=d.xref_get_key(x,'OC')
        if t=='xref' and int(v.split()[0]) in oc: d.update_stream(x,b'')
    return d
for k,(f,p,r) in C.items():
    if ONLY and k not in ONLY: continue
    d=doc(f); pg=d[p]
    if k.startswith('pollen'):   # the figure sits beside body text: white it out first
        for b in pg.get_text('blocks'):
            rr=fitz.Rect(b[:4])
            if rr.x0<300 and rr.y0>225: pg.add_redact_annot(rr,fill=(1,1,1))
            elif k=='pollen2' and b[4].strip()=='(b)': pg.add_redact_annot(rr,fill=(1,1,1))   # the grain is shown alone
        pg.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE,graphics=fitz.PDF_REDACT_LINE_ART_NONE)
    parts=[Image.open(io.BytesIO(pg.get_pixmap(matrix=fitz.Matrix(3,3),clip=fitz.Rect(x)).tobytes('png'))).convert('RGB') for x in (r if isinstance(r,list) else [r])]
    im=Image.new('RGB',(max(x.width for x in parts),sum(x.height for x in parts)+30*(len(parts)-1)),'white'); y=0
    for x in parts: im.paste(x,(0,y)); y+=x.height+30
    if im.width>1100: im=im.resize((1100,round(im.height*1100/im.width)),Image.LANCZOS)
    dst=os.path.join(OUT, k + '.webp')
    im.save(dst,'WEBP',quality=80,method=6)
    print(k,im.size,os.path.getsize(dst)//1024,'KB')
