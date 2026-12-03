import csv
def words(fn, lines=False):
    out=[]; L={}
    with open(fn) as f:
        r=csv.DictReader(f,delimiter='\t',quoting=csv.QUOTE_NONE)
        for row in r:
            t=(row.get('text') or '').strip()
            if not t or float(row['conf'])<0: continue
            x,y,w,h=int(row['left']),int(row['top']),int(row['width']),int(row['height'])
            out.append((x,y,x+w,y+h,t,float(row['conf'])))
            L.setdefault((row['block_num'],row['par_num'],row['line_num']),[]).append(out[-1])
    if lines:
        LL=[]
        for k,ws in L.items():
            ws=sorted(ws,key=lambda w:w[0]); grp=[[ws[0]]]
            for w in ws[1:]:
                if w[0]-grp[-1][-1][2]>45: grp.append([w])
                else: grp[-1].append(w)
            for g in grp:
                LL.append((min(w[0] for w in g),min(w[1] for w in g),max(w[2] for w in g),max(w[3] for w in g),' '.join(w[4] for w in g)))
        return out,LL
    return out
