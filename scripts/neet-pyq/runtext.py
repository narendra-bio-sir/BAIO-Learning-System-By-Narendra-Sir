import sys,json,pymupdf,re,os
sys.path.insert(0,os.path.dirname(__file__))
from seg import segment
from PIL import Image
import io
import numpy as np
def trim(im):
    a=np.array(im); h,w=a.shape
    dark=(a<175).mean(axis=0)
    for x in list(range(0,min(60,w)))+list(range(max(0,w-60),w)):
        if dark[x]>0.4: a[:,max(0,x-2):x+3]=255
    # crop trailing white rows
    rows=np.where((a<200).any(axis=1))[0]
    if len(rows): a=a[max(0,rows[0]-6):rows[-1]+8]
    cs=np.where((a<200).any(axis=0))[0]
    if len(cs): a=a[:,max(0,cs[0]-8):cs[-1]+10]
    return Image.fromarray(a)
pdf,key,p0,p1,top,bottom,last=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5]),float(sys.argv[6]),int(sys.argv[7])
stop=sys.argv[8] if len(sys.argv)>8 else None
d=pymupdf.open(pdf)
pages=[]
for i in range(p0,p1+1):
    p=d[i]
    bars=[]
    for dr in p.get_drawings():
        b=dr['rect']
        if dr.get('fill') is not None and b.width>200 and 6<b.height<24 and min(dr['fill'])<0.3: bars.append((b.x0,b.y0,b.x1,b.y1))
    chaps=[]
    for b in p.get_text('dict')['blocks']:
        for l in b.get('lines',[]):
            t=''.join(x['text'] for x in l['spans']).strip()
            if t and any('Roboto' in x['font'] and x['size']>10.5 for x in l['spans']) and not re.fullmatch(r'(Section-[AB]|Botany|Zoology|Physics|Chemistry|Answer Key|Explanations|NEET.*)',t):
                bb=l['bbox']
                if chaps and abs(bb[1]-chaps[-1][3])<8 and abs((bb[0]+bb[2])/2-(chaps[-1][0]+chaps[-1][2])/2)<120:
                    c0=chaps.pop(); chaps.append((min(c0[0],bb[0]),c0[1],max(c0[2],bb[2]),bb[3],c0[4]+' '+t))
                else: chaps.append((bb[0],bb[1],bb[2],bb[3],t))
    pages.append({'chaps':chaps,'w':p.rect.width,'h':p.rect.height,'words':[w[:5] for w in p.get_text('words')],'i':i,'bars':bars})
def ptop(p):
    t=top
    for w in p['words']:
        if re.search(os.environ.get('RUNHEAD','^$'),w[4]) and w[1]<p['h']/2: t=max(t,w[3]+3)
        if w[4]=='Section-A' and w[1]<p['h']/2: t=max(t,w[3]+3)
    return t
def pbot(p):
    b=bottom if bottom>0 else p['h']+bottom
    for w in p['words']:
        if re.search(os.environ.get('RUNHEAD','^$'),w[4]) and w[1]>p['h']/2: b=min(b,w[1]-3)
    return b
qs=segment(pages,top=ptop,bottom=pbot,last=last,stop=stop,numre=os.environ.get('NUMRE',r'^(\d{1,3})\.$'))
out='out/'+key; os.makedirs(out,exist_ok=True)
Z=2.4; res=[]
for q in qs:
    ims=[];txt=[]
    for (pi,x0,y0,x1,y1) in q['segs']:
        p=d[pages[pi]['i']]
        # tighten x to words in seg
        ws=[w for w in pages[pi]['words'] if x0<=w[0]<x1 and w[1]>=y0-1 and w[3]<=y1+1]
        if ws: xa=max(x0,min(w[0] for w in ws)-4); xb=min(x1,max(w[2] for w in ws)+4)
        else: xa,xb=x0,x1
        r=pymupdf.Rect(xa,y0,xb,y1)
        # include drawings/images: keep full column width
        pw=pages[pi]['words']
        xl=max(x0+2,min(w[0] for w in pw)-6); xr=min(x1-1,max(w[2] for w in pw)+6)
        r=pymupdf.Rect(xl,y0,xr,y1)
        pix=p.get_pixmap(matrix=pymupdf.Matrix(Z,Z),clip=r,colorspace=pymupdf.csGRAY)
        ims.append(Image.open(io.BytesIO(pix.tobytes('png'))))
        txt.append(p.get_text('text',clip=r))
    if not ims: continue
    ims=[trim(i) for i in ims]
    W=max(i.width for i in ims); H=sum(i.height for i in ims)
    c=Image.new('L',(W,H),255); y=0
    for i in ims: c.paste(i,(0,y)); y+=i.height
    fn=f'{out}/q{q["n"]:03d}.png'; c.save(fn)
    res.append({'chap':q.get('chap'),'n':q['n'],'segs':q['segs'],'pages':[pages[s[0]]['i']+1 for s in q['segs']],'text':'\n'.join(txt)})
json.dump(res,open(f'{out}/qs.json','w'),indent=0)
nums=[r['n'] for r in res]
print(len(res),'questions; missing:',[n for n in range(1,last+1) if n not in nums])
