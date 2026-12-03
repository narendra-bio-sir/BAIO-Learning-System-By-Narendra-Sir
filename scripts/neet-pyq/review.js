// usage: node review.js <key> <from> <to> <outprefix>
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
const [key,a,b,outp]=process.argv.slice(2);
const Q=JSON.parse(fs.readFileSync(path.join(__dirname,'final',key+'.json'))).filter(q=>q.n>=+a&&q.n<=+b);
const css=`body{font:15px/1.5 Inter,Arial,sans-serif;margin:0;padding:10px;width:760px;background:#fff;color:#111}
.c{border:1px solid #bbb;border-radius:8px;padding:8px 10px;margin:0 0 8px}.n{font-weight:800;color:#a60}
img.qf{display:block;max-width:100%;margin:6px auto;border:1px solid #ddd}li img.qf{display:inline-block;vertical-align:middle;margin:2px 0}
table.ml{border-collapse:collapse;margin:6px 0;width:100%;font-size:14px}table.tt{width:auto}table.tt td,table.tt th{text-align:center;padding:1px 10px}table.ml td,table.ml th{border:1px solid #999;padding:3px 6px;text-align:left;vertical-align:top}
ol{margin:4px 0 0;padding-left:28px}li{margin:1px 0}.fx{color:#06c;font-size:11px}`;
const html='<style>'+css+'</style>'+Q.map(q=>`<div class="c"><span class="n">${q.n}.</span>${q.fixed?' <span class="fx">[fixed]</span>':''} ${q.q}<ol>${(q.o||[]).map(o=>'<li>'+o+'</li>').join('')}</ol></div>`).join('');
fs.writeFileSync(path.join(__dirname,'rev.html'),html.replace(/ loading="lazy"/g,''));
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:780,height:1000}});
await p.goto('file://'+path.join(__dirname,'rev.html').replace(/^/,'')); await p.waitForTimeout(400);
const H=await p.evaluate(()=>document.body.scrollHeight); let i=0;
for(let y=0;y<H;y+=1900){await p.screenshot({fullPage:true,path:`${outp}${i}.png`,clip:{x:0,y,width:780,height:Math.min(1900,H-y)}});i++;}
console.log('shots',i);await br.close();})();
