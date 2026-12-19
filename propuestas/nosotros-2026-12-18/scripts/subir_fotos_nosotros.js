(()=>{
if(window.__fotosUI)return 'ya estaba';
window.__fotosUI=1;
const ESP={"mc-n-a-vale.webp":"f3dec8b8485b0092c9a1d52e5b798edd3acc1645264f4de190eed1b79b9f4f80","mc-n-a-leo.webp":"65d67e1eda88677eae76c5692e87f5df933a013794a7d86ca1242b861383c7b8","mc-n-a-stefan.webp":"2bf013d99d8a989899e3cb7288c38e2e3b4d386161937331e277e5429f9949f5","mc-n-premio-2025.webp":"7b0305432d70a8d784021b6f1745570e96ebe2b80b54885a093ca8eb938a9e1b","mc-n-premio-2026.webp":"048ee3b4a46127dec24834773cc77df0e4adff1bf3bdfcd01b56014c9a8aeeff","mc-n-equipo.webp":"1fecbf093a3c849f87c23befeefa92da305a2541e13b2b6c514737c28f48564d","mc-n-h-2022.webp":"e6d72766d51097826711854db4acd337b3ec360d61faee488c53ec1437074d19","mc-n-h-2024.webp":"b7a6f0f5bd7846689cffe4dbe74dfb7ed96f379570d85fedee5cf30fda668a74","mc-n-h-2025.webp":"7988a3c0c6bedb0794017478f9f3023288e00fde3d57426a04e43a47671b75ad","mc-n-h-casa.webp":"c59f340ad3f77371b0b1081feeac641693777f7370b1fb95116cd425e20771e7","mc-n-h-tostaduria.webp":"79ce1c183815efa6c543fea40630a8fcf728d7f2dd562f0d97fb95c643654ae7","mc-n-h-apertura.webp":"71105c41cbb32947c11015b826805d5f86dbe5cd4a0170119736d343c7e8750e","mc-n-p-vale.webp":"ed2f17542b6b3ebe8e2288aab48bf207f43fc119e6d83752a08f45192653ea6a","mc-n-p-leo.webp":"46bfde67da8a76ee5f4c3c3b7393f6db5e9f52b339979db6fe5ce89ef3fd3d53","mc-n-p-stefan.webp":"327eaf5f4c29efb7fc3e7576fee97bb4f639e1e65a97f77f346cf0541c216b19","mc-n-g-barra.webp":"19e2a5b840fc0d42a3bfed552f7314757bbeb889d3f34a195a5ff0820acf1fe2"};
const NOMBRES=Object.keys(ESP);
const BASE='https://assets.jumpseller.com/store/micelio-cafe/themes/996583/';
const est={};NOMBRES.forEach(n=>est[n]='revisando');let aviso='';
window.__fotos={est,log:[],inicio:new Date().toISOString(),fin:false,ok:0};
const css='body{margin:0;background:#EEF0EC;color:#39433A;font:16px/1.5 Lato,"Segoe UI",Arial,sans-serif}'
+'.w{max-width:760px;margin:48px auto;padding:0 24px}'
+'h1{font-size:34px;line-height:1.15;margin:0 0 12px;font-weight:900}'
+'p{margin:0 0 18px}'
+'.b{display:inline-flex;align-items:center;background:#A84A35;color:#fff;border:0;border-radius:999px;padding:16px 30px;font:700 18px Lato,"Segoe UI",Arial,sans-serif;cursor:pointer}'
+'.b:focus-visible{outline:3px solid #39433A;outline-offset:3px}'
+'.z{margin:22px 0;border:2px dashed #9CA195;border-radius:16px;padding:20px;text-align:center;color:#515E52}'
+'.z.on{border-color:#39433A;background:#E4E8E1}'
+'ol{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 18px}'
+'li{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;background:#FBF8F3;border-radius:10px;font-size:14px}'
+'li span{color:#515E52;white-space:nowrap}li.ok span{color:#2F6B3A;font-weight:700}li.mal span{color:#A84A35;font-weight:700}'
+'.r{margin-top:22px;font-weight:700;font-size:18px}@media (max-width:640px){ol{grid-template-columns:1fr}}';
document.head.innerHTML='<meta charset="utf-8"><title>Subir fotos de Nosotros · Micelio</title><style>'+css+'</style>';
document.body.innerHTML='<div class="w"><h1>Fotos de Nosotros</h1>'
+'<p>Elige el archivo <b>fotos-personas-A.zip</b> que te dejé en el hilo de Nosotros. Las 16 fotos se suben solas al tema con su nombre exacto y aparecen en /nosotros al recargar.</p>'
+'<button class="b" type="button" id="bt">Elegir fotos-personas-A.zip</button>'
+'<input id="in" type="file" accept=".zip,.webp,application/zip,image/webp" multiple hidden>'
+'<div class="z" id="z">También puedes arrastrar aquí el zip o las 16 fotos.</div>'
+'<ol id="li"></ol><p class="r" id="r" role="status" aria-live="polite"></p></div>';
document.title='Subir fotos de Nosotros · Micelio';
const $=id=>document.getElementById(id);
const TXT={revisando:'revisando…',falta:'falta',esta:'ya está en el tema',subiendo:'subiendo…',lista:'lista',distinta:'no es la misma foto',error:'no se pudo subir'};
const pintar=()=>{$('li').innerHTML=NOMBRES.map(n=>{const e=est[n];const c=(e==='lista'||e==='esta')?'ok':((e==='distinta'||e==='error')?'mal':'');return '<li class="'+c+'"><b>'+n.replace('mc-n-','').replace('.webp','')+'</b><span>'+TXT[e]+'</span></li>';}).join('');
 const ok=NOMBRES.filter(n=>est[n]==='lista'||est[n]==='esta').length;
 if(!ocupado||ok===16)$('r').textContent=ok===16?'Listo: las 16 fotos están en el tema. Puedes cerrar esta pestaña.':(aviso||(ok+' de 16 en el tema.'));
 window.__fotos.ok=ok;window.__fotos.fin=ok===16;};
const probar=(n,intentos)=>new Promise(res=>{let k=0;const uno=()=>{const im=new Image();let hecho=false;const fin=v=>{if(hecho)return;hecho=true;clearTimeout(t);if(v||++k>=intentos)res(v);else setTimeout(uno,2000);};const t=setTimeout(()=>fin(false),9000);im.onload=()=>fin(im.naturalWidth>0);im.onerror=()=>fin(false);im.src=BASE+n+'?v='+Date.now()+'_'+k;};uno();});
const hex=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const inflar=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
const leerZip=async(buf,filtro)=>{const v=new DataView(buf),u=new Uint8Array(buf);let e=-1;for(let i=u.length-22;i>=Math.max(0,u.length-70000);i--){if(v.getUint32(i,true)===0x06054b50){e=i;break;}}if(e<0)throw new Error('no es un zip');
 const tot=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const out={};
 for(let k=0;k<tot;k++){if(v.getUint32(p,true)!==0x02014b50)throw new Error('zip dañado');const met=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true);const nom=new TextDecoder().decode(u.subarray(p+46,p+46+nl)).split('/').pop();p+=46+nl+xl+cl;
  if(filtro&&!filtro[nom])continue;if(v.getUint32(lo,true)!==0x04034b50)throw new Error('zip dañado');const ln=v.getUint16(lo+26,true),lx=v.getUint16(lo+28,true);const d=u.slice(lo+30+ln+lx,lo+30+ln+lx+cs);
  out[nom]=met===0?d:(met===8?await inflar(d):null);}
 return out;};
const subir=async(n,bytes)=>{const fd=new FormData();fd.append('paths[]','assets/'+n);fd.append('files[]',new File([bytes],n,{type:'image/webp'}));const r=await fetch('/admin/cl/themes/code/996583/schema',{method:'POST',credentials:'include',headers:{'Accept':'application/json','X-Requested-With':'XMLHttpRequest'},body:fd});let t='';try{t=await r.text();}catch(e){}window.__fotos.log.push(n+' '+r.status+' '+t.slice(0,160));return r.ok&&/"error"\s*:\s*false/.test(t);};
let ocupado=false;
const procesar=async files=>{if(ocupado)return;ocupado=true;aviso='';$('r').textContent='Leyendo…';try{
 const got={};
 for(const f of files){const b=await f.arrayBuffer();if(b.byteLength>=4&&new DataView(b).getUint32(0,true)===0x04034b50){Object.assign(got,await leerZip(b,ESP));}else if(ESP[f.name])got[f.name]=new Uint8Array(b);}
 window.__fotos.recibidas=Object.keys(got).length;
 if(!window.__fotos.recibidas){aviso='Ese archivo no trae las fotos de Nosotros. Elige fotos-personas-A.zip.';return;}
 for(const n of NOMBRES){if(est[n]==='lista'||est[n]==='esta')continue;const b=got[n];if(!b)continue;
  if(!(b instanceof Uint8Array)||await hex(b)!==ESP[n]){est[n]='distinta';pintar();continue;}
  est[n]='subiendo';pintar();$('r').textContent='Subiendo '+n+'…';
  let ok=false;try{ok=await subir(n,b);}catch(e){window.__fotos.log.push(n+' '+e);}
  const ve=await probar(n,ok?5:2);est[n]=(ve||ok)?'lista':'error';window.__fotos.log.push(n+' visto='+ve);pintar();}
 }catch(e){aviso='No pude leer el archivo: '+e.message;window.__fotos.log.push('zip '+e);}finally{ocupado=false;pintar();}};
window.__fotosApi={leerZip,hex,probar,procesar};
$('bt').addEventListener('click',()=>$('in').click());
$('in').addEventListener('change',e=>{const fs=[...e.target.files];e.target.value='';procesar(fs);});
const z=$('z');
document.addEventListener('dragover',e=>{e.preventDefault();z.classList.add('on');});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)z.classList.remove('on');});
document.addEventListener('drop',e=>{e.preventDefault();z.classList.remove('on');if(e.dataTransfer&&e.dataTransfer.files.length)procesar([...e.dataTransfer.files]);});
pintar();
(async()=>{for(const n of NOMBRES){const v=await probar(n,1);if(est[n]==='revisando'){est[n]=v?'esta':'falta';pintar();}}window.__fotos.revisado=new Date().toISOString();})();
return 'ok';
})()