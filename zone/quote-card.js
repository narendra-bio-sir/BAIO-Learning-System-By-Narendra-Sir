/* BAIO "Narendra Sir's thought of the day" share card.
   window.baioQuoteShare(text) opens a sheet with Maroon and Light versions of a
   1080x1350 social-media picture: BAIO logo, a big quote card, Narendra Sir's photo
   and credentials, social handles with real platform icons and a "scan to join" QR.
   Uses window.baioCardKit from zone/fact-card.js (load that first). */
(function(){
  var THEMES = {
    maroon: { bg:['#3a0a1d','#7a1d3a','#c4502f'], glowA:'rgba(255,205,95,0.40)', glowB:'rgba(255,110,160,0.30)', dots:'rgba(255,255,255,0.06)',
      ink:'#ffffff', sub:'#ffd9a8', dim:'#ffe6dc', gold:'#FFD45E', mark:'rgba(255,212,94,0.95)', cardFill:'rgba(255,255,255,0.09)', cardLine:'rgba(255,212,94,0.60)',
      sigFill:'rgba(0,0,0,0.22)', sigLine:'rgba(255,255,255,0.14)', chipFill:'rgba(255,255,255,0.13)', chipLine:'rgba(255,255,255,0.22)', chipInk:'#ffffff', head:'#ffe9a8' },
    light: { bg:['#fff8ef','#ffeef1','#fde2d2'], glowA:'rgba(255,196,80,0.40)', glowB:'rgba(214,72,110,0.20)', dots:'rgba(122,29,58,0.07)',
      ink:'#3a0a1d', sub:'#b23a48', dim:'#6b3a45', gold:'#c97a00', mark:'#d0485c', cardFill:'rgba(255,255,255,0.88)', cardLine:'rgba(178,58,72,0.40)',
      sigFill:'rgba(122,29,58,0.06)', sigLine:'rgba(122,29,58,0.14)', chipFill:'#ffffff', chipLine:'rgba(122,29,58,0.16)', chipInk:'#3a0a1d', head:'#b23a48' }
  };
  function K(){ return window.baioCardKit; }
  function draw(quote, theme, im){
    var k=K(), FONT=k.FONT, rr=k.rr, T=THEMES[theme], W=1080, H=1350, c=document.createElement('canvas'); c.width=W; c.height=H;
    var x=c.getContext('2d'); x.textBaseline='alphabetic';
    /* background: gradient, two glows, dot pattern, soft rings */
    var g=x.createLinearGradient(0,0,W*0.6,H); g.addColorStop(0,T.bg[0]); g.addColorStop(0.55,T.bg[1]); g.addColorStop(1,T.bg[2]); x.fillStyle=g; x.fillRect(0,0,W,H);
    var r1=x.createRadialGradient(W*0.9,-H*0.05,0,W*0.9,-H*0.05,860); r1.addColorStop(0,T.glowA); r1.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=r1; x.fillRect(0,0,W,H);
    var r2=x.createRadialGradient(-W*0.1,H*1.05,0,-W*0.1,H*1.05,860); r2.addColorStop(0,T.glowB); r2.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=r2; x.fillRect(0,0,W,H);
    x.fillStyle=T.dots; for(var dy=18;dy<H;dy+=36) for(var dx=18;dx<W;dx+=36){ x.beginPath(); x.arc(dx,dy,2,0,7); x.fill(); }
    x.strokeStyle=T.dots; x.lineWidth=3; [[W-60,250,150],[W-60,250,210]].forEach(function(o){ x.beginPath(); x.arc(o[0],o[1],o[2],0,7); x.stroke(); });
    var L=70, R=W-70;
    /* header: logo + brand */
    x.save(); x.shadowColor='rgba(0,0,0,0.30)'; x.shadowBlur=22; x.shadowOffsetY=8; rr(x,L+2,54,146,146,36); x.fillStyle='#ffffff'; x.fill(); x.restore();
    if(im&&im.logo){ x.save(); rr(x,L+8,60,134,134,30); x.clip(); x.drawImage(im.logo,L+8,60,134,134); x.restore(); }
    else { rr(x,L+8,60,134,134,30); x.fillStyle='#7a1d3a'; x.fill(); x.fillStyle='#fff'; x.font='800 84px Georgia, serif'; x.textAlign='center'; x.fillText('B',L+75,157); x.textAlign='left'; }
    x.font='800 50px '+FONT; x.fillStyle=T.ink; x.fillText('BAIO',L+176,124); var bw=x.measureText('BAIO ').width; x.fillStyle=T.gold; x.fillText('Learning System',L+176+bw,124);
    x.font='500 23px '+FONT; x.fillStyle=T.sub; x.fillText('Biology All In One · Learn. Analyse. Improve. Achieve.',L+176,165);
    /* tag + date */
    var tg=x.createLinearGradient(L,0,L+520,0); tg.addColorStop(0,'#FFD45E'); tg.addColorStop(1,'#ff9f43');
    rr(x,L,238,520,74,37); x.fillStyle=tg; x.fill();
    x.font='800 30px '+FONT; x.fillStyle='#3a0a1d'; if('letterSpacing' in x) x.letterSpacing='3px'; x.fillText('💬 THOUGHT OF THE DAY',L+30,286); if('letterSpacing' in x) x.letterSpacing='0px';
    x.font='500 24px '+FONT; x.fillStyle=T.dim; x.textAlign='right'; x.fillText(k.dateStr(),R,284); x.textAlign='left';
    /* quote card */
    var cy=342, chh=530;
    x.save(); x.shadowColor='rgba(0,0,0,0.18)'; x.shadowBlur=40; x.shadowOffsetY=14; rr(x,L,cy,R-L,chh,44); x.fillStyle=T.cardFill; x.fill(); x.restore();
    rr(x,L,cy,R-L,chh,44); x.lineWidth=2.5; x.strokeStyle=T.cardLine; x.stroke();
    x.font='900 230px Georgia, "Times New Roman", serif'; x.fillStyle=T.mark; x.fillText('“',L+40,cy+200);
    x.textAlign='right'; x.fillText('”',R-40,cy+chh+110); x.textAlign='left';
    var text=String(quote||'').replace(/\s+/g,' ').trim(), maxW=R-L-150, top=cy+150, bottom=cy+chh-70, size=60, lines, lh;
    for(;size>=30;size-=2){ x.font='700 '+size+'px '+FONT; lines=k.wrap(x,text,maxW); lh=Math.round(size*1.32); if(lines.length*lh<=bottom-top) break; }
    var ty=top+size+Math.max(0,((bottom-top)-lines.length*lh)/2-8);
    x.fillStyle=T.ink; lines.forEach(function(ln,i){ x.fillText(ln,L+76,ty+i*lh); });
    /* signature: Narendra Sir with photo */
    var sy=cy+chh+26, sh=170, pr=64, pcx=L+26+pr, pcy=sy+sh/2;
    rr(x,L,sy,R-L,sh,30); x.fillStyle=T.sigFill; x.fill(); x.lineWidth=1.5; x.strokeStyle=T.sigLine; x.stroke();
    var av=x.createLinearGradient(pcx-pr,pcy-pr,pcx+pr,pcy+pr); av.addColorStop(0,'#FFD45E'); av.addColorStop(1,'#ff7a59');
    x.beginPath(); x.arc(pcx,pcy,pr+6,0,7); x.fillStyle=av; x.fill();
    if(im&&im.sir){ x.save(); x.beginPath(); x.arc(pcx,pcy,pr,0,7); x.clip(); x.drawImage(im.sir,pcx-pr,pcy-pr,pr*2,pr*2); x.restore(); }
    else { x.font='60px '+FONT; x.textAlign='center'; x.fillText('🧬',pcx,pcy+20); x.textAlign='left'; }
    var tx=pcx+pr+30;
    x.font='800 40px '+FONT; x.fillStyle=T.ink; x.fillText('— Narendra Sir',tx,sy+62);
    x.font='600 23px '+FONT; x.fillStyle=T.gold; x.fillText('Biology Educator · Founder & CEO, BAIO Learning System',tx,sy+102);
    x.font='500 22px '+FONT; x.fillStyle=T.dim; x.fillText('M.Sc Biochemistry · B.Ed · KSET (Life Science)',tx,sy+138);
    /* follow us: icons + handles (left) and QR (right) */
    var by=sy+sh+26, qw=196, lw=R-L-qw-20;
    x.font='800 28px '+FONT; x.fillStyle=T.head; x.fillText('Follow for daily motivation 👇',L+4,by+30);
    var so=[['ig','@new_gen_bioguru'],['yt','@biogurunarendrasir'],['tg','BAIO_Learning_System'],['wa','BioGuru Narendra Sir']], cw=(lw-14)/2, chH=70;
    so.forEach(function(s,i){
      var sx=L+(i%2)*(cw+14), syy=by+50+Math.floor(i/2)*(chH+12);
      rr(x,sx,syy,cw,chH,chH/2); x.fillStyle=T.chipFill; x.fill(); x.lineWidth=1.5; x.strokeStyle=T.chipLine; x.stroke();
      k.drawIcon(x,s[0],sx+14,syy+13,44);
      var z=24; for(;z>15;z--){ x.font='700 '+z+'px '+FONT; if(x.measureText(s[1]).width<=cw-84) break; }
      x.fillStyle=T.chipInk; x.fillText(s[1],sx+70,syy+chH/2+z*0.36);
    });
    var qx=R-qw, qy=by+6, qh=qw+26;
    rr(x,qx,qy,qw,qh,26); x.fillStyle='#ffffff'; x.fill(); x.lineWidth=3; x.strokeStyle='#FFD45E'; x.stroke();
    if(im&&im.qr){ x.save(); rr(x,qx+6,qy+6,qw-12,qw-12,20); x.clip(); x.drawImage(im.qr,qx+10,qy+8,qw-20,qw-20); x.restore(); }
    x.font='800 19px '+FONT; x.fillStyle='#3a0a1d'; x.textAlign='center'; x.fillText('SCAN TO JOIN BAIO',qx+qw/2,qy+qh-14); x.textAlign='left';
    return c;
  }
  window.baioQuoteCanvas = function(quote, theme){ var k=K(); return Promise.all([k.loadImgs(),k.loadFont()]).then(function(r){ return draw(quote, theme, r[0]); }); };
  window.baioQuoteShare = function(quote){
    var k=K(); if(!k) return false;
    k.css();
    var pref='maroon'; try{ pref=localStorage.getItem('baio_quote_card_theme')||'maroon'; }catch(e){}
    if(!THEMES[pref]) pref='maroon';
    var ov=document.createElement('div'); ov.className='fc-ov';
    ov.innerHTML='<div class="fc-sh" role="dialog" aria-label="Share quote"><div class="fc-h"><span>📤 Share today\'s thought</span><button class="fc-x" aria-label="Close">×</button></div>'+
      '<div class="fc-pick"><div class="fc-load">Making your picture…</div></div>'+
      '<div class="fc-btns"><button class="fc-go" disabled>Share picture</button><button class="fc-dl" disabled>⬇ Save</button></div></div>';
    document.body.appendChild(ov);
    function close(){ ov.remove(); document.removeEventListener('keydown',esc); }
    function esc(e){ if(e.key==='Escape') close(); }
    document.addEventListener('keydown',esc);
    ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
    ov.querySelector('.fc-x').onclick=close;
    var canv={}, sel=pref, pick=ov.querySelector('.fc-pick');
    Promise.all([k.loadImgs(),k.loadFont()]).then(function(r){
      canv.maroon=draw(quote,'maroon',r[0]); canv.light=draw(quote,'light',r[0]);
      pick.innerHTML=['maroon','light'].map(function(t){ return '<button type="button" class="fc-opt'+(t===sel?' on':'')+'" data-t="'+t+'"><img alt="'+t+' design" src="'+canv[t].toDataURL('image/jpeg',0.8)+'"><span>'+(t==='maroon'?'🍷 Maroon':'☀️ Light')+'</span></button>'; }).join('');
      pick.querySelectorAll('.fc-opt').forEach(function(b){ b.onclick=function(){ sel=b.getAttribute('data-t'); try{ localStorage.setItem('baio_quote_card_theme',sel); }catch(e){} pick.querySelectorAll('.fc-opt').forEach(function(o){ o.classList.toggle('on',o===b); }); }; });
      ov.querySelector('.fc-go').disabled=false; ov.querySelector('.fc-dl').disabled=false;
    });
    var txt='💬 “'+String(quote||'').trim()+'”\n— Narendra Sir, Biology Educator\n\nDaily motivation and Biology the smart way: join BAIO Learning System 👇\n'+k.APP_URL;
    ov.querySelector('.fc-go').onclick=function(){
      k.toBlob(canv[sel]).then(function(b){
        var file=new File([b],'BAIO_Thought_of_the_Day.png',{type:'image/png'});
        if(navigator.canShare && navigator.canShare({files:[file]})){ navigator.share({files:[file],text:txt}).catch(function(){}); }
        else if(navigator.share){ navigator.share({text:txt}).catch(function(){}); }
        else window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener');
      });
    };
    ov.querySelector('.fc-dl').onclick=function(){ var a=document.createElement('a'); a.href=canv[sel].toDataURL('image/png'); a.download='BAIO_Thought_of_the_Day_'+sel+'.png'; document.body.appendChild(a); a.click(); a.remove(); };
    return true;
  };
})();
