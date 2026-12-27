"""NCERT figures for the non-NCERT PYQ page and the PYQ diagrams that are cut from today's NCERT.

usage: python3 scripts/non-ncert/make-figs.py <pages-dir> <font>
<pages-dir> holds 300 dpi PNG renders of the NCERT pages, named <book file>-<page>.png (e.g. lebo102-4-04.png,
rendered at 300 dpi with the PDF's "Watermark" layer emptied, so the crops carry no watermark, and placed
on the full media-box page). The NCERT PDFs and renders are not kept in the repo. <font> is a Bookman-like font for the
A-D letters. Writes:
  pyq-assets/ncert-hl/*.webp   figure crops with the answer's label highlighted (yellow fill, red outline), shown in
                               the NCERT check notes (scripts/non-ncert/figs.txt says which question uses which)
  pyq-assets/ncert-fig/n2013-q01.webp   NCERT Fig 15.4 with the labels replaced by the paper's A-D
  pyq-assets/ncert-fig/k2020-q51.webp, pyq-assets/kcet/bio_2026-q46-f1.webp   age pyramids from NCERT Fig 11.1
Boxes are page pixels at 300 dpi (from tesseract TSV word boxes)."""
from PIL import Image, ImageDraw, ImageFont
import os, sys
S=os.path.join(sys.argv[1],''); R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','pyq-assets','')
PAD={'fig-6-10':(16,7),'fig-11-1':(16,8)}  # room around the label inside the highlight box (page px at 300 dpi); crowded figures get less
def hl(img, boxes, off, pad=(26,18)):
    PX,PY=pad
    bx=lambda x0,y0,x1,y1: (max(0,x0-off[0]-PX),max(0,y0-off[1]-PY),min(img.width-1,x1-off[0]+PX),min(img.height-1,y1-off[1]+PY))
    ov=Image.new('RGBA',img.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
    for b in boxes: d.rounded_rectangle(bx(*b),radius=20,fill=(255,226,0,105))
    img=Image.alpha_composite(img.convert('RGBA'),ov); d=ImageDraw.Draw(img)
    for b in boxes: d.rounded_rectangle(bx(*b),radius=20,outline=(220,38,38,255),width=7)
    return img.convert('RGB')
def save(img,path,maxw=900):
    if img.width>maxw: img=img.resize((maxw,round(img.height*maxw/img.width)),Image.LANCZOS)
    img.save(path,'WEBP',quality=82,method=6); print(path,img.size,os.path.getsize(path)//1024,'KB')
F={ # name: page, crop, highlight boxes (page px, 300 dpi)
 'bio-mayr':('kebo101-2-2',(300,1290,2330,2270),[(1077,1885,2095,1932)]),
 'fig-1-14b':('lebo101-19-19',(1540,1272,2330,2580),[(1996,1848,2157,1885)]),
 'fig-2-10':('lebo102-10-10',(1036,1830,2230,3040),[(1403,2893,1714,2930)]),
 'fig-2-3b':('lebo102-4-04',(220,2070,1880,3030),[(693,2114,965,2148)]),
 'fig-4-13':('lebo104-22-22',(290,1040,1190,2500),[(322,1608,1100,1709)]),
 'fig-6-7':('lebo106-9-09',(300,410,1290,2470),[(823,968,1155,1003),(893,1452,1173,1497),(1078,1647,1263,1730)]),
 'fig-6-9':('lebo106-13-13',(284,400,2240,2330),[(435,1046,602,1087),(1102,1051,1213,1087),(1321,1061,1481,1102),(1526,1051,1666,1092)]),
 'fig-6-10':('lebo106-14-14',(230,410,2200,2600),[(1782,1571,1987,1607),(1731,1765,1944,1797),(1656,2017,1900,2055),(1114,2099,1302,2137),(744,2010,976,2054)]),
 'fig-9-7':('lebo109-14-14',(340,1240,2300,2250),[(906,1502,1034,1576)]),
 'fig-11-1':('lebo111-5-05',(480,420,2340,920),[(973,712,1174,751),(1553,713,1668,746),(1934,714,2109,752),(548,485,856,522),(547,585,792,622),(547,662,858,699)]),
}
F['fig-11-1-dec']=('lebo111-5-05',F['fig-11-1'][1],[(1934,714,2109,752),(547,662,858,699)])
F['fig-11-1-es']=('lebo111-5-05',F['fig-11-1'][1],[(973,712,1174,751),(1553,713,1668,746),(548,485,856,522),(547,585,792,622),(547,662,858,699)])
for n,(pg,crop,boxes) in F.items():
    im=Image.open(S+pg+'.png').convert('RGB')
    if n=='fig-2-10': ImageDraw.Draw(im).rectangle((2075,2590,2300,2840),fill='white')
    im=im.crop(crop)
    save(hl(im,boxes,crop[:2],PAD.get(n[:8] if n.startswith('fig-11-1') else n,(26,18))),R+'ncert-hl/'+n+'.webp',720 if im.height>1.6*im.width else 900)
# --- question figures ---
font=ImageFont.truetype(sys.argv[2],44)
# NEET 2013 Q1: NCERT Fig 15.4, labels A-D in place of artery/capillary/vein/pulmonary vein
c=(600,770,2330,1790); im=Image.open(S+'kebo115-10-10.png').convert('RGB').crop(c); d=ImageDraw.Draw(im)
W=lambda b: d.rectangle((b[0]-c[0],b[1]-c[1],b[2]-c[0],b[3]-c[1]),fill='white')
for b in [(928,890,1220,936),(1560,1172,1866,1218),(866,1192,1162,1274),(1598,958,1862,996),(1000,1562,1080,1596),(1630,1648,1742,1690),(1152,1654,1308,1700)]: W(b)
d.line((1132-c[0],928-c[1],1207-c[0],968-c[1]),fill='white',width=9)
for t,(x,y) in [('D',(1606,955)),('C',(1018,1556)),('A',(1660,1644)),('B',(1240,1650))]: d.text((x-c[0],y-c[1]),t,fill='black',font=font)
save(im,R+'ncert-fig/n2013-q01.webp',760)
# Age pyramids from NCERT Fig 11.1 (crop origin 480,420)
P=Image.open(S+'lebo111-5-05.png').convert('RGB')
def pyr(x0,x1): return P.crop((480+x0,420+55,480+x1,420+288))
bg=P.getpixel((480+900,420+150))
def compose(parts,labels,path,mw=700):
    gap=70; w=sum(p.width for p in parts)+gap*(len(parts)+1); h=parts[0].height+(90 if labels else 50)
    o=Image.new('RGB',(w,h),bg); x=gap; dd=ImageDraw.Draw(o)
    for p,l in zip(parts,labels or [None]*len(parts)):
        o.paste(p,(x,25));
        if l: tw=dd.textlength(l,font=font); dd.text((x+(p.width-tw)/2,25+p.height+8),l,fill='black',font=font)
        x+=p.width+gap
    save(o,path,mw)
st=pyr(990,1260); de=pyr(1418,1655); ex=pyr(380,810); ImageDraw.Draw(ex).rectangle((0,0,100,60),fill=bg)
compose([de],None,R+'ncert-fig/k2020-q51.webp',250)
compose([st,de,ex],['A','B','C'],R+'kcet/bio_2026-q46-f1.webp')
