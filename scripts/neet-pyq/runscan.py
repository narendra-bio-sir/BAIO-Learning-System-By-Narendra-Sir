import sys,json,re,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from seg import segment
from tsvwords import words
from chapters import match
from PIL import Image
import numpy as np
key,out,subj,p0,p1,last=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
top=int(os.environ.get('TOP','0')); bot=int(os.environ.get('BOT','0'))
pages=[]
for i in range(p0,p1+1):
    im=Image.open(f'pages/{key}/p{i:02d}.png'); W,H=im.size
    ws,ls=words(f'pages/{key}/p{i:02d}.tsv',True)
    foot=[l for l in ls if re.search(r'NEET\s*\d+\s*Years|Solved Paper|NEET 35',l[4]) ]
    for l in foot:
        ws=[w for w in ws if not (l[0]-2<=w[0]<=l[2]+2 and l[1]-4<=w[1]<=l[3]+4)]
    ls=[l for l in ls if l not in foot]
    for a_ in list(ls):
        below=[b_ for b_ in ls if 0<b_[1]-a_[3]<40 and min(a_[2],b_[2])-max(a_[0],b_[0])>50]
        if below and len(a_[4])<45 and not re.match(r'^\(?[a-dA-E1-4][.)]',a_[4]):
            b_=min(below,key=lambda l:l[1])
            if len(b_[4])<45 and not re.match(r'^\(?[a-dA-E1-4][.)]',b_[4]): ls.append((min(a_[0],b_[0]),a_[1],max(a_[2],b_[2]),b_[3],a_[4]+' '+b_[4]))
    chaps=[]
    hts=sorted(w[3]-w[1] for w in ws if len(w[4])>3 and w[4].isalpha() and w[4].islower())
    medh=hts[len(hts)//2] if hts else 20
    for l in ls:
        t=l[4].strip()
        lw=[w for w in ws if l[0]<=w[0]<=l[2] and l[1]-2<=w[1]<=l[3] and w[4].isalpha() and len(w[4])>2]
        if not t[:1].isupper() or t.rstrip().endswith((':','?','.')): continue
        if len(t)>75 or re.match(r'^\(?\d',t) or len(t)<4: continue
        cid,name=match(subj,t,0.8)
        if cid!='?': chaps.append((l[0],l[1],l[2],l[3],name))
    a=np.array(im); rowd=(a<150).mean(axis=1)
    colink=(a<150).sum(axis=0).astype(float)
    lo,hi=int(W*0.42),int(W*0.58)
    sm=np.convolve(colink,np.ones(9)/9,'same')
    gmid=lo+int(np.argmin(sm[lo:hi]))
    mid=W//2; gut=(a[:,mid-30:mid+30]<150).mean(axis=1)
    rules=[]
    for y in np.where((rowd>0.5)&(gut>0.9))[0]:
        if not rules or y-rules[-1]>20: rules.append(int(y))
    fy=[l[1] for l in foot if l[1]>H*0.8]
    gvalid=sm[gmid]<3 and abs(gmid-W//2)<W*0.06
    pages.append({'gut':gmid if gvalid else W//2,'fy':min(fy) if fy else None,'rules':rules,'w':W,'h':H,'words':[w[:5] for w in ws],'i':i,'chaps':chaps,'im':im})
# infer numbers for bare '.' margin tokens (digits lost by OCR)
lastn=0
for p in pages:
    mid=p['w']/2
    for half in (0,1):
        cw=[w for w in p['words'] if (w[0]<mid)==(half==0)]
        if not cw: continue
        xm=min(w[0] for w in cw)
        nums=[w for w in cw if w[0]<xm+40 and re.match(r'^\d{1,3}[.,]$',w[4])]
        dots=[w for w in cw if w[0]<xm+55 and w[4] in ('.',',') and not any(abs(n[1]-w[1])<25 for n in nums)
              and any(v[0]>w[2] and v[0]<w[2]+40 and abs(v[1]-w[1])<25 for v in cw)]
        marg=sorted(nums+dots,key=lambda w:w[1])
        for w in marg:
            if w[4] in ('.',','):
                k=p['words'].index(w); p['words'][k]=(w[0],w[1],w[2],w[3],f'{lastn+1}.'); lastn+=1
            else: lastn=int(w[4][:-1])
def tp(p):
    t=top
    hw=[w for w in p['words'] if w[1]<80 and w[4] in ('Years','Solved','Paper','AV')]
    if hw: t=max(t,max(w[3] for w in p['words'] if w[1]<80 and abs(w[1]-hw[0][1])<12)+6)
    for w in p['words']:
        if re.match(r'^(Section-?A|SECTION-?A)$',w[4]) and w[1]<p['h']*0.4: t=max(t,w[3]+8)
    return t
qs=segment(pages,bandfn=lambda p,ws:[y for y in p['rules'] if 100<y<p['h']-100],numre=r'^(\d{1,3})[.,]$',top=tp,bottom=lambda p:(p['fy']-6 if p['fy'] else p['h']-bot),pad=int(os.environ.get('PAD','16')),last=last,stop=os.environ.get('STOP') or None,tol=int(os.environ.get('TOL','40')),skip=2)
os.makedirs(f'out/{out}',exist_ok=True)
def trim(a):
    rows=np.where((a<170).sum(axis=1)>1)[0]
    if len(rows): a=a[max(0,rows[0]-6):rows[-1]+8]
    dark=(a<175).mean(axis=0); w=a.shape[1]
    for x in list(range(0,min(60,w)))+list(range(max(0,w-60),w)):
        if dark[x]>0.4: a[:,max(0,x-2):x+3]=255
    cs=np.where((a<170).sum(axis=0)>1)[0]
    if len(cs): a=a[:,max(0,cs[0]-8):cs[-1]+10]
    return a
res=[]
OPT=re.compile(r'^\(?d[.,)]$|^\(4\)$')
ANY=re.compile(r'^\(?[abc][.,)]$|^\([123]\)$')
for q in qs:
    if q['segs']:
        segw=[[w for w in pages[s[0]]['words'] if s[1]<=w[0]<s[3] and s[2]<=w[1]<s[4]] for s in q['segs']]
        allw=[(k,w) for k,ws in enumerate(segw) for w in ws]
        ds=[(k,w) for k,w in allw if OPT.match(w[4])]
        others=[(k,w) for k,w in allw if ANY.match(w[4])]
        if ds:
            k,d=max(ds,key=lambda t:(t[0],t[1][1]))
            if all((ko,wo[1])<=(k,d[1]+8) for ko,wo in others):
                pi,x0,y0,x1,y1=q['segs'][k]; ws=segw[k]
                lh=max(20,d[3]-d[1]); end=d[3]
                for w in sorted([w for w in ws if w[1]>d[3]-4],key=lambda w:w[1]):
                    if w[1]-end<lh*1.2 and w[0]>min(d[0],x0+(x1-x0)*0.3)+8: end=max(end,w[3])
                    elif w[1]-end>=lh*1.2: break
                arr=np.array(pages[pi]['im'].crop((int(x0)+4,int(end),int(x1)-4,int(y1)))) if y1>end+2 else np.zeros((0,0))
                if arr.size:
                    ink=(arr<150).sum(axis=1)>2; wide=(arr<150).mean(axis=1)>0.6; gap=0; yy=0
                    for yy in range(len(ink)):
                        if wide[yy]: break
                        if ink[yy]: gap=0; end2=int(end)+yy
                        else:
                            gap+=1
                            if gap>28: break
                    else: pass
                    end=max(end,locals().get('end2',end))
                    end2=end
                q['segs']=q['segs'][:k]+[(pi,x0,y0,x1,min(y1,end+14))]
    parts=[];txt=[]
    for (pi,x0,y0,x1,y1) in q['segs']:
        p=pages[pi]; pw=p['words']
        cx0=int(x0) if x0==0 else min(int(x0),p['gut']); cx1=max(int(x1),p['gut']) if x0==0 else int(x1)
        xl=max(cx0+4,min(w[0] for w in pw)-40); xr=min(cx1-2,max(w[2] for w in pw)+40)
        a=np.array(p['im'].crop((xl,int(y0),xr,int(y1))))
        parts.append(Image.fromarray(trim(a)))
        txt.append(' '.join(w[4] for w in sorted([w for w in pw if x0<=w[0]<x1 and y0<=w[1]<y1],key=lambda w:(round(w[1]/18),w[0]))))
    parts=[x for x in parts if x.height>4]
    if not parts: continue
    Wd=max(x.width for x in parts); Hd=sum(x.height for x in parts)
    c=Image.new('L',(Wd,Hd),255); y=0
    for x in parts: c.paste(x,(0,y)); y+=x.height
    a=np.array(c); Hd=a.shape[0]
    wide=np.where((a<150).mean(axis=1)>0.6)[0]
    for yy in wide[::-1]:
        if yy<Hd*0.55: break
        tail=a[yy+3:]
        ti=np.where((tail<170).sum(axis=1)>1)[0]
        if tail.size and tail.shape[0]<240 and (((tail<200).mean()>0.1) or (len(ti) and ti[0]>22 and (tail<200).mean()>0.04)):
            c=c.crop((0,0,Wd,max(10,int(yy)-2))); break
    c.save(f'out/{out}/q{q["n"]:03d}.png')
    res.append({'raw':q.get('raw'),'chap':q.get('chap'),'n':q['n'],'segs':q['segs'],'pages':[pages[s[0]]['i']+1 for s in q['segs']],'text':'\n'.join(txt)})
json.dump(res,open(f'out/{out}/qs.json','w'),indent=0)
nums=[r['n'] for r in res]
print(out,len(res),'missing:',[n for n in range(1,last+1) if n not in nums])
