const {chromium}=require('playwright');const fs=require('fs');
const IMG='file:///tmp/w/hero/img/';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const txt=`<div class="h__ct"><p class="k">Del sur de Chile a tu casa</p><h2 class="t">Café de especialidad tostado con intención</h2><a class="b">Elegir tu café ${arrow}</a></div><div class="dots"><i></i><i></i><i></i></div>`;
const one=(f,pd,pm,ov,top)=>(m)=>`<div class="h__bg" style="background-image:url(${IMG}${f}.jpg);background-position:${m?pm:pd}"></div><div class="h__ov" style="opacity:${ov}${top?';background:linear-gradient(180deg,#1E2620 0%,rgba(30,38,32,.55) 38%,rgba(30,38,32,0) 62%);opacity:1':''}"></div>${top?txt.replace('class="h__ct"','class="h__ct" style="justify-content:flex-start;padding-top:'+(m?96:120)+'px"'):txt}`;
const V={
 A:one('DSC06419','50% 58%','58% 50%',.42),
 B:(m)=>V.D(m).replace('DSC06432','DSC06151').replace(m?'50% 45%':'50% 55%',m?'50% 82%':'50% 62%'),
 C:one('DSC06338','50% 62%','50% 50%',.45),
 D:(m)=>`<div class="di"><div class="di__p"><p class="k">Del sur de Chile a tu casa</p><h2 class="t">Café de especialidad <b>tostado con intención</b></h2><p class="s">Pequeños lotes, recién tostados en Puerto Varas.</p><a class="b">Elegir tu café ${arrow}</a></div><div class="di__f" style="background-image:url(${IMG}DSC06432.jpg);background-position:${m?'50% 45%':'50% 55%'}"></div></div>`,
 E:(m)=>m?one('DSC06151','50% 100%','50% 100%',.38,true)(m):`<div class="tri"><div style="background-image:url(${IMG}DSC06419.jpg);background-position:50% 55%"></div><div style="background-image:url(${IMG}DSC06338.jpg);background-position:50% 65%"></div><div style="background-image:url(${IMG}DSC06151.jpg);background-position:50% 95%"></div></div><div class="grad"></div>${txt}`,
};
(async()=>{const b=await chromium.launch();const base=fs.readFileSync('/tmp/w/bin/hero.html','utf8');
for(const [w,m] of [[1858,false],[390,true]]){const p=await b.newPage({viewport:{width:w,height:m?720:634}});
 for(const k of Object.keys(V)){fs.writeFileSync('/tmp/w/hero/t.html',base.replace('<body></body>',`<body class="${m?'m':''}"><section class="h">${V[k](m)}</section></body>`));await p.goto('file:///tmp/w/hero/t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`/tmp/w/hero/${k}-${m?390:1920}.png`});}
 await p.close();}
await b.close();})();
