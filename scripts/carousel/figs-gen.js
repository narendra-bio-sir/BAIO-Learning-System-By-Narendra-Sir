/* Data-driven figures for the carousels: a slide's fig can be an object instead of a drawn-figure name.
   {flow:[[title,sub],..], v:1}  {cards:[[icon,title,text],..], cols:2}  {punnett:{top,left,cells,side}}
   {pyramid:[[title,sub],..]} (top first)  {vs:[[title,colour,[items]],[..]]}  {bars:[[label,value,text],..]}
   {stats:[[big,label],..]}  {html:'...'} */
(function(){
  var COL = ['#5B2EE0','#0F8A76','#D2691E','#C2185B','#2C6BD6','#7A4B00'];
  var TINT = ['#F3EEFF','#E6F5EF','#FFF1E3','#FFEAF1','#E8F0FF','#FFF6D6'];
  window.FIGS.build = function(f, rt){
    if(f.html) return f.html;
    if(f.flow){
      if(f.v || f.flow.length > 3) return '<div style="display:flex;flex-direction:column;gap:6px;padding:4px">' + f.flow.map(function(x, i){
        return '<div style="display:flex;align-items:center;gap:16px;background:' + TINT[i % 6] + ';border-radius:16px;padding:12px 18px">' +
          '<span style="flex:none;width:46px;height:46px;border-radius:50%;background:' + COL[i % 6] + ';color:#fff;font:800 22px/46px Poppins;text-align:center">' + (i + 1) + '</span>' + (x[2] ? '<span style="flex:none;font-size:34px">' + x[2] + '</span>' : '') +
          '<span style="font:800 27px/1.25 Poppins;color:#1E1442">' + rt(x[0]) + (x[1] ? '<small style="display:block;font:500 21px/1.3 Poppins;color:#5E567E">' + rt(x[1]) + '</small>' : '') + '</span></div>'; }).join('') + '</div>';
      return '<div style="display:flex;gap:8px;align-items:stretch">' + f.flow.map(function(x, i){
        return '<div style="flex:1;min-width:0;background:' + TINT[i % 6] + ';border:2px solid ' + COL[i % 6] + '33;border-radius:18px;padding:16px 10px;text-align:center;display:flex;flex-direction:column;justify-content:center">' +
          (x[2] ? '<div style="font-size:48px;line-height:1;margin-bottom:8px">' + x[2] + '</div>' : '') +
          '<div style="font:800 26px/1.2 Poppins;color:' + COL[i % 6] + '">' + rt(x[0]) + '</div>' + (x[1] ? '<div style="font:500 20px/1.3 Poppins;color:#5E567E;margin-top:5px">' + rt(x[1]) + '</div>' : '') + '</div>'; })
        .join('<div style="align-self:center;font:900 26px Poppins;color:#8E5CF7">→</div>') + '</div>';
    }
    if(f.cards){ var c = f.cols || 2;
      return '<div style="display:grid;grid-template-columns:repeat(' + c + ',1fr);gap:12px">' + f.cards.map(function(x, i){
        return '<div style="background:' + TINT[i % 6] + ';border-radius:18px;padding:18px 20px;border-top:6px solid ' + COL[i % 6] + '">' +
          '<div style="display:flex;align-items:center;gap:10px">' + (x[0] ? '<span style="font-size:40px;line-height:1">' + x[0] + '</span>' : '') +
          '<b style="font:800 ' + (c > 2 ? 25 : 29) + 'px/1.2 Poppins;color:' + COL[i % 6] + '">' + x[1] + '</b></div>' +
          '<div style="font:500 ' + (c > 2 ? 21 : 24) + 'px/1.35 Poppins;color:#2A2150;margin-top:6px">' + rt(x[2]) + '</div></div>'; }).join('') + '</div>';
    }
    if(f.punnett){ var p = f.punnett, cs = 'width:118px;height:96px;border-radius:14px;display:flex;align-items:center;justify-content:center;font:800 32px Poppins';
      var g = '<div style="display:grid;grid-template-columns:repeat(' + (p.top.length + 1) + ',118px);gap:8px">' + '<div style="' + cs + ';font-size:20px;color:#5E567E">♀ \\ ♂</div>' +
        p.top.map(function(x){ return '<div style="' + cs + ';background:#3B1E8F;color:#FFD23F">' + x + '</div>'; }).join('');
      p.left.forEach(function(l, r){ g += '<div style="' + cs + ';background:#3B1E8F;color:#FFD23F">' + l + '</div>' + p.cells[r].map(function(x){ var d = /[A-Z]/.test(x) ? (p.dom || '#EFE9FF') : '#FFE7A3'; return '<div style="' + cs + ';background:' + (p.col ? p.col(x) : d) + ';color:#1E1442">' + x + '</div>'; }).join(''); });
      g += '</div>';
      return '<div style="display:flex;gap:26px;align-items:center;padding:6px">' + g + '<div style="flex:1;display:flex;flex-direction:column;gap:10px">' + (p.side || []).map(function(x, i){
        return '<div style="background:' + TINT[i % 6] + ';border-radius:16px;padding:10px 14px"><small style="display:block;font:800 15px Poppins;letter-spacing:.1em;color:' + COL[i % 6] + '">' + x[0] + '</small><b style="font:800 25px/1.25 Poppins;color:#1E1442">' + rt(x[1]) + '</b></div>'; }).join('') + '</div></div>';
    }
    if(f.pyramid){ var n = f.pyramid.length;
      return '<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0">' + f.pyramid.map(function(x, i){ var w = 34 + 66 * (i + 1) / n;
        return '<div style="width:' + w + '%;background:' + COL[(n - 1 - i) % 6] + ';color:#fff;border-radius:12px;padding:10px 12px;text-align:center"><b style="font:800 23px/1.2 Poppins;color:#fff">' + x[0] + '</b>' + (x[1] ? '<small style="display:block;font:600 17px/1.25 Poppins;color:#fff;opacity:.92">' + x[1] + '</small>' : '') + '</div>'; }).join('') + '</div>';
    }
    if(f.vs){
      return '<div style="display:grid;grid-template-columns:' + f.vs.map(function(){ return '1fr'; }).join(' ') + ';gap:12px">' + f.vs.map(function(c){
        return '<div style="border-radius:18px;overflow:hidden;border:2px solid ' + c[1] + '55"><div style="background:' + c[1] + ';color:#fff;font:800 24px Poppins;padding:10px 16px;text-align:center">' + c[0] + '</div>' +
          '<div style="padding:10px 16px">' + c[2].map(function(x){ return '<div style="font:500 20px/1.35 Poppins;padding:6px 0;border-bottom:1px dashed #E2DAF7">' + rt(x) + '</div>'; }).join('') + '</div></div>'; }).join('') + '</div>';
    }
    if(f.bars){ var mx = Math.max.apply(null, f.bars.map(function(b){ return b[1]; }));
      return '<div style="display:flex;flex-direction:column;gap:10px;padding:6px 4px">' + f.bars.map(function(b, i){
        return '<div style="display:flex;align-items:center;gap:14px"><span style="flex:none;width:230px;font:700 21px/1.2 Poppins;color:#1E1442">' + b[0] + '</span>' +
          '<span style="flex:1;background:#F1ECFF;border-radius:10px;height:38px;position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:' + Math.max(8, 100 * b[1] / mx) + '%;background:' + COL[i % 6] + ';border-radius:10px"></span></span>' +
          '<span style="flex:none;width:130px;font:800 22px Poppins;color:' + COL[i % 6] + '">' + b[2] + '</span></div>'; }).join('') + '</div>';
    }
    if(f.stats){
      return '<div style="display:grid;grid-template-columns:repeat(' + f.stats.length + ',1fr);gap:12px">' + f.stats.map(function(x, i){
        return '<div style="background:' + TINT[i % 6] + ';border-radius:18px;padding:16px 10px;text-align:center"><div style="font:900 44px/1.05 Poppins;color:' + COL[i % 6] + '">' + x[0] + '</div><div style="font:600 18px/1.3 Poppins;color:#2A2150;margin-top:6px">' + rt(x[1]) + '</div></div>'; }).join('') + '</div>';
    }
    return '';
  };
})();
