const {chromium}=require('playwright');const fs=require('fs');
const I='img/';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const txt=(cls='')=>`<div class="tx ${cls}"><p class="k">Del sur de Chile a tu casa</p><h2 class="t">Café de especialidad<br><b>tostado con intención</b></h2><p class="s">Pequeños lotes, recién tostados en Puerto Varas.</p><a class="b">Elegir tu café ${arrow}</a></div>`;
const dots='<div class="dots"><i></i><i></i><i></i></div>';
const V={
A:(m)=> m?`<div class="full" style="background-image:url(${I}DSC03426.jpg);background-position:50% 60%"></div><div class="gb"></div>${txt('bot')}${dots}`
 :`<div class="tri"><div style="background-image:url(${I}DSC02768.jpg);background-position:50% 100%"><span class="cap">01 · Bosque</span></div><div style="background-image:url(${I}DSC03426.jpg);background-position:50% 62%"><span class="cap">02 · Tueste</span></div><div style="background-image:url(${I}DSC03297.jpg);background-position:50% 55%"><span class="cap">03 · Taza</span></div></div><div class="gb"></div>${txt('bot')}${dots}`,
B:(m)=>`<div class="di"><div class="di__p">${txt()}</div><div class="di__f" style="background-image:url(${I}DSC03426.jpg);background-position:50% ${m?'62%':'58%'}"></div></div>${dots}`,
C:(m)=>`<div class="di"><div class="di__p">${txt()}</div><div class="di__f" style="background-image:url(${I}DSC02793.jpg);background-position:50% ${m?'40%':'45%'}"></div></div>${dots}`,
D:(m)=>`<div class="full" style="background-image:url(${I}DSC03417.jpg);background-position:${m?'40% 50%':'50% 62%'}"></div><div class="${m?'gb':'gl'}"></div>${txt(m?'bot':'left')}${dots}`,
};
const css=`*{box-sizing:border-box;margin:0}body{font-family:Lato,sans-serif;background:#39433A;color:#fff}
.nav{height:84px;background:#39433A;display:flex;align-items:center;justify-content:center;gap:44px;font:400 15px Lato;letter-spacing:.02em;position:relative;z-index:3}
.nav .lg{font:900 22px Lato;letter-spacing:.02em;margin:0 40px}.nav .c{width:44px;height:44px;border-radius:50%;background:#A84A35}
.m .nav{height:64px;justify-content:space-between;padding:0 16px}.m .nav span:not(.lg){display:none}.m .nav .lg{margin:0}
.h{position:relative;height:720px;overflow:hidden;background:#39433A}.m .h{height:640px}
.full,.tri>div,.di__f{background-size:cover;background-repeat:no-repeat}.full{position:absolute;inset:0}
.tri{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#39433A}
.tri>div{position:relative}.cap{position:absolute;top:22px;left:22px;font:700 12px Lato;letter-spacing:.16em;text-transform:uppercase;background:rgba(30,38,32,.55);padding:7px 12px;border-radius:999px}
.gb{position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,38,32,0) 35%,rgba(30,38,32,.55) 62%,rgba(30,38,32,.92) 100%)}
.gl{position:absolute;inset:0;background:linear-gradient(90deg,rgba(30,38,32,.92) 0%,rgba(30,38,32,.7) 34%,rgba(30,38,32,0) 62%)}
.tx{position:absolute;z-index:2;max-width:560px}.tx.bot{left:max(32px,calc((100vw - 1280px)/2 + 32px));bottom:70px}.tx.left{left:max(32px,calc((100vw - 1280px)/2 + 32px));top:50%;transform:translateY(-50%)}
.k{font:400 13px Lato;letter-spacing:.18em;text-transform:uppercase;color:#D3DACF;margin-bottom:12px}
.t{font:300 46px/1.08 Lato;letter-spacing:-.01em}.t b{font-weight:900}
.s{margin-top:14px;font:400 17px/1.5 Lato;color:#D3DACF}
.b{display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 26px;margin-top:24px;border-radius:999px;background:#A84A35;color:#fff;font:700 16px Lato;box-shadow:0 10px 22px -12px rgba(168,74,53,.9)}.b svg{width:17px;height:17px}
.dots{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:3}.dots i{width:7px;height:7px;border-radius:50%;background:#fff;opacity:.5}.dots i:first-child{opacity:1}
.di{position:absolute;inset:0;display:grid;grid-template-columns:calc(50% - 40px) calc(50% + 40px)}
.di__p{position:relative;background:#39433A}.di__p .tx{left:max(32px,calc((100vw - 1280px)/2 + 32px));right:56px;top:50%;transform:translateY(-50%)}
.m .t{font-size:32px}.m .s{font-size:15px}.m .tx.bot,.m .tx.left{left:22px;right:22px;bottom:56px;top:auto;transform:none}
.m .di{grid-template-columns:1fr;grid-template-rows:55% 45%}.m .di__f{order:-1}.m .di__p .tx{left:22px;right:22px;top:24px;transform:none}
.strip{background:#39433A;padding:20px 0 30px;display:flex;justify-content:center}.strip div{width:1216px;display:grid;grid-template-columns:1fr 1.15fr .9fr 1.45fr;gap:16px}.strip span{height:72px;border:1px solid rgba(211,218,207,.18);border-radius:16px;background:rgba(238,240,236,.05)}
.m .strip div{grid-template-columns:1fr 1fr;width:auto;margin:0 16px}`;
(async()=>{const b=await chromium.launch();
for(const [w,m] of [[1920,false],[390,true]]){const p=await b.newPage({viewport:{width:w,height:m?820:900},deviceScaleFactor:1});
 for(const k of Object.keys(V)){const html=`<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&display=swap" rel="stylesheet"><style>${css}</style></head><body class="${m?'m':''}"><div class="nav"><span>PRODUCTO</span><span>MAYORISTAS</span><span class="lg">MICELIO</span><span>NOSOTROS</span><span>CONTACTO</span><span class="c"></span></div><section class="h">${V[k](m)}</section><div class="strip"><div><span></span><span></span><span></span><span></span></div></div></body></html>`;
  fs.writeFileSync('t.html',html);await p.goto('file://'+process.cwd()+'/t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`${k}-${w}.jpg`,quality:85,type:'jpeg'});}
 await p.close();}
await b.close();})();
