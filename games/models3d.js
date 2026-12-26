/* BAIO 3D Biology Lab — model library (three.js r128).
   Each model: {t, pack, ch, emoji, cam, slice:{n:[x,y,z], on}, build(A)}.
   In build(A): A.part(key, name, info, quiz, {shell}) registers a tappable part;
   A.add(key, mesh) adds a mesh to it; A.proxy(key, pos, r) adds an invisible tap target;
   A.anchor(key, [x,y,z]) sets where its label sits; A.tag(text,[x,y,z]) adds a fixed label. */
(function(){
const T = THREE, V = (x,y,z)=>new T.Vector3(x,y,z), PI=Math.PI;
// seeded random so models look the same for every student
let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; };
const R=(a,b)=>a+(b-a)*rnd();
const sph=(r,w=28,h=20)=>new T.SphereGeometry(r,w,h);
const ell=(rx,ry,rz,w=32,h=22)=>{ const g=sph(1,w,h); g.scale(rx,ry,rz); return g; };
const cyl=(rt,rb,h,s=24,open=false)=>new T.CylinderGeometry(rt,rb,h,s,1,open);
const tube=(pts,r,seg,closed=false,rs=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),seg||pts.length*6,r,rs,closed);
const capsule=(r,len,seg=24)=>{ const p=[]; const n=10; for(let i=0;i<=n;i++){ const a=-PI/2+PI/2*i/n; p.push(new T.Vector2(Math.cos(a)*r, -len/2+Math.sin(a)*r)); } for(let i=0;i<=n;i++){ const a=PI/2*i/n; p.push(new T.Vector2(Math.cos(a)*r, len/2+Math.sin(a)*r)); } return new T.LatheGeometry(p,seg); };
const helix=(rad,pitch,turns,phase=0,n=200,axis='y',off=[0,0,0])=>{ const pts=[]; for(let i=0;i<=n;i++){ const t=turns*2*PI*i/n+phase, h=pitch*turns*i/n-pitch*turns/2; const a=Math.cos(t)*rad, b=Math.sin(t)*rad;
  pts.push(axis==='y'?V(a+off[0],h+off[1],b+off[2]):axis==='x'?V(h+off[0],a+off[1],b+off[2]):V(a+off[0],b+off[1],h+off[2])); } return pts; };
const at=(m,x,y,z)=>{ m.position.set(x,y,z); return m; };
const rot=(m,x,y,z)=>{ m.rotation.set(x,y,z); return m; };
const fib=(n,r)=>{ const out=[]; const g=PI*(3-Math.sqrt(5)); for(let i=0;i<n;i++){ const y=1-2*(i+.5)/n, rr=Math.sqrt(1-y*y), th=g*i; out.push(V(Math.cos(th)*rr*r,y*r,Math.sin(th)*rr*r)); } return out; };
const scatterIn=(n,f)=>{ const out=[]; let guard=0; while(out.length<n&&guard++<5000){ const p=V(R(-1,1),R(-1,1),R(-1,1)); const q=f(p); if(q) out.push(q); } return out; };

const MODELS = window.MODELS = {};

/* ================= CELL PACK ================= */
MODELS['animal-cell']={zoom:0.6, t:'Animal cell', pack:'cell', emoji:'🐾', ch:'I PUC Ch 8 · Cell: The Unit of Life', cam:9, slice:{n:[0,0,-1],on:true},
 build(A){ seed=11;
  A.part('mem','Plasma membrane','The outer boundary of the cell — a lipid bilayer with proteins (fluid mosaic model, Singer & Nicolson 1972). It is selectively permeable.','Which part is the selectively permeable outer boundary of an animal cell?',{shell:true});
  A.add('mem',new T.Mesh(sph(3.2,48,32),A.mat('mem','#8fd3c3',{opacity:.2})));
  A.anchor('mem',[0,3.15,0]);
  A.part('nuc','Nucleus','Bounded by a double-membrane nuclear envelope with nuclear pores. It holds the chromatin (DNA) and controls the cell.','Which part holds the chromatin and controls the cell?');
  A.add('nuc',at(new T.Mesh(sph(1.05),A.mat('nuc','#8f63d8',{opacity:.72})),-.3,0,0));
  A.part('nucl','Nucleolus','A spherical body inside the nucleus, not bound by a membrane. It is the site of active ribosomal RNA (rRNA) synthesis.','Where in the cell is rRNA made?');
  A.add('nucl',at(new T.Mesh(sph(.38),A.mat('nucl','#3d2470')),-.15,.25,-.35));
  A.part('rer','Rough endoplasmic reticulum','ER studded with ribosomes on its outer surface. It makes proteins that are secreted or sent to other organelles.','Which part is studded with ribosomes and makes proteins for secretion?');
  const rm=A.mat('rer','#2ec4a6'), rb=A.mat('rer2','#e05d5d');
  [[1.45,0],[1.7,.5],[1.95,-.4]].forEach(([R0,tilt],k)=>{ const m=new T.Mesh(new T.TorusGeometry(R0,.055,8,60,2.3),rm); rot(m,PI/2+tilt*.4,0,1.2+k*.5); at(m,-.3,0,0); A.add('rer',m);
    for(let i=0;i<10;i++){ const a=2.3*i/9; const d=at(new T.Mesh(sph(.05,8,6),rb),Math.cos(a)*R0,Math.sin(a)*R0,0); m.add(d); } });
  A.anchor('rer',[-1.2,1.5,-.6]);
  A.part('ser','Smooth endoplasmic reticulum','ER without ribosomes. It is the major site of lipid (steroid) synthesis.','Which part is the main site of lipid synthesis?');
  const sm=A.mat('ser','#7fe3cf'); for(let k=0;k<3;k++){ const pts=[]; for(let i=0;i<=16;i++){ pts.push(V(.4+i*.09,-1.5-k*.28+Math.sin(i*.9+k)*.12,-.6+Math.cos(i*.7)*.25)); } A.add('ser',new T.Mesh(tube(pts,.06,60),sm)); }
  A.part('golgi','Golgi apparatus','Stacks of flat, disc-shaped cisternae with a cis (forming) and trans (maturing) face. It packages materials and forms glycoproteins and glycolipids.','Which part packages materials and forms glycoproteins?');
  const gm=A.mat('golgi','#e0a93a'); for(let k=0;k<5;k++){ const m=new T.Mesh(ell(.95-k*.09,.06,.42-k*.03),gm); at(m,1.6+k*.02,.55+k*.17,-.6); m.rotation.z=.25; A.add('golgi',m); }
  for(let k=0;k<4;k++) A.add('golgi',at(new T.Mesh(sph(.08,10,8),gm),2.3+R(-.2,.2),.9+R(-.3,.4),-.5+R(-.3,.3)));
  A.part('mito','Mitochondrion','Double-membraned; the inner membrane folds into cristae. It is the site of aerobic respiration and makes ATP — the powerhouse of the cell.','Which part is the powerhouse of the cell?');
  const mm=A.mat('mito','#e08c3c'); [[1.7,-.7,.2,.4],[-1.6,-1.4,-.5,1.2],[-.6,1.9,-.8,-.5],[.6,-.4,-2.1,.2]].forEach(([x,y,z,r])=>{ const m=new T.Mesh(ell(.55,.22,.22),mm); at(m,x,y,z); m.rotation.set(r,r*1.3,r*.7); A.add('mito',m); });
  A.part('lyso','Lysosome','A membrane-bound vesicle made by the Golgi body. It is full of hydrolytic enzymes that work best at acidic pH — the suicide bag.','Which part contains hydrolytic enzymes — the "suicide bag"?');
  const lm=A.mat('lyso','#e05d5d'); [[1.0,1.5,.6],[-2.0,.6,.4],[.3,-1.9,.2]].forEach(p=>A.add('lyso',at(new T.Mesh(sph(.2),lm),...p)));
  A.part('centro','Centrosome','Two cylindrical centrioles lying at right angles to each other. They organise the spindle during cell division in animal cells.','Which part has two centrioles at right angles to each other?');
  const cm=A.mat('centro','#2EE6C5'); const c1=at(new T.Mesh(cyl(.08,.08,.42,12),cm),.9,1.0,-1.6), c2=rot(at(new T.Mesh(cyl(.08,.08,.42,12),cm),1.1,1.0,-1.6),0,0,PI/2); A.add('centro',c1); A.add('centro',c2); A.proxy('centro',[1.0,1.0,-1.6],.35);
  A.part('ribo','Ribosomes','Tiny granules of RNA and protein without any membrane (80S in eukaryotes). They are the site of protein synthesis.','Which particles without any membrane are the site of protein synthesis?');
  const rbm=A.mat('ribo','#ff7b7b'); scatterIn(26,p=>{ const q=p.multiplyScalar(2.9); return q.length()<2.9&&q.distanceTo(V(-.3,0,0))>1.3?q:null; }).forEach(p=>{ A.add('ribo',at(new T.Mesh(sph(.06,8,6),rbm),p.x,p.y,p.z)); A.proxy('ribo',[p.x,p.y,p.z],.16); });
 }};

MODELS['plant-cell']={zoom:0.9, t:'Plant cell', pack:'cell', emoji:'🌿', ch:'I PUC Ch 8 · Cell: The Unit of Life', cam:10, slice:{n:[0,0,-1],on:true},
 build(A){ seed=23;
  A.part('wall','Cell wall','A rigid non-living outer layer made mainly of cellulose. It gives shape and protects the plant cell.','Which non-living layer made of cellulose surrounds a plant cell?',{shell:true});
  A.add('wall',new T.Mesh(new T.BoxGeometry(6.6,4.4,4.4),A.mat('wall','#3fae6a',{opacity:.22})));
  A.anchor('wall',[-3.3,2.2,2.2]);
  A.part('mem','Plasma membrane','A selectively permeable lipid bilayer just inside the cell wall.','Which selectively permeable layer lies just inside the cell wall?',{shell:true});
  A.add('mem',new T.Mesh(new T.BoxGeometry(6.2,4.0,4.0),A.mat('mem','#c8f0dc',{opacity:.15})));
  A.anchor('mem',[3.1,-2.0,1.6]);
  A.part('vac','Central vacuole','A large sap-filled sac bound by a single membrane, the tonoplast. It can occupy up to 90% of the plant cell volume.','Which part can occupy up to 90% of the volume of a plant cell?');
  A.add('vac',at(new T.Mesh(ell(2.0,1.4,1.4),A.mat('vac','#4a8fe0',{opacity:.5})),.4,-.1,0));
  A.part('nuc','Nucleus','The control centre holding chromatin; in plant cells it is often pushed to one side by the big vacuole.','Which part holds the DNA and is pushed to one side by the big vacuole?');
  A.add('nuc',at(new T.Mesh(sph(.72),A.mat('nuc','#8f63d8',{opacity:.75})),-2.25,.9,.5));
  A.part('nucl','Nucleolus','Site of rRNA synthesis inside the nucleus; not bound by a membrane.','Where is rRNA made in a plant cell?');
  A.add('nucl',at(new T.Mesh(sph(.26),A.mat('nucl','#3d2470')),-2.1,1.0,.1));
  A.part('chl','Chloroplast','A double-membraned plastid containing chlorophyll in its grana. It traps light energy and makes food by photosynthesis.','Which part makes food by photosynthesis?');
  const chm=A.mat('chl','#2e9e4f'); [[-1.2,1.65,1.2],[1.6,1.6,-1.1],[2.6,.2,1.3],[1.2,-1.65,1.2],[-1.3,-1.6,-1.2],[2.7,-.9,-1.0],[-.2,1.6,-1.4]].forEach(([x,y,z],k)=>{ const m=new T.Mesh(ell(.45,.18,.28),chm); at(m,x,y,z); m.rotation.set(k,k*.6,k*.3); A.add('chl',m); });
  A.part('mito','Mitochondrion','Double-membraned organelle with cristae; makes ATP by aerobic respiration.','Which part makes ATP by aerobic respiration?');
  const mm=A.mat('mito','#e08c3c'); [[-2.4,-.7,1.3],[2.3,1.2,.9],[-1.0,.2,-1.7]].forEach(([x,y,z],k)=>{ const m=new T.Mesh(ell(.42,.17,.17),mm); at(m,x,y,z); m.rotation.set(k,k*.8,.4); A.add('mito',m); });
  A.part('golgi','Golgi apparatus','Stacks of flat cisternae that package and send out materials (in plants also called dictyosomes).','Which part packages and sends out materials?');
  const gm=A.mat('golgi','#e0a93a'); for(let k=0;k<4;k++) A.add('golgi',at(new T.Mesh(ell(.6-k*.07,.05,.3),gm),-2.3,-1.25+k*.14,-.9));
  A.part('er','Endoplasmic reticulum','A network of membrane tubules around the nucleus; rough ER bears ribosomes and smooth ER makes lipids.','Which network of membrane tubules surrounds the nucleus?');
  const em=A.mat('er','#2ec4a6'); [[1.0,0],[1.2,.6]].forEach(([R0,t])=>{ const m=new T.Mesh(new T.TorusGeometry(R0,.05,8,50,2.2),em); m.rotation.set(PI/2+t,0,2.2); at(m,-2.25,.9,.5); A.add('er',m); });
  A.part('ribo','Ribosomes','Tiny membrane-less particles (80S) that make proteins.','Which tiny particles make proteins in the plant cell?');
  const rbm=A.mat('ribo','#ff7b7b'); scatterIn(22,p=>{ const q=V(p.x*2.9,p.y*1.8,p.z*1.8); const v=q.clone().sub(V(.4,-.1,0)); return (v.x*v.x/4.4+v.y*v.y/2.1+v.z*v.z/2.1)>1?q:null; }).forEach(p=>{ A.add('ribo',at(new T.Mesh(sph(.055,8,6),rbm),p.x,p.y,p.z)); A.proxy('ribo',[p.x,p.y,p.z],.15); });
  A.part('pd','Plasmodesmata','Fine cytoplasmic channels passing through the cell walls that connect neighbouring plant cells.','Which channels through the cell wall connect neighbouring plant cells?');
  const pm=A.mat('pd','#b8f5c9'); [[-.5,1.3],[.8,-1.0],[1.6,.6]].forEach(([y,z])=>{ const m=rot(at(new T.Mesh(cyl(.07,.07,.6,10),pm),3.2,y,z),0,0,PI/2); A.add('pd',m); A.proxy('pd',[3.2,y,z],.25); });
 }};

MODELS['mitochondrion']={t:'Mitochondrion', pack:'cell', emoji:'⚡', ch:'I PUC Ch 8 · Cell: The Unit of Life', cam:8.5, slice:{n:[0,0,-1],on:true},
 build(A){ seed=31;
  A.part('outer','Outer membrane','The smooth outer membrane that forms the continuous boundary of the mitochondrion.','Which smooth membrane forms the outer boundary?',{shell:true});
  A.add('outer',new T.Mesh(ell(3.1,1.35,1.35,48,32),A.mat('outer','#e08c3c',{opacity:.3})));
  A.anchor('outer',[0,1.35,0]);
  A.part('inner','Inner membrane','The inner membrane encloses the matrix and folds inwards to form cristae.','Which membrane folds inwards to form cristae?',{shell:true});
  A.add('inner',new T.Mesh(ell(2.85,1.12,1.12,48,32),A.mat('inner','#f2a65a',{opacity:.35})));
  A.anchor('inner',[-2.6,-.6,0]);
  A.part('cristae','Cristae','Infoldings of the inner membrane towards the matrix. They increase the surface area for ATP production.','Which infoldings increase the surface area for making ATP?');
  const cm=A.mat('cristae','#c8641e'); for(let i=0;i<9;i++){ const x=-2.2+i*.55; const h=2*1.05*Math.sqrt(Math.max(0,1-(x/2.85)**2))*.72; const w=2*1.05*Math.sqrt(Math.max(0,1-(x/2.85)**2))*.85;
   const m=new T.Mesh(new T.BoxGeometry(.09,h,w),cm); at(m,x,(i%2?1:-1)*(1.05-h/2)*.55,0); A.add('cristae',m); }
  A.part('matrix','Matrix','The fluid inside the inner membrane. It contains enzymes, a circular DNA, a few RNA molecules and 70S ribosomes.','Which fluid-filled space contains circular DNA and 70S ribosomes?',{shell:true});
  A.add('matrix',new T.Mesh(ell(2.6,.98,.98,40,28),A.mat('matrix','#ffd9a8',{opacity:.18})));
  A.anchor('matrix',[1.3,.2,.5]);
  A.part('dna','Circular DNA','Mitochondria have their own single circular DNA — that is why they are called semi-autonomous.','What genetic material shows that mitochondria are semi-autonomous?');
  const dm=A.mat('dna','#5b4bd6'); [[-.8,.3,-.4],[1.1,-.35,-.5]].forEach(p=>{ const m=at(new T.Mesh(new T.TorusGeometry(.28,.04,8,40),dm),...p); m.rotation.set(.6,.4,0); A.add('dna',m); A.proxy('dna',p,.35); });
  A.part('ribo','70S ribosomes','Mitochondria contain their own small (70S) ribosomes to make some of their proteins.','Which type of ribosomes do mitochondria contain?');
  const rm=A.mat('ribo','#e05d5d'); scatterIn(18,p=>{ const q=V(p.x*2.4,p.y*.85,p.z*.85); return Math.abs(q.z)<.8?q:null; }).forEach(p=>{ A.add('ribo',at(new T.Mesh(sph(.06,8,6),rm),p.x,p.y,p.z)); A.proxy('ribo',[p.x,p.y,p.z],.14); });
 }};

MODELS['chloroplast']={t:'Chloroplast', pack:'cell', emoji:'🍃', ch:'I PUC Ch 8 · Cell: The Unit of Life', cam:8.5, slice:{n:[0,-1,0],on:true},
 build(A){ seed=41;
  A.part('outer','Outer membrane','The outer membrane of the double-membrane envelope.','Which membrane forms the outer envelope of the chloroplast?',{shell:true});
  A.add('outer',new T.Mesh(ell(3.1,1.05,1.9,48,32),A.mat('outer','#3fae6a',{opacity:.25})));
  A.anchor('outer',[0,0,1.9]);
  A.part('inner','Inner membrane','The inner membrane of the envelope; it encloses the stroma.','Which membrane encloses the stroma?',{shell:true});
  A.add('inner',new T.Mesh(ell(2.9,.92,1.75,48,32),A.mat('inner','#8fe0a8',{opacity:.22})));
  A.anchor('inner',[-2.7,0,.6]);
  A.part('stroma','Stroma','The space inside the inner membrane. It contains enzymes for making carbohydrates and proteins, small circular DNA and ribosomes.','Which space holds the enzymes, circular DNA and ribosomes?',{shell:true});
  A.add('stroma',new T.Mesh(ell(2.75,.8,1.62,40,28),A.mat('stroma','#d9f7c8',{opacity:.14})));
  A.anchor('stroma',[1.9,.3,-1.0]);
  A.part('granum','Granum (stack of thylakoids)','Thylakoids are flattened membrane sacs with chlorophyll; they are stacked like coins to form grana.','Which coin-like stacks of thylakoids carry the chlorophyll?');
  const gm=A.mat('granum','#1f7a3a'); const G=[[-1.9,-.3],[-1.1,.55],[-.3,-.45],[.5,.5],[1.3,-.4],[2.0,.35]];
  G.forEach(([x,z])=>{ for(let k=0;k<6;k++) A.add('granum',at(new T.Mesh(cyl(.36,.36,.08,24),gm),x,-.38+k*.13,z)); });
  A.part('lam','Stroma lamellae','Flat membranous tubules that connect the thylakoids of different grana.','Which membranous tubules connect the different grana?');
  const lm=A.mat('lam','#5cc77a'); for(let i=0;i<G.length-1;i++){ const [x1,z1]=G[i],[x2,z2]=G[i+1]; const m=new T.Mesh(new T.BoxGeometry(Math.hypot(x2-x1,z2-z1),.04,.16),lm); at(m,(x1+x2)/2,-.05+(i%2)*.15,(z1+z2)/2); m.rotation.y=-Math.atan2(z2-z1,x2-x1); A.add('lam',m); }
  A.part('dna','Circular DNA','Chloroplasts have their own small double-stranded circular DNA.','What genetic material is found in the stroma?');
  const dm=A.mat('dna','#5b4bd6'); [[-1.5,.2,1.0],[1.6,-.2,1.05]].forEach(p=>{ const m=at(new T.Mesh(new T.TorusGeometry(.25,.035,8,36),dm),...p); m.rotation.x=1.2; A.add('dna',m); A.proxy('dna',p,.32); });
  A.part('ribo','70S ribosomes','Chloroplast ribosomes are smaller (70S) than the cytoplasmic ones (80S).','Which ribosomes are found in the chloroplast stroma?');
  const rm=A.mat('ribo','#e05d5d'); scatterIn(16,p=>{ const q=V(p.x*2.3,p.y*.6,p.z*1.4); return Math.abs(q.z)>.75?q:null; }).forEach(p=>{ A.add('ribo',at(new T.Mesh(sph(.055,8,6),rm),p.x,p.y,p.z)); A.proxy('ribo',[p.x,p.y,p.z],.14); });
 }};

/* ================= DNA PACK ================= */
const BASECOL={A:'#e05d5d',T:'#e0a93a',G:'#3fae6a',C:'#4a8fe0'}, PAIR={A:'T',T:'A',G:'C',C:'G'};
MODELS['dna-helix']={t:'DNA double helix', pack:'dna', emoji:'🧬', ch:'II PUC Ch 5 · Molecular Basis of Inheritance', cam:10, spin:true,
 build(A){ seed=51;
  const seq='ATGCGTACCAGTTAGCATGC'.split(''), rise=.34, n=seq.length, h0=-rise*(n-1)/2, off=2.3;
  const s1=[], s2=[]; for(let i=0;i<n;i++){ const t=i*2*PI/10; s1.push(V(Math.cos(t),h0+i*rise,Math.sin(t))); s2.push(V(Math.cos(t+off),h0+i*rise,Math.sin(t+off))); }
  A.part('bb1','Sugar–phosphate backbone (strand 1)','Each strand is a chain of deoxyribose sugar and phosphate joined by phosphodiester bonds. This strand runs 5′ → 3′.','What forms the outer "rails" of the DNA ladder?');
  A.part('bb2','Sugar–phosphate backbone (strand 2)','The second strand runs the opposite way, 3′ → 5′ — the two strands are antiparallel.','Which strand runs opposite (3′ → 5′) to the first — showing the strands are antiparallel?');
  const m1=A.mat('bb1','#c9d6e3'), m2=A.mat('bb2','#9fb4c9');
  A.add('bb1',new T.Mesh(tube(s1,.09,200),m1)); A.add('bb2',new T.Mesh(tube(s2,.09,200),m2));
  s1.forEach(p=>A.add('bb1',at(new T.Mesh(sph(.13,12,10),m1),p.x,p.y,p.z))); s2.forEach(p=>A.add('bb2',at(new T.Mesh(sph(.13,12,10),m2),p.x,p.y,p.z)));
  const names={A:'Adenine',T:'Thymine',G:'Guanine',C:'Cytosine'};
  const info={A:'A purine. Adenine always pairs with thymine by 2 hydrogen bonds.',T:'A pyrimidine. Thymine pairs with adenine by 2 hydrogen bonds (in RNA, uracil replaces it).',G:'A purine. Guanine pairs with cytosine by 3 hydrogen bonds.',C:'A pyrimidine. Cytosine pairs with guanine by 3 hydrogen bonds.'};
  const quiz={A:'Which purine pairs with thymine?',T:'Which pyrimidine pairs with adenine (and is replaced by uracil in RNA)?',G:'Which purine pairs with cytosine with three hydrogen bonds?',C:'Which pyrimidine pairs with guanine?'};
  'ATGC'.split('').forEach(b=>A.part(b,names[b],info[b],quiz[b]));
  A.part('hb','Hydrogen bonds','Weak bonds that hold the two strands together: A = T has 2, G ≡ C has 3.','Which bonds hold the two strands of DNA together?');
  const hm=A.mat('hb','#ffffff');
  seq.forEach((b,i)=>{ const a=s1[i], c=s2[i], mid=a.clone().add(c).multiplyScalar(.5); const p2=PAIR[b];
    const seg=(from,to,col,key)=>{ const d=to.clone().sub(from), L=d.length(); const m=new T.Mesh(cyl(.075,.075,L,10),A.mat(key,col)); m.position.copy(from.clone().add(to).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); A.add(key,m); };
    const g=.06, dir=c.clone().sub(a).normalize();
    seg(a,mid.clone().sub(dir.clone().multiplyScalar(g)),BASECOL[b],b); seg(mid.clone().add(dir.clone().multiplyScalar(g)),c,BASECOL[p2],p2);
    const nb=(b==='G'||b==='C')?3:2; const up=V(0,1,0).cross(dir).normalize();
    for(let k=0;k<nb;k++){ const o=(k-(nb-1)/2)*.07; A.add('hb',at(new T.Mesh(sph(.03,6,6),hm),mid.x+up.x*o,mid.y+up.y*o,mid.z+up.z*o)); }
    A.proxy('hb',[mid.x,mid.y,mid.z],.1); });
  A.anchor('bb1',[s1[n-1].x,s1[n-1].y+.3,s1[n-1].z]); A.anchor('bb2',[s2[0].x,s2[0].y-.3,s2[0].z]);
  A.tag("5′",[s1[0].x,s1[0].y-.45,s1[0].z]); A.tag("3′",[s1[n-1].x,s1[n-1].y+.55,s1[n-1].z]);
  A.tag("3′",[s2[0].x,s2[0].y-.55,s2[0].z]); A.tag("5′",[s2[n-1].x,s2[n-1].y+.45,s2[n-1].z]);
  A.note('Watson & Crick (1953) · diameter 2 nm · 10 base pairs per turn · pitch 3.4 nm · 0.34 nm between base pairs');
 }};

MODELS['replication']={t:'DNA replication fork', pack:'dna', emoji:'🔁', ch:'II PUC Ch 5 · Molecular Basis of Inheritance', cam:10,
 build(A){ seed=61;
  const parent1=[], parent2=[]; for(let i=0;i<=60;i++){ const y=-4+i*.06, t=i*.35; parent1.push(V(Math.cos(t)*.45,y,Math.sin(t)*.45)); parent2.push(V(Math.cos(t+PI)*.45,y,Math.sin(t+PI)*.45)); }
  A.part('parent','Parent DNA','The original double helix. It unwinds at the replication fork so each strand can act as a template.','Which part is the original double helix that unwinds?');
  const pm=A.mat('parent','#c9d6e3'); A.add('parent',new T.Mesh(tube(parent1,.09,120),pm)); A.add('parent',new T.Mesh(tube(parent2,.09,120),pm));
  for(let i=0;i<=60;i+=3){ const a=parent1[i], b=parent2[i]; const d=b.clone().sub(a); const m=new T.Mesh(cyl(.04,.04,d.length(),6),A.mat('parent2','#8aa0b8')); m.position.copy(a.clone().add(b).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); A.add('parent',m); }
  const fork=V(0,-.4,0);
  const L=[], Rr=[]; for(let i=0;i<=30;i++){ const s=i/30; L.push(V(-.45-s*2.6,-.4+s*4.2,0)); Rr.push(V(.45+s*2.6,-.4+s*4.2,0)); }
  A.part('tmpl','Template strands','The two separated parent strands. Each one is used as a template to build a new complementary strand.','What are the separated parent strands that guide the new strands called?');
  const tm=A.mat('tmpl','#9fb4c9'); A.add('tmpl',new T.Mesh(tube([parent1[60],...L],.09,80),tm)); A.add('tmpl',new T.Mesh(tube([parent2[60],...Rr],.09,80),tm));
  A.anchor('tmpl',[-3.2,3.9,0]);
  A.part('fork','Replication fork','The Y-shaped point where the parent DNA opens up and replication takes place.','Where does the DNA open up into a Y shape?');
  A.add('fork',at(new T.Mesh(new T.TorusGeometry(.3,.05,8,30),A.mat('fork','#ffffff',{opacity:.8})),fork.x,fork.y,fork.z)); A.proxy('fork',[0,-.4,0],.45);
  A.part('lead','Leading strand','Made continuously, because DNA polymerase can add nucleotides only in the 5′ → 3′ direction and this strand runs towards the fork.','Which new strand is made continuously?');
  const ldm=A.mat('lead','#2EE6C5'); const lead=L.slice(3).map(p=>V(p.x+.32,p.y-.1,.15)); A.add('lead',new T.Mesh(tube(lead,.085,80),ldm));
  A.part('lag','Lagging strand (Okazaki fragments)','Made discontinuously in short pieces called Okazaki fragments, which are later joined by DNA ligase.','Which new strand is made in short Okazaki fragments?');
  const lgm=A.mat('lag','#e0a93a'); [[6,13],[15,22],[24,30]].forEach(([a,b])=>{ const seg=Rr.slice(a,b+1).map(p=>V(p.x-.32,p.y-.1,.15)); A.add('lag',new T.Mesh(tube(seg,.085,40),lgm)); });
  A.anchor('lag',[3.0,3.5,.3]);
  A.part('pol','DNA polymerase','The main enzyme of replication (DNA-dependent DNA polymerase). It adds nucleotides only in the 5′ → 3′ direction.','Which enzyme adds new nucleotides in the 5′ → 3′ direction?');
  const plm=A.mat('pol','#a06edc'); A.add('pol',at(new T.Mesh(sph(.38),plm),-.95,.4,.2)); A.add('pol',at(new T.Mesh(sph(.38),plm),2.2,2.9,.2));
  A.part('lig','DNA ligase','The enzyme that joins the Okazaki fragments of the lagging strand together.','Which enzyme joins the Okazaki fragments?');
  const lim=A.mat('lig','#e05d5d'); [[1.62,1.95],[2.62,3.35]].forEach(([x,y])=>{ A.add('lig',at(new T.Mesh(sph(.2),lim),x,y,.2)); });
  A.tag('5′ → 3′',[-1.9,1.6,.4]);
  A.note('Replication is semi-conservative (Meselson & Stahl, 1958) and needs energy from deoxynucleoside triphosphates.');
 }};

MODELS['nucleosome']={zoom:0.92, t:'Nucleosome & chromatin', pack:'dna', emoji:'📿', ch:'II PUC Ch 5 · Molecular Basis of Inheritance', cam:9.5,
 build(A){ seed=71;
  A.part('oct','Histone octamer','Eight positively charged histone proteins (rich in lysine and arginine) form the core around which DNA wraps.','Which eight positively charged proteins form the core of a nucleosome?');
  A.part('ndna','Nucleosome DNA','The negatively charged DNA wraps around the histone octamer. A nucleosome contains about 200 base pairs of DNA.','About how many base pairs of DNA does one nucleosome contain?');
  A.part('link','Linker DNA','The stretch of DNA joining one nucleosome to the next — giving the "beads-on-string" look of chromatin.','Which DNA joins one nucleosome to the next?');
  const om=A.mat('oct','#e0a93a'), dm=A.mat('ndna','#4a8fe0'), lm=A.mat('link','#7fb4ff');
  const centres=[V(-3.2,-.4,0),V(0,.5,0),V(3.2,-.4,0)]; let prevEnd=null;
  centres.forEach((c,ci)=>{ for(let k=0;k<8;k++){ const a=k%4*PI/2+PI/4, z=k<4?-.32:.32; A.add('oct',at(new T.Mesh(sph(.42,20,16),om),c.x+Math.cos(a)*.42,c.y+Math.sin(a)*.42,c.z+z)); }
    const pts=helix(1.0,.55,1.65,ci,90,'z',[c.x,c.y,c.z]); A.add('ndna',new T.Mesh(tube(pts,.12,120),dm));
    if(prevEnd){ const s=pts[0]; A.add('link',new T.Mesh(tube([prevEnd,V((prevEnd.x+s.x)/2,(prevEnd.y+s.y)/2-.4,(prevEnd.z+s.z)/2+.6),s],.11,30),lm)); }
    prevEnd=pts[pts.length-1]; });
  A.add('link',new T.Mesh(tube([V(-5.2,-1.2,0),V(-4.6,-1,0.3),helix(1.0,.55,1.65,0,90,'z',[-3.2,-.4,0])[0]],.11,20),lm));
  A.anchor('oct',[0,1.8,.4]); A.anchor('ndna',[-3.2,.8,.6]); A.anchor('link',[1.6,-.3,.8]);
  A.note('Chromatin looks like beads on a string under the electron microscope — each bead is a nucleosome.');
 }};

/* ================= REPRODUCTION PACK ================= */
MODELS['flower']={t:'Flower (L.S.)', pack:'repro', emoji:'🌸', ch:'II PUC Ch 1 · Sexual Reproduction in Flowering Plants', cam:9, slice:{n:[0,0,-1],on:true},
 build(A){ seed=81;
  A.part('ped','Pedicel','The stalk of the flower.','What is the stalk of a flower called?');
  A.add('ped',at(new T.Mesh(cyl(.16,.2,2.2,16),A.mat('ped','#3fae6a')),0,-3.2,0));
  A.part('thal','Thalamus','The swollen tip of the pedicel on which all floral parts are arranged.','On which swollen part are all the floral whorls arranged?');
  A.add('thal',at(new T.Mesh(ell(.6,.35,.6),A.mat('thal','#5cc77a')),0,-2.05,0));
  A.part('sepal','Sepal (calyx)','The outermost green whorl; it protects the flower in the bud stage.','Which green outer whorl protects the flower bud?');
  const sm=A.mat('sepal','#2e9e4f'); for(let k=0;k<5;k++){ const a=k*2*PI/5; const m=new T.Mesh(ell(.32,.95,.08),sm); m.position.set(Math.cos(a)*.65,-1.75,Math.sin(a)*.65); m.rotation.set(0,-a,0); m.rotateZ(-.9); A.add('sepal',m); }
  A.part('petal','Petal (corolla)','The brightly coloured whorl that attracts insects for pollination.','Which brightly coloured whorl attracts pollinators?');
  const pm=A.mat('petal','#ec6fa4'); for(let k=0;k<5;k++){ const a=k*2*PI/5+PI/5; const m=new T.Mesh(ell(.6,1.6,.07),pm); m.position.set(Math.cos(a)*1.2,-.6,Math.sin(a)*1.2); m.rotation.set(0,-a,0); m.rotateZ(-.55); A.add('petal',m); }
  A.part('fil','Filament','The long slender stalk of the stamen that holds up the anther.','Which slender stalk holds up the anther?');
  A.part('anther','Anther','The bilobed top of the stamen; it has four microsporangia that make pollen grains.','Which part of the stamen makes pollen grains?');
  const fm=A.mat('fil','#f3e6a8'), am=A.mat('anther','#e0a93a'); for(let k=0;k<6;k++){ const a=k*PI/3; const x=Math.cos(a)*.6, z=Math.sin(a)*.6; const f=new T.Mesh(cyl(.03,.035,1.9,8),fm); f.position.set(x*1.25,-.9,z*1.25); f.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25); A.add('fil',f); A.add('anther',at(new T.Mesh(ell(.13,.26,.13),am),x*1.7,.1,z*1.7)); }
  A.part('ovary','Ovary','The swollen base of the pistil that contains ovules; it becomes the fruit after fertilisation.','Which part of the pistil becomes the fruit?');
  A.add('ovary',at(new T.Mesh(ell(.5,.65,.5),A.mat('ovary','#9be07a',{opacity:.6})),0,-1.25,0));
  A.part('ovule','Ovules','Present inside the ovary; each ovule becomes a seed after fertilisation.','Which structures inside the ovary become seeds?');
  const om=A.mat('ovule','#f7f2c4'); [[-.18,-1.45,.1],[.18,-1.2,.1],[-.15,-1.0,-.12],[.15,-1.5,-.12]].forEach(p=>A.add('ovule',at(new T.Mesh(sph(.11,12,10),om),...p)));
  A.part('style','Style','The slender tube connecting stigma to ovary; the pollen tube grows down through it.','Through which part does the pollen tube grow down to the ovary?');
  A.add('style',at(new T.Mesh(cyl(.06,.08,1.5,12),A.mat('style','#c7e89a')),0,-.1,0));
  A.part('stigma','Stigma','The sticky tip of the pistil that receives the pollen grains.','Which part of the pistil receives pollen grains?');
  A.add('stigma',at(new T.Mesh(sph(.2,16,12),A.mat('stigma','#f2c94c')),0,.75,0));
 }};

MODELS['anther']={t:'Anther T.S.', pack:'repro', emoji:'🌼', ch:'II PUC Ch 1 · Sexual Reproduction in Flowering Plants', cam:8,
 build(A){ seed=91;
  const L=[[-.95,.75],[.95,.75],[-.95,-.75],[.95,-.75]];
  const layer=(key,name,info,q,col,r,h)=>{ A.part(key,name,info,q); const m=A.mat(key,col); L.forEach(([x,z])=>A.add(key,at(new T.Mesh(cyl(r,r,h,32),m),x,h/2-1,z))); };
  layer('epi','Epidermis','The outermost protective layer of the anther wall.','Which is the outermost protective layer of the anther wall?','#3fae6a',.72,.5);
  layer('endo','Endothecium','The layer below the epidermis; it helps the anther to split open (dehiscence) and release pollen.','Which wall layer helps the anther split open to release pollen?','#89c96b',.64,.8);
  layer('mid','Middle layers','Two or three layers of cells between the endothecium and tapetum.','Which 2–3 layers lie between the endothecium and tapetum?','#d8d27a',.56,1.1);
  layer('tap','Tapetum','The innermost wall layer. Its cells have dense cytoplasm, often more than one nucleus, and they nourish the developing pollen grains.','Which innermost wall layer nourishes the developing pollen grains?','#e08c3c',.48,1.4);
  A.part('pollen','Microspores / pollen grains','Formed from microspore mother cells by meiosis (microsporogenesis) — each mother cell gives a tetrad of four microspores.','What does each microspore mother cell form by meiosis?');
  const pl=A.mat('pollen','#f7e27a'); L.forEach(([x,z])=>{ scatterIn(14,p=>{ const q=V(p.x*.36,0,p.z*.36); return q.length()<.36?q:null; }).forEach(q=>A.add('pollen',at(new T.Mesh(sph(.075,10,8),pl),x+q.x,.48+R(0,.12),z+q.z))); A.proxy('pollen',[x,.5,z],.38); });
  A.part('conn','Connective','The sterile central tissue that joins the anther lobes.','Which sterile tissue joins the lobes of the anther?');
  A.add('conn',at(new T.Mesh(new T.BoxGeometry(1.0,.45,2.6),A.mat('conn','#5cc77a')),0,-.78,0));
  A.add('conn',at(new T.Mesh(new T.BoxGeometry(2.6,.45,.8),A.mat('conn','#5cc77a')),0,-.78,0));
  A.note('Each anther is bilobed and dithecous, with four microsporangia — one at each corner. Inner layers are drawn taller so every layer is visible.');
 }};

MODELS['ovule']={zoom:0.72, t:'Ovule & embryo sac', pack:'repro', emoji:'🥚', ch:'II PUC Ch 1 · Sexual Reproduction in Flowering Plants', cam:9.5, slice:{n:[0,0,-1],on:true},
 build(A){ seed=101;
  const shellOpen=(rx,ry,rz,open)=>{ const g=new T.SphereGeometry(1,40,30,0,2*PI,0,PI-open); g.scale(rx,ry,rz); return g; };
  A.part('outer','Outer integument','The outer protective layer of the ovule; it becomes part of the seed coat (testa).','Which outer layer of the ovule becomes the testa?',{shell:true});
  A.add('outer',new T.Mesh(shellOpen(1.75,2.35,1.75,.38),A.mat('outer','#7cc56b',{opacity:.35}))); A.anchor('outer',[1.75,.6,0]);
  A.part('inner','Inner integument','The inner protective layer of the ovule.','Which inner protective layer surrounds the nucellus?',{shell:true});
  A.add('inner',new T.Mesh(shellOpen(1.5,2.1,1.5,.42),A.mat('inner','#b5e39c',{opacity:.3}))); A.anchor('inner',[-1.5,.9,0]);
  A.part('nuc','Nucellus','The mass of cells inside the integuments; it has plenty of reserve food and holds the embryo sac.','Which mass of cells inside the integuments holds the embryo sac?',{shell:true});
  A.add('nuc',new T.Mesh(ell(1.2,1.85,1.2),A.mat('nuc','#f5e7b8',{opacity:.3}))); A.anchor('nuc',[.95,1.2,0]);
  A.part('micro','Micropyle','The small opening at the tip of the ovule where the integuments do not meet — the pollen tube usually enters here.','Through which small opening does the pollen tube usually enter the ovule?');
  A.add('micro',at(rot(new T.Mesh(new T.TorusGeometry(.42,.06,8,32),A.mat('micro','#ffffff')),PI/2,0,0),0,-2.3,0)); A.proxy('micro',[0,-2.35,0],.4);
  A.part('chal','Chalaza','The basal part of the ovule opposite the micropyle, where integuments, nucellus and funicle meet.','Which end of the ovule lies opposite the micropyle?');
  A.add('chal',at(new T.Mesh(ell(.6,.16,.6),A.mat('chal','#a07a3c')),0,2.2,0));
  A.part('fun','Funicle','The stalk that attaches the ovule to the placenta.','Which stalk attaches the ovule to the placenta?');
  A.add('fun',new T.Mesh(tube([V(0,2.25,0),V(.6,2.9,0),V(1.6,3.3,0),V(2.6,3.4,0)],.16,30),A.mat('fun','#3fae6a')));
  A.part('hilum','Hilum','The point where the funicle joins the body of the ovule.','Where does the funicle join the body of the ovule?');
  A.add('hilum',at(new T.Mesh(sph(.2),A.mat('hilum','#e0a93a')),.12,2.35,0));
  A.part('sac','Embryo sac (female gametophyte)','Formed from the functional megaspore by three free-nuclear divisions: 8 nuclei, 7 cells.','How many nuclei and cells does a typical embryo sac have?',{shell:true});
  A.add('sac',at(new T.Mesh(ell(.58,1.3,.58),A.mat('sac','#ffe0f0',{opacity:.28})),0,-.25,0)); A.anchor('sac',[.6,-.2,0]);
  A.part('egg','Egg cell','The female gamete at the micropylar end; it fuses with a male gamete to form the zygote (syngamy).','Which cell fuses with a male gamete to form the zygote?');
  A.add('egg',at(new T.Mesh(sph(.22),A.mat('egg','#e05d5d')),0,-.95,0));
  A.part('syn','Synergids','Two cells beside the egg; their filiform apparatus guides the pollen tube in.','Which two cells guide the pollen tube with their filiform apparatus?');
  const sm=A.mat('syn','#ff9ec4'); [-.2,.2].forEach(x=>A.add('syn',at(new T.Mesh(ell(.16,.24,.16),sm),x,-1.3,0)));
  A.part('polar','Polar nuclei (central cell)','Two polar nuclei in the large central cell; they fuse with the second male gamete to form the triploid primary endosperm nucleus.','Which nuclei fuse with the second male gamete to form the PEN?');
  const pm=A.mat('polar','#a06edc'); [-.13,.13].forEach(x=>A.add('polar',at(new T.Mesh(sph(.12),pm),x,-.15,0)));
  A.part('anti','Antipodal cells','Three cells at the chalazal end of the embryo sac.','Which three cells lie at the chalazal end of the embryo sac?');
  const am=A.mat('anti','#4a8fe0'); [[-.2,.8],[.2,.8],[0,1.05]].forEach(([x,y])=>A.add('anti',at(new T.Mesh(sph(.15),am),x,y,0)));
 }};

MODELS['sperm']={t:'Human sperm', pack:'repro', emoji:'🏊', ch:'II PUC Ch 2 · Human Reproduction', cam:9,
 build(A){ seed=111;
  A.part('acro','Acrosome','A cap-like structure on the front of the head, filled with enzymes that help the sperm enter the ovum.','Which cap on the sperm head has enzymes to help fertilisation?');
  const ac=new T.Mesh(new T.SphereGeometry(1,24,16,0,2*PI,0,PI/2),A.mat('acro','#2EE6C5',{opacity:.85})); ac.scale.set(.62,.9,.48); ac.rotation.z=PI/2; at(ac,-3.65,0,0); A.add('acro',ac);
  A.part('head','Head','The oval head contains an elongated haploid nucleus, capped by the acrosome.','Which part of the sperm contains the haploid nucleus?',{shell:true});
  A.add('head',at(new T.Mesh(ell(1.05,.68,.48),A.mat('head','#c9d6e3',{opacity:.35})),-3.3,0,0)); A.anchor('head',[-3.0,.75,0]);
  A.part('nuc','Haploid nucleus','Carries 23 chromosomes — including either an X or a Y, which decides the sex of the baby.','Which part of the sperm decides the sex of the baby?');
  A.add('nuc',at(new T.Mesh(ell(.8,.5,.32),A.mat('nuc','#8f63d8')),-3.2,0,0));
  A.part('neck','Neck','A short region joining the head to the middle piece.','Which short region joins the head and middle piece?');
  A.add('neck',at(rot(new T.Mesh(cyl(.17,.2,.4,16),A.mat('neck','#9fb4c9')),0,0,PI/2),-2.05,0,0));
  A.part('mid','Middle piece','Contains numerous mitochondria that make energy for the movement of the tail.','Which part of the sperm supplies energy for swimming?');
  A.add('mid',at(rot(new T.Mesh(cyl(.17,.17,2.1,16),A.mat('mid','#b5c4d6')),0,0,PI/2),-.8,0,0));
  A.part('mito','Mitochondria','Wound in a spiral around the middle piece; they produce ATP for the tail.','Which spirally arranged organelles power the tail?');
  A.add('mito',new T.Mesh(tube(helix(.24,.16,13,0,260,'x',[-.8,0,0]),.07,260),A.mat('mito','#e08c3c')));
  A.part('tail','Tail','The long tail moves in a whip-like way and helps the sperm swim towards the ovum.','Which part helps the sperm swim?');
  const tm=A.mat('tail','#dfe7ef'); const tail=new T.Mesh(new T.BufferGeometry(),tm); A.add('tail',tail);
  const pts=t=>{ const a=[]; for(let i=0;i<=40;i++){ const s=i/40; a.push(V(.25+s*6,Math.sin(s*9-t*6)*.45*s,0)); } return a; };
  A.anim(t=>{ tail.geometry.dispose(); tail.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts(t)),80,.07,8,false); });
  A.anchor('tail',[4.5,.7,0]);
  A.note('About 200–300 million sperms are released in one ejaculation; at least 60% must have normal shape and 40% vigorous motility for normal fertility.');
 }};

/* ================= MICROBES & IMMUNITY PACK ================= */
MODELS['bacterium']={zoom:0.5, t:'Bacterial cell', pack:'micro', emoji:'🦠', ch:'I PUC Ch 8 · Cell (prokaryotic cell) · Ch 2', cam:10, slice:{n:[0,0,-1],on:true},
 build(A){ seed=121;
  const cap=(r,len)=>{ const g=capsule(r,len,40); g.rotateZ(PI/2); return g; };
  A.part('caps','Capsule (glycocalyx)','A thick, tough outer layer in some bacteria (a loose sheath is called a slime layer). It protects the cell.','Which thick outer glycocalyx layer protects some bacteria?',{shell:true});
  A.add('caps',new T.Mesh(cap(1.55,4.2),A.mat('caps','#c8b6ff',{opacity:.16}))); A.anchor('caps',[0,1.6,.2]);
  A.part('wall','Cell wall','A rigid layer below the glycocalyx that gives shape and prevents bursting.','Which rigid layer gives the bacterium its shape?',{shell:true});
  A.add('wall',new T.Mesh(cap(1.32,4.1),A.mat('wall','#c69a5a',{opacity:.3}))); A.anchor('wall',[-2.6,-1.0,.3]);
  A.part('mem','Plasma membrane','A selectively permeable lipid bilayer, structurally similar to that of eukaryotes.','Which selectively permeable layer lies just inside the bacterial cell wall?',{shell:true});
  A.add('mem',new T.Mesh(cap(1.18,4.0),A.mat('mem','#8fd3c3',{opacity:.25}))); A.anchor('mem',[2.4,-.95,.2]);
  A.part('nucleoid','Nucleoid (genomic DNA)','A single circular chromosome lying naked in the cytoplasm — there is no nuclear membrane.','What is the naked region of genomic DNA in a bacterium called?');
  const np=[]; for(let i=0;i<70;i++){ const t=i/70*2*PI*5; np.push(V(Math.cos(t*.37)*1.3+Math.sin(t*.9)*.3,Math.sin(t*.53)*.55,Math.cos(t*.71)*.45)); } np.push(np[0].clone());
  A.add('nucleoid',new T.Mesh(tube(np,.05,400,true),A.mat('nucleoid','#a06edc')));
  A.part('plasmid','Plasmid','A small circular DNA outside the genomic DNA. It can give the bacterium properties like antibiotic resistance.','Which small extra circular DNA can carry antibiotic resistance?');
  const plm=A.mat('plasmid','#e05d5d'); [[-1.9,.5,.3],[1.8,-.45,-.3]].forEach(p=>{ const m=at(new T.Mesh(new T.TorusGeometry(.2,.045,8,30),plm),...p); m.rotation.set(1,.5,0); A.add('plasmid',m); A.proxy('plasmid',p,.3); });
  A.part('ribo','70S ribosomes','Prokaryotic ribosomes (70S) are attached to the plasma membrane or free; several on one mRNA form a polysome.','Which ribosomes (and polysomes) are found in prokaryotes?');
  const rm=A.mat('ribo','#ff9e9e'); scatterIn(30,p=>{ const q=V(p.x*2.6,p.y*1,p.z*1); return q.y*q.y+q.z*q.z<1&&Math.abs(q.y)>.55?q:null; }).forEach(p=>{ A.add('ribo',at(new T.Mesh(sph(.055,8,6),rm),p.x,p.y,p.z)); A.proxy('ribo',[p.x,p.y,p.z],.14); });
  A.part('meso','Mesosome','An infolding of the plasma membrane; it helps in cell wall formation, DNA replication, respiration and secretion.','Which membrane infolding helps in respiration and DNA replication in bacteria?');
  A.add('meso',at(new T.Mesh(new T.TorusKnotGeometry(.24,.06,60,8,2,3),A.mat('meso','#2EE6C5')),.6,-.9,-.1));
  A.part('flag','Flagellum','A thin whip-like filament used for movement; it has a filament, a hook and a basal body.','Which whip-like structure helps a bacterium move?');
  A.add('flag',new T.Mesh(tube(helix(.22,.55,7,0,200,'x',[5.6,0,0]),.045,200),A.mat('flag','#e0a93a')));
  A.add('flag',new T.Mesh(tube([V(3.4,0,0),V(3.7,.05,0),V(3.85,.15,.1)],.06,20),A.mat('flag','#e0a93a'))); A.anchor('flag',[6.5,.5,0]);
  A.part('pili','Pili','Long tubular protein structures on the surface (not used for motility).','Which elongated tubular surface structures are not used for movement?');
  const pim=A.mat('pili','#7fe3cf'); [[-1.2,1],[.4,1],[1.4,-1],[-.6,-1]].forEach(([x,s],k)=>{ const m=new T.Mesh(cyl(.035,.035,1.4,8),pim); at(m,x,s*1.9,k%2?.3:-.3); m.rotation.z=s*.25; A.add('pili',m); A.proxy('pili',[x,s*2.2,0],.3); });
  A.part('fimb','Fimbriae','Small bristle-like fibres that help bacteria attach to rocks in streams and to host tissues.','Which small bristle-like fibres help bacteria stick to host tissues?');
  const fim=A.mat('fimb','#d9d2ff'); fib(40,1).forEach((d,i)=>{ if(Math.abs(d.x)>.7||Math.abs(d.y)<.3) return; const p=V(d.x*2.6,d.y*1.55,d.z*1.55); const m=new T.Mesh(cyl(.015,.015,.35,5),fim); m.position.copy(p.clone().add(d.clone().multiplyScalar(.15))); m.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize()); A.add('fimb',m); });
  A.proxy('fimb',[-1.8,1.65,0],.35);
 }};

MODELS['phage']={t:'Bacteriophage', pack:'micro', emoji:'🛸', ch:'II PUC Ch 5 · Hershey–Chase experiment', cam:9.5,
 build(A){ seed=131;
  A.part('head','Head (protein coat)','An icosahedral protein capsid. In the Hershey–Chase experiment this coat stayed outside the bacterium (labelled with ³⁵S).','Which part was labelled with radioactive sulphur (³⁵S) by Hershey and Chase?',{shell:true});
  const hg=new T.IcosahedronGeometry(1.25,0); hg.scale(1,1.3,1); A.add('head',at(new T.Mesh(hg,A.mat('head','#c9d6e3',{opacity:.4,flat:true})),0,2.3,0)); A.anchor('head',[1.2,3.3,0]);
  A.part('dna','DNA','The genetic material packed inside the head. Hershey and Chase labelled it with ³²P — it entered the bacterium.','Which part entered the bacterium and was labelled with ³²P?');
  const dp=[]; for(let i=0;i<120;i++){ const t=i/120*2*PI*7; dp.push(V(Math.cos(t)*.7*Math.sin(i/120*PI),2.3+Math.cos(i/120*PI)*1.0,Math.sin(t)*.7*Math.sin(i/120*PI))); }
  A.add('dna',new T.Mesh(tube(dp,.05,500),A.mat('dna','#a06edc')));
  A.part('collar','Collar','The short neck region joining the head to the tail.','Which short region joins the head to the tail?');
  A.add('collar',at(new T.Mesh(cyl(.5,.5,.14,24),A.mat('collar','#e0a93a')),0,.65,0));
  A.part('sheath','Tail sheath','A contractile hollow tube. It contracts to push the tail core through the bacterial wall so the DNA can be injected.','Which contractile tube helps inject the DNA?');
  const sh=A.mat('sheath','#9fb4c9'); A.add('sheath',at(new T.Mesh(cyl(.28,.28,2.3,24),sh),0,-.6,0)); for(let k=0;k<9;k++) A.add('sheath',at(rot(new T.Mesh(new T.TorusGeometry(.3,.04,6,24),sh),PI/2,0,0),0,.35-k*.25,0));
  A.part('plate','Base plate','A hexagonal plate at the end of the tail; it attaches to the bacterial cell surface.','Which hexagonal plate attaches to the bacterium?');
  A.add('plate',at(new T.Mesh(cyl(.72,.72,.2,6),A.mat('plate','#e05d5d')),0,-1.85,0));
  A.part('fibres','Tail fibres','Six long jointed fibres that recognise and attach to the host bacterium.','Which long jointed fibres recognise the host cell?');
  const fbm=A.mat('fibres','#2EE6C5'); for(let k=0;k<6;k++){ const a=k*PI/3; const c=Math.cos(a), s=Math.sin(a); A.add('fibres',new T.Mesh(tube([V(c*.7,-1.85,s*.7),V(c*1.6,-1.4,s*1.6),V(c*2.0,-2.8,s*2.0)],.05,30),fbm)); }
  A.anchor('fibres',[2.0,-2.6,0]);
 }};

MODELS['hiv']={zoom:0.7, t:'HIV (Human Immunodeficiency Virus)', pack:'micro', emoji:'🔴', ch:'II PUC Ch 7 · Human Health and Disease', cam:8.5, slice:{n:[0,0,-1],on:true},
 build(A){ seed=141;
  A.part('env','Lipid envelope','An outer lipid layer taken from the host cell membrane when the virus buds out.','Which outer layer comes from the host cell membrane?',{shell:true});
  A.add('env',new T.Mesh(sph(2.2,48,32),A.mat('env','#f2c48d',{opacity:.28}))); A.anchor('env',[-1.6,1.6,0]);
  A.part('spike','Envelope glycoproteins','Surface spikes that bind to receptors on helper T-cells and macrophages so the virus can enter.','Which surface spikes help HIV attach to helper T-cells?');
  const sk=A.mat('spike','#e05d5d'), st=A.mat('spike2','#c94a4a'); fib(42,2.2).forEach(p=>{ const d=p.clone().normalize(); const stalk=new T.Mesh(cyl(.05,.05,.35,6),st); stalk.position.copy(p.clone().add(d.clone().multiplyScalar(.17))); stalk.quaternion.setFromUnitVectors(V(0,1,0),d); A.add('spike',stalk); const kn=new T.Mesh(sph(.16,12,10),sk); kn.position.copy(p.clone().add(d.clone().multiplyScalar(.42))); A.add('spike',kn); });
  A.part('matrix','Matrix protein layer','A protein layer lining the inside of the envelope.','Which protein layer lines the inside of the envelope?',{shell:true});
  A.add('matrix',new T.Mesh(sph(1.95,40,28),A.mat('matrix','#8fd3ff',{opacity:.16}))); A.anchor('matrix',[1.4,-1.2,0]);
  A.part('capsid','Capsid (core)','The cone-shaped protein core that holds the RNA genome and enzymes.','Which cone-shaped protein core holds the RNA?');
  const cp=new T.Mesh(cyl(.42,.95,2.3,28),A.mat('capsid','#a06edc',{opacity:.55})); cp.rotation.z=.5; A.add('capsid',cp); A.anchor('capsid',[-.6,-1.1,0]);
  A.part('rna','RNA genome','HIV is a retrovirus with two copies of single-stranded RNA as its genetic material.','What is the genetic material of HIV?');
  const rm=A.mat('rna','#ff6b9a'); [-.12,.12].forEach((o,k)=>{ const pts=[]; for(let i=0;i<=24;i++){ const y=-.9+i*.075; pts.push(V(o+Math.sin(i*.9+k)*.14,y,Math.cos(i*.9+k)*.14)); } const m=new T.Mesh(tube(pts,.04,80),rm); m.rotation.z=.5; A.add('rna',m); });
  A.part('rt','Reverse transcriptase','The enzyme that copies the viral RNA into DNA inside the host cell; this viral DNA then joins the host DNA.','Which enzyme makes viral DNA from the RNA genome?');
  const rtm=A.mat('rt','#e0a93a'); [[.25,.5,.15],[-.3,-.2,.2],[.1,-.65,.1]].forEach(p=>{ const v=V(...p).applyAxisAngle(V(0,0,1),.5); A.add('rt',at(new T.Mesh(sph(.13,12,10),rtm),v.x,v.y,v.z)); A.proxy('rt',[v.x,v.y,v.z],.22); });
  A.note('HIV first enters macrophages (which become "HIV factories") and then attacks helper T-lymphocytes. ELISA is used to detect infection.');
 }};

MODELS['antibody']={t:'Antibody (H₂L₂)', pack:'micro', emoji:'🛡️', ch:'II PUC Ch 7 · Human Health and Disease', cam:9,
 build(A){ seed=151;
  const seg=(key,mat,a,b,r)=>{ const d=b.clone().sub(a); const m=new T.Mesh(capsule(r,d.length()-2*r,20),mat); m.position.copy(a.clone().add(b).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); A.add(key,m); };
  A.part('heavy','Heavy chains (H)','The two longer polypeptide chains. They form the stem and the inner half of each arm.','How many long heavy chains does an antibody have?');
  A.part('light','Light chains (L)','The two shorter polypeptide chains, one on the outer side of each arm.','Which two shorter chains lie on the outer side of each arm?');
  A.part('ss','Disulphide bonds','Bonds that hold the four chains together — between the two heavy chains and between each light and heavy chain.','Which bonds hold the four chains of an antibody together?');
  A.part('site','Antigen-binding sites','The tips of the two arms; their shape fits one specific antigen, so each antibody is specific.','Where on an antibody does the antigen fit?');
  A.part('ag','Antigen','A foreign molecule (for example on a pathogen) that the antibody recognises and binds.','Which foreign molecule does the antibody bind?');
  const hm=A.mat('heavy','#4a8fe0'), lm=A.mat('light','#e0a93a'), sm=A.mat('ss','#ffffff'), stm=A.mat('site','#2EE6C5'), am=A.mat('ag','#e05d5d');
  seg('heavy',hm,V(-.24,-2.6,0),V(-.24,-.2,0),.22); seg('heavy',hm,V(.24,-2.6,0),V(.24,-.2,0),.22);
  const arm=(s)=>{ const base=V(s*.24,-.1,0), tip=V(s*1.85,2.0,0); seg('heavy',hm,base,tip,.22); const off=V(s*.38,-.29,0); seg('light',lm,base.clone().add(V(s*.35,.55,0)).add(off),tip.clone().add(off),.2);
    A.add('site',at(new T.Mesh(sph(.24,16,12),stm),tip.x+s*.12,tip.y+.22,0));
    const mid=base.clone().add(tip).multiplyScalar(.5); const ssb=new T.Mesh(cyl(.05,.05,.42,8),sm); ssb.position.copy(mid.clone().add(V(s*.2,-.15,0))); ssb.rotation.z=s*(PI/2-.85); A.add('ss',ssb); A.proxy('ss',[mid.x+s*.2,mid.y-.15,0],.2); };
  arm(-1); arm(1);
  [-.35,-.65].forEach(y=>{ const b=rot(new T.Mesh(cyl(.05,.05,.3,8),sm),0,0,PI/2); at(b,0,y,0); A.add('ss',b); });
  A.proxy('ss',[0,-.5,0],.25);
  const ag=new T.Mesh(new T.DodecahedronGeometry(.42,0),am); at(ag,2.25,2.65,0); A.add('ag',ag);
  A.anchor('heavy',[-.5,-1.6,0]); A.anchor('light',[-2.3,1.2,0]); A.anchor('ss',[0,-.5,.3]); A.anchor('site',[-2.0,2.4,0]); A.anchor('ag',[2.3,3.2,0]);
  A.note('Each antibody has four peptide chains — two heavy and two light — so it is written as H₂L₂. Types: IgA, IgM, IgE, IgG.');
 }};


/* ================= NEW (2026-12): plant anatomy, human body, mitosis, blastocyst, ecology ================= */
// annular sector prism (rings / wedges of a T.S.), lying flat (y up), centred on y=0
const annulus=(r1,r2,h,a0=0,a1=2*PI,seg=64)=>{ const s=new T.Shape(); const full=a1-a0>=2*PI-1e-6;
  if(full){ s.absarc(0,0,r2,0,2*PI,false); if(r1>0){ const hole=new T.Path(); hole.absarc(0,0,r1,0,2*PI,true); s.holes.push(hole); } }
  else { s.absarc(0,0,r2,a0,a1,false); if(r1>0) s.absarc(0,0,r1,a1,a0,true); else s.lineTo(0,0); s.closePath(); }
  const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:seg}); g.rotateX(PI/2); g.translate(0,h/2,0); return g; };
const inst=(geo,mat,pos,eachFn)=>{ const m=new T.InstancedMesh(geo,mat,pos.length), o=new T.Object3D(); pos.forEach((p,i)=>{ o.position.copy(p); o.rotation.set(0,0,0); o.scale.set(1,1,1); if(eachFn) eachFn(o,i); o.updateMatrix(); m.setMatrixAt(i,o.matrix); }); m.instanceMatrix.needsUpdate=true; return m; };

/* ----- I PUC Ch 6: dicot leaf T.S. ----- */
MODELS['leaf-ts']={zoom:.95, t:'Dicot leaf T.S.', pack:'plant', emoji:'🍃', ch:'I PUC Ch 6 · Anatomy of Flowering Plants', view:[.35,.5,1],
 build(A){ seed=101; const W=6.2, D=2.4;
  const inBundle=(x,y)=>Math.hypot(x,(y-.05)*1.15)<.78;
  A.part('cut','Cuticle','A waxy, waterproof layer on the outer surface of the epidermis. It cuts down water loss.','Which waxy layer on the leaf surface reduces water loss?');
  A.add('cut',at(new T.Mesh(new T.BoxGeometry(W,.06,D),A.mat('cut','#eaf7c8',{opacity:.75})),0,1.63,0)); A.anchor('cut',[-2.4,1.66,.6]);
  A.part('uep','Upper epidermis','The single outer layer of cells on the upper (adaxial) surface. It usually has fewer stomata than the lower epidermis, or none.','Which surface layer of a dorsiventral leaf has fewer stomata, or may even lack them?');
  { const p=[]; for(let x=-W/2+.28;x<W/2;x+=.56) for(let z=-D/2+.3;z<D/2;z+=.6) p.push(V(x,1.42,z)); A.add('uep',inst(new T.BoxGeometry(.52,.34,.56),A.mat('uep','#bfe6a8'),p)); }
  A.anchor('uep',[2.2,1.42,.9]);
  A.part('pal','Palisade parenchyma','Elongated cells placed just below the upper epidermis, arranged vertically and parallel to each other. They are packed with chloroplasts.','Which mesophyll cells are elongated and arranged vertically, parallel to each other?');
  { const p=[]; for(let x=-W/2+.16;x<W/2;x+=.3) for(let z=-D/2+.16;z<D/2;z+=.32){ if(Math.abs(x)>.85) p.push(V(x,.78,z)); } A.add('pal',inst(capsule(.12,.62,10),A.mat('pal','#3fae6a'),p)); }
  A.anchor('pal',[-2.2,.8,.9]);
  A.part('spo','Spongy parenchyma','Oval or round, loosely arranged cells below the palisade, reaching down to the lower epidermis. Between them are many large spaces and air cavities.','Which mesophyll cells are loosely arranged with large air spaces between them?');
  { const p=scatterIn(150,q=>{ const v=V(q.x*W/2*.97,-.38+q.y*.55,q.z*D/2*.93); return inBundle(v.x,v.y)?null:v; }); A.add('spo',inst(sph(.19,12,9),A.mat('spo','#8fd68a'),p,(o)=>{ o.scale.set(R(.8,1.25),R(.75,1.1),R(.8,1.2)); })); }
  A.anchor('spo',[-1.6,-.45,1.0]);
  A.part('lep','Lower epidermis','The single layer of cells on the lower (abaxial) surface. It generally bears more stomata than the upper epidermis.','Which epidermis of a dorsiventral leaf generally bears more stomata?');
  const stom=[[-2.1,.3],[-.9,-.6],[1.3,.4],[2.4,-.5]];
  { const p=[]; for(let x=-W/2+.28;x<W/2;x+=.56) for(let z=-D/2+.3;z<D/2;z+=.6){ if(stom.some(([sx,sz])=>Math.abs(sx-x)<.4&&Math.abs(sz-z)<.4)) continue; p.push(V(x,-1.2,z)); } A.add('lep',inst(new T.BoxGeometry(.52,.3,.56),A.mat('lep','#bfe6a8'),p)); }
  A.add('lep',at(new T.Mesh(new T.BoxGeometry(W,.05,D),A.mat('cut2','#eaf7c8',{opacity:.6})),0,-1.38,0)); A.anchor('lep',[2.0,-1.25,.95]);
  A.part('sto','Stoma (guard cells)','Each stoma is a pore enclosed by two bean-shaped guard cells. Their inner walls (towards the pore) are thick and the outer walls thin; guard cells have chloroplasts and regulate the opening and closing of the stoma.','Which pair of bean-shaped cells encloses the stomatal pore?');
  const gm=A.mat('sto','#2f9e57'); stom.forEach(([x,z])=>{ [-1,1].forEach(s=>{ const g=new T.Mesh(new T.TorusGeometry(.17,.085,10,20,PI),gm); g.scale.set(1,1.5,1); g.rotation.set(-PI/2,0,s>0?0:PI); at(g,x,-1.2,z); A.add('sto',g); }); A.proxy('sto',[x,-1.2,z],.28); });
  A.anchor('sto',[stom[2][0],-1.3,stom[2][1]]);
  A.part('bs','Bundle sheath','A layer of thick-walled cells that surrounds each vascular bundle of the leaf.','Which layer of thick-walled cells surrounds the vascular bundle in a leaf?');
  const bsm=A.mat('bs','#e4f0b8',{opacity:.55}); { const m=new T.Mesh(new T.CylinderGeometry(.72,.72,D,32,1,true),bsm); m.rotation.x=PI/2; m.scale.set(1,1,.88); at(m,0,.05,0); A.add('bs',m); }
  { const p=[]; for(let i=0;i<14;i++){ const a=i/14*2*PI; p.push(V(Math.cos(a)*.72,.05+Math.sin(a)*.63,D/2-.02)); } A.add('bs',inst(sph(.09,10,8),A.mat('bs2','#d6e79a'),p)); }
  A.anchor('bs',[.72,.05,D/2]);
  A.part('xy','Xylem','Carries water and minerals. In the leaf vascular bundle the xylem lies towards the upper (adaxial) side.','In a leaf vascular bundle, which tissue lies towards the upper side and carries water?');
  const xm=A.mat('xy','#d0464f'); [[-.25,.35],[0,.42],[.25,.35],[-.12,.18],[.13,.18]].forEach(([x,y],k)=>{ const m=new T.Mesh(cyl(k<3?.11:.08,k<3?.11:.08,D*.98,14),xm); m.rotation.x=PI/2; at(m,x,y,0); A.add('xy',m); });
  A.anchor('xy',[0,.42,D/2]);
  A.part('ph','Phloem','Carries food made in the leaf. It lies towards the lower (abaxial) side of the leaf vascular bundle.','Which tissue of the leaf vascular bundle carries food and lies towards the lower side?');
  const pm=A.mat('ph','#58b368'); [[-.22,-.18],[0,-.26],[.22,-.18],[-.08,-.38],[.12,-.38]].forEach(([x,y])=>{ const m=new T.Mesh(cyl(.06,.06,D*.98,10),pm); m.rotation.x=PI/2; at(m,x,y,0); A.add('ph',m); });
  A.anchor('ph',[0,-.28,D/2]);
  A.note('The leaf is dorsiventral: palisade on the upper side, spongy parenchyma below, and more stomata on the lower epidermis.');
 }};

/* ----- I PUC Ch 6: dicot stem T.S. ----- */
MODELS['stem-ts']={zoom:.7, t:'Dicot stem T.S.', pack:'plant', emoji:'🌱', ch:'I PUC Ch 6 · Anatomy of Flowering Plants', view:[.25,1,.7],
 build(A){ seed=113; const H=.9, NB=8;
  A.part('epi','Epidermis','The outermost protective layer of the stem, covered with a thin cuticle. It may bear trichomes and a few stomata.','Which outermost protective layer of the stem is covered with cuticle?');
  A.add('epi',new T.Mesh(annulus(2.88,3.02,H),A.mat('epi','#3f8f5a')));
  const tm=A.mat('epi2','#6fbf80'); for(let i=0;i<10;i++){ const a=i/10*2*PI+.2; const c=new T.Mesh(new T.ConeGeometry(.05,.32,8),tm); c.position.set(Math.cos(a)*3.12,R(-.2,.3),Math.sin(a)*3.12); c.rotation.set(0,0,0); c.lookAt(Math.cos(a)*9,c.position.y,Math.sin(a)*9); c.rotateX(PI/2); A.add('epi',c); }
  A.anchor('epi',[-2.95,H/2,.6]);
  A.part('hyp','Hypodermis','A few layers of collenchyma cells just below the epidermis. They give mechanical strength to the young stem.','Which collenchymatous layers below the epidermis give strength to a young stem?');
  A.add('hyp',new T.Mesh(annulus(2.62,2.88,H),A.mat('hyp','#86cf95'))); A.anchor('hyp',[2.75,H/2,.4]);
  A.part('cor','Cortex','Rounded, thin-walled parenchyma cells with clear intercellular spaces, between the hypodermis and the endodermis.','Which region of thin-walled parenchyma lies between hypodermis and endodermis?');
  A.add('cor',new T.Mesh(annulus(2.16,2.62,H),A.mat('cor','#cdeabf'))); A.anchor('cor',[-1.7,H/2,-1.7]);
  A.part('end','Endodermis','The innermost layer of the cortex. Its cells are rich in starch grains, so it is also called the starch sheath.','Which layer is also called the starch sheath?');
  A.add('end',new T.Mesh(annulus(2.05,2.16,H),A.mat('end','#c79a54'))); A.anchor('end',[1.5,H/2,-1.5]);
  A.part('mr','Medullary rays','A few layers of radially placed parenchyma cells between the vascular bundles.','What are the radially placed parenchyma cells between vascular bundles called?');
  A.add('mr',new T.Mesh(annulus(1.24,2.05,H*.98),A.mat('mr','#eef3dc')));
  A.part('peri','Pericycle','Present on the inner side of the endodermis, above the phloem, as semi-lunar patches of sclerenchyma.','Which tissue forms semi-lunar patches of sclerenchyma above the phloem?');
  A.part('phl','Phloem','The outer part of each vascular bundle; it carries food.','Which outer part of the vascular bundle carries food?');
  A.part('cam','Cambium','A strip of meristematic tissue between phloem and xylem. Because cambium is present, the bundles are called open.','Because of which tissue between xylem and phloem are dicot stem bundles called open?');
  A.part('xyl','Xylem','The inner part of each vascular bundle; it carries water. Protoxylem points towards the pith (endarch).','Which inner part of the vascular bundle carries water?');
  const pe=A.mat('peri','#f2e2a0'), ph=A.mat('phl','#58b368'), ca=A.mat('cam','#f7f2c4'), xy=A.mat('xyl','#d0464f'), hw=PI/NB*.62;
  for(let i=0;i<NB;i++){ const a=i/NB*2*PI, a0=a-hw, a1=a+hw;
    A.add('peri',at(new T.Mesh(annulus(1.97,2.05,H*1.04,a0+.05,a1-.05,24),pe),0,.01,0));
    A.add('phl',at(new T.Mesh(annulus(1.74,1.97,H*1.06,a0+.02,a1-.02,24),ph),0,.02,0));
    A.add('cam',at(new T.Mesh(annulus(1.68,1.74,H*1.08,a0,a1,24),ca),0,.03,0));
    A.add('xyl',at(new T.Mesh(annulus(1.3,1.68,H*1.06,a0+.06,a1-.06,24),xy),0,.02,0)); }
  const mid=PI/NB; A.anchor('mr',[Math.cos(mid)*1.6,H/2,Math.sin(mid)*1.6]);
  A.anchor('peri',[2.01,H*.52,0]); A.anchor('phl',[Math.cos(2*PI/NB*2)*1.86,H*.53,Math.sin(2*PI/NB*2)*1.86]);
  A.anchor('cam',[Math.cos(2*PI/NB*5)*1.71,H*.54,Math.sin(2*PI/NB*5)*1.71]); A.anchor('xyl',[Math.cos(2*PI/NB*6)*1.45,H*.53,Math.sin(2*PI/NB*6)*1.45]);
  A.part('pith','Pith','Rounded parenchyma cells with large intercellular spaces filling the centre of the stem.','Which central region of the stem is made of rounded parenchyma cells?');
  A.add('pith',new T.Mesh(annulus(0,1.24,H*.98),A.mat('pith','#f6f1dc'))); A.anchor('pith',[0,H/2,0]);
  A.note('Vascular bundles are arranged in a ring; each is conjoint, open and has endarch protoxylem: the tell-tale signs of a dicot stem.');
 }};

/* ----- I PUC Ch 14: lungs ----- */
MODELS['lungs']={zoom:.74, t:'Respiratory system: lungs & airways', pack:'systems', emoji:'🫁', ch:'I PUC Ch 14 · Breathing and Exchange of Gases', spin:false,
 build(A){ seed=141;
  A.part('lar','Larynx','A cartilaginous box (the sound box) that helps in sound production. It leads into the trachea.','Which cartilaginous box is called the sound box?');
  A.add('lar',at(new T.Mesh(cyl(.38,.32,.7,16),A.mat('lar','#d9c7a1')),0,4.25,0));
  A.part('epg','Epiglottis','A thin, elastic cartilaginous flap that closes the glottis during swallowing, so food does not enter the larynx.','Which flap prevents food from entering the larynx?');
  A.add('epg',rot(at(new T.Mesh(ell(.28,.07,.3),A.mat('epg','#f0b27a')),0,4.72,-.22),-.6,0,0));
  A.part('tra','Trachea','A straight tube reaching the middle of the thoracic cavity, supported by incomplete (C-shaped) cartilaginous rings. At the level of the 5th thoracic vertebra it divides into the right and left primary bronchi.','Which tube is supported by incomplete cartilaginous rings and divides at the 5th thoracic vertebra?');
  A.add('tra',at(new T.Mesh(cyl(.25,.25,2.4,18,true),A.mat('tra','#c9b8a0',{opacity:.85})),0,2.7,0));
  const rm=A.mat('tra2','#efe8d6'); for(let y=3.7;y>1.6;y-=.24){ const r=new T.Mesh(new T.TorusGeometry(.27,.05,6,24,PI*1.55),rm); r.rotation.set(PI/2,0,PI*.72); at(r,0,y,0); A.add('tra',r); }
  A.anchor('tra',[0,2.7,.27]);
  A.part('bro','Primary bronchi','The right and left primary bronchi formed from the trachea; they branch into secondary and tertiary bronchi inside the lungs.','What does the trachea divide into?');
  const bm=A.mat('bro','#c9b8a0'); A.add('bro',new T.Mesh(tube([V(0,1.55,0),V(-.55,1.2,0),V(-1.25,.7,0)],.18,24),bm)); A.add('bro',new T.Mesh(tube([V(0,1.55,0),V(.55,1.2,0),V(1.25,.75,0)],.17,24),bm));
  A.anchor('bro',[-.7,1.15,.1]);
  A.part('brl','Bronchioles','Repeated division of the tertiary bronchi gives very thin terminal bronchioles; each terminal bronchiole gives rise to many alveoli.','Which fine branches of the bronchi end in the alveoli?');
  A.part('alv','Alveoli','Very thin, irregular-walled, bag-like air sacs richly supplied with blood vessels. They are the primary sites of gas exchange.','What are the primary sites of exchange of gases in the lungs?');
  const lm=A.mat('brl','#d8a48a'), am=A.mat('alv','#f08aa0'), tips=[];
  const branch=(p,d,len,r,lv)=>{ const q=p.clone().add(d.clone().multiplyScalar(len)); A.add('brl',new T.Mesh(tube([p,p.clone().lerp(q,.5).add(V(R(-.05,.05),R(-.05,.05),R(-.05,.05))),q],r,10,false,6),lm));
    if(lv>=3){ tips.push(q); return; } for(const s of [-1,1]){ const nd=d.clone().applyAxisAngle(V(R(-.3,.3),R(-.2,.2),1).normalize(),s*R(.45,.7)).normalize(); branch(q,nd,len*.72,r*.7,lv+1); } };
  branch(V(-1.25,.7,0),V(-.35,-1,0).normalize(),1.1,.11,0); branch(V(1.25,.75,0),V(.35,-1,0).normalize(),1.05,.1,0);
  tips.forEach(p=>A.add('alv',at(new T.Mesh(sph(.1,10,8),am),p.x,p.y,p.z)));
  A.anchor('brl',[tips[5].x,tips[5].y+.4,tips[5].z]);
  const C=V(4.2,-2.6,.4); fib(18,.42).forEach(q=>A.add('alv',at(new T.Mesh(sph(.2,14,10),am),C.x+q.x,C.y+q.y,C.z+q.z)));
  const cm=A.mat('alv2','#d63a4a'); for(let k=0;k<5;k++){ const pts=[]; for(let i=0;i<=12;i++){ const a=i/12*2*PI; pts.push(V(C.x+Math.cos(a+k)*.62,C.y+Math.sin(a*1.3+k)*.5,C.z+Math.sin(a+k)*.62)); } A.add('alv',new T.Mesh(tube(pts,.025,60,true,5),cm)); }
  A.add('alv',new T.Mesh(tube([tips[tips.length-1],V(3.0,-2.3,.4),V(C.x-.5,C.y,C.z)],.03,20,false,5),A.mat('alv3','#f3d27a',{opacity:.7})));
  A.anchor('alv',[C.x,C.y+.5,C.z]); A.tag('magnified',[C.x,C.y-.85,C.z]);
  A.part('lun','Lungs','A pair of spongy lungs in the thoracic chamber, which is an air-tight chamber. They hold the branching bronchial tree and the alveoli.','Which two spongy organs in the thoracic chamber hold the alveoli?');
  const lu=A.mat('lun','#f6a5b4',{opacity:.28}), breathe=[]; const L1=at(new T.Mesh(ell(1.6,2.35,1.15),lu),-1.75,-.45,0), L2=at(new T.Mesh(ell(1.45,2.25,1.1),lu),1.8,-.5,0); A.add('lun',L1); A.add('lun',L2); breathe.push(L1,L2);
  A.anchor('lun',[-2.9,.6,.3]);
  A.part('ple','Pleura','A double-layered membrane around each lung with pleural fluid between the layers. The fluid reduces friction on the lung surface.','Which double-layered membrane around the lungs contains a fluid that reduces friction?',{shell:true});
  const pl=A.mat('ple','#ffd5de',{opacity:.12}); const P1=at(new T.Mesh(ell(1.72,2.48,1.27),pl),-1.75,-.45,0), P2=at(new T.Mesh(ell(1.57,2.38,1.22),pl),1.8,-.5,0); A.add('ple',P1); A.add('ple',P2); breathe.push(P1,P2);
  A.anchor('ple',[3.3,.5,0]);
  A.part('dia','Diaphragm','A dome-shaped muscle that forms the floor of the thoracic chamber. When it contracts, the volume of the thoracic chamber increases and air is breathed in (inspiration).','Which dome-shaped muscle contracts during inspiration?');
  const dm=new T.Mesh(new T.SphereGeometry(3.8,40,12,0,2*PI,0,.62),A.mat('dia','#c0504d',{opacity:.85})); dm.scale.set(1,.55,.6); at(dm,0,-5.15,0); A.add('dia',dm); A.anchor('dia',[0,-3.05,0]);
  A.anim(t=>{ const s=Math.sin(t*1.2); breathe.forEach(o=>o.scale.set(1+.035*s,1+.05*s,1+.035*s)); dm.position.y=-5.15-.22*s; });
  A.note('Watch it breathe: the diaphragm moves down and the lungs fill (inspiration), then the diaphragm relaxes and air goes out (expiration). The alveolus cluster on the right is magnified.');
 }};

/* ----- I PUC Ch 15: human heart ----- */
MODELS['heart']={zoom:.72, t:'Human heart', pack:'body', emoji:'🫀', ch:'I PUC Ch 15 · Body Fluids and Circulation', slice:{n:[0,0,-1],on:false},
 build(A){ seed=151;
  const ch=(k,name,info,q,col,r,p,rz)=>{ A.part(k,name,info,q); const m=new T.Mesh(ell(...r),A.mat(k,col,{opacity:.88})); at(m,...p); if(rz) m.rotation.z=rz; A.add(k,m); return m; };
  const ra=ch('ra','Right atrium','Upper right chamber. It receives deoxygenated blood from the body through the superior and inferior vena cava.','Which chamber receives deoxygenated blood from the vena cava?','#6a7fe0',[.95,.85,.85],[-1.35,.95,.15]);
  const la=ch('la','Left atrium','Upper left chamber. It receives oxygenated blood from the lungs through the pulmonary veins.','Which chamber receives oxygenated blood from the pulmonary veins?','#e0606a',[.95,.75,.8],[.95,1.05,-.45]);
  const rv=ch('rv','Right ventricle','Lower right chamber. It pumps deoxygenated blood into the pulmonary artery, which takes it to the lungs.','Which chamber pumps blood into the pulmonary artery?','#5468cf',[1.15,1.35,1.0],[-.75,-.55,.35],-.15);
  const lv=ch('lv','Left ventricle','Lower left chamber. It pumps oxygenated blood into the aorta for the whole body. Ventricle walls are much thicker than atrial walls.','Which chamber pumps oxygenated blood into the aorta?','#cf4a55',[1.2,1.6,1.05],[.7,-.85,0],.35);
  A.part('sep','Septa','The inter-atrial septum separates the two atria, the inter-ventricular septum separates the two ventricles, and the atrio-ventricular septum separates each atrium from the ventricle below it.','Which thick muscular wall separates the right and left ventricles?');
  const sm=A.mat('sep','#f2c9a0'); A.add('sep',rot(at(new T.Mesh(ell(.08,1.25,.85),sm),-.05,-.75,.15),0,0,.2)); A.add('sep',at(new T.Mesh(ell(.07,.7,.6),sm),-.25,1.0,-.15));
  A.part('tri','Tricuspid valve','A valve of three muscular flaps (cusps) between the right atrium and right ventricle. It stops blood flowing back into the atrium.','Which valve guards the opening between the right atrium and right ventricle?');
  A.part('bic','Bicuspid (mitral) valve','A valve with two flaps between the left atrium and left ventricle.','Which valve lies between the left atrium and left ventricle?');
  const valve=(k,col,p,n)=>{ const vm=A.mat(k,col); const ring=new T.Mesh(new T.TorusGeometry(.36,.05,8,32),vm); ring.rotation.x=PI/2; at(ring,...p); A.add(k,ring);
    for(let i=0;i<n;i++){ const a=i/n*2*PI; const f=new T.Mesh(ell(.2,.05,.13),vm); f.position.set(p[0]+Math.cos(a)*.17,p[1]-.08,p[2]+Math.sin(a)*.17); f.rotation.y=-a; f.rotation.z=.5; A.add(k,f); } A.proxy(k,p,.4); };
  valve('tri','#fff1b8',[-1.05,.15,.3],3); valve('bic','#ffe08a',[.85,.25,-.25],2);
  A.part('slv','Semilunar valves','Valves at the openings of the right ventricle into the pulmonary artery and of the left ventricle into the aorta. They stop blood flowing back into the ventricles.','Which valves stop backflow from the aorta and pulmonary artery into the ventricles?');
  const svm=A.mat('slv','#fff8d6'); [[.25,.75,.2],[-.4,.55,.8]].forEach(p=>{ const r=new T.Mesh(new T.TorusGeometry(.27,.045,8,28),svm); r.rotation.x=PI/2; at(r,...p); A.add('slv',r); for(let i=0;i<3;i++){ const a=i/3*2*PI; A.add('slv',at(new T.Mesh(sph(.08,8,6),svm),p[0]+Math.cos(a)*.13,p[1],p[2]+Math.sin(a)*.13)); } A.proxy('slv',p,.3); });
  A.part('aor','Aorta','The largest artery. It carries oxygenated blood from the left ventricle to all parts of the body (systemic circulation).','Which artery carries oxygenated blood from the left ventricle to the body?');
  const am=A.mat('aor','#d8434f'); A.add('aor',new T.Mesh(tube([V(.25,.75,.2),V(.2,1.8,.3),V(.35,2.75,.1),V(1.05,3.05,-.4),V(1.5,2.5,-.9),V(1.5,1.3,-1.25),V(1.4,-.6,-1.3)],.3,80,false,16),am));
  [[.45,2.95,.05],[.75,3.05,-.15],[1.05,3.02,-.4]].forEach(([x,y,z])=>A.add('aor',new T.Mesh(tube([V(x,y,z),V(x-.05,y+.5,z),V(x-.1,y+.9,z)],.1,10),am)));
  A.anchor('aor',[.4,2.9,.1]);
  A.part('pa','Pulmonary artery','Carries deoxygenated blood from the right ventricle to the lungs (pulmonary circulation). Unlike other arteries, it carries deoxygenated blood.','Which artery carries deoxygenated blood to the lungs?');
  const pm=A.mat('pa','#4f6ad8'); A.add('pa',new T.Mesh(tube([V(-.4,.55,.8),V(-.3,1.3,.85),V(-.15,1.85,.7)],.27,30,false,14),pm));
  A.add('pa',new T.Mesh(tube([V(-.15,1.85,.7),V(.6,2.1,.45),V(1.3,2.05,.0),V(2.0,1.95,-.3)],.19,30,false,12),pm)); A.add('pa',new T.Mesh(tube([V(-.15,1.85,.7),V(-.9,2.15,.4),V(-1.6,2.1,0),V(-2.25,1.95,-.3)],.19,30,false,12),pm));
  A.anchor('pa',[-.25,1.5,.95]);
  A.part('vc','Vena cava','The superior and inferior vena cava bring deoxygenated blood from the body into the right atrium.','Which large veins bring deoxygenated blood into the right atrium?');
  const vm=A.mat('vc','#3f55b8'); A.add('vc',new T.Mesh(tube([V(-1.6,1.55,.05),V(-1.62,2.3,.05),V(-1.6,3.1,.05)],.26,20,false,14),vm)); A.add('vc',new T.Mesh(tube([V(-1.5,.3,-.25),V(-1.55,-.6,-.4),V(-1.55,-1.7,-.5)],.27,20,false,14),vm));
  A.anchor('vc',[-1.62,2.6,.2]);
  A.part('pv','Pulmonary veins','Bring oxygenated blood from the lungs into the left atrium. Unlike other veins, they carry oxygenated blood.','Which veins carry oxygenated blood into the left atrium?');
  const pvm=A.mat('pv','#e2737b'); [[[.45,1.25,-.95],[-.4,1.45,-1.6],[-1.15,1.55,-1.8]],[[.45,.85,-.95],[-.4,.8,-1.6],[-1.15,.7,-1.8]],[[1.45,1.25,-.8],[2.1,1.45,-1.2]],[[1.45,.85,-.8],[2.1,.7,-1.2]]].forEach(ps=>A.add('pv',new T.Mesh(tube(ps.map(p=>V(...p)),.12,20,false,10),pvm)));
  A.anchor('pv',[2.1,1.1,-1.2]);
  A.part('san','SA node','The sino-atrial node in the upper right corner of the right atrium. It generates the most action potentials (70–75 per minute) and starts each heartbeat, so it is the pacemaker.','Which node is called the pacemaker of the heart?');
  A.add('san',at(new T.Mesh(sph(.14,14,10),A.mat('san','#ffd23f')),-1.72,1.5,.55)); A.proxy('san',[-1.72,1.5,.55],.3);
  A.part('avn','AV node','The atrio-ventricular node in the lower left corner of the right atrium, close to the atrio-ventricular septum. It passes the impulse on to the bundle of His.','Which node lies in the lower left corner of the right atrium near the AV septum?');
  A.add('avn',at(new T.Mesh(sph(.13,14,10),A.mat('avn','#ffb020')),-.55,.4,.55)); A.proxy('avn',[-.55,.4,.55],.3);
  A.part('his','Bundle of His & Purkinje fibres','The AV bundle (bundle of His) runs through the AV septum to the top of the inter-ventricular septum, divides into right and left bundles, and gives rise to Purkinje fibres throughout the ventricle walls.','Which fibres spread the impulse throughout the ventricular muscle?');
  const hm=A.mat('his','#ffe66b'); A.add('his',new T.Mesh(tube([V(-.55,.4,.55),V(-.2,-.1,.6),V(-.1,-.8,.6)],.05,20),hm));
  [[-1,[-.6,-1.4,.75],[-1.2,-1.5,.6]],[1,[.4,-1.6,.6],[1.1,-1.9,.4]]].forEach(([s,a,b])=>A.add('his',new T.Mesh(tube([V(-.1,-.8,.6),V(...a),V(...b)],.04,20),hm)));
  A.anchor('his',[-.15,-.6,.65]);
  A.anim(t=>{ const b=Math.max(0,Math.sin(t*7.5)), c=Math.max(0,Math.sin(t*7.5+1.4)); [ra,la].forEach(m=>m.scale.setScalar(1-.035*c)); [rv,lv].forEach(m=>m.scale.setScalar(1-.04*b)); });
  A.note('Blue = deoxygenated blood (right side), red = oxygenated blood (left side). Tap Slice open to see the chambers, septum and valves inside.');
 }};

/* ----- I PUC Ch 16: nephron ----- */
MODELS['nephron']={zoom:.74, t:'Nephron', pack:'body', emoji:'🫘', ch:'I PUC Ch 16 · Excretory Products and their Elimination',
 build(A){ seed=161;
  A.part('bc','Bowman\'s capsule','A double-walled cup that encloses the glomerulus. The glomerulus and Bowman\'s capsule together form the Malpighian body (renal corpuscle).','Which double-walled cup encloses the glomerulus?',{shell:true});
  A.add('bc',at(new T.Mesh(new T.SphereGeometry(.95,32,24,0,2*PI,.7,PI-.7),A.mat('bc','#9fd7ff',{opacity:.38})),-2.2,2.7,0)); A.anchor('bc',[-3.1,2.5,.2]);
  A.part('glo','Glomerulus','A tuft of capillaries formed by the afferent arteriole. Blood is filtered here into Bowman\'s capsule (ultrafiltration); about 180 litres of filtrate are formed a day.','Which tuft of capillaries filters the blood in a nephron?');
  const gm=A.mat('glo','#d8434f'); { const pts=[V(-2.35,3.45,0)]; let p=V(-2.2,2.75,0); for(let i=0;i<26;i++){ p=p.clone().add(V(R(-.3,.3),R(-.3,.3),R(-.3,.3))); const d=p.clone().sub(V(-2.2,2.75,0)); if(d.length()>.55) p=V(-2.2,2.75,0).add(d.setLength(.5)); pts.push(p); } pts.push(V(-2.05,3.45,0)); A.add('glo',new T.Mesh(tube(pts,.075,200,false,6),gm)); }
  A.anchor('glo',[-2.2,2.75,.3]);
  A.part('aff','Afferent arteriole','A fine branch of the renal artery that brings blood into the glomerulus.','Which arteriole brings blood into the glomerulus?');
  A.add('aff',new T.Mesh(tube([V(-3.7,4.4,.3),V(-3.0,4.0,.15),V(-2.35,3.45,0)],.13,30),A.mat('aff','#e04b57')));
  A.part('eff','Efferent arteriole','Carries blood away from the glomerulus. It then forms the peritubular capillaries around the tubule.','Which arteriole carries blood away from the glomerulus?');
  A.add('eff',new T.Mesh(tube([V(-2.05,3.45,0),V(-1.6,3.9,.2),V(-1.0,4.1,.3)],.09,30),A.mat('eff','#b8323d')));
  A.part('pct','Proximal convoluted tubule (PCT)','A highly coiled tubule lined by cuboidal brush-border epithelium. Nearly all essential nutrients and 70–80% of electrolytes and water are reabsorbed here.','In which part of the nephron are 70–80% of electrolytes and water reabsorbed?');
  A.add('pct',new T.Mesh(tube([V(-2.2,1.75,0),V(-1.7,1.35,.5),V(-1.05,1.8,.25),V(-.6,1.35,-.4),V(-1.1,.95,-.25),V(-.55,.6,.3),V(-.2,.25,0)],.16,90,false,10),A.mat('pct','#e0a93a')));
  A.anchor('pct',[-1.3,1.45,.5]);
  A.part('dl','Descending limb of Henle\'s loop','Permeable to water but almost impermeable to electrolytes, so the filtrate becomes more concentrated as it goes down.','Which limb of Henle\'s loop is permeable to water but almost impermeable to electrolytes?');
  A.add('dl',new T.Mesh(tube([V(-.2,.25,0),V(-.22,-2,0),V(-.2,-4.2,0),V(.15,-4.62,0)],.13,60,false,10),A.mat('dl','#4a8fe0')));
  A.anchor('dl',[-.22,-1.8,.15]);
  A.part('al','Ascending limb of Henle\'s loop','Impermeable to water but allows electrolytes to be transported out, so the filtrate gets diluted as it goes up.','Which limb of Henle\'s loop is impermeable to water?');
  A.add('al',new T.Mesh(tube([V(.15,-4.62,0),V(.5,-4.2,0),V(.52,-2,0),V(.5,.5,0)],.15,60,false,10),A.mat('al','#2ec4a6')));
  A.anchor('al',[.52,-2.6,.15]);
  A.part('dct','Distal convoluted tubule (DCT)','Conditional reabsorption of Na⁺ and water takes place here; it also reabsorbs HCO₃⁻ and secretes H⁺, K⁺ and NH₃ to keep the pH and Na–K balance of blood.','In which part of the nephron does conditional reabsorption of Na⁺ and water take place?');
  A.add('dct',new T.Mesh(tube([V(.5,.5,0),V(1.0,1.2,.3),V(.55,1.9,-.3),V(1.15,2.45,.2),V(1.8,2.0,0),V(2.35,2.55,0)],.15,80,false,10),A.mat('dct','#9b6ad8')));
  A.anchor('dct',[1.1,2.4,.3]);
  A.part('cd','Collecting duct','A long straight tube into which the DCTs of many nephrons open. Large amounts of water are reabsorbed here to make the urine concentrated.','Into which straight tube do the DCTs of many nephrons open?');
  const cm=A.mat('cd','#f2c94c'); A.add('cd',at(new T.Mesh(cyl(.22,.26,8.8,16),cm),2.45,-.6,0)); [[1.4],[-1.2]].forEach(([y])=>A.add('cd',new T.Mesh(tube([V(3.4,y+.6,0),V(2.9,y+.2,0),V(2.5,y,0)],.12,16),cm)));
  A.anchor('cd',[2.45,-3.2,.25]);
  A.part('vr','Vasa recta','A U-shaped capillary that runs parallel to Henle\'s loop. It helps keep the medulla concentrated (counter-current mechanism).','Which U-shaped capillary runs parallel to Henle\'s loop?');
  A.add('vr',new T.Mesh(tube([V(-.5,.6,.38),V(-.5,-2,.38),V(-.48,-4.35,.38),V(.15,-4.95,.38),V(.8,-4.35,.38),V(.82,-2,.38),V(.8,.6,.38)],.05,90,false,6),A.mat('vr','#e05d5d')));
  A.anchor('vr',[.82,-3.6,.4]);
  A.part('ptc','Peritubular capillaries','A fine capillary network formed by the efferent arteriole around the renal tubule.','What network does the efferent arteriole form around the tubule?');
  A.add('ptc',new T.Mesh(tube([V(-1.0,4.1,.3),V(-.6,3.4,.6),V(-1.6,2.1,.75),V(-.5,1.2,.75),V(.9,1.6,.65),V(1.5,2.9,.5),V(.4,3.3,.4)],.045,120,false,6),A.mat('ptc','#ff7b7b')));
  A.anchor('ptc',[.9,1.6,.7]);
  A.tag('CORTEX',[3.7,2.4,0]); A.tag('MEDULLA',[3.7,-3.0,0]);
  A.note('Glomerular filtration rate is about 125 ml per minute (180 litres a day); nearly 99% of the filtrate is reabsorbed by the tubules.');
 }};

/* ----- I PUC Ch 17: sarcomere ----- */
MODELS['sarcomere']={zoom:.92, t:'Sarcomere (muscle contraction)', pack:'body', emoji:'💪', ch:'I PUC Ch 17 · Locomotion and Movement', view:[.35,.4,1],
 build(A){ seed=171; const ZX=4, MX=2.2, AX=3.0, mov=[];
  A.part('zl','Z line','An elastic fibre that bisects each I band. Thin (actin) filaments are firmly attached to it. One sarcomere runs from one Z line to the next.','To which line are the thin filaments firmly attached?');
  const zm=A.mat('zl','#2EE6C5',{opacity:.85}); const zL=at(new T.Mesh(new T.BoxGeometry(.08,3.0,3.0),zm),-ZX,0,0), zR=at(new T.Mesh(new T.BoxGeometry(.08,3.0,3.0),zm),ZX,0,0); A.add('zl',zL); A.add('zl',zR);
  A.anchor('zl',[-ZX,1.55,0]);
  A.part('ml','M line','A thin fibrous membrane in the middle of the A band that holds the thick filaments together.','Which line holds the thick filaments together in the middle of the A band?');
  A.add('ml',new T.Mesh(new T.BoxGeometry(.06,2.6,2.6),A.mat('ml','#f2c94c',{opacity:.7}))); A.anchor('ml',[0,1.35,0]);
  A.part('thick','Thick filaments (myosin)','Made of myosin. Each myosin molecule (meromyosin) has a globular head and a tail. They lie in the A band.','Which protein forms the thick filaments?');
  A.part('head','Myosin heads (cross bridges)','The globular head of myosin is an active ATPase and has binding sites for ATP and actin. During contraction it binds actin, forming a cross bridge, and pulls the thin filament towards the centre.','Which part of myosin is an ATPase and forms cross bridges with actin?');
  const tk=A.mat('thick','#e05d5d'), hd=A.mat('head','#ff9a8b'), grid=[-.85,0,.85];
  grid.forEach(y=>grid.forEach(z=>{ const m=new T.Mesh(cyl(.13,.13,2*MX,14),tk); m.rotation.z=PI/2; at(m,0,y,z); A.add('thick',m);
    for(let x=-MX+.15;x<MX-.1;x+=.3){ if(Math.abs(x)<.45) continue; const a=(x*7.3+y*3+z*5)%(2*PI); const h=new T.Mesh(ell(.1,.05,.05,10,8),hd); h.position.set(x,y+Math.cos(a)*.2,z+Math.sin(a)*.2); h.rotation.z=x<0?.6:-.6; A.add('head',h); } }));
  A.anchor('thick',[1.2,-.85,.85]); A.anchor('head',[-1.4,.85,.85]);
  A.part('thin','Thin filaments (actin)','Made of two F-actin strands wound round each other, each a polymer of G-actin, with tropomyosin and troponin on them. They run from the Z line into the A band.','Which protein forms the thin filaments?');
  const th=A.mat('thin','#4a8fe0'), off=[-.42,.42]; const thinL=new T.Group(), thinR=new T.Group();
  [-1.28,-.42,.42,1.28].forEach(y=>[-1.28,-.42,.42,1.28].forEach(z=>{ if(Math.abs(y)>1.2&&Math.abs(z)>1.2) return; [[-1,thinL],[1,thinR]].forEach(([s,g])=>{ const m=new T.Mesh(cyl(.05,.05,AX,8),th); m.rotation.z=PI/2; at(m,s*(ZX-AX/2),y,z); g.add(m); }); }));
  A.add('thin',thinL); A.add('thin',thinR); A.anchor('thin',[-3.2,1.28,.42]);
  const band=(k,name,info,q,col)=>{ A.part(k,name,info,q,{shell:true}); return A.mat(k,col,{opacity:.1}); };
  const bA=band('ab','A band (dark band)','The dark, anisotropic band containing the thick myosin filaments. Its length stays the same during contraction.','Which band keeps the same length when a muscle contracts?','#ff6b6b');
  A.add('ab',new T.Mesh(new T.BoxGeometry(2*MX,3.15,3.15),bA)); A.anchor('ab',[-.9,-1.6,0]);
  const bI=band('ib','I band (light band)','The light, isotropic band containing only thin actin filaments. It is bisected by a Z line and gets shorter during contraction.','Which band gets shorter when the muscle contracts?','#7fb8ff');
  const iL=new T.Mesh(new T.BoxGeometry(1,3.15,3.15),bI), iR=new T.Mesh(new T.BoxGeometry(1,3.15,3.15),bI); A.add('ib',iL); A.add('ib',iR); A.anchor('ib',[3.1,-1.6,0]);
  const bH=band('hz','H zone','The central part of the thick filaments not overlapped by thin filaments. It gets shorter (and can disappear) during contraction.','Which central zone of the A band is not overlapped by thin filaments?','#ffe27a');
  const hz=new T.Mesh(new T.BoxGeometry(1,3.0,3.0),bH); A.add('hz',hz); A.anchor('hz',[0,-1.55,0]);
  const set=d=>{ const z=ZX-d; zL.position.x=-z; zR.position.x=z; thinL.position.x=d; thinR.position.x=-d; const iw=z-MX; iL.scale.x=iR.scale.x=Math.max(iw,.02); iL.position.x=-(MX+iw/2); iR.position.x=MX+iw/2; const hw=2*(ZX-AX-d); hz.scale.x=Math.max(hw,.02); };
  set(0); A.anim(t=>set(.75*(.5-.5*Math.cos(t*.9))));
  A.note('Watch it contract (sliding filament theory): thin filaments slide over the thick ones, Z lines move closer, the I band and H zone shorten, but the A band keeps its length.');
 }};

/* ----- I PUC Ch 18: neuron ----- */
MODELS['neuron']={zoom:.95, t:'Neuron (myelinated)', pack:'body', emoji:'🧠', ch:'I PUC Ch 18 · Neural Control and Coordination', slice:{n:[0,0,-1],on:false}, view:[.12,.25,1],
 build(A){ seed=181; const CB=V(-3.8,0,0);
  A.part('cb','Cell body (cyton)','Contains cytoplasm with the usual cell organelles and the nucleus.','Which part of the neuron contains the nucleus and cell organelles?');
  const cbm=new T.Mesh(sph(.95,32,24),A.mat('cb','#c9a3ff',{opacity:.7})); cbm.scale.set(1.1,.95,.9); at(cbm,CB.x,CB.y,CB.z); A.add('cb',cbm); A.anchor('cb',[CB.x-.2,.85,.3]);
  A.part('nu','Nucleus','The nucleus of the neuron, inside the cell body.','Where is the nucleus of a neuron?');
  A.add('nu',at(new T.Mesh(sph(.34),A.mat('nu','#6b3fb8')),CB.x-.1,.05,0));
  A.part('nis','Nissl\'s granules','Granular bodies in the cytoplasm of the cell body (and dendrites).','Which granular bodies are found in the cytoplasm of the cell body and dendrites?');
  const ng=A.mat('nis','#3d2470'); scatterIn(22,p=>{ const q=p.multiplyScalar(.8); return q.length()<.78&&q.length()>.45?q:null; }).forEach(p=>{ A.add('nis',at(new T.Mesh(sph(.06,8,6),ng),CB.x+p.x*1.1,CB.y+p.y*.95,CB.z+p.z*.9)); A.proxy('nis',[CB.x+p.x*1.1,CB.y+p.y*.95,CB.z+p.z*.9],.12); });
  A.part('den','Dendrites','Short fibres that branch repeatedly from the cell body. They carry impulses towards the cell body and also contain Nissl\'s granules.','Which branched fibres carry impulses towards the cell body?');
  const dm=A.mat('den','#b48cf2'); for(let i=0;i<7;i++){ const a=PI*.35+i/6*PI*1.3, e=R(-.5,.5); const d=V(Math.cos(a),Math.sin(a),e).normalize(); const p0=CB.clone().add(d.clone().multiplyScalar(.85)), p1=p0.clone().add(d.clone().multiplyScalar(1.0)).add(V(0,R(-.2,.2),R(-.2,.2)));
    A.add('den',new T.Mesh(tube([p0,p0.clone().lerp(p1,.5).add(V(R(-.1,.1),R(-.1,.1),0)),p1],.09,16,false,8),dm));
    for(const s of [-1,1]){ const d2=d.clone().applyAxisAngle(V(0,0,1),s*R(.35,.6)); const p2=p1.clone().add(d2.multiplyScalar(R(.6,.9))); A.add('den',new T.Mesh(tube([p1,p1.clone().lerp(p2,.5),p2],.05,10,false,6),dm)); } }
  A.anchor('den',[CB.x-1.2,1.6,0]);
  A.part('ax','Axon','A long fibre that carries nerve impulses away from the cell body to a synapse or a neuro-muscular junction. Its far end is branched.','Which long fibre carries impulses away from the cell body?');
  A.add('ax',new T.Mesh(tube([V(CB.x+.9,0,0),V(-1,0,0),V(2,0,0),V(4.3,0,0)],.09,60,false,10),A.mat('ax','#a77ae8')));
  A.anchor('ax',[-2.45,0,.15]);
  A.part('my','Myelin sheath (Schwann cells)','In myelinated fibres, Schwann cells wrap round the axon to form the myelin sheath. Myelinated fibres are found in spinal and cranial nerves.','Which cells form the myelin sheath around the axon?');
  A.part('nr','Nodes of Ranvier','The gaps between two adjacent myelin sheaths along the axon.','What are the gaps between adjacent myelin sheaths called?');
  const mym=A.mat('my','#f3e6a8',{opacity:.9}), nrm=A.mat('nr','#2EE6C5'); const segs=[[-2.2,-1.0],[-.8,.4],[.6,1.8],[2.0,3.2]];
  segs.forEach(([a,b],i)=>{ const m=new T.Mesh(capsule(.25,b-a-.5,20),mym); m.rotation.z=PI/2; at(m,(a+b)/2,0,0); A.add('my',m); if(i<segs.length-1){ const x=(b+segs[i+1][0])/2; A.add('nr',rot(at(new T.Mesh(new T.TorusGeometry(.13,.035,8,20),nrm),x,0,0),0,PI/2,0)); A.proxy('nr',[x,0,0],.22); } });
  A.anchor('my',[.0,.28,0]); A.anchor('nr',[(segs[1][1]+segs[2][0])/2,0,0]);
  A.part('at','Axon terminals','The branched far end of the axon.','What is the branched far end of the axon called?');
  A.part('sk','Synaptic knobs','Bulb-like ends of the axon branches. They have synaptic vesicles containing neurotransmitters.','Which bulb-like endings contain synaptic vesicles with neurotransmitters?');
  const atm=A.mat('at','#a77ae8'), skm=A.mat('sk','#ff8fb1'); [[.9,.55],[1.2,.15],[1.15,-.3],[.85,-.7]].forEach(([dx,dy])=>{ const e=V(4.3+dx,dy,R(-.3,.3)); A.add('at',new T.Mesh(tube([V(4.3,0,0),V(4.3+dx*.5,dy*.6,e.z*.5),e],.05,12,false,6),atm)); A.add('sk',at(new T.Mesh(sph(.17,14,10),skm),e.x+.08,e.y,e.z)); A.proxy('sk',[e.x+.08,e.y,e.z],.25); });
  A.anchor('at',[4.75,.25,0]); A.anchor('sk',[5.6,.15,0]);
  A.note('Impulse direction: dendrites → cell body → axon → synaptic knobs. In myelinated fibres the impulse jumps from node to node, so it travels faster.');
 }};

/* ----- I PUC Ch 10: mitotic metaphase ----- */
MODELS['metaphase']={zoom:.7, t:'Mitosis: metaphase', pack:'cell', emoji:'🧬', ch:'I PUC Ch 10 · Cell Cycle and Cell Division', slice:{n:[0,0,-1],on:true},
 build(A){ seed=101; const P=2.35;
  A.part('mem','Cell membrane','The boundary of the dividing animal cell. By metaphase the nuclear envelope has completely disintegrated.','By metaphase, which envelope has completely disintegrated?',{shell:true});
  A.add('mem',new T.Mesh(sph(3.05,48,32),A.mat('mem','#8fd3c3',{opacity:.16}))); A.anchor('mem',[2.3,2.0,0]);
  A.part('cen','Centrioles (centrosome)','In animal cells the centrosome, with its pair of centrioles, has moved to opposite poles by the end of prophase.','Which structures sit at the two poles of a dividing animal cell?');
  const cm=A.mat('cen','#2EE6C5'); [-1,1].forEach(s=>{ const a=at(new T.Mesh(cyl(.07,.07,.34,12),cm),0,s*P,0), b=rot(at(new T.Mesh(cyl(.07,.07,.34,12),cm),.12,s*P,0),0,0,PI/2); A.add('cen',a); A.add('cen',b); A.proxy('cen',[0,s*P,0],.3); });
  A.anchor('cen',[0,P+.2,0]);
  A.part('ast','Asters','Microtubules radiating out from each centrosome. The two asters together with the spindle fibres form the mitotic apparatus.','What are the microtubules radiating out from each centrosome called?');
  const am=A.mat('ast','#9ff0e0',{opacity:.8}); [-1,1].forEach(s=>{ for(let i=0;i<14;i++){ const d=V(R(-1,1),s*R(.2,1),R(-1,1)).normalize(); A.add('ast',new T.Mesh(tube([V(0,s*P,0),V(0,s*P,0).add(d.multiplyScalar(R(.45,.7)))],.015,2,false,4),am)); } });
  A.anchor('ast',[.5,-P-.3,.2]);
  A.part('chr','Sister chromatids','Each metaphase chromosome is made of two sister chromatids. Condensation is complete, so chromosomes are seen most clearly at this stage.','At which stage of mitosis are chromosomes seen most clearly?');
  A.part('cmr','Centromere','The point where the two sister chromatids are held together.','Which structure holds the two sister chromatids together?');
  A.part('kin','Kinetochores','Small disc-shaped structures on the surface of the centromere. Spindle fibres attach to the chromosome here.','Where do spindle fibres attach to a chromosome?');
  A.part('spn','Spindle fibres','Microtubules running from the poles to the kinetochores. They move the chromosomes to the spindle equator.','Which fibres run from the poles to the kinetochores?');
  const cols=['#e05d5d','#4a8fe0','#e0a93a','#9b6ad8','#3fae6a','#ec6fa4'], cmm=A.mat('cmr','#ffffff'), km=A.mat('kin','#ffd23f'), sp=A.mat('spn','#cfe8ff',{opacity:.75});
  for(let i=0;i<6;i++){ const a=i/6*2*PI+.3, rr=i%2?1.25:.7, c=V(Math.cos(a)*rr,0,Math.sin(a)*rr), tan=V(-Math.sin(a),0,Math.cos(a)), len=R(.9,1.4), mat=A.mat('chr'+i,cols[i]);
    [-1,1].forEach(s=>{ const pts=[c.clone().add(tan.clone().multiplyScalar(-len/2)).add(V(0,s*.13,0)),c.clone().add(V(0,s*.06,0)),c.clone().add(tan.clone().multiplyScalar(len/2)).add(V(0,s*.13,0))]; A.add('chr',new T.Mesh(tube(pts,.11,24,false,10),mat)); });
    A.add('cmr',at(new T.Mesh(sph(.12,12,10),cmm),c.x,0,c.z));
    [-1,1].forEach(s=>{ A.add('kin',at(new T.Mesh(cyl(.09,.09,.04,14),km),c.x,s*.2,c.z)); A.add('spn',new T.Mesh(tube([V(0,s*P,0),V(c.x*.6,s*P*.5,c.z*.6),V(c.x,s*.2,c.z)],.018,16,false,4),sp)); }); }
  A.anchor('chr',[Math.cos(.3)*.7+.3,.15,Math.sin(.3)*.7]); A.anchor('cmr',[Math.cos(.3+PI/3)*1.25,0,Math.sin(.3+PI/3)*1.25]); A.anchor('kin',[Math.cos(.3+PI)*.7,.2,Math.sin(.3+PI)*.7]); A.anchor('spn',[.6,1.2,.6]);
  A.part('mp','Metaphase plate','The plane at the spindle equator where all the chromosomes line up at metaphase.','What is the plane where chromosomes line up at metaphase called?',{shell:true});
  A.add('mp',rot(new T.Mesh(new T.CircleGeometry(2.2,48),A.mat('mp','#ffffff',{opacity:.08})),-PI/2,0,0)); A.anchor('mp',[-2.0,0,.3]);
  A.note('Metaphase is identified by all the chromosomes lying at the equator, each with one chromatid joined by its kinetochore to spindle fibres from one pole, and its sister to the other pole.');
 }};

/* ----- II PUC Ch 2: morula & blastocyst ----- */
MODELS['blastocyst']={zoom:.72, t:'Morula & blastocyst', pack:'repro', emoji:'🫧', ch:'II PUC Ch 2 · Human Reproduction', slice:{n:[0,0,-1],on:true},
 build(A){ seed=203; const C=V(1.0,0,0), Rb=2.3;
  A.part('mor','Morula','An embryo with 8–16 blastomeres, formed by mitotic divisions (cleavage) of the zygote as it moves through the isthmus of the oviduct towards the uterus.','What is an embryo with 8 to 16 blastomeres called?');
  const mm=A.mat('mor','#f2c9a0'); fib(16,.55).forEach(q=>A.add('mor',at(new T.Mesh(sph(.36,16,12),mm),-3.6+q.x,q.y,q.z))); A.anchor('mor',[-3.6,.9,0]);
  A.part('tro','Trophoblast','The outer layer of blastomeres of the blastocyst. It attaches to the endometrium of the uterus.','Which outer layer of the blastocyst attaches to the endometrium?');
  const tm=A.mat('tro','#e8a0b4'); fib(110,Rb).forEach(q=>{ const m=new T.Mesh(ell(.28,.11,.28,14,8),tm); m.position.copy(C.clone().add(q)); m.lookAt(C.clone().add(q.clone().multiplyScalar(2))); m.rotateX(PI/2); A.add('tro',m); });
  A.anchor('tro',[C.x+Rb*.7,-Rb*.7,0]);
  A.part('icm','Inner cell mass','A group of cells attached to the inside of the trophoblast. It differentiates into the embryo; it contains stem cells that can give rise to all tissues and organs.','Which group of cells in the blastocyst becomes the embryo?');
  const im=A.mat('icm','#9b6ad8'); scatterIn(22,q=>{ const v=V(q.x*.95,q.y*.55,q.z*.95); return v.length()<.95?v:null; }).forEach(q=>A.add('icm',at(new T.Mesh(sph(.27,14,10),im),C.x+q.x,1.55+q.y,q.z)));
  A.anchor('icm',[C.x,1.6,.4]);
  A.part('bcl','Blastocoel','The fluid-filled cavity inside the blastocyst, enclosed by the trophoblast.','What is the fluid-filled cavity inside the blastocyst called?',{shell:true});
  A.add('bcl',at(new T.Mesh(sph(Rb-.25,32,24),A.mat('bcl','#9fd7ff',{opacity:.13})),C.x,C.y,C.z)); A.proxy('bcl',[C.x,-.5,0],.8); A.anchor('bcl',[C.x,-.6,0]);
  A.note('Zygote → cleavage → morula → blastocyst. The blastocyst becomes embedded in the endometrium: this is implantation, which leads to pregnancy.');
 }};

/* ----- II PUC Ch 12: pyramid of energy ----- */
MODELS['energy-pyramid']={zoom:.72, t:'Pyramid of energy', pack:'eco', emoji:'🔺', ch:'II PUC Ch 12 · Ecosystem', spin:true,
 build(A){ seed=121; const L=[['pp','Primary producers (10,000 J)','Plants (producers) of the first trophic level. They convert only about 1% of the sunlight energy available to them into net primary productivity.','Which trophic level forms the base of the pyramid of energy?','#3fae6a'],
   ['pc','Primary consumers (1,000 J)','Herbivores of the second trophic level. Only about 10% of the energy of the producers reaches them (10 per cent law).','Which trophic level gets about 10% of the energy stored in producers?','#a8d65a'],
   ['sc','Secondary consumers (100 J)','Carnivores that eat herbivores (third trophic level).','Which consumers eat herbivores?','#f2c94c'],
   ['tc','Tertiary consumers (10 J)','Top carnivores of the fourth trophic level; the least energy reaches them.','Which trophic level gets the least energy in this pyramid?','#e07a4a']];
  const rs=[4.0,3.0,2.05,1.2,.45], h=.95;
  L.forEach(([k,n,info,q,col],i)=>{ A.part(k,n,info,q); const m=new T.Mesh(new T.CylinderGeometry(rs[i+1],rs[i],h*.96,4,1),A.mat(k,col,{flat:true})); m.rotation.y=PI/4; at(m,0,-1.6+i*h,0); A.add(k,m); A.anchor(k,[0,-1.6+i*h,rs[i]*.62]); });
  A.part('sun','Sunlight (1,000,000 J)','The source of energy for the ecosystem. Energy flows in one direction: sun → producers → consumers; some energy is lost as heat at every step.','What is the source of energy for almost every ecosystem?');
  const su=at(new T.Mesh(sph(.6,24,18),A.mat('sun','#ffd23f')),-3.4,3.0,0); A.add('sun',su); const rm=A.mat('sun2','#ffe680'); for(let i=0;i<10;i++){ const a=i/10*2*PI; A.add('sun',rot(at(new T.Mesh(cyl(.04,.04,.4,6),rm),-3.4+Math.cos(a)*.9,3.0+Math.sin(a)*.9,0),0,0,a+PI/2)); }
  A.add('sun',new T.Mesh(tube([V(-2.9,2.5,0),V(-2.0,.8,.6),V(-1.6,-1.2,1.6)],.04,20,false,6),A.mat('sun3','#ffd23f',{opacity:.7})));
  A.tag('TL1',[0,-1.6,-2.4]); A.tag('TL4',[0,1.25,-.75]);
  A.note('A pyramid of energy is always upright and can never be inverted, because some energy is lost as heat each time it passes to the next trophic level.');
 }};

/* ----- I PUC Ch 6: dicot root T.S. ----- */
MODELS['root-ts']={zoom:.7, t:'Dicot root T.S.', pack:'plant', emoji:'🥕', ch:'I PUC Ch 6 · Anatomy of Flowering Plants', view:[.25,1,.7],
 build(A){ seed=131; const H=.9, top=H/2;
  A.part('epi','Epiblema (epidermis)','The outermost layer of the root. Many of its cells protrude in the form of unicellular root hairs.','What is the outermost layer of a root called?');
  A.add('epi',new T.Mesh(annulus(2.9,3.02,H),A.mat('epi','#c9a46a'))); A.anchor('epi',[-2.96,top,0]);
  A.part('rh','Root hairs','Unicellular elongations of the epiblema cells. They help absorb water and minerals from the soil.','Which unicellular outgrowths of the epiblema absorb water and minerals?');
  const rhm=A.mat('rh','#e8cf9a'); let tip=null; for(let i=0;i<14;i++){ const a=i/14*2*PI+R(-.1,.1), L=R(.7,1.2), y=R(-.25,.3); const d=V(Math.cos(a),0,Math.sin(a)), p0=d.clone().multiplyScalar(3.0).setY(y);
    const p1=p0.clone().add(d.clone().multiplyScalar(L*.5)).add(V(0,R(-.15,.15),0)), p2=p0.clone().add(d.clone().multiplyScalar(L)).add(V(0,R(-.25,.25),0)); if(i===3) tip=p1; A.add('rh',new T.Mesh(tube([p0,p1,p2],.045,12,false,6),rhm)); }
  A.anchor('rh',[tip.x,tip.y,tip.z]);
  A.part('cor','Cortex','Several layers of thin-walled parenchyma cells with intercellular spaces.','Which region of the root has several layers of thin-walled parenchyma with intercellular spaces?');
  A.add('cor',new T.Mesh(annulus(1.42,2.9,H),A.mat('cor','#efe3c4')));
  { const p=[]; for(let r=1.62;r<2.8;r+=.29){ const n=Math.round(2*PI*r/.3); for(let i=0;i<n;i++){ const a=i/n*2*PI+r; p.push(V(Math.cos(a)*r,top,Math.sin(a)*r)); } } A.add('cor',inst(sph(.13,10,6),A.mat('cor2','#e2d2a8'),p,o=>o.scale.set(1,.3,1))); }
  A.anchor('cor',[Math.cos(-2.3)*2.2,top,Math.sin(-2.3)*2.2]);
  A.part('end','Endodermis','The innermost layer of the cortex: a single layer of barrel-shaped cells with no intercellular spaces.','Which innermost layer of the cortex has barrel-shaped cells with no intercellular spaces?');
  A.add('end',new T.Mesh(annulus(1.3,1.42,H*1.02),A.mat('end','#d9b36a'))); A.anchor('end',[Math.cos(2.4)*1.36,top,Math.sin(2.4)*1.36]);
  A.part('cas','Casparian strips','Deposits of suberin, a water-impermeable waxy material, on the tangential and radial walls of the endodermal cells.','What are the suberin deposits on the walls of endodermal cells called?');
  const csm=A.mat('cas','#6b3e1e'); for(let i=0;i<36;i++){ const a=i/36*2*PI; const b=new T.Mesh(new T.BoxGeometry(.13,H*1.04,.025),csm); b.position.set(Math.cos(a)*1.36,0,Math.sin(a)*1.36); b.rotation.y=-a; A.add('cas',b); }
  A.anchor('cas',[1.36,top+.02,0]);
  A.part('peri','Pericycle','A few layers of thick-walled parenchyma just inside the endodermis. Lateral roots, and the vascular cambium during secondary growth, start from these cells.','From which layer of the root do lateral roots arise?');
  A.add('peri',new T.Mesh(annulus(1.14,1.3,H*1.02),A.mat('peri','#f2e2a0'))); A.anchor('peri',[Math.cos(-1.2)*1.22,top,Math.sin(-1.2)*1.22]);
  A.part('conj','Conjunctive tissue','Parenchyma cells that lie between the xylem and the phloem.','What are the parenchyma cells between the xylem and phloem of a root called?');
  A.add('conj',new T.Mesh(annulus(.3,1.14,H*.98),A.mat('conj','#f6efd8'))); A.anchor('conj',[Math.cos(PI/4+.42)*.62,top-.01,Math.sin(PI/4+.42)*.62]);
  A.part('xyl','Xylem (exarch)','There are usually two to four xylem patches; this root has four. Protoxylem (small vessels) lies towards the periphery and metaxylem (large vessels) towards the centre, so the root xylem is exarch.','In a root, which tissue has its protoxylem towards the periphery (exarch)?');
  const xm=A.mat('xyl','#d0464f'); for(let k=0;k<4;k++){ const a=k*PI/2; [[.42,.12],[.62,.1],[.8,.08],[.95,.065],[1.06,.05]].forEach(([r,rad])=>A.add('xyl',at(new T.Mesh(cyl(rad,rad,H*1.06,14),xm),Math.cos(a)*r,0,Math.sin(a)*r))); }
  A.anchor('xyl',[Math.cos(PI)*.8,top+.03,0]);
  A.part('phl','Phloem','Phloem patches alternate with the xylem patches, lying on different radii (radial arrangement).','Which tissue alternates with the xylem patches on different radii in a root?');
  const pm=A.mat('phl','#58b368'); for(let k=0;k<4;k++){ const a=k*PI/2+PI/4; [[0,0],[.13,.06],[-.13,.06],[.07,-.11],[-.07,-.11]].forEach(([dx,dr])=>{ const r=.82+dr; A.add('phl',at(new T.Mesh(cyl(.055,.055,H*1.04,10),pm),Math.cos(a)*r-Math.sin(a)*dx,0,Math.sin(a)*r+Math.cos(a)*dx)); }); }
  A.anchor('phl',[Math.cos(PI/4)*.82,top+.02,Math.sin(PI/4)*.82]);
  A.part('pith','Pith','Small or inconspicuous in a dicot root.','Is the pith large or small in a dicot root?');
  A.add('pith',new T.Mesh(annulus(0,.3,H*.98),A.mat('pith','#fbf6e4'))); A.anchor('pith',[0,top,0]);
  A.note('All the tissues inside the endodermis (pericycle, vascular bundles and pith) form the stele. Radial bundles and exarch xylem are the tell-tale signs of a root.');
 }};

/* ----- I PUC Ch 10: mitotic anaphase (animated) ----- */
MODELS['anaphase']={zoom:.7, t:'Mitosis: anaphase', pack:'cell', emoji:'↕️', ch:'I PUC Ch 10 · Cell Cycle and Cell Division',
 build(A){ seed=107; const P=2.55, Y=V(0,1,0);
  A.part('mem','Cell membrane','The cell lengthens as the chromosomes move apart. In an animal cell, cytokinesis follows: a furrow in the plasma membrane deepens and divides the cytoplasm into two.','In an animal cell, what divides the cytoplasm into two during cytokinesis?',{shell:true});
  const mem=new T.Mesh(sph(3.0,48,32),A.mat('mem','#8fd3c3',{opacity:.16})); A.add('mem',mem); A.anchor('mem',[2.2,2.2,0]);
  A.part('cen','Centrioles (poles)','The centrosomes, each with a pair of centrioles, sit at the two poles of the spindle.','What sits at each pole of the spindle in a dividing animal cell?');
  const cm=A.mat('cen','#2EE6C5'), am=A.mat('ast','#9ff0e0',{opacity:.8}); [-1,1].forEach(s=>{ A.add('cen',at(new T.Mesh(cyl(.07,.07,.34,12),cm),0,s*P,0)); A.add('cen',rot(at(new T.Mesh(cyl(.07,.07,.34,12),cm),.12,s*P,0),0,0,PI/2));
    for(let i=0;i<12;i++){ const d=V(R(-1,1),s*R(.2,1),R(-1,1)).normalize(); A.add('cen',new T.Mesh(tube([V(0,s*P,0),V(0,s*P,0).add(d.multiplyScalar(R(.4,.65)))],.015,2,false,4),am)); } A.proxy('cen',[0,s*P,0],.35); });
  A.anchor('cen',[0,P+.2,0]);
  A.part('chr','Daughter chromosomes','The centromere of every chromosome splits at the same time; the two sister chromatids, now called the chromosomes of the future daughter nuclei, move to opposite poles.','At which stage do sister chromatids separate and move to opposite poles?');
  A.part('cmr','Centromere (leading edge)','As each chromosome moves away from the equatorial plate, its centromere faces the pole and is at the leading edge, with the arms trailing behind.','Which part of a moving anaphase chromosome leads, facing the pole?');
  A.part('spn','Spindle fibres','Spindle fibres joined to the kinetochores draw the chromosomes towards the poles; other fibres run from pole to pole.','Which fibres draw the chromosomes towards the poles?');
  const cols=['#e05d5d','#4a8fe0','#e0a93a','#9b6ad8','#3fae6a','#ec6fa4'], cmm=A.mat('cmr','#ffffff'), sp=A.mat('spn','#cfe8ff',{opacity:.75}), fibGeo=cyl(.018,.018,1,6), items=[];
  for(let i=0;i<6;i++){ const a=i/6*2*PI+.3, rr=i%2?1.25:.7, c=V(Math.cos(a)*rr,0,Math.sin(a)*rr), tan=V(-Math.sin(a),0,Math.cos(a)), len=R(.4,.6), mat=A.mat('chr'+i,cols[i]);
    [-1,1].forEach(s=>{ const back=V(0,-s,0), g=new T.Group();
      g.add(new T.Mesh(tube([tan.clone().multiplyScalar(len).add(back.clone().multiplyScalar(.75)),tan.clone().multiplyScalar(len*.45).add(back.clone().multiplyScalar(.22)),V(0,0,0),tan.clone().multiplyScalar(-len*.45).add(back.clone().multiplyScalar(.22)),tan.clone().multiplyScalar(-len).add(back.clone().multiplyScalar(.75))],.1,40,false,10),mat));
      A.add('chr',g); const k=new T.Mesh(sph(.12,12,10),cmm); A.add('cmr',k); const f=new T.Mesh(fibGeo,sp); A.add('spn',f); items.push({c,s,g,k,f}); }); }
  for(let i=0;i<5;i++){ const a=i/5*2*PI; A.add('spn',new T.Mesh(tube([V(0,-P,0),V(Math.cos(a)*1.6,0,Math.sin(a)*1.6),V(0,P,0)],.014,30,false,4),sp)); }
  const aChr=V(), aCmr=V(), aSpn=V(); A.anchor('chr',aChr); A.anchor('cmr',aCmr); A.anchor('spn',aSpn);
  const upd=p=>{ const d=.15+1.85*p, f=1-.35*p; items.forEach(o=>{ const pos=V(o.c.x*f,o.s*d,o.c.z*f), pole=V(0,o.s*P,0), dir=pos.clone().sub(pole), L=dir.length();
      o.g.position.copy(pos); o.k.position.copy(pos); o.f.position.copy(pole).add(dir.clone().multiplyScalar(.5)); o.f.quaternion.setFromUnitVectors(Y,dir.normalize()); o.f.scale.set(1,L,1); });
    aChr.copy(items[2].g.position).add(V(0,.5,0)); aCmr.copy(items[7].k.position); aSpn.copy(items[4].f.position); mem.scale.set(1-.08*p,1+.12*p,1-.08*p); };
  upd(1); A.anim(t=>{ const c=t%7, x=c<1?0:c<5?(c-1)/4:1; upd(x*x*(3-2*x)); });
  A.note('Watch the sister chromatids separate: centromeres lead, arms trail. Next is telophase, when a nuclear envelope forms again around each set of chromosomes at the poles.');
 }};

/* ----- II PUC Ch 2: male reproductive system ----- */
MODELS['male-repro']={zoom:.8, t:'Male reproductive system', pack:'repro', emoji:'♂️', ch:'II PUC Ch 2 · Human Reproduction', slice:{n:[0,0,-1],on:false}, view:[.85,.3,.6],
 build(A){ seed=211;
  A.part('bla','Urinary bladder','Stores urine. The urethra starts from it, and each vas deferens loops over it.','Over which organ does the vas deferens loop?');
  A.add('bla',at(new T.Mesh(ell(1.25,1.05,1.0),A.mat('bla','#f2d57a',{opacity:.55})),0,2.2,0)); A.anchor('bla',[0,2.9,.5]);
  A.part('sv','Seminal vesicles','Paired accessory glands behind the bladder. Each sends a duct that joins the vas deferens. With the prostate and bulbourethral glands, their secretions form the seminal plasma, rich in fructose, calcium and certain enzymes.','Which paired accessory glands behind the bladder send a duct to join the vas deferens?');
  const svm=A.mat('sv','#c9a0dc'); [-1,1].forEach(s=>{ const pts=[]; for(let i=0;i<=10;i++){ const u=i/10; pts.push(V(s*(.38+.7*u)+Math.sin(u*14)*.06,.95+.75*u,-.95+Math.cos(u*14)*.06)); } A.add('sv',new T.Mesh(tube(pts,.17,60,false,10),svm)); });
  A.anchor('sv',[-.95,1.5,-.95]);
  A.part('pro','Prostate','A single accessory gland around the urethra just below the bladder. Its secretion is part of the seminal plasma.','Which single accessory gland lies around the urethra just below the bladder?');
  A.add('pro',at(new T.Mesh(ell(.6,.48,.55),A.mat('pro','#e39b6b',{opacity:.8})),0,.62,-.05)); A.anchor('pro',[.45,.55,.3]);
  A.part('bul','Bulbourethral glands','Paired accessory glands below the prostate. Their secretions also help in the lubrication of the penis.','Which paired glands help in the lubrication of the penis?');
  const bm=A.mat('bul','#f0c36a'); [-1,1].forEach(s=>{ A.add('bul',at(new T.Mesh(sph(.13,14,10),bm),s*.3,-.02,.02)); A.proxy('bul',[s*.3,-.02,.02],.22); }); A.anchor('bul',[-.3,-.02,.02]);
  A.part('ure','Urethra','Starts from the urinary bladder and runs through the penis to its external opening, the urethral meatus.','Which duct runs from the bladder through the penis to the urethral meatus?');
  A.add('ure',new T.Mesh(tube([V(0,1.15,0),V(0,.6,0),V(0,.05,.05),V(0,-.35,.45),V(0,-.75,1.1),V(0,-1.5,1.55),V(0,-2.55,1.62)],.07,80,false,8),A.mat('ure','#f7e27a'))); A.anchor('ure',[0,.1,.06]);
  A.part('pen','Penis','The male external genitalia, made of special tissue that helps in erection to aid insemination. Its enlarged end, the glans penis, is covered by a loose fold of skin, the foreskin.','What is the enlarged end of the penis called?');
  const pm=A.mat('pen','#e8a98c',{opacity:.42}); A.add('pen',new T.Mesh(tube([V(0,-.3,.45),V(0,-.72,1.1),V(0,-1.5,1.55),V(0,-2.3,1.6)],.3,40,false,18),pm)); A.add('pen',at(new T.Mesh(ell(.36,.4,.36),A.mat('pen2','#e38f86',{opacity:.55})),0,-2.45,1.61));
  A.anchor('pen',[.3,-1.5,1.55]);
  A.part('scr','Scrotum','The pouch that holds the testes outside the abdominal cavity. It keeps them 2–2.5 °C below the normal internal body temperature, which is needed for spermatogenesis.','Which pouch keeps the testes at a lower temperature for spermatogenesis?',{shell:true});
  A.add('scr',at(new T.Mesh(ell(1.75,1.05,.95),A.mat('scr','#d9a28b',{opacity:.18})),0,-2.15,.2)); A.anchor('scr',[-1.55,-2.6,.2]);
  A.part('tes','Testes','The primary male sex organs, oval, about 4–5 cm long and 2–3 cm wide. Each testis has about 250 compartments called testicular lobules.','How many testicular lobules does each testis have?');
  A.part('st','Seminiferous tubules','One to three highly coiled tubules in each testicular lobule, where sperms are produced. They are lined by spermatogonia and Sertoli cells; Leydig cells between them secrete androgens.','In which coiled tubules of the testis are sperms produced?');
  const tm=A.mat('tes','#f3c1b5',{opacity:.5}), stm=A.mat('st','#d6455a'); [-1,1].forEach(s=>{ const C=V(s*.82,-2.1,.3); A.add('tes',at(new T.Mesh(ell(.45,.62,.42),tm),C.x,C.y,C.z));
    const pts=[]; let q=C.clone(); for(let i=0;i<34;i++){ q=q.clone().add(V(R(-.22,.22),R(-.25,.25),R(-.22,.22))); const d=q.clone().sub(C); const n=V(d.x/.36,d.y/.52,d.z/.33); if(n.length()>1) q=C.clone().add(d.multiplyScalar(.8/n.length())); pts.push(q); } A.add('st',new T.Mesh(tube(pts,.045,220,false,6),stm)); });
  A.anchor('tes',[.82,-1.6,.55]); A.anchor('st',[-.82,-2.1,.3]);
  A.part('ve','Vasa efferentia','The seminiferous tubules open into the vasa efferentia through the rete testis. The vasa efferentia leave the testis and open into the epididymis.','Through which ducts do sperms leave the testis to enter the epididymis?');
  const vm=A.mat('ve','#9b6ad8'); [-1,1].forEach(s=>{ for(let i=0;i<4;i++){ const z=.05-i*.05, y=-1.62-i*.07; A.add('ve',new T.Mesh(tube([V(s*.8,y-.1,.12),V(s*(.84+i*.02),y+.02,z),V(s*.86,y-.02,-.08)],.025,12,false,5),vm)); } });
  A.anchor('ve',[.84,-1.66,.05]);
  A.part('epi','Epididymis','A coiled duct along the posterior surface of each testis. It receives the vasa efferentia and leads to the vas deferens.','Which duct lies along the posterior surface of each testis?');
  const em=A.mat('epi','#7a5cc7'); [-1,1].forEach(s=>A.add('epi',new T.Mesh(tube([V(s*.84,-1.62,-.08),V(s*.98,-1.95,-.22),V(s*.95,-2.4,-.2),V(s*.86,-2.72,-.06)],.13,40,false,10),em))); A.anchor('epi',[-.98,-1.95,-.22]);
  A.part('vd','Vas deferens','Runs from the epididymis up into the abdomen and loops over the urinary bladder. It receives a duct from the seminal vesicle and opens into the urethra as the ejaculatory duct.','Which duct ascends to the abdomen and loops over the urinary bladder?');
  const vdm=A.mat('vd','#4a8fe0'); [-1,1].forEach(s=>A.add('vd',new T.Mesh(tube([V(s*.86,-2.72,-.06),V(s*.7,-2.2,-.45),V(s*.72,-1.1,.0),V(s*.98,.4,.35),V(s*1.45,1.7,.35),V(s*1.35,2.95,-.05),V(s*.85,2.7,-1.05),V(s*.5,1.5,-1.0),V(s*.33,.98,-.55)],.06,120,false,8),vdm)));
  A.anchor('vd',[1.45,1.7,.35]);
  A.part('ej','Ejaculatory duct','Formed where the vas deferens joins the duct of the seminal vesicle. It opens into the urethra.','Which duct, formed by the vas deferens and the seminal vesicle duct, opens into the urethra?');
  const ejm=A.mat('ej','#2ec4a6'); [-1,1].forEach(s=>A.add('ej',new T.Mesh(tube([V(s*.33,.98,-.55),V(s*.18,.78,-.3),V(0,.6,0)],.05,20,false,8),ejm))); A.anchor('ej',[.2,.8,-.3]);
  A.note('Path of sperms: seminiferous tubules → rete testis → vasa efferentia → epididymis → vas deferens → ejaculatory duct → urethra → urethral meatus.');
 }};

/* ----- II PUC Ch 2: female reproductive system ----- */
MODELS['female-repro']={zoom:1.0, t:'Female reproductive system', pack:'repro', emoji:'♀️', ch:'II PUC Ch 2 · Human Reproduction', slice:{n:[0,0,-1],on:true}, view:[.25,.2,1],
 build(A){ seed=223;
  const prof=[[0,-.8],[.5,-.8],[.62,-.5],[.85,0],[1.05,.6],[1.02,1.1],[.75,1.45],[.35,1.62],[0,1.66]];
  const lathe=sc=>{ const g=new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(Math.max(r*sc,.001),y*sc+.45*(1-sc))),48); g.scale(1,1,.62); return g; };
  A.part('peri','Perimetrium','The outer thin membranous layer of the uterine wall.','Which is the outer thin membranous layer of the uterus?',{shell:true});
  A.add('peri',new T.Mesh(lathe(1),A.mat('peri','#f4b6c2',{opacity:.3}))); A.anchor('peri',[-1.0,1.0,0]);
  A.part('myo','Myometrium','The middle, thick layer of smooth muscle in the uterine wall. It shows strong contractions during delivery of the baby.','Which uterine layer contracts strongly during delivery?');
  A.add('myo',new T.Mesh(lathe(.95),A.mat('myo','#d9707e'))); A.anchor('myo',[.78,.15,0]);
  A.part('endo','Endometrium','The inner glandular layer that lines the uterine cavity. It undergoes cyclical changes during the menstrual cycle.','Which uterine layer undergoes cyclical changes during the menstrual cycle?');
  A.add('endo',new T.Mesh(lathe(.55),A.mat('endo','#f7a8c0'))); A.anchor('endo',[.2,.75,0]);
  A.part('ut','Uterus','A single organ, also called the womb, shaped like an inverted pear. It is supported by ligaments attached to the pelvic wall.','Which organ, also called the womb, is shaped like an inverted pear?');
  A.proxy('ut',[0,1.25,0],.5); A.anchor('ut',[0,1.55,0]);
  A.part('cer','Cervix','The narrow part through which the uterus opens into the vagina. Its cavity, the cervical canal, together with the vagina forms the birth canal.','Through which narrow part does the uterus open into the vagina?');
  const cg=cyl(.4,.36,.75,28); cg.scale(1,1,.62); A.add('cer',at(new T.Mesh(cg,A.mat('cer','#c95f73')),0,-1.15,0)); A.anchor('cer',[.36,-1.15,0]);
  A.part('vag','Vagina','The muscular canal below the cervix. With the cervical canal it forms the birth canal.','Which canal, with the cervical canal, forms the birth canal?');
  const vg=cyl(.4,.55,1.6,28,true); vg.scale(1,1,.62); A.add('vag',at(new T.Mesh(vg,A.mat('vag','#e8a0b0',{opacity:.7})),0,-2.3,0)); A.anchor('vag',[-.5,-2.6,0]);
  A.part('isth','Isthmus','The last part of the fallopian tube. It has a narrow lumen and joins the uterus.','Which narrow part of the oviduct joins the uterus?');
  A.part('amp','Ampulla','The wider part of the fallopian tube after the infundibulum. Fertilisation takes place at the ampullary–isthmic junction.','At which junction of the oviduct does fertilisation take place?');
  A.part('inf','Infundibulum','The funnel-shaped part of the fallopian tube (oviduct) closest to the ovary. Each fallopian tube is about 10–12 cm long.','What is the funnel-shaped part of the oviduct near the ovary called?');
  A.part('fim','Fimbriae','Finger-like projections on the edge of the infundibulum. They help collect the ovum after ovulation.','Which finger-like projections collect the ovum after ovulation?');
  A.part('ov','Ovaries','The primary female sex organs. They produce the ovum and several steroid hormones. One lies on each side of the lower abdomen; each is about 2–4 cm long.','Which organs produce the ovum and ovarian hormones?');
  A.part('fol','Ovarian follicles','Follicles in the ovarian stroma each hold an oocyte. The mature Graafian follicle ruptures to release the secondary oocyte (ovum): this is ovulation.','Which mature follicle ruptures to release the ovum?');
  A.part('lig','Ligaments','Each ovary is connected to the pelvic wall and the uterus by ligaments.','What connects each ovary to the pelvic wall and the uterus?');
  const im=A.mat('isth','#e07a8a'), amm=A.mat('amp','#e5899a'), ifm=A.mat('inf','#eb9aa9'), fm=A.mat('fim','#f0aab7'), om=A.mat('ov','#f2c9a0'), flm=A.mat('fol','#fff1c4'), lm=A.mat('lig','#d8b6a8');
  [-1,1].forEach(s=>{
    A.add('isth',new T.Mesh(tube([V(s*.92,1.2,0),V(s*1.35,1.36,0),V(s*1.75,1.46,0)],.065,20,false,8),im));
    A.add('amp',new T.Mesh(tube([V(s*1.75,1.46,0),V(s*2.3,1.66,0),V(s*2.85,1.56,0),V(s*3.12,1.22,0)],.13,30,false,10),amm));
    const gI=new T.Group(), gF=new T.Group(); gI.add(new T.Mesh(cyl(.13,.42,.55,22,true),ifm));
    for(let i=0;i<10;i++){ const f=i/10*2*PI; const c=new T.Mesh(capsule(.04,.26,8),fm); c.position.set(Math.cos(f)*.46,-.36,Math.sin(f)*.46*.8); c.rotation.set(Math.sin(f)*.5,0,-Math.cos(f)*.5); gF.add(c); }
    [gI,gF].forEach(g=>{ g.position.set(s*3.17,.92,0); g.rotation.z=-.5*s; }); A.add('inf',gI); A.add('fim',gF);
    A.add('ov',at(new T.Mesh(ell(.55,.33,.3),om),s*2.4,.18,0));
    [[.2,.06,.0,.13],[-.22,.1,.05,.09],[.0,-.12,-.05,.08],[-.05,.12,-.1,.07],[.3,-.08,.04,.06]].forEach(([x,y,z,r])=>{ A.add('fol',at(new T.Mesh(sph(r,12,10),flm),s*2.4+x*s,.18+y,z)); A.proxy('fol',[s*2.4+x*s,.18+y,z],r+.06); });
    A.add('lig',new T.Mesh(tube([V(s*1.9,.25,0),V(s*1.42,.42,0),V(s*.95,.62,0)],.045,20,false,6),lm)); A.add('lig',new T.Mesh(tube([V(s*2.9,.2,0),V(s*3.4,.0,0),V(s*3.9,-.15,0)],.045,20,false,6),lm)); });
  A.anchor('isth',[1.35,1.36,0]); A.anchor('amp',[-2.3,1.66,0]); A.anchor('inf',[3.17,.92,0]); A.anchor('fim',[-3.45,.48,0]);
  A.anchor('ov',[2.62,.2,0]); A.anchor('fol',[-2.6,.24,0]); A.anchor('lig',[-1.42,.42,0]);
  A.note('Shown in section (front half sliced away), like the textbook figure. Path of the ovum: ovary → fimbriae → infundibulum → ampulla, where it may be fertilised at the ampullary–isthmic junction.');
 }};

/* ================= HUMAN BODY SYSTEMS (whole-body frame: head top y≈4.5, feet y≈-4.5, facing +z; subject's right = -x) ================= */
const rod=(p,q,r,m,seg=12)=>{ const P=V(...p),Q=V(...q),d=Q.clone().sub(P),L=d.length(); const me=new T.Mesh(capsule(r,Math.max(L-2*r,.02),seg),m); me.position.copy(P).add(Q).multiplyScalar(.5); me.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return me; };
const outline=(A,legs)=>{ const m=A.mat('_body','#9fd7ff',{opacity:.08}), d=x=>A.deco(x);
  d(at(new T.Mesh(ell(.55,.66,.6),m),0,3.9,0)); d(at(new T.Mesh(cyl(.22,.26,.55,16),m),0,3.15,0)); d(at(new T.Mesh(ell(1.05,1.75,.62),m),0,1.35,0)); d(at(new T.Mesh(ell(.95,.62,.56),m),0,-.3,0));
  if(legs){ [-1,1].forEach(s=>{ d(rod([s*1.05,2.45,0],[s*1.25,.8,0],.2,m)); d(rod([s*1.25,.8,0],[s*1.45,-.9,.08],.16,m)); d(rod([s*.45,-.55,0],[s*.44,-2.6,0],.28,m)); d(rod([s*.44,-2.6,0],[s*.42,-4.2,0],.2,m)); d(at(new T.Mesh(ell(.14,.08,.32),m),s*.42,-4.38,.18)); }); } };

/* ----- I PUC Ch 17: skeletal system ----- */
MODELS['skeleton']={zoom:.8, t:'Skeletal system', pack:'systems', emoji:'🦴', ch:'I PUC Ch 17 · Locomotion and Movement', view:[.35,.12,1],
 build(A){ seed=171; const B='#efe6cf', CT='#bfe3ec', zS=y=>-.38+.06*Math.sin((y-.4)*1.9);
  const bone=(k,p,q,r,m)=>{ A.add(k,rod(p,q,r,m)); }, ball=(k,p,r,m)=>A.add(k,at(new T.Mesh(sph(r,14,10),m),...p));
  A.part('sk','Skull','22 bones: 8 cranial bones form the hard protective cranium around the brain, and 14 facial bones form the front of the skull. With the U-shaped hyoid and the 3 ear ossicles in each middle ear, the skull region has 29 bones. It articulates with the vertebral column by two occipital condyles (dicondylic skull).','How many bones make up the human skull?');
  const skm=A.mat('sk',B), dk=A.mat('sk2','#3a3328'); A.add('sk',at(new T.Mesh(ell(.58,.64,.68),skm),0,3.98,-.06)); A.add('sk',at(new T.Mesh(ell(.4,.38,.36),skm),0,3.58,.24));
  A.add('sk',new T.Mesh(tube([V(-.35,3.5,0),V(-.33,3.2,.24),V(0,3.07,.46),V(.33,3.2,.24),V(.35,3.5,0)],.07,30,false,8),skm)); [-1,1].forEach(s=>A.add('sk',at(new T.Mesh(sph(.12,14,10),dk),s*.19,3.75,.52))); A.add('sk',at(new T.Mesh(ell(.05,.08,.04),dk),0,3.55,.6));
  A.anchor('sk',[0,4.45,.1]);
  const vert=(k,m,y,r,h)=>{ const z=zS(y); A.add(k,at(new T.Mesh(cyl(r,r,h,14),m),0,y,z)); A.add(k,rod([0,y,z-r*.8],[0,y-.04,z-r-.13],.025,m,6)); };
  A.part('cer','Cervical vertebrae (7)','The 7 neck vertebrae. Their number is seven in almost all mammals, including humans. The first one, the atlas, articulates with the occipital condyles of the skull.','How many cervical vertebrae does a human have?');
  { const m=A.mat('cer',B); for(let i=0;i<7;i++) vert('cer',m,3.02-i*.08,.075,.055); } A.anchor('cer',[0,2.8,zS(2.8)]);
  A.part('tho','Thoracic vertebrae (12)','The 12 vertebrae of the chest. The ribs are attached to them; thoracic vertebrae, ribs and sternum together form the rib cage.','To which vertebrae are the ribs attached dorsally?');
  const yT=[]; { const m=A.mat('tho',B); for(let i=0;i<12;i++){ const y=2.46-i*.135; yT.push(y); vert('tho',m,y,.09+i*.004,.085); } } A.anchor('tho',[0,1.2,zS(1.2)-.15]);
  A.part('lum','Lumbar vertebrae (5)','The 5 large vertebrae of the lower back. The whole vertebral column has 26 vertebrae, each with a neural canal through which the spinal cord passes.','How many lumbar vertebrae are there?');
  { const m=A.mat('lum',B); for(let i=0;i<5;i++) vert('lum',m,.84-i*.16,.15,.12); } A.anchor('lum',[0,.5,zS(.5)]);
  A.part('sac','Sacrum & coccyx','The sacral (1, fused) and coccygeal (1, fused) regions at the lower end of the vertebral column.','Which two fused regions form the lower end of the vertebral column?');
  { const m=A.mat('sac',B); A.add('sac',rot(at(new T.Mesh(ell(.25,.3,.1),m),0,-.12,-.42),.25,0,0)); A.add('sac',rot(at(new T.Mesh(new T.ConeGeometry(.08,.2,10),m),0,-.5,-.36),PI-.3,0,0)); } A.anchor('sac',[0,-.15,-.5]);
  A.part('ste','Sternum','A flat bone on the ventral midline of the thorax. The true ribs are joined to it by hyaline cartilage.','Which flat bone lies on the ventral midline of the thorax?');
  { const m=A.mat('ste',B); const g=new T.BoxGeometry(.2,1.05,.06); A.add('ste',at(new T.Mesh(g,m),0,1.88,.63)); A.add('ste',at(new T.Mesh(new T.ConeGeometry(.07,.16,8),m),0,1.27,.62)); A.add('ste',rot(at(new T.Mesh(new T.ConeGeometry(.07,.16,8),m),0,1.27,.62),PI,0,0)); } A.anchor('ste',[0,2.0,.66]);
  const W=[.42,.55,.66,.74,.8,.84,.86,.86,.84,.8,.74,.66];
  A.part('tr','True ribs (1st–7th pairs)','Attached dorsally to the thoracic vertebrae and ventrally to the sternum by hyaline cartilage. Each rib is a thin flat bone with two articulation surfaces at its dorsal end (bicephalic).','Which rib pairs are joined to the sternum directly by hyaline cartilage?');
  A.part('fr','False ribs (8th–10th pairs)','Vertebrochondral ribs: they do not join the sternum directly but join the 7th rib with the help of hyaline cartilage.','Which ribs join the seventh rib instead of the sternum?');
  A.part('flr','Floating ribs (11th & 12th pairs)','The last two pairs of ribs. They are not connected ventrally.','Which rib pairs are not connected ventrally?');
  const rm={tr:A.mat('tr',B),fr:A.mat('fr',B),flr:A.mat('flr',B)}, cm={tr:A.mat('tr2',CT),fr:A.mat('fr2',CT)};
  for(let i=0;i<12;i++){ const k=i<7?'tr':i<10?'fr':'flr', y=yT[i], w=W[i];
    [-1,1].forEach(s=>{ const back=[V(s*.1,y,-.36),V(s*.4,y,-.42),V(s*w*.95,y-.12,-.15),V(s*w,y-.25,.15)];
      if(k==='flr'){ A.add(k,new T.Mesh(tube([...back.slice(0,3),V(s*w*.92,y-.24,.08)],.028,30,false,6),rm[k])); return; }
      const F=V(s*w*.52,y-.45,.56); A.add(k,new T.Mesh(tube([...back,V(s*w*.8,y-.36,.42),F],.03,40,false,6),rm[k]));
      const end=k==='tr'?V(s*.1,2.32-i*.14,.64):V(s*.27,1.47-(i-7)*.02,.63); A.add(k,new T.Mesh(tube([F,F.clone().lerp(end,.5).add(V(0,.04,.04)),end],.022,12,false,6),cm[k])); }); }
  A.anchor('tr',[-W[3]*.8,yT[3]-.36,.42]); A.anchor('fr',[W[8]*.8,yT[8]-.36,.42]); A.anchor('flr',[-W[11]*.95,yT[11]-.12,-.15]);
  A.part('cla','Clavicle (collar bone)','A long slender bone with two curvatures. With the scapula it forms one half of the pectoral girdle; it articulates with the acromion of the scapula.','Which long slender bone with two curvatures is called the collar bone?');
  A.part('sca','Scapula','A large triangular flat bone on the dorsal side of the thorax, between the 2nd and 7th ribs. Below its acromion is the glenoid cavity, which takes the head of the humerus to form the shoulder joint.','Which triangular flat bone lies on the back of the thorax between the 2nd and 7th ribs?');
  const clm=A.mat('cla',B), scm=A.mat('sca',B), scd=A.mat('sca2','#5a4c38');
  [-1,1].forEach(s=>{ A.add('cla',new T.Mesh(tube([V(s*.12,2.42,.6),V(s*.42,2.5,.52),V(s*.72,2.55,.3),V(s*.97,2.6,.02)],.04,24,false,8),clm));
    const sh=new T.Shape(); sh.moveTo(0,0); sh.lineTo(.62,.05); sh.lineTo(.05,-1.0); sh.closePath(); const sm=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),scm); sm.scale.x=s; sm.rotation.y=-s*.55; sm.position.set(s*.34,2.56,-.58); A.add('sca',sm);
    A.add('sca',at(new T.Mesh(sph(.075,12,8),scd),s*.9,2.47,-.2)); });
  A.anchor('cla',[.55,2.52,.48]); A.anchor('sca',[-.5,2.0,-.6]);
  A.part('hum','Humerus','The bone of the upper arm. Its head fits into the glenoid cavity of the scapula (shoulder joint, a ball and socket joint).','Which bone of the upper arm fits into the glenoid cavity?');
  A.part('ru','Radius & ulna','The two bones of the forearm, running side by side from the elbow to the wrist.','Which two bones form the forearm?');
  A.part('car','Carpals (8)','The 8 wrist bones.','How many carpals (wrist bones) are there in each hand?');
  A.part('mc','Metacarpals (5)','The 5 palm bones.','How many metacarpals are there in each hand?');
  A.part('ph','Phalanges (14 per limb)','The bones of the digits: 14 in each hand and 14 in each foot, 2 in the thumb or big toe and 3 in every other digit.','How many phalanges are there in each hand?');
  const hm=A.mat('hum',B), rum=A.mat('ru',B), cam=A.mat('car',B), mcm=A.mat('mc',B), phm=A.mat('ph',B);
  [-1,1].forEach(s=>{ ball('hum',[s*.98,2.45,-.12],.12,hm); bone('hum',[s*1.02,2.42,-.12],[s*1.18,.9,-.08],.06,hm); ball('hum',[s*1.18,.88,-.06],.085,hm);
    bone('ru',[s*1.24,.82,.02],[s*1.42,-.55,.12],.04,rum); bone('ru',[s*1.15,.85,-.1],[s*1.32,-.55,0],.042,rum);
    for(let r=0;r<2;r++) for(let c=0;c<4;c++) ball('car',[s*(1.3+c*.055),-.63-r*.085,.06],.045,cam);
    [[1.29,0],[1.35,0],[1.41,0],[1.47,0],[1.52,.2]].forEach(([x,ang],f)=>{ const top=V(s*x,-.76,.06), dir=V(s*Math.sin(ang),-Math.cos(ang),0); const mE=top.clone().addScaledVector(dir,f===4?.22:.3); A.add('mc',rod(top.toArray(),mE.toArray(),.022,mcm,6));
      const n=f===4?2:3, Ls=f===4?[.15,.12]:[.17,.12,.09]; let p=mE.clone().addScaledVector(dir,.02); for(let j=0;j<n;j++){ const q=p.clone().addScaledVector(dir,Ls[j]); A.add('ph',rod(p.toArray(),q.toArray(),.019,phm,6)); p=q.clone().addScaledVector(dir,.015); } }); });
  A.anchor('hum',[1.1,1.65,-.1]); A.anchor('ru',[-1.33,.1,.05]); A.anchor('car',[1.38,-.67,.06]); A.anchor('mc',[-1.38,-.92,.06]); A.anchor('ph',[1.41,-1.3,.06]);
  A.part('pel','Pelvic girdle','Two coxal bones, each formed by the fusion of the ilium, ischium and pubis. The femur fits into a cavity called the acetabulum. The two halves meet ventrally at the pubic symphysis, which contains fibrous cartilage.','Which three bones fuse to form each coxal bone?');
  const pm=A.mat('pel',B), pd=A.mat('pel2','#5a4c38'), pc=A.mat('pel3',CT);
  { const lg=new T.LatheGeometry([[.4,-.5],[.46,-.38],[.56,-.2],[.67,0],[.71,.1],[.67,.14]].map(([r,y])=>new T.Vector2(r,y)),40,.75,2*PI-1.5); lg.scale(1,1,.6); A.add('pel',at(new T.Mesh(lg,pm),0,-.12,-.18)); }
  [-1,1].forEach(s=>{ const ring=at(new T.Mesh(new T.TorusGeometry(.14,.05,8,20),pm),s*.27,-.62,.14); ring.rotation.y=s*.6; A.add('pel',ring); A.add('pel',at(new T.Mesh(sph(.08,12,8),pd),s*.45,-.53,.06)); });
  A.add('pel',at(new T.Mesh(new T.BoxGeometry(.07,.16,.08),pc),0,-.62,.24)); A.anchor('pel',[-.5,-.05,-.1]);
  A.part('fem','Femur','The thigh bone, the longest bone of the body. Its head fits into the acetabulum of the pelvic girdle (hip joint).','Which is the longest bone of the human body?');
  A.part('pat','Patella (knee cap)','A cup-shaped bone that covers the knee ventrally.','Which bone covers the knee ventrally?');
  A.part('tf','Tibia & fibula','The two bones of the lower leg, between the knee and the ankle: the thicker tibia and the slender fibula.','Which two bones form the lower leg?');
  A.part('tar','Tarsals (7)','The 7 ankle bones.','How many tarsals (ankle bones) are there in each foot?');
  A.part('mt','Metatarsals (5)','The 5 bones of the sole of the foot.','How many metatarsals are there in each foot?');
  const fm=A.mat('fem',B), ptm=A.mat('pat',B), tfm=A.mat('tf',B), tam=A.mat('tar',B), mtm=A.mat('mt',B);
  [-1,1].forEach(s=>{ ball('fem',[s*.47,-.53,.05],.1,fm); bone('fem',[s*.47,-.53,.05],[s*.62,-.68,0],.055,fm); bone('fem',[s*.6,-.66,0],[s*.44,-2.55,.02],.065,fm); ball('fem',[s*.44,-2.6,.02],.1,fm);
    A.add('pat',at(new T.Mesh(ell(.085,.105,.05),ptm),s*.44,-2.6,.14)); ball('tf',[s*.43,-2.74,.02],.1,tfm); bone('tf',[s*.43,-2.74,.03],[s*.4,-4.2,0],.058,tfm); bone('tf',[s*.54,-2.8,-.04],[s*.5,-4.22,-.04],.03,tfm);
    ball('tar',[s*.42,-4.42,-.1],.08,tam); ball('tar',[s*.42,-4.3,.0],.07,tam); [[.33,.1],[.4,.12],[.47,.12],[.36,.2],[.46,.2]].forEach(([x,z])=>ball('tar',[s*x,-4.38,z],.045,tam));
    [.32,.38,.44,.5,.56].forEach((x,f)=>{ A.add('mt',rod([s*x,-4.4,.24],[s*(x+.01*s*0),-4.45,.5],.024,mtm,6)); const n=f===0?2:3; let z=.53; for(let j=0;j<n;j++){ A.add('ph',rod([s*x,-4.46,z],[s*x,-4.47,z+.07],.02,phm,6)); z+=.085; } }); });
  A.anchor('fem',[.52,-1.6,.02]); A.anchor('pat',[-.44,-2.6,.16]); A.anchor('tf',[.41,-3.4,.02]); A.anchor('tar',[-.42,-4.35,.05]); A.anchor('mt',[.44,-4.43,.37]);
  A.note('The adult human skeleton has 206 bones: 80 in the axial skeleton (skull, vertebral column, sternum, ribs) and 126 in the appendicular skeleton (girdles and limbs). Each limb has 30 bones.');
 }};

/* ----- I PUC Ch 18: human brain ----- */
const wrink=(g,a,f,ridge)=>{ const p=g.attributes.position, v=new T.Vector3(); for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); const n=v.clone().normalize(); const d=ridge?a*Math.sin(v.y*f):a*Math.sin(v.x*f)*Math.sin(v.y*f*1.3+1)*Math.sin(v.z*f*.9+2); v.addScaledVector(n,d); p.setXYZ(i,v.x,v.y,v.z); } g.computeVertexNormals(); return g; };
MODELS['brain']={zoom:.82, t:'Nervous system: brain', pack:'systems', emoji:'🧠', ch:'I PUC Ch 18 · Neural Control and Coordination', slice:{n:[-1,0,0],on:true}, view:[1,.25,.4],
 build(A){ seed=181;
  A.part('cer','Cerebrum','The major part of the human brain. A deep cleft divides it into left and right cerebral hemispheres. Its outer layer, the cerebral cortex, is folded grey matter (neuron cell bodies) with motor, sensory and association areas; the inner white matter is made of myelinated fibres.','Which part of the brain is divided into left and right hemispheres by a deep cleft?');
  const cm=A.mat('cer','#f0b8b0'); [-1,1].forEach(s=>{ const g=wrink(sph(1,72,54),.045,10); g.scale(.68,.95,1.45); A.add('cer',at(new T.Mesh(g,cm),s*.72,.6,.1)); }); A.anchor('cer',[-.05,1.25,.55]);
  A.part('cc','Corpus callosum','A tract of nerve fibres that connects the left and right cerebral hemispheres.','Which tract of nerve fibres connects the two cerebral hemispheres?');
  A.add('cc',new T.Mesh(tube([V(0,.3,.95),V(0,.6,.55),V(0,.68,-.1),V(0,.58,-.6),V(0,.3,-.85)],.11,40,false,10),A.mat('cc','#f7f2e4'))); A.anchor('cc',[0,.7,-.05]);
  A.part('tha','Thalamus','The cerebrum wraps around it. It is a major coordinating centre for sensory and motor signalling.','Which part is the major coordinating centre for sensory and motor signalling?');
  const tm=A.mat('tha','#c9a3ff'); [-1,1].forEach(s=>A.add('tha',at(new T.Mesh(ell(.2,.18,.3),tm),s*.1,.18,-.12))); A.anchor('tha',[-.05,.2,-.12]);
  A.part('hyp','Hypothalamus','Lies at the base of the thalamus. It has centres that control body temperature and the urge for eating and drinking, and its neurosecretory cells secrete hypothalamic hormones.','Which part of the brain controls body temperature and the urge for eating and drinking?');
  A.add('hyp',at(new T.Mesh(ell(.13,.11,.17),A.mat('hyp','#ff9a8b')),0,-.1,.22)); A.anchor('hyp',[-.04,-.08,.25]);
  A.part('pit','Pituitary gland','Hangs from the hypothalamus by a stalk, in a bony cavity called the sella turcica. The hypothalamus regulates its secretions.','Which gland hangs from the hypothalamus by a stalk?');
  const ptm=A.mat('pit','#e0a93a'); A.add('pit',rod([0,-.18,.3],[0,-.4,.36],.03,ptm,6)); A.add('pit',at(new T.Mesh(ell(.12,.09,.11),ptm),0,-.48,.37)); A.anchor('pit',[-.04,-.48,.37]);
  A.part('pin','Pineal gland','On the dorsal side of the forebrain. It secretes melatonin, which regulates the 24-hour (diurnal) rhythm of the body.','Which gland on the dorsal side of the forebrain secretes melatonin?');
  A.add('pin',rot(at(new T.Mesh(new T.ConeGeometry(.06,.14,10),A.mat('pin','#7a5cc7')),0,.22,-.5),-1.9,0,0)); A.proxy('pin',[0,.22,-.5],.12); A.anchor('pin',[-.03,.22,-.5]);
  A.part('mb','Midbrain','Lies between the thalamus/hypothalamus of the forebrain and the pons of the hindbrain. A canal called the cerebral aqueduct passes through it.','Which part of the brain lies between the hypothalamus and the pons?');
  A.add('mb',rot(at(new T.Mesh(cyl(.2,.22,.42,20),A.mat('mb','#e8b48a')),0,-.15,-.28),-.35,0,0)); A.anchor('mb',[-.05,-.2,-.25]);
  A.part('cq','Corpora quadrigemina','Four round swellings (lobes) on the dorsal side of the midbrain.','What are the four round swellings on the dorsal side of the midbrain called?');
  const qm=A.mat('cq','#f2c94c'); [[-1,.02],[1,.02],[-1,-.13],[1,-.13]].forEach(([s,y])=>A.add('cq',at(new T.Mesh(sph(.065,12,10),qm),s*.08,y,-.5+y*.4))); A.anchor('cq',[-.05,-.05,-.54]);
  A.part('pons','Pons','Part of the hindbrain made of fibre tracts that interconnect different regions of the brain.','Which part of the hindbrain is made of fibre tracts that interconnect regions of the brain?');
  A.add('pons',at(new T.Mesh(ell(.3,.26,.26),A.mat('pons','#d98a6a')),0,-.52,-.12)); A.anchor('pons',[-.05,-.52,-.05]);
  A.part('cbl','Cerebellum','Part of the hindbrain with a very convoluted surface, which gives extra space for many more neurons.','Which part of the hindbrain has a very convoluted surface to hold more neurons?');
  { const g=wrink(sph(1,72,48),.035,28,true); g.scale(.95,.45,.55); A.add('cbl',at(new T.Mesh(g,A.mat('cbl','#e8a39a')),0,-.55,-1.0)); } A.anchor('cbl',[-.05,-.5,-1.15]);
  A.part('med','Medulla oblongata','Part of the hindbrain connected to the spinal cord. It has centres that control respiration, cardiovascular reflexes and gastric secretions.','Which part of the brain controls respiration and cardiovascular reflexes?');
  A.add('med',rot(at(new T.Mesh(cyl(.21,.15,.6,18),A.mat('med','#c97a5a')),0,-.95,-.3),.15,0,0)); A.anchor('med',[-.05,-.95,-.3]);
  A.part('sc','Spinal cord','Continues from the medulla oblongata. With the brain it forms the central nervous system (CNS).','With the brain, which structure forms the central nervous system?');
  A.add('sc',new T.Mesh(tube([V(0,-1.22,-.34),V(0,-1.8,-.4),V(0,-2.5,-.44)],.13,20,false,12),A.mat('sc','#f2d0b8'))); A.anchor('sc',[-.05,-2.0,-.42]);
  A.part('men','Cranial meninges','The brain is protected by the skull and covered by three cranial meninges: the outer dura mater, the very thin middle arachnoid, and the inner pia mater, which touches the brain tissue.','What are the three protective layers covering the brain called?',{shell:true});
  A.add('men',at(new T.Mesh(ell(1.5,1.3,1.72),A.mat('men','#bfe3ec',{opacity:.08})),0,.3,.0)); A.anchor('men',[-.05,1.62,-.5]);
  A.note('The right half is sliced away so you can see the midline. Forebrain: cerebrum, thalamus, hypothalamus. Hindbrain: pons, cerebellum, medulla. Midbrain, pons and medulla together form the brain stem.');
 }};

/* ----- I PUC Ch 19: endocrine system ----- */
MODELS['endocrine']={zoom:.8, t:'Endocrine system', pack:'systems', emoji:'🧪', ch:'I PUC Ch 19 · Chemical Coordination and Integration', view:[.35,.12,1],
 build(A){ seed=191; outline(A,false); const g=(k,col)=>A.mat(k,col), put=(k,m,geo,p)=>A.add(k,at(new T.Mesh(geo,m),...p));
  A.part('hyp','Hypothalamus','The basal part of the diencephalon (forebrain). Its neurosecretory cells make releasing and inhibiting hormones that regulate the pituitary.','Which part of the brain makes hormones that regulate the pituitary?');
  put('hyp',g('hyp','#ff9a8b'),sph(.075,14,10),[0,3.86,.04]); A.proxy('hyp',[0,3.86,.04],.12);
  A.part('pit','Pituitary gland','Sits in a bony cavity called the sella turcica, attached to the hypothalamus by a stalk. The adenohypophysis secretes GH, PRL, TSH, ACTH, LH and FSH; the neurohypophysis stores and releases oxytocin and vasopressin made by the hypothalamus.','Which gland sits in the sella turcica and is attached to the hypothalamus by a stalk?');
  { const m=g('pit','#e0a93a'); A.add('pit',rod([0,3.82,.07],[0,3.72,.11],.018,m,6)); put('pit',m,ell(.07,.055,.065),[0,3.68,.12]); A.proxy('pit',[0,3.68,.12],.11); }
  A.part('pin','Pineal gland','On the dorsal side of the forebrain. It secretes melatonin, which regulates the 24-hour (diurnal) rhythm of the body.','Which gland on the dorsal side of the forebrain secretes melatonin?');
  put('pin',g('pin','#7a5cc7'),sph(.05,12,8),[0,3.97,-.2]); A.proxy('pin',[0,3.97,-.2],.11);
  A.part('thy','Thyroid gland','Two lobes on either side of the trachea, joined by a thin flap of connective tissue called the isthmus. It secretes thyroxine (T4), triiodothyronine (T3) and thyrocalcitonin (TCT), which regulates blood calcium.','Which gland has two lobes joined by an isthmus on either side of the trachea?');
  { const m=g('thy','#d6455a'); [-1,1].forEach(s=>put('thy',m,ell(.08,.15,.06),[s*.11,3.0,.18])); A.add('thy',rod([-.08,2.95,.22],[.08,2.95,.22],.03,m,6)); }
  A.part('par','Parathyroid glands','Four glands on the back of the thyroid, one pair in each lobe. Parathyroid hormone (PTH) increases the Ca²⁺ level in the blood.','Which glands secrete a hormone that increases blood calcium?');
  { const m=g('par','#f2c94c'); [[-1,3.07],[1,3.07],[-1,2.93],[1,2.93]].forEach(([s,y])=>{ put('par',m,sph(.032,10,8),[s*.12,y,.11]); A.proxy('par',[s*.12,y,.11],.07); }); } A.anchor('par',[.12,3.07,.11]);
  A.part('thm','Thymus','A lobular gland between the lungs, behind the sternum on the ventral side of the aorta. Its thymosins help T-lymphocytes to differentiate, so it plays a major role in developing the immune system. It degenerates in old age.','Which gland behind the sternum helps T-lymphocytes to differentiate?');
  { const m=g('thm','#f0a3b5'); [-1,1].forEach(s=>put('thm',m,ell(.12,.25,.07),[s*.09,2.35,.38])); }
  A.part('hrt','Heart (ANF)','The atrial wall of the heart secretes a peptide hormone, atrial natriuretic factor (ANF), which decreases blood pressure.','Which hormone from the atrial wall of the heart decreases blood pressure?');
  A.add('hrt',rot(at(new T.Mesh(ell(.27,.34,.24),g('hrt','#c0504d')),.12,1.82,.15),0,0,.4));
  A.part('adr','Adrenal glands','One pair, at the anterior part of each kidney. The adrenal medulla secretes adrenaline and noradrenaline (emergency, fight-or-flight hormones); the adrenal cortex secretes corticoids such as cortisol and aldosterone.','Which glands secrete the emergency (fight or flight) hormones?');
  A.part('kid','Kidney (erythropoietin)','Juxtaglomerular cells of the kidney make the peptide hormone erythropoietin, which stimulates the formation of RBCs (erythropoiesis).','Which kidney hormone stimulates the formation of RBCs?');
  { const am=g('adr','#e0a93a'), km=g('kid','#9b3b3b'); [-1,1].forEach(s=>{ put('kid',km,ell(.17,.3,.13),[s*.45,.62,-.3]); A.add('adr',rot(at(new T.Mesh(new T.ConeGeometry(.12,.16,5),am),s*.43,.98,-.3),0,0,-s*.25)); }); } A.anchor('adr',[-.43,1.0,-.3]); A.anchor('kid',[.45,.5,-.3]);
  A.part('pan','Pancreas','A composite gland: it is both an exocrine and an endocrine gland.','Which gland is both exocrine and endocrine?');
  A.part('isl','Islets of Langerhans','The endocrine part of the pancreas: about 1 to 2 million islets, only 1–2% of the pancreatic tissue. α-cells secrete glucagon and β-cells secrete insulin.','Which clusters of cells in the pancreas secrete insulin and glucagon?');
  { const pts=[V(-.15,.75,.05),V(.15,.8,.02),V(.45,.88,-.03),V(.62,.95,-.08)], m=g('pan','#f0c36a'); A.add('pan',new T.Mesh(tube(pts,.075,30,false,10),m)); put('pan',m,sph(.11,14,10),[-.17,.73,.06]);
    const im=g('isl','#fff7c8'), cv=new T.CatmullRomCurve3(pts); for(let i=0;i<7;i++){ const q=cv.getPointAt(.08+i*.13); put('isl',im,sph(.028,8,6),[q.x,q.y+.05,q.z+.05]); A.proxy('isl',[q.x,q.y+.05,q.z+.05],.06); } }
  A.anchor('pan',[.45,.88,-.03]); A.anchor('isl',[.15,.85,.07]);
  A.part('ova','Ovaries (female)','A pair in the female abdomen. They make estrogen (from growing follicles) and progesterone (from the corpus luteum).','Which glands secrete estrogen and progesterone?');
  { const m=g('ova','#f2c9a0'); [-1,1].forEach(s=>put('ova',m,ell(.11,.07,.07),[s*.42,-.35,.05])); } A.anchor('ova',[-.42,-.35,.05]);
  A.part('tes','Testes (male)','A pair in the scrotal sac of males. Their Leydig (interstitial) cells make androgens, mainly testosterone.','Which glands make testosterone?');
  { const m=g('tes','#f3c1b5'); [-1,1].forEach(s=>put('tes',m,ell(.1,.14,.09),[s*.13,-1.12,.25])); } A.anchor('tes',[.13,-1.12,.25]);
  A.note('Endocrine glands have no ducts: they release hormones straight into the blood. The body is see-through so you can find each gland.');
 }};

/* ----- I PUC Ch 16: excretory (urinary) system ----- */
MODELS['urinary']={zoom:.78, t:'Excretory system', pack:'systems', emoji:'💧', ch:'I PUC Ch 16 · Excretory Products and their Elimination', view:[.25,.12,1],
 build(A){ seed=161; const K=V(-1.0,1.0,-.1), a=.45, b=.78, Cp=V(-.72,1.0,0);
  A.part('kid','Kidneys','Reddish-brown, bean-shaped organs between the levels of the last thoracic and third lumbar vertebrae, close to the dorsal inner wall of the abdominal cavity. Each is 10–12 cm long, 5–7 cm wide, 2–3 cm thick, weighs 120–170 g and has nearly one million nephrons.','Which bean-shaped organs lie between the last thoracic and third lumbar vertebrae?');
  const km=A.mat('kid','#9b3b3b'); A.add('kid',at(new T.Mesh(ell(a,b,.32),km),1.0,1.0,-.1)); { const hb=new T.SphereGeometry(1,40,30,PI,PI); hb.scale(a,b,.32); A.add('kid',at(new T.Mesh(hb,km),K.x,K.y,K.z)); }
  A.anchor('kid',[1.25,1.4,.1]);
  A.part('hil','Hilum','A notch at the centre of the inner concave surface of the kidney, through which the ureter, blood vessels and nerves enter.','Through which notch do the ureter, blood vessels and nerves enter the kidney?');
  A.add('hil',at(new T.Mesh(ell(.1,.2,.16),A.mat('hil','#4a1c1c')),.6,1.0,-.05)); A.anchor('hil',[.56,1.0,.05]);
  const z0=K.z+.002, flat=(pts,m,dz=0)=>{ const sh=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))); const me=new T.Mesh(new T.ShapeGeometry(sh),m); me.position.z=z0+dz; return me; };
  A.part('cap','Renal capsule','The tough outer layer of the kidney.','What is the tough outer layer of the kidney called?');
  { const r=new T.Mesh(new T.TorusGeometry(1,.035,8,64),A.mat('cap','#d9a08a')); r.scale.set(a,b,1); at(r,K.x,K.y,z0); A.add('cap',r); } A.anchor('cap',[K.x-a,K.y+.25,z0]);
  A.part('cor','Cortex','The outer zone inside the kidney. The Malpighian corpuscles, PCT and DCT of the nephrons lie in the cortex.','In which outer zone of the kidney do the Malpighian corpuscles lie?');
  { const d=new T.Mesh(new T.CircleGeometry(1,64),A.mat('cor','#b9534a')); d.scale.set(a*.97,b*.97,1); at(d,K.x,K.y,z0); A.add('cor',d); } A.anchor('cor',[K.x-.05,K.y+b*.86,z0]);
  A.part('med','Medullary pyramids','The inner zone, the medulla, is divided into a few conical masses called medullary pyramids, which project into the calyces.','What are the conical masses of the renal medulla called?');
  A.part('cob','Columns of Bertini','Extensions of the cortex between the medullary pyramids (renal columns).','What are the extensions of cortex between the medullary pyramids called?');
  A.part('pel','Renal pelvis & calyces','A broad funnel-shaped space inner to the hilum, with projections called calyces.','What is the broad funnel-shaped space inside the hilum called?');
  const mm=A.mat('med','#6e2433'), bm=A.mat('cob','#c9675c'), pm=A.mat('pel','#f2d8a0'), angs=[110,145,180,215,250].map(d=>d*PI/180);
  angs.forEach((t,i)=>{ const ap=[Cp.x+Math.cos(t)*.15,Cp.y+Math.sin(t)*.22], bs=[K.x+Math.cos(t)*a*.76,K.y+Math.sin(t)*b*.76], dx=bs[0]-ap[0], dy=bs[1]-ap[1], L=Math.hypot(dx,dy), px=-dy/L*.11, py=dx/L*.11;
    A.add('med',flat([ap,[bs[0]+px,bs[1]+py],[bs[0]-px,bs[1]-py]],mm,.004)); A.add('pel',at(new T.Mesh(new T.CircleGeometry(.055,16),pm),ap[0],ap[1],z0+.006));
    A.add('pel',flat([[Cp.x,Cp.y+.02],[ap[0],ap[1]+.025],[ap[0],ap[1]-.025],[Cp.x,Cp.y-.02]],pm,.005));
    if(i<angs.length-1){ const tm=(t+angs[i+1])/2, c1=[Cp.x+Math.cos(tm)*.2,Cp.y+Math.sin(tm)*.3], c2=[K.x+Math.cos(tm)*a*.9,K.y+Math.sin(tm)*b*.9]; A.add('cob',flat([[c1[0]-.02,c1[1]],[c2[0]-.03,c2[1]],[c2[0]+.03,c2[1]],[c1[0]+.02,c1[1]]].map(p=>p),bm,.003)); } });
  { const d=new T.Mesh(new T.CircleGeometry(1,32),pm); d.scale.set(.13,.2,1); at(d,Cp.x,Cp.y,z0+.007); A.add('pel',d); }
  const mid=(angs[1]+angs[2])/2; A.anchor('med',[Cp.x+Math.cos(angs[2])*.32,Cp.y,z0+.01]); A.anchor('cob',[Cp.x+Math.cos(mid)*.4,Cp.y+Math.sin(mid)*.55,z0+.01]); A.anchor('pel',[Cp.x,Cp.y,z0+.01]);
  A.part('adr','Adrenal glands','Endocrine glands that sit on the top (anterior part) of each kidney.','Which endocrine glands sit on top of each kidney?');
  { const m=A.mat('adr','#e0a93a'); [-1,1].forEach(s=>A.add('adr',rot(at(new T.Mesh(new T.ConeGeometry(.24,.3,5),m),s*.95,1.9,-.12),0,0,-s*.2))); } A.anchor('adr',[.95,1.95,-.1]);
  A.part('ao','Dorsal aorta','The main artery running down the back of the abdomen. It gives off a renal artery to each kidney.','From which main artery do the renal arteries arise?');
  A.add('ao',new T.Mesh(tube([V(.2,2.7,-.38),V(.2,1.0,-.38),V(.22,-1.3,-.36),V(.4,-1.7,-.3)],.12,30,false,12),A.mat('ao','#d8434f'))); A.anchor('ao',[.2,2.3,-.3]);
  A.part('ivc','Inferior vena cava','The large vein that receives the renal veins and takes blood back to the heart.','Which large vein receives blood from the renal veins?');
  A.add('ivc',new T.Mesh(tube([V(-.2,2.7,-.36),V(-.2,1.0,-.36),V(-.22,-1.3,-.34),V(-.4,-1.7,-.3)],.13,30,false,12),A.mat('ivc','#3f55b8'))); A.anchor('ivc',[-.2,2.3,-.28]);
  A.part('ra','Renal arteries','Bring blood from the dorsal aorta into each kidney for filtering.','Which vessels bring blood from the aorta into the kidneys?');
  { const m=A.mat('ra','#e04b57'); A.add('ra',new T.Mesh(tube([V(.2,1.1,-.36),V(.4,1.1,-.2),V(.6,1.08,-.08)],.05,16,false,8),m)); A.add('ra',new T.Mesh(tube([V(.2,1.1,-.36),V(-.2,1.12,-.15),V(-.56,1.08,-.08)],.05,20,false,8),m)); } A.anchor('ra',[.4,1.1,-.2]);
  A.part('rv','Renal veins','Carry filtered blood from each kidney to the inferior vena cava.','Which vessels carry blood from the kidneys to the inferior vena cava?');
  { const m=A.mat('rv','#4f6ad8'); A.add('rv',new T.Mesh(tube([V(-.56,.92,-.08),V(-.4,.92,-.2),V(-.2,.94,-.34)],.055,16,false,8),m)); A.add('rv',new T.Mesh(tube([V(.6,.92,-.08),V(.2,.9,-.12),V(-.2,.94,-.34)],.055,20,false,8),m)); } A.anchor('rv',[-.4,.9,-.2]);
  A.part('ure','Ureters','One from each kidney. They carry urine to the urinary bladder.','Which tubes carry urine from the kidneys to the urinary bladder?');
  { const m=A.mat('ure','#f3d27a'); [-1,1].forEach(s=>A.add('ure',new T.Mesh(tube([V(s*.6,.82,-.2),V(s*.55,.0,-.16),V(s*.48,-1.2,-.12),V(s*.32,-1.85,-.05)],.045,40,false,8),m))); } A.anchor('ure',[.55,-.2,-.1]);
  A.part('bla','Urinary bladder','Stores urine until the CNS gives a voluntary signal for its release (micturition).','Where is urine stored until micturition?');
  A.add('bla',at(new T.Mesh(ell(.6,.52,.5),A.mat('bla','#f2d57a',{opacity:.6})),0,-2.15,.1)); A.anchor('bla',[-.4,-2.0,.3]);
  A.part('uth','Urethra','Carries urine out of the body: the smooth muscles of the bladder contract and the urethral sphincter relaxes.','Through which tube is urine released from the bladder?');
  A.add('uth',new T.Mesh(tube([V(0,-2.6,.12),V(0,-3.0,.14),V(0,-3.35,.16)],.05,12,false,8),A.mat('uth','#f7e27a'))); A.anchor('uth',[0,-3.1,.15]);
  A.note('The kidney on the left of the screen is cut open to show the cortex, medullary pyramids, columns of Bertini and renal pelvis. An adult passes 1 to 1.5 litres of urine a day.');
 }};

/* ----- I PUC Ch 15: circulatory system (double circulation, animated) ----- */
MODELS['circulation']={zoom:.8, t:'Circulatory system', pack:'systems', emoji:'🩸', ch:'I PUC Ch 15 · Body Fluids and Circulation', view:[.3,.12,1],
 build(A){ seed=151; outline(A,true); const P=a=>a.map(p=>V(...p)), ves=(k,pts,r,m)=>A.add(k,new T.Mesh(tube(P(pts),r,Math.max(12,pts.length*10),false,8),m));
  A.part('rh','Right atrium & ventricle','The right side of the heart receives deoxygenated blood from the body through the venae cavae and pumps it into the pulmonary artery.','Which side of the heart pumps deoxygenated blood to the lungs?');
  A.add('rh',at(new T.Mesh(ell(.25,.32,.24),A.mat('rh','#5468cf')),-.04,1.82,.24));
  A.part('lh','Left atrium & ventricle','The left side of the heart receives oxygenated blood from the lungs through the pulmonary veins and pumps it into the aorta.','Which side of the heart pumps oxygenated blood into the aorta?');
  A.add('lh',at(new T.Mesh(ell(.26,.34,.24),A.mat('lh','#cf4a55')),.3,1.8,.14)); A.anchor('rh',[-.2,1.75,.4]); A.anchor('lh',[.45,1.7,.3]);
  A.part('cor','Coronary vessels','A special system of blood vessels that carries blood to and from the heart muscle (the coronary system).','Which vessels supply blood to the heart muscle itself?');
  { const m=A.mat('cor','#ff6b6b'); ves('cor',[[.12,2.05,.4],[.22,1.85,.38],[.26,1.6,.28]],.02,m); ves('cor',[[.0,2.02,.44],[-.18,1.82,.44],[-.16,1.56,.32]],.02,m); } A.anchor('cor',[.22,1.85,.39]);
  A.part('pa','Pulmonary artery','Carries deoxygenated blood from the right ventricle to the lungs.','Which artery carries deoxygenated blood to the lungs?');
  { const m=A.mat('pa','#4f6ad8'); ves('pa',[[0,2.06,.3],[.02,2.35,.22],[.4,2.38,.05],[.72,2.28,-.02]],.06,m); ves('pa',[[.02,2.35,.22],[-.4,2.38,.05],[-.72,2.28,-.02]],.06,m); } A.anchor('pa',[.4,2.38,.06]);
  A.part('lung','Lungs','In the lung capillaries blood gives up CO₂ and picks up O₂.','In which organs does blood pick up oxygen?');
  { const m=A.mat('lung','#f6a5b4',{opacity:.3}); [-1,1].forEach(s=>A.add('lung',at(new T.Mesh(ell(.42,.7,.32),m),s*.78,2.1,-.05))); } A.anchor('lung',[-.95,2.5,-.05]);
  A.part('pv','Pulmonary veins','Bring oxygenated blood from the lungs into the left atrium. Right ventricle → lungs → left atrium is the pulmonary circulation.','Which veins bring oxygenated blood into the left atrium?');
  { const m=A.mat('pv','#e2737b'); ves('pv',[[.75,1.92,-.08],[.4,1.95,-.05],[.28,1.98,.04]],.05,m); ves('pv',[[-.75,1.92,-.08],[-.3,1.94,-.1],[.15,1.96,-.05],[.28,1.98,.04]],.05,m); } A.anchor('pv',[-.35,1.94,-.1]);
  A.part('ao','Aorta & arteries','Oxygenated blood leaving the left ventricle through the aorta is carried by arteries, arterioles and capillaries to all the tissues (systemic circulation).','Which large artery carries oxygenated blood from the left ventricle to the body?');
  const aoP=[[.3,2.05,.18],[.2,2.55,.12],[.05,2.7,-.05],[0,2.55,-.25],[.1,2.0,-.3],[.12,.5,-.25],[.12,-.45,-.15]];
  { const m=A.mat('ao','#d8434f'); ves('ao',aoP,.09,m); [-1,1].forEach(s=>ves('ao',[[.12,-.45,-.15],[s*.38,-1.2,-.02],[s*.45,-2.6,0],[s*.45,-4.0,0]],.05,m)); ves('ao',[[.08,2.68,-.02],[.1,3.1,.05],[.1,3.75,.1]],.05,m); ves('ao',[[.12,.6,-.25],[.08,.3,.05],[.02,.05,.22]],.04,m); } A.anchor('ao',[.12,1.2,-.27]);
  A.part('vc','Veins & venae cavae','Deoxygenated blood from the tissues is collected by venules, veins and the superior and inferior venae cavae and emptied into the right atrium.','Which large veins empty deoxygenated blood into the right atrium?');
  { const m=A.mat('vc','#3f55b8'); ves('vc',[[-.1,3.75,.1],[-.12,3.1,.05],[-.12,2.55,.08],[-.1,2.1,.2]],.07,m); [-1,1].forEach(s=>ves('vc',[[s*.36,-4.0,-.08],[s*.34,-2.6,-.08],[s*.3,-1.2,-.1],[-.12,-.45,-.12]],.055,m)); ves('vc',[[-.12,-.45,-.12],[-.15,.6,-.15],[-.15,1.2,-.05],[-.1,1.62,.18]],.1,m); ves('vc',[[-.35,1.12,0],[-.25,1.18,-.05],[-.15,1.2,-.05]],.045,m); } A.anchor('vc',[-.15,.4,-.15]);
  A.part('cap','Capillaries','Very thin vessels in every tissue. Here nutrients, O₂ and other substances pass to the cells, and CO₂ and wastes are picked up.','In which thin vessels does exchange with the tissue cells take place?');
  { const m=A.mat('cap','#b05ad8'); [[0,3.98,.05],[.82,2.05,-.05],[-.82,2.05,-.05],[.42,-4.15,0],[-.42,-4.15,0],[.03,.05,.33]].forEach(p=>{ A.add('cap',at(new T.Mesh(new T.TorusKnotGeometry(.09,.012,60,6,2,3),m),...p)); A.proxy('cap',p,.13); }); } A.anchor('cap',[0,3.98,.05]);
  A.part('int','Intestine','Blood leaving the intestine carries absorbed food to the liver.','From which organ does the hepatic portal vein carry blood?');
  { const pts=[]; for(let i=0;i<=40;i++){ const u=i/40; pts.push(V(.42*Math.sin(u*PI*5),.25-u*.7,.25+.06*Math.cos(u*PI*9))); } A.add('int',new T.Mesh(tube(pts,.055,200,false,8),A.mat('int','#f0b27a'))); } A.anchor('int',[.42,-.1,.25]);
  A.part('hpv','Hepatic portal vein','Carries blood from the intestine to the liver before it is delivered to the systemic circulation (hepatic portal system).','Which vein carries blood from the intestine to the liver?');
  ves('hpv',[[-.05,.1,.3],[-.2,.45,.3],[-.38,.85,.25]],.045,A.mat('hpv','#9b6ad8')); A.anchor('hpv',[-.2,.45,.3]);
  A.part('liv','Liver','Receives blood from the intestine through the hepatic portal vein; the blood then goes to the inferior vena cava.','Which organ receives blood from the hepatic portal vein?');
  A.add('liv',rot(at(new T.Mesh(ell(.55,.3,.35),A.mat('liv','#8b3a3a',{opacity:.85})),-.45,.98,.15),0,0,.15)); A.anchor('liv',[-.75,1.0,.2]);
  // flowing blood cells (decoration)
  const red=A.mat('_rbc','#ff3b3b'), blue=A.mat('_dbc','#3b6bff'), paths=[], RV=[-.03,1.75,.3], LV=[.33,1.75,.18];
  const add=(pts,split,pul)=>{ const c=new T.CatmullRomCurve3(P(pts)), L=c.getLength(), n=Math.max(6,Math.round(L/.32)); let acc=0; const cum=[0]; for(let i=1;i<pts.length;i++){ acc+=V(...pts[i]).distanceTo(V(...pts[i-1])); cum.push(acc); }
    const sp=cum[split]/acc, dots=[]; for(let i=0;i<n;i++){ const m=new T.Mesh(sph(.045,8,6),red); A.deco(m); dots.push(m); } paths.push({c,L,n,sp,pul,dots}); };
  add([RV,[0,2.06,.3],[.02,2.35,.22],[.4,2.38,.05],[.72,2.28,-.02],[.88,2.05,-.05],[.75,1.92,-.08],[.4,1.95,-.05],[.28,1.98,.04],LV],5,1);
  add([RV,[0,2.06,.3],[.02,2.35,.22],[-.4,2.38,.05],[-.72,2.28,-.02],[-.88,2.05,-.05],[-.75,1.92,-.08],[-.3,1.94,-.1],[.15,1.96,-.05],[.28,1.98,.04],LV],5,1);
  add([LV,[.3,2.05,.18],[.2,2.55,.12],[.08,2.68,-.02],[.1,3.1,.05],[.1,3.75,.1],[0,3.98,.05],[-.1,3.75,.1],[-.12,3.1,.05],[-.12,2.55,.08],[-.1,2.1,.2],RV],6,0);
  [-1,1].forEach(s=>add([LV,...aoP.slice(0,6).slice(0),[.12,-.45,-.15],[s*.38,-1.2,-.02],[s*.45,-2.6,0],[s*.45,-4.0,0],[s*.42,-4.15,0],[s*.36,-4.0,-.08],[s*.34,-2.6,-.08],[s*.3,-1.2,-.1],[-.12,-.45,-.12],[-.15,.6,-.15],[-.15,1.2,-.05],[-.1,1.62,.18],RV],11,0));
  add([LV,...aoP.slice(0,5),[.12,.6,-.25],[.08,.3,.05],[.02,.05,.22],[-.05,.1,.3],[-.2,.45,.3],[-.38,.85,.25],[-.35,1.12,0],[-.15,1.2,-.05],[-.1,1.62,.18],RV],8,0);
  A.anim(t=>paths.forEach(p=>p.dots.forEach((d,i)=>{ const u=(i/p.n+t*.45/p.L)%1; d.position.copy(p.c.getPointAt(u)); const ox=p.pul?u>=p.sp:u<p.sp; d.material=ox?red:blue; })));
  A.note('Watch the blood flow: red is oxygenated, blue is deoxygenated. Blood passes through the heart twice in one full round (double circulation): pulmonary circulation to the lungs and systemic circulation to the body.');
 }};

/* ----- Digestive system (older NCERT XI chapter) ----- */
MODELS['digestive']={zoom:.8, t:'Digestive system', pack:'systems', emoji:'🍽️', ch:'Digestion and Absorption · older NCERT XI chapter (not in the current syllabus)', view:[.3,.1,1],
 build(A){ seed=163; outline(A,false); const P=a=>a.map(p=>V(...p)), ves=(k,pts,r,m,seg)=>A.add(k,new T.Mesh(tube(P(pts),r,seg||pts.length*12,false,10),m));
  A.part('tee','Teeth','An adult has 32 permanent teeth of four types: incisors, canines, premolars and molars (heterodont). Each sits in a socket of the jaw bone (thecodont), and two sets grow in a lifetime, milk and permanent (diphyodont). Dental formula: 2123/2123.','How many permanent teeth does an adult human have?');
  { const m=A.mat('tee','#fbf8ee'); [3.63,3.5].forEach(y=>{ for(let i=0;i<16;i++){ const a=-1.45+i*(2.9/15); const tt=new T.Mesh(new T.BoxGeometry(.035,.06,.05),m); tt.position.set(Math.sin(a)*.24,y,.26+Math.cos(a)*.2); tt.rotation.y=a; A.add('tee',tt); } }); A.proxy('tee',[0,3.57,.46],.12); } A.anchor('tee',[0,3.63,.46]);
  A.part('ton','Tongue','A freely movable muscular organ attached to the floor of the oral cavity by the frenulum. Its papillae bear taste buds.','Which muscular organ is attached to the floor of the mouth by the frenulum?');
  A.add('ton',at(new T.Mesh(ell(.16,.05,.22),A.mat('ton','#e86f86')),0,3.54,.28)); A.anchor('ton',[0,3.56,.36]);
  A.part('sal','Salivary glands','Three pairs: parotids (cheek), sub-maxillary/sub-mandibular (lower jaw) and sub-linguals (below the tongue). Saliva contains salivary amylase, which starts the digestion of starch.','Which three pairs of glands pour saliva into the buccal cavity?');
  { const m=A.mat('sal','#f0c36a'); [-1,1].forEach(s=>{ A.add('sal',at(new T.Mesh(ell(.09,.15,.07),m),s*.42,3.7,.1)); A.add('sal',at(new T.Mesh(ell(.08,.055,.07),m),s*.25,3.38,.24)); A.add('sal',at(new T.Mesh(ell(.07,.035,.045),m),s*.1,3.47,.36)); }); } A.anchor('sal',[-.42,3.72,.12]);
  A.part('pha','Pharynx','A short passage common to food and air. The oesophagus and the trachea open into it; the epiglottis stops food from entering the glottis.','Which short passage is common to food and air?');
  ves('pha',[[0,3.56,.22],[0,3.58,.04],[0,3.36,-.02],[0,3.2,-.05]],.075,A.mat('pha','#e39b8a')); A.anchor('pha',[0,3.45,-.02]);
  A.part('oes','Oesophagus','A thin, long tube that passes through the neck, thorax and diaphragm to the stomach. The gastro-oesophageal sphincter regulates its opening into the stomach.','Which tube passes through the neck, thorax and diaphragm to the stomach?');
  ves('oes',[[0,3.2,-.05],[0,2.6,-.15],[.02,2.0,-.2],[.1,1.55,-.1],[.2,1.38,0]],.055,A.mat('oes','#e8a090'),60); A.anchor('oes',[0,2.5,-.15]);
  A.part('sto','Stomach','A J-shaped bag in the upper left part of the abdominal cavity with four parts: cardiac, fundic, body and pyloric. The pyloric sphincter guards its opening into the duodenum.','Which J-shaped organ lies in the upper left part of the abdomen?');
  { const m=A.mat('sto','#e77b8c'), c=new T.CatmullRomCurve3(P([[.2,1.38,0],[.42,1.48,.02],[.62,1.36,.08],[.66,1.1,.14],[.5,.86,.2],[.22,.78,.22],[.05,.8,.22]])), R=[.09,.2,.26,.28,.24,.15,.08];
    for(let i=0;i<=28;i++){ const u=i/28, f=u*6, j=Math.min(5,Math.floor(f)), r=R[j]+(R[j+1]-R[j])*(f-j); A.add('sto',at(new T.Mesh(sph(r,18,14),m),...c.getPointAt(u).toArray())); } A.add('sto',at(new T.Mesh(sph(.19,18,14),m),.44,1.58,.02)); } A.anchor('sto',[.72,1.15,.2]);
  A.part('liv','Liver','The largest gland of the body, about 1.2–1.5 kg in an adult, just below the diaphragm, with two lobes. Its hepatic cells secrete bile.','Which is the largest gland of the human body?');
  { const m=A.mat('liv','#8b3a3a',{opacity:.8}); A.add('liv',rot(at(new T.Mesh(ell(.6,.36,.42),m),-.35,1.34,.1),0,0,.25)); A.add('liv',rot(at(new T.Mesh(ell(.38,.15,.28),m),.22,1.62,.18),0,0,-.2)); } A.anchor('liv',[-.75,1.45,.15]);
  A.part('gb','Gall bladder','A thin muscular sac that stores and concentrates bile. Its cystic duct joins the hepatic duct to form the common bile duct.','Where is bile stored and concentrated?');
  A.add('gb',rot(at(new T.Mesh(ell(.075,.13,.075),A.mat('gb','#4caf50')),-.3,1.0,.45),0,0,.5)); A.anchor('gb',[-.33,.95,.48]);
  A.part('hpd','Hepato-pancreatic duct','The common bile duct and the pancreatic duct open together into the duodenum as the hepato-pancreatic duct, guarded by the sphincter of Oddi.','Which duct, guarded by the sphincter of Oddi, opens into the duodenum?');
  { const m=A.mat('hpd','#7fbf3f'); ves('hpd',[[-.28,.92,.45],[-.2,.84,.38],[-.12,.72,.31],[-.1,.66,.29]],.022,m); ves('hpd',[[-.45,1.08,.3],[-.32,.95,.36],[-.2,.84,.38]],.02,m); } A.anchor('hpd',[-.16,.78,.35]);
  A.part('duo','Duodenum','The C-shaped first part of the small intestine.','Which C-shaped part is the first part of the small intestine?');
  ves('duo',[[.05,.8,.22],[-.12,.78,.26],[-.22,.62,.28],[-.2,.42,.28],[0,.35,.25],[.2,.4,.2],[.28,.48,.15]],.07,A.mat('duo','#f0a070'),80); A.anchor('duo',[-.24,.55,.3]);
  A.part('pan','Pancreas','An elongated gland between the limbs of the U-shaped duodenum. Its exocrine part secretes alkaline pancreatic juice with enzymes; its endocrine part secretes insulin and glucagon.','Which gland lies between the limbs of the duodenum?');
  { const m=A.mat('pan','#f0c36a'); ves('pan',[[-.1,.58,.17],[.15,.62,.12],[.4,.7,.05],[.58,.78,0]],.06,m); A.add('pan',at(new T.Mesh(sph(.09,14,10),m),-.1,.56,.18)); } A.anchor('pan',[.45,.72,.04]);
  const snake=(y0,y1,x0,x1,rows)=>{ const pts=[]; for(let r=0;r<rows;r++){ const y=y0+(y1-y0)*r/(rows-1); for(let k=0;k<=6;k++){ const u=k/6, x=r%2?x1+(x0-x1)*u:x0+(x1-x0)*u; pts.push(V(x,y+.025*Math.sin(k*2.1+r),.24+.07*Math.sin(k*1.7+r*2))); } } return pts; };
  A.part('jej','Jejunum','The long, coiled middle portion of the small intestine.','What is the long coiled middle portion of the small intestine called?');
  { const pts=[V(.28,.48,.15),...snake(.18,-.12,.45,-.05,4)]; A.add('jej',new T.Mesh(tube(pts,.045,260,false,8),A.mat('jej','#f6b48a'))); } A.anchor('jej',[.4,.06,.28]);
  A.part('ile','Ileum','The highly coiled last part of the small intestine. Its finger-like villi increase the surface for absorption. It opens into the large intestine.','Which highly coiled part of the small intestine opens into the large intestine?');
  { const pts=[...snake(-.22,-.6,.35,-.4,4),V(-.5,-.6,.28),V(-.56,-.6,.3)]; A.add('ile',new T.Mesh(tube(pts,.045,260,false,8),A.mat('ile','#eea27a'))); } A.anchor('ile',[0,-.42,.3]);
  A.part('cae','Caecum','A small blind sac of the large intestine that hosts some symbiotic micro-organisms.','Which blind sac hosts symbiotic micro-organisms?');
  A.add('cae',at(new T.Mesh(sph(.12,14,10),A.mat('cae','#c98a5a')),-.6,-.66,.3)); A.anchor('cae',[-.7,-.66,.3]);
  A.part('app','Vermiform appendix','A narrow, finger-like tubular projection from the caecum. It is a vestigial organ.','Which vestigial organ arises from the caecum?');
  ves('app',[[-.6,-.76,.32],[-.57,-.88,.35],[-.5,-.97,.33]],.025,A.mat('app','#b07a4a')); A.anchor('app',[-.52,-.95,.34]);
  A.part('col','Colon','Has ascending, transverse and descending parts. The large intestine absorbs some water, minerals and certain drugs, and its mucus helps the waste pass easily.','Which part of the large intestine has ascending, transverse and descending parts?');
  ves('col',[[-.6,-.58,.3],[-.66,-.1,.32],[-.62,.3,.38],[-.35,.33,.46],[0,.28,.49],[.38,.33,.46],[.62,.32,.38],[.67,-.1,.32],[.62,-.56,.3],[.4,-.8,.24],[.12,-.88,.14]],.1,A.mat('col','#c98a5a'),160); A.anchor('col',[0,.28,.55]);
  A.part('rec','Rectum & anus','The descending colon opens into the rectum, where faeces are stored until they are passed out through the anus (defaecation).','Where are faeces stored before defaecation?');
  { const m=A.mat('rec','#a8704a'); ves('rec',[[.12,-.88,.14],[.02,-1.0,.02],[0,-1.25,-.04]],.09,m); A.add('rec',rot(at(new T.Mesh(new T.TorusGeometry(.07,.025,8,20),m),0,-1.3,-.05),PI/2,0,0)); } A.anchor('rec',[0,-1.15,-.02]);
  A.note('Path of food: mouth → pharynx → oesophagus → stomach → duodenum → jejunum → ileum → caecum → colon → rectum → anus. (This chapter is in the older NCERT edition; it is not in the current I PUC syllabus.)');
 }};

window.PACKS=[['cell','🧫 Cell in 3D','I PUC Ch 8 & 10'],['plant','🌱 Plant anatomy in 3D','I PUC Ch 6'],['systems','🧍 Human body systems in 3D','I PUC Ch 14–19'],['body','🫀 Organs & tissues in 3D','I PUC Ch 15–18'],['dna','🧬 DNA in 3D','II PUC Ch 5'],['repro','🌸 Reproduction in 3D','II PUC Ch 1 & 2'],['micro','🦠 Microbes & Immunity in 3D','I PUC Ch 2, 8 · II PUC Ch 5, 7'],['eco','🌍 Ecology in 3D','II PUC Ch 12']];
})();
