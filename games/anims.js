/* BAIO Biology Animations: step-by-step pathway animations (SVG). Facts follow NCERT Class XI
   (Ch 8 Cell, Ch 11 Photosynthesis in Higher Plants, Ch 12 Respiration in Plants).
   Each animation: {t, emoji, grp, ch, vb:[w,h], tally:[keys], items:[...], steps:[{cap, act:[...]}], quiz:[[q, right, wrong, wrong, wrong]]}
   Items:  box(id,x,y,text,colour,{w,h})  arr(id,points,colour)  txt(id,x,y,text,{cls})  raw(id,svg,{cx,cy})   (centre coordinates)
   Actions: ['show',ids…] ['hide',ids…] ['draw',ids…] ['hl',ids…] ['spin',id] ['add',key,n] ['flow',label,points,colour,{n,dot}] */
(function(){
const A = window.ANIMS = {};
window.ANIM_GROUPS = [['resp','🔥 Respiration in plants','I PUC Ch 12'],['ps','🌿 Photosynthesis in higher plants','I PUC Ch 11'],['cell','🧫 Cell: the unit of life','I PUC Ch 8']];
const box=(id,x,y,t,c,o={})=>({id,k:'box',x,y,t,c:c||'ln',w:o.w||150,h:o.h||(String(t).includes('\n')?34:28),on:o.on,fs:o.fs});
const arr=(id,pts,c,o={})=>({id,k:'arr',pts,c:c||'ln',on:o.on,dash:o.dash});
const txt=(id,x,y,t,o={})=>({id,k:'txt',x,y,t,cls:o.cls||'tx',on:o.on,a:o.a});
const raw=(id,svg,o={})=>({id,k:'raw',svg,on:o.on,cx:o.cx,cy:o.cy});
const rad=d=>d*Math.PI/180, P=(cx,cy,R,d)=>[+(cx+R*Math.sin(rad(d))).toFixed(1),+(cy-R*Math.cos(rad(d))).toFixed(1)];
const arc=(cx,cy,R,a0,a1,n=18)=>{ const o=[]; for(let i=0;i<=n;i++) o.push(P(cx,cy,R,a0+(a1-a0)*i/n)); return o; };
const C={sug:'#e0a93a',acid:'#13b5a0',en:'#ff8a3d',nad:'#3fae6a',fad:'#2b9bd8',co2:'#8a94a6',o2:'#4a8fe0',h:'#ec4f9a',e:'#e8b400',enz:'#9b6ad8',ln:'#8a94a6',red:'#e05d5d',grn:'#3fae6a'};
window.ANIM_COL=C;
const memb=(y0,y1,lbl,ly)=>`<rect x="0" y="${y0}" width="400" height="${y1-y0}" fill="${C.sug}" fill-opacity=".14"/><line x1="0" y1="${y0}" x2="400" y2="${y0}" stroke="${C.sug}" stroke-width="2.5"/><line x1="0" y1="${y1}" x2="400" y2="${y1}" stroke="${C.sug}" stroke-width="2.5"/><text class="tx sm" x="4" y="${ly}">${lbl}</text>`;
const cx_=(x,y,w,h,c,l,fs=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="2"/><text class="tx b" x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" style="font-size:${fs}px">${l}</text>`;
const dot=(x,y,r,c,l,fs=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2"/><text class="tx b" x="${x}" y="${y+3}" text-anchor="middle" style="font-size:${fs}px">${l}</text>`;
const hs=(pts)=>pts.map(([x,y])=>`<text class="hion" x="${x}" y="${y}">H⁺</text>`).join('');

/* ===================== 1. GLYCOLYSIS ===================== */
A.glycolysis={t:'Glycolysis', emoji:'🍬', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants', vb:[400,552], tally:['ATP used','ATP made','NADH'],
 items:[ txt('loc',392,18,'Cytoplasm',{a:'end',cls:'tx sm'}),
  box('g1',140,28,'Glucose (6C)','sug',{w:230}), arr('a1',[[140,43],[140,66]]), box('e1',330,55,'ATP → ADP','en',{w:110,h:24}),
  box('g2',140,82,'Glucose-6-phosphate','sug',{w:230}), arr('a2',[[140,97],[140,118]]),
  box('g3',140,134,'Fructose-6-phosphate','sug',{w:230}), arr('a3',[[140,149],[140,170]]), box('e2',330,160,'ATP → ADP','en',{w:110,h:24}),
  box('g4',140,186,'Fructose-1,6-bisphosphate','sug',{w:230}),
  arr('a4a',[[120,201],[100,231]]), arr('a4b',[[170,201],[290,231]]),
  box('g5a',100,250,'3-phosphoglyceraldehyde\n(PGAL, 3C)','sug',{w:180}), box('g5b',300,250,'Dihydroxyacetone\nphosphate (DHAP, 3C)','sug',{w:168}), arr('a4c',[[215,250],[193,250]]),
  txt('x2',12,290,'× 2',{a:'start',cls:'tx big'}),
  arr('a5',[[100,268],[100,297]]), box('g6',100,316,'1,3-bisphosphoglycerate\n(BPGA)','acid',{w:180}), box('e3',300,283,'NAD⁺ → NADH + H⁺','nad',{w:150,h:24}), txt('pi',300,307,'+ inorganic phosphate (Pi)',{cls:'tx sm'}),
  arr('a6',[[100,334],[100,354]]), box('g7',100,370,'3-phosphoglyceric acid (PGA)','acid',{w:186}), box('e4',300,344,'ADP → ATP','en',{w:110,h:24}),
  arr('a7',[[100,385],[100,405]]), box('g8',100,420,'2-phosphoglycerate','acid',{w:186}),
  arr('a8',[[100,435],[100,455]]), box('g9',100,470,'Phosphoenolpyruvate (PEP)','acid',{w:186}), box('e5',300,446,'− H₂O','o2',{w:80,h:24}),
  arr('a9',[[100,485],[100,505]]), box('g10',100,522,'Pyruvic acid (3C)','acid',{w:186}), box('e6',300,495,'ADP → ATP','en',{w:110,h:24}),
  box('sum',300,532,'Net: 2 ATP + 2 NADH','en',{w:166,h:26}) ],
 steps:[
  {cap:'<b>Glycolysis</b> (the EMP pathway) happens in the <b>cytoplasm</b>. One glucose (6C) is split into two molecules of pyruvic acid (3C).', act:[['show','g1','loc']]},
  {cap:'Glucose is phosphorylated to <b>glucose-6-phosphate</b> by the enzyme <b>hexokinase</b>. One ATP is used.', act:[['draw','a1'],['show','e1','g2'],['flow','ATP',[[272,55],[150,55]],'en'],['add','ATP used',1]]},
  {cap:'Glucose-6-phosphate is isomerised to <b>fructose-6-phosphate</b>.', act:[['draw','a2'],['show','g3']]},
  {cap:'Fructose-6-phosphate is phosphorylated to <b>fructose-1,6-bisphosphate</b>. A second ATP is used.', act:[['draw','a3'],['show','e2','g4'],['flow','ATP',[[272,160],[150,160]],'en'],['add','ATP used',1]]},
  {cap:'Fructose-1,6-bisphosphate splits into two 3-carbon molecules, <b>DHAP</b> and <b>PGAL</b>. DHAP is converted to PGAL, so every step from here happens <b>twice</b> per glucose.', act:[['draw','a4a','a4b'],['show','g5a','g5b'],['draw','a4c']]},
  {cap:'PGAL is oxidised and takes up inorganic phosphate to form <b>BPGA</b>. NAD⁺ is reduced to <b>NADH + H⁺</b>: 2 NADH per glucose.', act:[['show','x2'],['draw','a5'],['show','g6','e3','pi'],['flow','NADH',[[226,283],[115,283]],'nad'],['add','NADH',2]]},
  {cap:'BPGA → <b>3-phosphoglyceric acid (PGA)</b>. This step releases energy, which is trapped as <b>ATP</b>: 2 ATP per glucose.', act:[['draw','a6'],['show','g7','e4'],['flow','ATP',[[118,344],[245,344]],'en'],['add','ATP made',2]]},
  {cap:'PGA is converted to <b>2-phosphoglycerate</b>.', act:[['draw','a7'],['show','g8']]},
  {cap:'Water is removed, forming <b>phosphoenolpyruvate (PEP)</b>.', act:[['draw','a8'],['show','g9','e5'],['flow','H₂O',[[118,446],[260,446]],'o2']]},
  {cap:'PEP → <b>pyruvic acid</b>. Another ATP is made: 2 ATP per glucose.', act:[['draw','a9'],['show','g10','e6'],['flow','ATP',[[118,495],[245,495]],'en'],['add','ATP made',2]]},
  {cap:'Per glucose: <b>2 pyruvic acid</b>, 4 ATP made − 2 ATP used = <b>net 2 ATP</b>, and <b>2 NADH + H⁺</b>. Pyruvic acid is the key product; its fate depends on the cell’s needs (aerobic respiration or fermentation).', act:[['hl','g10'],['show','sum']]}],
 quiz:[['Where does glycolysis take place?','Cytoplasm','Mitochondrial matrix','Inner mitochondrial membrane','Stroma of chloroplast'],
  ['What is the net gain of ATP from glycolysis of one glucose?','2','4','36','8'],
  ['Which enzyme converts glucose to glucose-6-phosphate?','Hexokinase','Pyruvate dehydrogenase','Citrate synthase','RuBisCO']]};

/* ===================== 2. KREBS CYCLE ===================== */
{ const cx=200, cy=350, R=125, N={oaa:322,cit:38,iso:85,akg:132,suc:180,sa:228,mal:275}, at=k=>P(cx,cy,R,N[k]), O=(a)=>P(cx,cy,176,a);
  const nd=(id,k,t,c)=>{ const [x,y]=at(k); return box(id,x,y,t,c||'acid',{w:92,h:34}); }, ar=(id,a,b)=>arr(id,arc(cx,cy,R,N[a]+17,(N[b]<N[a]?N[b]+360:N[b])-17));
  const out=(id,a,b,t,c)=>{ const m=(N[a]+N[b])/2, [x,y]=O(m); return box(id,x,y,t,c,{w:62,h:34}); };
  const fl=(a,b,lbl,c)=>{ const m=(N[a]+N[b])/2; return ['flow',lbl,[P(cx,cy,R+6,m),P(cx,cy,166,m)],c]; };
A.krebs={t:'Krebs cycle', emoji:'🔄', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants', vb:[400,540], tally:['CO₂','NADH','FADH₂','ATP'],
 items:[ box('pyr',200,26,'Pyruvic acid (3C)','acid',{w:150}), arr('la',[[200,41],[200,84]]), box('nl',68,62,'NAD⁺ → NADH + H⁺','nad',{w:128,h:24}), box('cl',318,62,'CO₂','co2',{w:56,h:24}), txt('coa',212,66,'+ CoA',{a:'start',cls:'tx sm'}),
  box('acc',200,100,'Acetyl CoA (2C)','acid',{w:150}), arr('ai',[[200,115],[200,218]]),
  txt('c1',200,342,'Krebs cycle',{cls:'tx b'}), txt('c2',200,360,'(citric acid / TCA cycle)',{cls:'tx sm'}), txt('c3',200,378,'mitochondrial matrix',{cls:'tx sm'}),
  nd('oaa','oaa','Oxaloacetic\nacid (4C)'), nd('cit','cit','Citric acid\n(6C)','sug'), nd('iso','iso','Isocitrate\n(6C)','sug'), nd('akg','akg','α-ketoglutaric\nacid (5C)'), nd('suc','suc','Succinyl CoA\n(4C)'), nd('sa','sa','Succinic acid\n(4C)'), nd('mal','mal','Malic acid\n(4C)'),
  arr('r0',arc(cx,cy,R,N.oaa+17,N.cit+360-17)), ar('r1','cit','iso'), ar('r2','iso','akg'), ar('r3','akg','suc'), ar('r4','suc','sa'), ar('r5','sa','mal'), ar('r6','mal','oaa'),
  out('o1','iso','akg','NADH\n+ CO₂','nad'), out('o2','akg','suc','NADH\n+ CO₂','nad'), out('o3','suc','sa','GTP\n→ ATP','en'), out('o4','sa','mal','FADH₂','fad'), out('o5','mal','oaa','NADH','nad') ],
 steps:[
  {cap:'Pyruvic acid from glycolysis enters the <b>mitochondrial matrix</b>.', act:[['show','pyr']]},
  {cap:'<b>Link reaction</b>: pyruvic acid undergoes oxidative decarboxylation (pyruvate dehydrogenase, with NAD⁺ and coenzyme A) to <b>acetyl CoA (2C)</b>. One CO₂ and one NADH + H⁺ form.', act:[['draw','la'],['show','nl','cl','coa','acc'],['flow','CO₂',[[205,62],[290,62]],'co2'],['add','CO₂',1],['add','NADH',1]]},
  {cap:'Acetyl CoA (2C) condenses with <b>oxaloacetic acid (OAA, 4C)</b> and water to form <b>citric acid (6C)</b>. Enzyme: <b>citrate synthase</b>; CoA is released.', act:[['show','oaa','c1','c2','c3'],['draw','ai','r0'],['show','cit'],['flow','2C',[[200,120],[200,222]],'acid']]},
  {cap:'Citric acid is isomerised to <b>isocitrate (6C)</b>.', act:[['draw','r1'],['show','iso'],['flow','',arc(cx,cy,R,N.cit+17,N.iso-17),'sug',{dot:1}]]},
  {cap:'First decarboxylation: isocitrate → <b>α-ketoglutaric acid (5C)</b>. CO₂ is released and NAD⁺ → NADH + H⁺.', act:[['draw','r2'],['show','akg','o1'],fl('iso','akg','CO₂','co2'),['add','CO₂',1],['add','NADH',1]]},
  {cap:'Second decarboxylation: α-ketoglutaric acid → <b>succinyl CoA (4C)</b>. Another CO₂ and NADH + H⁺.', act:[['draw','r3'],['show','suc','o2'],fl('akg','suc','CO₂','co2'),['add','CO₂',1],['add','NADH',1]]},
  {cap:'Succinyl CoA → <b>succinic acid</b>. One <b>GTP</b> is made (substrate-level phosphorylation); in a coupled reaction GTP → GDP while ADP → <b>ATP</b>.', act:[['draw','r4'],['show','sa','o3'],fl('suc','sa','ATP','en'),['add','ATP',1]]},
  {cap:'Succinic acid → <b>malic acid</b>. FAD is reduced to <b>FADH₂</b>.', act:[['draw','r5'],['show','mal','o4'],fl('sa','mal','FADH₂','fad'),['add','FADH₂',1]]},
  {cap:'Malic acid → <b>oxaloacetic acid</b>; NAD⁺ → NADH + H⁺. OAA is regenerated, so the cycle continues.', act:[['draw','r6'],['show','o5'],fl('mal','oaa','NADH','nad'),['add','NADH',1],['hl','oaa']]},
  {cap:'Per pyruvic acid: <b>3 CO₂, 4 NADH + H⁺, 1 FADH₂ and 1 ATP</b>. One glucose gives two pyruvic acids, so the cycle turns <b>twice per glucose</b>. NADH and FADH₂ now go to the electron transport system.', act:[['hl','o1','o2','o3','o4','o5']]}],
 quiz:[['Which 4-carbon compound accepts acetyl CoA in the Krebs cycle?','Oxaloacetic acid','Malic acid','Succinic acid','α-ketoglutaric acid'],
  ['How many NADH + H⁺ form per pyruvic acid (link reaction + Krebs cycle)?','4','3','2','1'],
  ['At which step is GTP made?','Succinyl CoA → succinic acid','Citric acid → isocitrate','Malic acid → oxaloacetic acid','Pyruvic acid → acetyl CoA']]};
}

/* ===================== 3. ELECTRON TRANSPORT CHAIN ===================== */
A.etc={t:'Electron transport chain', emoji:'⚡', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants', vb:[400,520], tally:['H⁺ pumped','ATP'],
 items:[ raw('bg',memb(240,300,'inner mitochondrial membrane',342)+`<text class="tx sm" x="200" y="24" text-anchor="middle">INTERMEMBRANE SPACE</text><text class="tx sm" x="200" y="352" text-anchor="middle">MATRIX</text>`
   +cx_(30,215,50,110,C.enz,'I')+cx_(106,262,38,62,C.enz,'II',12)+dot(165,270,14,C.sug,'UQ')+cx_(190,215,48,110,C.enz,'III')+dot(250,224,14,C.red,'cyt c',8)+cx_(268,215,48,110,C.enz,'IV')
   +`<rect x="335" y="240" width="40" height="60" rx="8" fill="${C.acid}" fill-opacity=".3" stroke="${C.acid}" stroke-width="2"/><text class="tx b" x="355" y="275" text-anchor="middle" style="font-size:11px">F₀</text><rect x="351" y="300" width="8" height="22" fill="${C.acid}"/>
     <text class="tx sm" x="360" y="206" text-anchor="middle">ATP synthase</text>`,{on:1}),
  raw('f1',`<circle cx="355" cy="350" r="28" fill="${C.acid}" fill-opacity=".3" stroke="${C.acid}" stroke-width="2"/><path d="M355 350 L355 324 M355 350 L378 363 M355 350 L332 363" stroke="${C.acid}" stroke-width="3"/>`,{on:1,cx:355,cy:350}), txt('f1l',391,354,'F₁',{cls:'tx b',on:1}),
  box('nadh',55,412,'NADH → NAD⁺','nad',{w:104,h:24}), box('fadh',135,452,'FADH₂ → FAD','fad',{w:100,h:24}),
  box('o2',262,424,'½O₂ + 2H⁺ + 2e⁻ → H₂O','o2',{w:150,h:24}), box('atp',345,470,'ADP + Pi → ATP','en',{w:106,h:24}),
  raw('hp1',hs([[40,150],[70,180],[30,105]])), raw('hp2',hs([[195,150],[225,185],[215,110],[180,80]])), raw('hp3',hs([[275,150],[300,175],[290,100],[255,70]])),
  txt('g',200,58,'high H⁺: proton gradient',{cls:'tx b'}),
  box('sum',200,500,'1 NADH → 3 ATP · 1 FADH₂ → 2 ATP','en',{w:230,h:24}) ],
 steps:[
  {cap:'The <b>electron transport system</b> is in the <b>inner mitochondrial membrane</b>. It passes electrons from NADH and FADH₂ to oxygen; the energy released is used to make ATP (<b>oxidative phosphorylation</b>).', act:[]},
  {cap:'NADH from the matrix is oxidised by <b>NADH dehydrogenase (complex I)</b>. Its electrons pass to <b>ubiquinone (UQ)</b>, and protons (H⁺) are pumped into the intermembrane space.', act:[['show','nadh'],['flow','e⁻',[[55,399],[55,280],[151,270]],'e',{n:3}],['flow','H⁺',[[45,340],[45,190]],'h',{n:2}],['show','hp1'],['add','H⁺ pumped',2]]},
  {cap:'Ubiquinone also receives electrons from <b>FADH₂</b> through <b>complex II</b>; FADH₂ comes from the citric acid cycle (oxidation of succinate).', act:[['show','fadh'],['flow','e⁻',[[130,439],[126,300],[152,272]],'e',{n:2}]]},
  {cap:'Reduced ubiquinone (ubiquinol) passes electrons to <b>cytochrome c</b> through the <b>cytochrome bc₁ complex (complex III)</b>. More H⁺ are pumped out.', act:[['flow','e⁻',[[178,270],[214,270],[240,232]],'e',{n:3}],['flow','H⁺',[[205,350],[205,190]],'h',{n:2}],['show','hp2'],['add','H⁺ pumped',2]]},
  {cap:'Cytochrome c, a small mobile protein on the outer surface of the inner membrane, carries electrons to <b>complex IV, cytochrome c oxidase</b> (cytochromes a and a₃ and two copper centres). More H⁺ are pumped.', act:[['flow','e⁻',[[262,230],[292,262]],'e',{n:2}],['flow','H⁺',[[282,350],[282,190]],'h',{n:2}],['show','hp3'],['add','H⁺ pumped',2]]},
  {cap:'<b>Oxygen is the final hydrogen acceptor</b>: it takes up the electrons and H⁺ to form <b>water</b>. Oxygen acts only at this last stage of respiration.', act:[['flow','e⁻',[[292,300],[280,410]],'e',{n:2}],['show','o2']]},
  {cap:'The pumped protons collect in the intermembrane space, building a <b>proton gradient</b> across the inner membrane.', act:[['show','g'],['hl','hp1','hp2','hp3']]},
  {cap:'Protons flow back into the matrix through <b>F₀</b>, the channel of <b>ATP synthase (complex V)</b>. For each ATP made, <b>4 H⁺</b> pass through F₀ (from the intermembrane space to the matrix); the <b>F₁</b> headpiece makes ATP from ADP + Pi.', act:[['flow','H⁺',[[355,120],[355,246],[355,320],[355,382]],'h',{n:4}],['spin','f1'],['show','atp'],['add','ATP',1]]},
  {cap:'Oxidation of one <b>NADH gives 3 ATP</b> and one <b>FADH₂ gives 2 ATP</b>. In aerobic respiration, a net gain of <b>38 ATP</b> per glucose is possible (under the textbook’s assumptions).', act:[['show','sum'],['spin','f1']]}],
 quiz:[['What is the final hydrogen (electron) acceptor in the electron transport system?','Oxygen','NAD⁺','Cytochrome c','Ubiquinone'],
  ['Which mobile carrier moves electrons between complex III and complex IV?','Cytochrome c','Ubiquinone','FADH₂','The F₁ headpiece'],
  ['How many ATP are made by the oxidation of one NADH?','3','2','1','4']]};

/* ===================== 4. CHEMIOSMOSIS (CHLOROPLAST) ===================== */
A.chemiosmosis={t:'Chemiosmotic hypothesis', emoji:'🔋', grp:'ps', ch:'I PUC Ch 11 · Photosynthesis in Higher Plants', vb:[400,520], tally:['NADPH','ATP'],
 items:[ raw('bg',memb(215,275,'thylakoid membrane',306)+`<text class="tx sm" x="8" y="22">STROMA</text><text class="tx sm" x="8" y="510">LUMEN (inside the thylakoid)</text>`
   +cx_(14,195,54,100,C.grn,'PS II',12)+dot(90,245,13,C.sug,'PQ')+cx_(110,195,42,100,C.enz,'Cyt\u00a0b₆f',10)+dot(172,292,12,C.o2,'PC')+cx_(188,195,50,100,C.grn,'PS I',12)+dot(254,188,12,C.red,'Fd')
   +cx_(266,158,40,56,C.nad,'NADP\nred.',9)+`<text class="tx sm" x="278" y="150" text-anchor="middle">NADP reductase</text><rect x="330" y="215" width="40" height="60" rx="8" fill="${C.acid}" fill-opacity=".3" stroke="${C.acid}" stroke-width="2"/><text class="tx b" x="350" y="250" text-anchor="middle" style="font-size:11px">CF₀</text><rect x="346" y="186" width="8" height="29" fill="${C.acid}"/>`,{on:1}),
  raw('cf1',`<circle cx="350" cy="160" r="27" fill="${C.acid}" fill-opacity=".3" stroke="${C.acid}" stroke-width="2"/><path d="M350 160 L350 134 M350 160 L372 173 M350 160 L328 173" stroke="${C.acid}" stroke-width="3"/>`,{on:1,cx:350,cy:160}),
  txt('cf1l',391,164,'CF₁',{cls:'tx b',on:1}),
  raw('l1',`<path d="M41 70 q6 8 0 16 q-6 8 0 16 q6 8 0 16 q-6 8 0 16 q6 8 0 16" fill="none" stroke="${C.e}" stroke-width="3"/><path d="M34 158 L41 172 L48 158" fill="${C.e}"/><text class="tx b" x="41" y="62" text-anchor="middle">Light</text>`),
  raw('l2',`<path d="M226 70 q6 8 0 16 q-6 8 0 16 q6 8 0 16 q-6 8 0 16 q6 8 0 16" fill="none" stroke="${C.e}" stroke-width="3"/><path d="M219 158 L226 172 L233 158" fill="${C.e}"/><text class="tx b" x="226" y="62" text-anchor="middle">Light</text>`),
  box('ws',80,330,'2H₂O → 4H⁺ + O₂ + 4e⁻','o2',{w:150,h:24}),
  raw('hpA',hs([[30,385],[70,405],[110,380],[50,440]])), raw('hpB',hs([[150,390],[185,420],[140,450],[200,370]])), raw('hpC',hs([[240,400],[280,430],[230,460],[300,380],[95,470]])),
  box('nadph',292,112,'NADP⁺ + H⁺ → NADPH','nad',{w:100,h:22,fs:9}), box('atp',355,66,'ADP + Pi → ATP','en',{w:86,h:24,fs:10}),
  txt('lo',200,494,'many H⁺ · low pH',{cls:'tx b'}), txt('fw',150,40,'fewer H⁺',{cls:'tx b'}),
  box('cal',290,30,'→ Calvin cycle (stroma)','sug',{w:170,h:24}) ],
 steps:[
  {cap:'The <b>chemiosmotic hypothesis</b> explains how ATP is made in the chloroplast. Chemiosmosis needs a <b>membrane</b>, a <b>proton pump</b>, a <b>proton gradient</b> and <b>ATP synthase</b>.', act:[]},
  {cap:'Light excites <b>photosystem II</b>. Water is split on the <b>inner side</b> of the membrane, so its protons (H⁺) collect in the <b>lumen</b>; O₂ is released.', act:[['show','l1','ws'],['flow','H⁺',[[80,345],[80,400]],'h',{n:3}],['show','hpA']]},
  {cap:'Electrons move from PS II through the chain. The hydrogen carrier (plastoquinone, <b>PQ</b>) picks up a <b>proton from the stroma</b> with each electron and releases it into the <b>lumen</b>.', act:[['flow','e⁻',[[41,245],[77,245]],'e',{n:2}],['flow','H⁺',[[90,90],[90,232],[130,250],[140,400]],'h',{n:3}],['show','hpB']]},
  {cap:'Electrons pass through the cytochrome complex and plastocyanin (<b>PC</b>) to <b>photosystem I</b>, which is excited by light again; they then go to ferredoxin (<b>Fd</b>).', act:[['show','l2'],['flow','e⁻',[[131,262],[172,292],[213,250],[254,188]],'e',{n:3}]]},
  {cap:'<b>NADP reductase</b> is on the <b>stroma side</b>. Protons needed to reduce NADP⁺ to <b>NADPH + H⁺</b> are taken from the <b>stroma</b>.', act:[['flow','e⁻',[[262,186],[278,186]],'e',{n:2}],['flow','H⁺',[[200,150],[268,182]],'h',{n:2}],['show','nadph'],['add','NADPH',1]]},
  {cap:'So protons <b>decrease in the stroma</b> and <b>accumulate in the lumen</b>: a <b>proton gradient</b> forms across the thylakoid membrane, and the pH in the lumen falls.', act:[['show','hpC','lo','fw'],['hl','hpA','hpB','hpC']]},
  {cap:'The gradient breaks down as protons diffuse back to the stroma through <b>CF₀</b>, the channel of ATP synthase. This changes the shape of the <b>CF₁</b> particle (on the stroma side), which then makes <b>ATP</b>.', act:[['flow','H⁺',[[350,430],[350,280],[350,215],[350,175]],'h',{n:4}],['spin','cf1'],['show','atp'],['add','ATP',1]]},
  {cap:'The ATP and NADPH are used straight away in the stroma, in the reactions that <b>fix CO₂</b> and make sugars (the Calvin cycle).', act:[['show','cal'],['hl','atp','nadph']]}],
 quiz:[['Where do protons accumulate during photosynthesis?','In the thylakoid lumen','In the stroma','In the cytoplasm','Outside the chloroplast'],
  ['Which part of ATP synthase forms the channel for protons?','CF₀','CF₁','NADP reductase','Photosystem I'],
  ['Which of these does NOT add to the proton gradient?','ATP formation by CF₁','Splitting of water in the lumen','The hydrogen carrier moving protons into the lumen','NADP reductase removing H⁺ from the stroma']]};

/* ===================== 5. CALVIN (C3) CYCLE ===================== */
{ const cx=200, cy=270, R=120;
A.calvin={t:'Calvin cycle (C₃ cycle)', emoji:'🌀', grp:'ps', ch:'I PUC Ch 11 · Photosynthesis in Higher Plants', vb:[400,520], tally:['CO₂ fixed','ATP used','NADPH used'],
 items:[ txt('c1',200,264,'Calvin cycle',{cls:'tx b'}), txt('c2',200,282,'stroma of chloroplast',{cls:'tx sm'}),
  box('rubp',...P(cx,cy,R,0),'RuBP (5C)\nCO₂ acceptor','sug',{w:116}), box('pga',...P(cx,cy,R,120),'3-PGA (3C)\n2 molecules','acid',{w:112}), box('tp',...P(cx,cy,R,240),'Triose\nphosphate','sug',{w:100}),
  arr('k1',arc(cx,cy,R,22,100)), arr('k2',arc(cx,cy,R,140,220)), arr('k3',arc(cx,cy,R,262,340)),
  txt('s1',302,214,'1 Carboxylation',{a:'end',cls:'tx b sm'}), txt('s2',148,412,'2 Reduction',{cls:'tx b sm'}), txt('s3',98,214,'3 Regeneration',{a:'start',cls:'tx b sm'}),
  box('co2',352,100,'CO₂','co2',{w:56}), arr('ka',[[338,114],[288,186]],'co2'), txt('rb',302,232,'RuBisCO',{a:'end',cls:'tx b enz'}),
  box('lr',200,486,'From light reaction: ATP + NADPH','en',{w:240,h:26}), arr('kb',[[200,472],[200,396]],'en'), box('ad',338,446,'ADP + Pi, NADP⁺','co2',{w:120,h:24}), arr('kc',[[226,394],[300,434]],'co2'),
  box('ra',40,118,'ATP','en',{w:50,h:24}), arr('kd',[[52,132],[92,190]],'en'),
  box('sug',72,446,'Sucrose, starch','sug',{w:120,h:24}), arr('ke',[[90,349],[76,432]],'sug'),
  box('sum',200,272,'For 1 glucose: 6 turns\nIn: 6 CO₂ · 18 ATP · 12 NADPH\nOut: 1 glucose · 18 ADP · 12 NADP','en',{w:206,h:58,fs:10}) ],
 steps:[
  {cap:'The <b>Calvin cycle</b> runs in the <b>stroma</b> of the chloroplast. It uses the ATP and NADPH from the light reaction to fix CO₂. It has three stages: carboxylation, reduction and regeneration.', act:[['show','c1','c2','rubp']]},
  {cap:'<b>1. Carboxylation</b>: CO₂ combines with <b>RuBP (5C)</b>, catalysed by <b>RuBisCO</b>, forming two molecules of <b>3-PGA (3C)</b>, the first stable product. Hence the name C₃ cycle.', act:[['show','co2','s1','rb'],['draw','ka'],['flow','CO₂',[[338,114],[288,186]],'co2'],['draw','k1'],['show','pga'],['add','CO₂ fixed',1]]},
  {cap:'<b>2. Reduction</b>: using <b>2 ATP</b> (for phosphorylation) and <b>2 NADPH</b> (for reduction) per CO₂ fixed, 3-PGA is reduced to <b>triose phosphate</b>, a carbohydrate.', act:[['show','lr','s2'],['draw','kb'],['flow','ATP',[[185,470],[185,398]],'en'],['flow','NADPH',[[215,470],[215,398]],'nad'],['draw','k2'],['show','tp','ad'],['draw','kc'],['add','ATP used',2],['add','NADPH used',2]]},
  {cap:'Some triose phosphate leaves the cycle to make <b>sucrose and starch</b>.', act:[['draw','ke'],['show','sug'],['flow','sugar',[[90,349],[76,432]],'sug']]},
  {cap:'<b>3. Regeneration</b>: the CO₂ acceptor <b>RuBP</b> is formed again. This needs <b>1 more ATP</b>. So every CO₂ fixed uses <b>3 ATP and 2 NADPH</b>.', act:[['show','ra','s3'],['draw','kd'],['flow','ATP',[[52,132],[92,190]],'en'],['draw','k3'],['hl','rubp'],['add','ATP used',1]]},
  {cap:'To make one glucose the cycle turns <b>6 times</b>: in go <b>6 CO₂, 18 ATP and 12 NADPH</b>; out come <b>1 glucose, 18 ADP and 12 NADP</b>.', act:[['hide','c1','c2'],['show','sum']]}],
 quiz:[['What is the first stable product of the Calvin cycle?','3-phosphoglyceric acid (3-PGA)','Oxaloacetic acid','RuBP','Malic acid'],
  ['How much ATP and NADPH are used for every CO₂ fixed?','3 ATP and 2 NADPH','2 ATP and 3 NADPH','18 ATP and 12 NADPH','1 ATP and 1 NADPH'],
  ['How many turns of the Calvin cycle make one glucose?','6','1','3','12']]};
}

/* ===================== 6. C4 PATHWAY ===================== */
A.c4={t:'C₄ pathway (Hatch and Slack)', emoji:'🌽', grp:'ps', ch:'I PUC Ch 11 · Photosynthesis in Higher Plants', vb:[400,520], tally:[],
 items:[ raw('cells',`<rect x="8" y="40" width="182" height="440" rx="18" fill="${C.grn}" fill-opacity=".1" stroke="${C.grn}" stroke-width="2"/><rect x="210" y="40" width="182" height="440" rx="18" fill="${C.grn}" fill-opacity=".2" stroke="${C.grn}" stroke-width="4"/>
   <text class="tx b" x="99" y="62" text-anchor="middle">Mesophyll cell</text><text class="tx b" x="301" y="62" text-anchor="middle">Bundle sheath cell</text>`,{on:1}),
  txt('kr',200,505,'Kranz anatomy: bundle sheath cells ring the vascular bundle',{cls:'tx sm'}),
  box('co2',152,200,'CO₂ (air)','co2',{w:70,h:24}), box('pep',90,160,'PEP (3C)','acid',{w:110}), txt('pc',84,203,'PEPcase',{a:'end',cls:'tx sm enz'}),
  arr('a1',[[90,175],[90,222]]), arr('a1b',[[116,200],[95,200]],'co2'),
  box('oaa',90,240,'Oxaloacetic acid\n(OAA, 4C)','acid',{w:130}), arr('a2',[[90,258],[90,302]]),
  box('c4',90,320,'Malic acid or\naspartic acid (C₄)','acid',{w:140}), arr('a3',[[161,320],[248,320]]),
  box('c4b',301,320,'C₄ acid','acid',{w:100}), arr('a4',[[301,306],[301,264]]), box('co2b',301,250,'CO₂','co2',{w:56}), arr('a5',[[301,236],[301,204]],'co2'),
  raw('cal',`<circle cx="301" cy="162" r="40" fill="${C.sug}" fill-opacity=".2" stroke="${C.sug}" stroke-width="2.5" stroke-dasharray="6 4"/><text class="tx b" x="301" y="160" text-anchor="middle">C₃ cycle</text><text class="tx sm" x="301" y="176" text-anchor="middle">(RuBisCO)</text>`,{cx:301,cy:162}),
  box('sg',301,98,'Sugars','sug',{w:80,h:24}), arr('a6',[[301,121],[301,111]],'sug'),
  arr('a7',[[301,334],[301,383]]), box('c3b',301,400,'Pyruvic acid (C₃)','acid',{w:136}),
  arr('a8',[[232,400],[163,400]]), box('c3',95,400,'Pyruvic acid (C₃)','acid',{w:134}),
  arr('a9',[[28,400],[18,400],[18,160],[34,160]]) ],
 steps:[
  {cap:'<b>C₄ plants</b> (for example maize and sorghum) have <b>Kranz anatomy</b>: large bundle sheath cells around the vascular bundles, with many chloroplasts, thick walls that gases cannot pass and no intercellular spaces.', act:[['show','kr'],['hl','cells']]},
  {cap:'In the <b>mesophyll</b>, the primary CO₂ acceptor is <b>phosphoenol pyruvate (PEP, 3C)</b>, and the enzyme is <b>PEP carboxylase (PEPcase)</b>. Mesophyll cells lack RuBisCO.', act:[['show','co2','pep','pc'],['draw','a1b'],['flow','CO₂',[[150,200],[96,200]],'co2']]},
  {cap:'The first product is <b>oxaloacetic acid (OAA)</b>, a 4-carbon acid: hence the name C₄.', act:[['draw','a1'],['show','oaa']]},
  {cap:'OAA forms other 4-carbon acids, such as <b>malic acid</b> or <b>aspartic acid</b>, in the mesophyll cell itself.', act:[['draw','a2'],['show','c4']]},
  {cap:'These <b>C₄ acids are transported</b> to the bundle sheath cells.', act:[['draw','a3'],['flow','C₄',[[161,320],[248,320]],'acid',{n:2}],['show','c4b']]},
  {cap:'In the bundle sheath, the C₄ acids are broken down to release <b>CO₂</b> and a <b>3-carbon molecule</b>.', act:[['draw','a4','a7'],['show','co2b','c3b']]},
  {cap:'The CO₂ enters the <b>Calvin (C₃) cycle</b>. Bundle sheath cells are rich in <b>RuBisCO</b> but lack PEPcase. In C₄ plants the Calvin cycle runs <b>only in the bundle sheath cells</b>.', act:[['draw','a5'],['flow','CO₂',[[301,236],[301,204]],'co2'],['show','cal'],['spin','cal'],['draw','a6'],['show','sg']]},
  {cap:'The 3-carbon molecule goes back to the mesophyll and is converted to <b>PEP</b> again, completing the cycle.', act:[['draw','a8'],['show','c3'],['flow','C₃',[[232,400],[163,400]],'acid'],['draw','a9'],['hl','pep']]},
  {cap:'CO₂ is concentrated at RuBisCO in the bundle sheath, so C₄ plants <b>lack photorespiration</b>, tolerate higher temperatures, respond to high light and give <b>more biomass</b>.', act:[['hl','cal','c4b']]}],
 quiz:[['What is the primary CO₂ acceptor in the mesophyll of C₄ plants?','Phosphoenol pyruvate (PEP)','RuBP','Oxaloacetic acid','Pyruvic acid'],
  ['Where does the Calvin cycle take place in C₄ plants?','Only in bundle sheath cells','Only in mesophyll cells','In both cell types','In neither cell type'],
  ['Which enzyme is absent from the mesophyll cells of C₄ plants?','RuBisCO','PEP carboxylase','ATP synthase','NADP reductase']]};

/* ===================== 7. PHOTORESPIRATION ===================== */
A.photoresp={t:'Photorespiration', emoji:'🥵', grp:'ps', ch:'I PUC Ch 11 · Photosynthesis in Higher Plants', vb:[400,520], tally:['CO₂ released','ATP used'],
 items:[ raw('org',`<rect x="8" y="30" width="232" height="482" rx="22" fill="${C.grn}" fill-opacity=".1" stroke="${C.grn}" stroke-width="2"/><text class="tx b" x="124" y="52" text-anchor="middle">Chloroplast</text>
   <circle cx="322" cy="160" r="64" fill="${C.enz}" fill-opacity=".1" stroke="${C.enz}" stroke-width="2"/><text class="tx b" x="322" y="116" text-anchor="middle">Peroxisome</text>
   <ellipse cx="322" cy="385" rx="72" ry="100" fill="${C.red}" fill-opacity=".08" stroke="${C.red}" stroke-width="2"/><text class="tx b" x="322" y="468" text-anchor="middle">Mitochondrion</text>`,{on:1}),
  box('rubp',124,96,'RuBP (5C)','sug',{w:110}), arr('a0',[[124,110],[124,150]]),
  raw('rub',dot(124,176,26,C.enz,'RuBisCO',10),{cx:124,cy:176}),
  box('co2',36,176,'CO₂','co2',{w:46}), box('o2',212,176,'O₂','o2',{w:40}),
  arr('ac',[[108,198],[66,246]],'co2'), box('pga2',58,264,'2 × 3-PGA','acid',{w:90}), txt('cv',58,292,'→ Calvin cycle',{cls:'tx sm'}),
  arr('ao',[[140,198],[168,246]],'o2'), box('pg',170,264,'Phosphoglycerate (3C)','acid',{w:132,fs:10}), box('pgl',170,310,'Phosphoglycolate (2C)','red',{w:132,fs:10}),
  arr('b1',[[236,304],[280,196]],'red'), box('px',322,165,'2C compound\nprocessed','enz',{w:100}),
  arr('b2',[[322,184],[322,346]],'red'), box('mt',322,365,'CO₂ released','co2',{w:104}),
  arr('b3',[[284,410],[236,432]],'acid'), box('ret',170,432,'Carbon returns\nto chloroplast','acid',{w:120}), box('atp',170,474,'ATP used','en',{w:90,h:24}),
  box('no',124,372,'✗ sugar  ✗ ATP  ✗ NADPH','red',{w:200,h:26}) ],
 steps:[
  {cap:'The active site of <b>RuBisCO</b> can bind <b>both CO₂ and O₂</b>: it is a carboxylase and an oxygenase. It has a much greater affinity for CO₂, but which gas binds depends on their relative concentrations.', act:[['show','rubp'],['draw','a0'],['show','rub'],['hl','rub']]},
  {cap:'When <b>CO₂</b> binds: RuBP + CO₂ → <b>2 molecules of 3-PGA</b>, which go on through the Calvin cycle to make sugar.', act:[['show','co2'],['flow','CO₂',[[56,176],[98,176]],'co2'],['spin','rub'],['draw','ac'],['show','pga2','cv']]},
  {cap:'In C₃ plants some <b>O₂</b> also binds RuBisCO, so CO₂ fixation decreases. RuBP + O₂ → <b>one phosphoglycerate (3C)</b> + <b>one phosphoglycolate (2C)</b>. This is <b>photorespiration</b>.', act:[['show','o2'],['flow','O₂',[[192,176],[150,176]],'o2'],['spin','rub'],['draw','ao'],['show','pg','pgl']]},
  {cap:'Phosphoglycolate is processed in the <b>peroxisome</b> and the <b>mitochondrion</b>, where <b>CO₂ is released</b>.', act:[['draw','b1'],['flow','2C',[[236,304],[280,196]],'red'],['show','px'],['draw','b2'],['flow','2C',[[322,184],[322,346]],'red'],['show','mt'],['flow','CO₂',[[370,365],[398,365]],'co2'],['add','CO₂ released',1]]},
  {cap:'Part of the carbon returns to the chloroplast, and <b>ATP is used</b> in the process.', act:[['draw','b3'],['flow','3C',[[284,410],[236,432]],'acid'],['show','ret','atp'],['add','ATP used',1]]},
  {cap:'Photorespiration makes <b>no sugar, no ATP and no NADPH</b>. It releases CO₂ and uses ATP, so it is a <b>wasteful process</b>. C₄ plants avoid it because they concentrate CO₂ at the RuBisCO site.', act:[['show','no'],['hl','no']]}],
 quiz:[['When RuBisCO binds O₂, RuBP is converted into:','Phosphoglycerate + phosphoglycolate','2 molecules of 3-PGA','Oxaloacetic acid','Glucose'],
  ['What does photorespiration do?','Releases CO₂ and uses ATP','Makes ATP and NADPH','Makes sugar','Releases oxygen only'],
  ['Why do C₄ plants not show photorespiration?','They concentrate CO₂ at the RuBisCO site','They have no RuBisCO','They have no chloroplasts','Their stomata are always closed']]};

/* ===================== 8. ENDOMEMBRANE SYSTEM ===================== */
{ const rer=[78,94,110].map((r,i)=>{ const pts=arc(90,140,r,30,150,10); return `<path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="${C.acid}" stroke-width="5" stroke-linecap="round"/>`+pts.filter((_,j)=>j%2===i%2).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${C.red}"/>`).join(''); }).join('');
  const gol=[0,1,2,3,4].map(i=>{ const r=64+i*12, pts=arc(402,206,r,232,308,10); return `<path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="${C.sug}" stroke-width="7" stroke-linecap="round"/>`; }).join('');
A.endomembrane={t:'Endomembrane system', emoji:'📦', grp:'cell', ch:'I PUC Ch 8 · Cell: The Unit of Life', vb:[400,532], tally:[],
 items:[ raw('cell',`<rect x="6" y="20" width="388" height="490" rx="42" fill="${C.acid}" fill-opacity=".05" stroke="${C.acid}" stroke-width="3"/><text class="tx sm" x="200" y="38" text-anchor="middle">plasma membrane</text>`,{on:1}),
  raw('nuc',`<circle cx="90" cy="140" r="64" fill="none" stroke="${C.enz}" stroke-width="2"/><circle cx="90" cy="140" r="58" fill="${C.enz}" fill-opacity=".18" stroke="${C.enz}" stroke-width="2"/><circle cx="76" cy="132" r="14" fill="${C.enz}" fill-opacity=".45"/><text class="tx b" x="90" y="176" text-anchor="middle">Nucleus</text>`,{on:1}),
  raw('rer',rer+`<text class="tx b" x="196" y="76">Rough ER</text>`,{on:1}),
  raw('ser',`<path d="M150 262 q15 -14 30 0 t30 0 t30 0 M150 284 q15 -14 30 0 t30 0 t30 0 M150 306 q15 -14 30 0 t30 0" fill="none" stroke="${C.nad}" stroke-width="5" stroke-linecap="round"/><text class="tx b" x="200" y="330" text-anchor="middle">Smooth ER</text>`,{on:1}),
  raw('gol',gol+`<text class="tx b" x="318" y="300" text-anchor="middle">Golgi apparatus</text><text class="tx sm" x="280" y="132" text-anchor="middle">cis face</text><text class="tx sm" x="356" y="132" text-anchor="middle">trans face</text>`,{on:1}),
  raw('vac',`<ellipse cx="96" cy="400" rx="58" ry="44" fill="${C.o2}" fill-opacity=".16" stroke="${C.o2}" stroke-width="2.5"/><text class="tx b" x="96" y="398" text-anchor="middle">Vacuole</text><text class="tx sm" x="96" y="414" text-anchor="middle">(tonoplast)</text>`,{on:1}),
  raw('mito',`<ellipse cx="232" cy="446" rx="44" ry="22" fill="${C.red}" fill-opacity=".14" stroke="${C.red}" stroke-width="2"/><path d="M200 446 q8 -14 16 0 t16 0 t16 0 t16 0" fill="none" stroke="${C.red}" stroke-width="2"/><text class="tx sm" x="232" y="482" text-anchor="middle">Mitochondrion</text>`,{on:1}),
  raw('perox',`<circle cx="318" cy="460" r="16" fill="${C.co2}" fill-opacity=".2" stroke="${C.co2}" stroke-width="2"/><text class="tx sm" x="318" y="492" text-anchor="middle">Peroxisome</text>`,{on:1}),
  raw('lys',`<circle cx="330" cy="370" r="22" fill="${C.h}" fill-opacity=".18" stroke="${C.h}" stroke-width="2.5"/><circle cx="322" cy="364" r="3" fill="${C.h}"/><circle cx="336" cy="372" r="3" fill="${C.h}"/><circle cx="328" cy="380" r="3" fill="${C.h}"/><text class="tx b" x="330" y="410" text-anchor="middle">Lysosome</text>`),
  txt('hyd',318,426,'hydrolytic enzymes',{cls:'tx sm'}),
  txt('sec',356,84,'Secretion',{cls:'tx b'}), txt('np',230,526,'not part of the endomembrane system',{cls:'tx sm red'}),
  txt('lp',248,288,'lipids',{a:'start',cls:'tx sm'}) ],
 steps:[
  {cap:'The <b>endomembrane system</b> is a group of membranous organelles whose functions are coordinated: the <b>endoplasmic reticulum (ER)</b>, <b>Golgi complex</b>, <b>lysosomes</b> and <b>vacuoles</b>.', act:[['hl','rer','ser','gol','vac']]},
  {cap:'<b>Rough ER</b> has ribosomes on its outer surface. It is actively involved in <b>protein synthesis and secretion</b>, and it is continuous with the outer membrane of the nucleus.', act:[['hl','rer'],['flow','',[[172,104],[190,140]],'red',{dot:1,n:3}],['flow','',[[180,170],[196,150]],'red',{dot:1,n:2}]]},
  {cap:'<b>Smooth ER</b> has no ribosomes. It is the major site of <b>lipid synthesis</b>; in animal cells, steroid hormones are made here.', act:[['hl','ser'],['show','lp'],['flow','',[[150,284],[240,284]],'nad',{dot:1,n:3}]]},
  {cap:'Proteins are packed into <b>vesicles</b> that bud off the ER and fuse with the <b>cis (forming) face</b> of the Golgi apparatus.', act:[['flow','',[[205,186],[250,196],[290,205]],'acid',{dot:1,n:3}]]},
  {cap:'Inside the Golgi cisternae, many proteins are <b>modified</b>; the Golgi is an important site where <b>glycoproteins and glycolipids</b> are formed. Material moves towards the <b>trans (maturing) face</b>.', act:[['hl','gol'],['flow','',[[292,206],[315,206],[342,206]],'sug',{dot:1,n:3}]]},
  {cap:'Packaged material leaves the trans face in vesicles. Some vesicles carry it to the plasma membrane to be <b>secreted outside the cell</b>.', act:[['flow','',[[348,190],[372,140],[392,100]],'sug',{dot:1,n:3}],['show','sec']]},
  {cap:'<b>Lysosomes</b> are vesicles formed by packaging in the Golgi. They are rich in <b>hydrolytic enzymes</b> (lipases, proteases, carbohydrases) that work best at <b>acidic pH</b> and can digest carbohydrates, proteins, lipids and nucleic acids.', act:[['flow','',[[346,226],[340,290],[330,352]],'h',{dot:1,n:2}],['show','lys','hyd']]},
  {cap:'<b>Vacuoles</b> are membrane-bound spaces holding water, sap, excretory products and other materials not useful to the cell. A single membrane, the <b>tonoplast</b>, bounds them; in plant cells the vacuole can fill <b>up to 90%</b> of the cell volume.', act:[['hl','vac']]},
  {cap:'<b>Mitochondria, chloroplasts and peroxisomes</b> are <b>not</b> part of the endomembrane system, because their functions are not coordinated with these organelles.', act:[['show','np'],['hl','mito','perox']]}],
 quiz:[['Which of these is NOT part of the endomembrane system?','Mitochondrion','Golgi complex','Lysosome','Vacuole'],
  ['Which organelle is the major site of lipid synthesis?','Smooth ER','Rough ER','Golgi apparatus','Lysosome'],
  ['Vesicles from the ER fuse with which part of the Golgi apparatus?','The cis (forming) face','The trans (maturing) face','The lysosome','The nuclear envelope']]};
}
/* ===================== 9-11. FERMENTATION ===================== */
A.fermentation={t:'Fermentation: fates of pyruvic acid', emoji:'🍶', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants', vb:[400,462], tally:[],
 items:[ box('g',200,32,'Glucose (6C)','sug',{w:150}), arr('a1',[[200,47],[200,92]]), txt('gl',210,74,'Glycolysis · cytoplasm',{a:'start',cls:'tx b sm'}),
  box('p',200,108,'2 Pyruvic acid (3C)','acid',{w:180}),
  arr('bl',[[160,123],[74,196]],'red'), arr('bm',[[200,123],[200,196]],'red'), arr('br',[[240,123],[326,196]],'o2'),
  txt('no',92,150,'no O₂',{a:'end',cls:'tx b sm red'}), txt('no2',192,166,'no O₂',{a:'end',cls:'tx b sm red'}), box('o2',306,148,'O₂','o2',{w:40,h:22}),
  box('L',72,216,'Lactic acid\nfermentation','acid',{w:130}), box('M',200,216,'Alcoholic\nfermentation','sug',{w:114}), box('R',328,216,'Aerobic\nrespiration','o2',{w:130}),
  arr('dL',[[72,234],[72,264]]), arr('dM',[[200,234],[200,264]]), arr('dR',[[328,234],[328,264]]),
  box('pL',72,282,'2 Lactic acid','red',{w:124}), box('pM',200,282,'2 Ethanol\n+ 2 CO₂','red',{w:114}), box('pR',328,282,'CO₂ + H₂O','co2',{w:124}),
  txt('wL1',72,320,'muscles (O₂ low),',{cls:'tx sm'}), txt('wL2',72,334,'some bacteria',{cls:'tx sm'}), txt('wM',200,320,'yeast',{cls:'tx sm'}), txt('wR',328,320,'mitochondria',{cls:'tx sm'}),
  box('eL',72,364,'net 2 ATP','en',{w:100,h:24}), box('eM',200,364,'net 2 ATP','en',{w:100,h:24}), box('eR',328,364,'up to 38 ATP','en',{w:110,h:24}),
  box('nad',200,406,'Fermentation: NADH + H⁺ → NAD⁺, reused in glycolysis','nad',{w:350,h:24,fs:10.5}),
  box('low',200,440,'Less than 7% of glucose energy released · acid or alcohol is hazardous','co2',{w:380,h:24,fs:10}) ],
 steps:[
  {cap:'Every pathway starts the same way: <b>glycolysis</b> in the <b>cytoplasm</b> splits one glucose into <b>two pyruvic acid</b> molecules.', act:[['show','g'],['draw','a1'],['show','gl','p']]},
  {cap:'Pyruvic acid is the key product of glycolysis. Cells handle it in <b>three major ways</b>: <b>lactic acid fermentation</b>, <b>alcoholic fermentation</b> and <b>aerobic respiration</b>.', act:[['draw','bl','bm','br'],['show','L','M','R','no','no2','o2']]},
  {cap:'<b>Fermentation</b> takes place under <b>anaerobic conditions</b> (without O₂) in many prokaryotes and unicellular eukaryotes. It is an <b>incomplete oxidation</b> of glucose.', act:[['hl','L','M','no','no2']]},
  {cap:'<b>Lactic acid fermentation</b>: some <b>bacteria</b>, and <b>muscle cells</b> during exercise when oxygen is inadequate, reduce pyruvic acid to <b>lactic acid</b>.', act:[['draw','dL'],['show','pL','wL1','wL2']]},
  {cap:'<b>Alcoholic fermentation</b>: in <b>yeast</b>, pyruvic acid is converted to <b>CO₂ and ethanol</b>.', act:[['draw','dM'],['show','pM','wM']]},
  {cap:'<b>Aerobic respiration</b>: with oxygen, pyruvic acid enters the <b>mitochondria</b> and is <b>completely oxidised</b> to CO₂ and H₂O (Krebs cycle and electron transport system).', act:[['draw','dR'],['show','pR','wR']]},
  {cap:'Energy: fermentation makes ATP only in glycolysis, a <b>net 2 ATP</b> per glucose. Aerobic respiration can give a net gain of <b>38 ATP</b>.', act:[['show','eL','eM','eR'],['hl','eR']]},
  {cap:'In both fermentations, <b>NADH + H⁺</b> is the reducing agent. It is <b>reoxidised to NAD⁺</b>, which glycolysis needs to keep going.', act:[['show','nad']]},
  {cap:'Fermentation releases <b>less than 7%</b> of the energy in glucose, and not all of it is trapped as ATP. It is also <b>hazardous</b>: acid or alcohol is produced.', act:[['show','low'],['hl','low']]}],
 quiz:[['Under which conditions does fermentation take place?','Anaerobic (without oxygen)','Aerobic (with oxygen)','Only in light','Only in mitochondria'],
  ['What percentage of the energy in glucose is released in fermentation?','Less than 7%','About 40%','About 70%','100%'],
  ['What are the end products when pyruvic acid is completely oxidised?','CO₂ and H₂O','Ethanol and CO₂','Lactic acid','Acetaldehyde']]};

const ferm=(alc)=>({
 vb:[400,456], tally:alc?['ATP (net)','NADH','CO₂','Ethanol']:['ATP (net)','NADH','Lactic acid'],
 items:[ raw('cell',`<rect x="6" y="8" width="388" height="372" rx="26" fill="${C.sug}" fill-opacity=".06" stroke="${alc?C.sug:C.red}" stroke-width="2"/>`,{on:1}),
  txt('cl',16,28,alc?'Yeast cell · cytoplasm · no O₂':'Muscle cell (O₂ inadequate) or lactic acid bacteria',{a:'start',cls:'tx b sm'}),
  box('g',200,52,'Glucose (6C)','sug',{w:170}), arr('a1',[[200,67],[200,118]]), txt('gl',190,98,'Glycolysis',{a:'end',cls:'tx b'}),
  box('e1',300,80,'2 ATP (net)','en',{w:110,h:24}), box('n1',300,106,'2 NAD⁺ → 2 NADH','nad',{w:130,h:24}),
  box('p',200,134,'2 Pyruvic acid (3C)','acid',{w:190}),
  ...(alc?[
   arr('a2',[[200,149],[200,206]]), txt('z1a',190,174,'pyruvic acid',{a:'end',cls:'tx sm enz'}), txt('z1b',190,187,'decarboxylase',{a:'end',cls:'tx sm enz'}),
   arr('c1',[[200,178],[268,178]],'co2'), box('co2',306,178,'2 CO₂','co2',{w:70,h:24}),
   box('ac',200,222,'2 Acetaldehyde (2C)','sug',{w:190}),
   arr('a3',[[200,237],[200,294]]), txt('z2a',190,262,'alcohol',{a:'end',cls:'tx sm enz'}), txt('z2b',190,275,'dehydrogenase',{a:'end',cls:'tx sm enz'}),
   box('n2',310,266,'2 NADH → 2 NAD⁺','nad',{w:136,h:24}), arr('rc',[[378,266],[388,266],[388,106],[366,106]],'nad'), txt('nr',334,240,'NAD⁺ reused',{cls:'tx sm'}),
   box('pr',200,310,'2 Ethanol (2C)','red',{w:190}),
   box('sum',200,352,'Glucose → 2 Ethanol + 2 CO₂ · net 2 ATP','en',{w:300,h:26}),
   box('f2',200,436,'Yeasts poison themselves at about 13% alcohol','red',{w:320,h:24})
  ]:[
   arr('a2',[[200,149],[200,294]]), txt('z1a',190,214,'lactate',{a:'end',cls:'tx sm enz'}), txt('z1b',190,227,'dehydrogenase',{a:'end',cls:'tx sm enz'}),
   box('n2',310,222,'2 NADH → 2 NAD⁺','nad',{w:136,h:24}), arr('rc',[[378,222],[388,222],[388,106],[366,106]],'nad'), txt('nr',326,252,'NAD⁺ reused',{cls:'tx sm'}),
   box('pr',200,310,'2 Lactic acid (3C)','red',{w:190}), txt('nc',302,314,'no CO₂ released',{a:'start',cls:'tx sm red'}),
   box('sum',200,352,'Glucose → 2 Lactic acid · net 2 ATP','en',{w:300,h:26}),
   box('f2',200,436,'Lactic acid build-up in muscles causes fatigue','red',{w:320,h:24})
  ]),
  box('f1',200,404,'Less than 7% of the energy in glucose is released','co2',{w:320,h:24}) ]});
const glyStep={cap:'First, <b>glycolysis</b> in the cytoplasm: one glucose → <b>2 pyruvic acid</b>, with a net gain of <b>2 ATP</b> and <b>2 NADH + H⁺</b>.', act:[['draw','a1'],['show','gl','e1','n1','p'],['flow','ATP',[[244,80],[214,80]],'en'],['add','ATP (net)',2],['add','NADH',2]]};
A.alcoholic=Object.assign({t:'Alcoholic fermentation', emoji:'🍞', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants'},ferm(true),{
 steps:[
  {cap:'In <b>fermentation</b> by <b>yeast</b>, glucose is incompletely oxidised under <b>anaerobic conditions</b>: pyruvic acid is converted to <b>CO₂ and ethanol</b>.', act:[['show','cl','g']]},
  glyStep,
  {cap:'The enzyme <b>pyruvic acid decarboxylase</b> removes CO₂ from pyruvic acid, forming <b>acetaldehyde</b> (2C). 2 CO₂ per glucose.', act:[['draw','a2','c1'],['show','z1a','z1b','co2','ac'],['flow','CO₂',[[204,178],[270,178]],'co2'],['add','CO₂',2]]},
  {cap:'<b>Alcohol dehydrogenase</b> reduces acetaldehyde to <b>ethanol</b>. The reducing agent is <b>NADH + H⁺</b>, which is reoxidised to NAD⁺.', act:[['draw','a3'],['show','z2a','z2b','n2','pr'],['flow','NADH',[[244,266],[206,266]],'nad'],['add','NADH',-2],['add','Ethanol',2]]},
  {cap:'The <b>NAD⁺</b> goes back to glycolysis, so glycolysis can keep running without oxygen.', act:[['draw','rc'],['show','nr'],['flow','NAD⁺',[[378,266],[388,266],[388,106],[368,106]],'nad',{n:2}]]},
  {cap:'Overall: <b>glucose → 2 ethanol + 2 CO₂</b>. ATP is made only in glycolysis: <b>net 2 ATP</b> per glucose.', act:[['show','sum'],['hl','sum']]},
  {cap:'Not much energy is released: <b>less than 7%</b> of the energy in glucose, and not all of it is trapped as ATP. The process is hazardous: <b>yeasts poison themselves to death</b> when alcohol reaches about <b>13 per cent</b>.', act:[['show','f1','f2']]}],
 quiz:[['Which two enzymes convert pyruvic acid to ethanol in yeast?','Pyruvic acid decarboxylase and alcohol dehydrogenase','Lactate dehydrogenase and hexokinase','PEP carboxylase and RuBisCO','Citrate synthase and ATP synthase'],
  ['At about what alcohol concentration do yeasts poison themselves?','13 per cent','1 per cent','50 per cent','90 per cent'],
  ['What is the net gain of ATP when one glucose is fermented to alcohol?','2','4','38','0']]});
A.lactic=Object.assign({t:'Lactic acid fermentation', emoji:'💪', grp:'resp', ch:'I PUC Ch 12 · Respiration in Plants'},ferm(false),{
 steps:[
  {cap:'Some <b>bacteria</b> produce <b>lactic acid</b> from pyruvic acid. In animal cells too, like <b>muscles during exercise</b>, when oxygen is inadequate, pyruvic acid is reduced to lactic acid.', act:[['show','cl','g']]},
  glyStep,
  {cap:'The enzyme <b>lactate dehydrogenase</b> reduces pyruvic acid directly to <b>lactic acid</b> (3C). The reducing agent is <b>NADH + H⁺</b>. <b>No CO₂</b> is released.', act:[['draw','a2'],['show','z1a','z1b','n2','pr','nc'],['flow','NADH',[[244,222],[206,222]],'nad'],['add','NADH',-2],['add','Lactic acid',2]]},
  {cap:'NADH + H⁺ is reoxidised to <b>NAD⁺</b>, which goes back to glycolysis, so glycolysis can continue.', act:[['draw','rc'],['show','nr'],['flow','NAD⁺',[[378,222],[388,222],[388,106],[368,106]],'nad',{n:2}]]},
  {cap:'Overall: <b>glucose → 2 lactic acid</b>, with a <b>net 2 ATP</b> per glucose, all from glycolysis.', act:[['show','sum'],['hl','sum']]},
  {cap:'Less than <b>7%</b> of the energy in glucose is released. Repeated muscle activity can build up lactic acid and cause <b>fatigue</b>. (Lactic acid bacteria also turn milk into curd: Class XII.)', act:[['show','f1','f2']]}],
 quiz:[['Which enzyme reduces pyruvic acid to lactic acid in muscles?','Lactate dehydrogenase','Alcohol dehydrogenase','Pyruvic acid decarboxylase','Hexokinase'],
  ['Which is the reducing agent in lactic acid fermentation?','NADH + H⁺','FADH₂','NADPH','ATP'],
  ['How many CO₂ are released when one glucose forms lactic acid?','None','2','6','1']]});

/* picker order: fermentation right after glycolysis */
['glycolysis','fermentation','alcoholic','lactic','krebs','etc','chemiosmosis','calvin','c4','photoresp','endomembrane'].forEach(k=>{ const v=A[k]; delete A[k]; A[k]=v; });
})();
