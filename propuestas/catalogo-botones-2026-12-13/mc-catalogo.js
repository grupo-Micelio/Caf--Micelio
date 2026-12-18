/* Propuesta E (13-dic noche, pedido del dueño): sobre el catálogo en vivo (.mc-cat de Kaizen) pone
   - "Agregar" con selector de formato y molienda dentro de la tarjeta (en celular, hoja que sube), con precio real de cada variante;
   - "Ficha técnica" (miniatura redonda de la tabla de sabor, a la derecha del nombre) que abre la ficha en una ventana sin cambiar de página.
   Formatos, moliendas y precios se leen de la página de cada café (variantes de Jumpseller). La ficha se lee de .mc-ficha de esa página.
   PUBLICADO 13-dic-2026 en Beer: "Agregar al carro" usa Jumpseller.addProductToCart(id, 1, {opción: valor}) y el aviso nativo del tema.
   Imágenes: activos del tema mc-sabor-<slug>.webp y mc-mini-<slug>.webp (mapa window.mcSabor en layout.liquid). */
(function(){
  if(window.mcCatalogoListo||!document.querySelector('.mc-cat .mc-card[data-slug]'))return;window.mcCatalogoListo=true;
  var IMG=window.mcSabor||{};function img(k,slug){var x=IMG[slug];return x?x[k]:''}
  var CARRO='<svg class="mc-e-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2.2l2.1 10.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.5-1.2L20.6 8H6.1"/><circle cx="9.6" cy="19.4" r="1.4"/><circle cx="16.9" cy="19.4" r="1.4"/></svg>';
  /* Tablas de sabor del dueño (fotos-web/<café>/c1.webp): acidez y notas leídas de la imagen. */
  var SAB={'huila-natural':['Media','frutos rojos, chocolate blanco, vainilla y caramelo'],'manzanares':['Cítrica','chocolate dulce, caramelo, frutos secos y manjar blanco'],'micorriza':['Suave','buen cuerpo, dulzor, perfil redondo y retrogusto largo'],'gaseke-a1':['Media','durazno, flor de jamaica y naranja'],'la-secreta-decaf':['Fina','azúcar morena y naranja'],'geisha-montana-azul':['','jazmín, frutas del bosque, frambuesa, cereza y moris']};
  var COMP={'micorriza':'70 % lavado · 30 % natural'};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function may(s){s=s.trim();return s.charAt(0).toUpperCase()+s.slice(1)}
  function notas(t,n){return t?t.split(/,\s*|\s+y\s+/).filter(Boolean).map(may).slice(0,n||3):[]}
  function pesos(n){return '$'+Math.round(n).toLocaleString('es-CL')}
  function molCorta(m){m=m.replace(/^molido\s+/i,'').toLowerCase();return m.charAt(0).toUpperCase()+m.slice(1)}
  function corto(f){return f.replace(/\s*grs?$/i,' g').replace(/^1\s*kilo$/i,'1 kg')}
  var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Datos de la grilla nativa (oculta): bajada y notas del campo Perfil */
  var perfil={};
  [].forEach.call(document.querySelectorAll('#theme-section-product-feed .product-block'),function(b){
    var a=b.querySelector('a[href]'),m=b.querySelector('.mc-card-meta');if(!a||!m)return;
    var p=m.textContent.split('·').map(function(x){return x.trim()});
    perfil[a.getAttribute('href').replace(/^\//,'')]={sub:p.slice(0,-1).join(' · '),notas:p[p.length-1]};
  });
  var pags={};
  function pagina(slug){
    if(!pags[slug])pags[slug]=fetch('/'+slug,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(html){
      var i=html.indexOf('[{"variant":'),v=[];
      if(i>=0){var d=0,j=i;for(;j<html.length;j++){var c=html[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}try{v=JSON.parse(html.slice(i,j+1))}catch(e){}}
      return {v:v,doc:new DOMParser().parseFromString(html,'text/html')};
    });
    return pags[slug];
  }
  /* Agrupa las variantes en Formato y Molienda */
  function opciones(v){
    var ops={};
    v.forEach(function(x){(x.values||[]).forEach(function(o){var k=o.value.option;(ops[k]=ops[k]||{id:k,vals:{}}).vals[o.value.id]=o.value.name})});
    var lista=Object.keys(ops).map(function(k){return ops[k]});
    var fmt=lista.filter(function(o){return Object.keys(o.vals).some(function(id){return /\d\s*(grs?|g|kilos?|kg)\b/i.test(o.vals[id])})})[0];
    var mol=lista.filter(function(o){return o!==fmt})[0];
    function precio(fid){var p=1e12;v.forEach(function(x){if((x.values||[]).some(function(o){return o.value.id==fid}))p=Math.min(p,x.variant.price)});return p}
    var fmts=fmt?Object.keys(fmt.vals).map(function(id){return {id:id,n:fmt.vals[id],p:precio(id)}}).sort(function(a,b){return a.p-b.p}):[];
    var mols=mol?Object.keys(mol.vals).map(function(id){return {id:id,n:mol.vals[id]}}).sort(function(a,b){return (/entero/i.test(b.n)?1:0)-(/entero/i.test(a.n)?1:0)}):[];
    return {fmt:fmt,mol:mol,fmts:fmts,mols:mols};
  }
  function grupo(nombre,leyenda,lista,attr){return '<fieldset class="mc-e-q__ops"><legend class="mc-e-q__l">'+leyenda+'</legend>'+lista.map(function(o,j){return '<label class="mc-e-op"><input type="radio" name="'+nombre+'" value="'+o.id+'"'+(o.p?' data-precio="'+o.p+'"':'')+(j===0?' checked':'')+'><span>'+esc(attr?attr(o.n):o.n)+'</span></label>'}).join('')+'</fieldset>'}

  var cards=[].slice.call(document.querySelectorAll('.mc-cat .mc-card[data-slug]'));
  var velo=document.createElement('div');velo.className='mc-e-velo';velo.hidden=true;document.body.appendChild(velo);
  cards.forEach(function(card,i){
    var slug=card.getAttribute('data-slug'),body=card.querySelector('.mc-card__body'),h3=body.querySelector('.mc-card__n'),nombre=h3.textContent.trim();
    var pf=perfil[slug]||{},o=body.querySelector('.mc-card__o');
    var sub=pf.sub||(o?o.textContent.trim():'');
    var cab=document.createElement('div');cab.className='mc-e-cab';
    cab.innerHTML='<div class="mc-e-cab__t"></div>'+(SAB[slug]&&img(1,slug)?'<button type="button" class="mc-e-mini" data-mc-e-ficha aria-haspopup="dialog"><span class="mc-e-mini__img" aria-hidden="true" style="background-image:url('+img(1,slug)+')"></span><span class="mc-e-mini__txt">Ficha técnica<span class="mc-e-vh"> de '+esc(nombre)+'</span></span></button>':'');
    h3.parentNode.insertBefore(cab,h3);cab.firstChild.appendChild(h3);
    h3.querySelector('a').setAttribute('data-mc-e-ficha','');h3.querySelector('a').setAttribute('aria-haspopup','dialog');
    var s=document.createElement('span');s.className='mc-e-sub';s.textContent=sub;cab.firstChild.appendChild(s);
    var ch=notas(pf.notas,3);
    var extra=document.createElement('div');extra.style.display='contents';
    extra.innerHTML=(ch.length?'<ul class="mc-e-chips" aria-label="Notas de sabor">'+ch.map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul>':'')+
      '<div class="mc-e-pie"><span class="mc-e-precio"><b>…</b><small>CLP</small></span><button type="button" class="mc-e-agregar" aria-expanded="false" aria-controls="mc-e-q-'+i+'">'+CARRO+'<span aria-hidden="true">Agregar</span><span class="mc-e-vh">Agregar '+esc(nombre)+' al carro</span></button></div>'+
      '<div class="mc-e-q" id="mc-e-q-'+i+'" role="group" aria-label="Agregar '+esc(nombre)+' al carro" hidden><div class="mc-e-q__cab"><p class="mc-e-q__n">'+esc(nombre)+'</p><button type="button" class="mc-e-q__x" aria-label="Cerrar">×</button></div><div class="mc-e-q__in"><p class="mc-e-ficha__carga">Cargando formatos…</p></div></div>';
    while(extra.firstChild)body.appendChild(extra.firstChild);
    card.setAttribute('data-mc-e-i',i);
    pagina(slug).then(function(d){
      var op=opciones(d.v),q=card.querySelector('.mc-e-q__in');card._op=op;card._pid=d.v[0]&&d.v[0].variant.product_id;
      if(op.fmts.length){var f=op.fmts[0];card.querySelector('.mc-e-precio').innerHTML='<b>'+pesos(f.p)+'</b><small>CLP · '+esc(corto(f.n))+'</small>'}
      q.outerHTML=(op.fmts.length?grupo('mc-e-f-'+i,'Formato',op.fmts,corto):'')+(op.mols.length?grupo('mc-e-m-'+i,'Molienda',op.mols,molCorta):'')+
        '<button type="button" class="mc-e-q__ok">'+CARRO+'<span class="mc-e-q__ok-t">Agregar al carro · <span class="mc-e-q__p">'+(op.fmts[0]?pesos(op.fmts[0].p):'')+'</span></span></button>';
    });
  });

  function agregarReal(ok){
    var q1=ok.closest('.mc-e-q'),card=q1.closest('.mc-card'),t=ok.querySelector('.mc-e-q__ok-t'),antes=t.innerHTML,op=card._op||{},o={};
    if(ok.disabled)return;
    if(!card._pid||!window.Jumpseller||!Jumpseller.addProductToCart){location.href='/'+card.getAttribute('data-slug');return}
    var f=q1.querySelector('input[name^="mc-e-f-"]:checked'),m=q1.querySelector('input[name^="mc-e-m-"]:checked');
    if(op.fmt&&f)o[op.fmt.id]=+f.value;if(op.mol&&m)o[op.mol.id]=+m.value;
    var nombre=card.querySelector('.mc-card__n').textContent.trim();
    ok.disabled=true;t.textContent='Agregando…';
    function fin(bien,msg){
      ok.disabled=false;
      if(bien){ok.classList.add('is-ok');t.textContent='Agregado al carro ✓';volar(card.querySelector('.mc-card__img img'));setTimeout(function(){ok.classList.remove('is-ok');t.innerHTML=antes;if(!q1.hidden)cerrar(q1)},1100)}
      else{t.textContent=msg||'No se pudo agregar. Intenta de nuevo';setTimeout(function(){t.innerHTML=antes},2600)}
    }
    try{
      Jumpseller.addProductToCart(card._pid,1,o,{callback:function(data){
        var bien=data&&!data.status&&!data.error&&!data.errors&&data.products_count!=null;
        if(bien){
          if(typeof window.normalAddToCartCallback==='function'){try{normalAddToCartCallback(data,nombre,1)}catch(e){}}
          else if(typeof window.updateHeaderCartCounter==='function'){try{updateHeaderCartCounter(data.products_count)}catch(e){}}
          fin(true);
        }else{
          var msg=data&&(data.message||(data.errors&&[].concat(data.errors)[0]));fin(false,typeof msg==='string'&&msg.length<90?msg:'');
        }
      }});
    }catch(e){fin(false)}
  }
  function cerrar(q){var b=document.querySelector('[aria-controls="'+q.id+'"]');q.hidden=true;velo.hidden=true;b.setAttribute('aria-expanded','false');return b}
  function abrir(b){[].forEach.call(document.querySelectorAll('.mc-e-q:not([hidden])'),cerrar);var q=document.getElementById(b.getAttribute('aria-controls'));q.hidden=false;if(matchMedia('(max-width:767.98px)').matches){velo.hidden=false;q.style.top=''}else{var cd=q.closest('.mc-card'),im=cd&&cd.querySelector('.mc-card__img');if(im){var t=im.getBoundingClientRect().bottom-cd.getBoundingClientRect().top;q.style.top=Math.round(t)+'px'}}b.setAttribute('aria-expanded','true');var f=q.querySelector('input:checked');if(f)f.focus({preventScroll:true})}
  function carroBarra(){return [].filter.call(document.querySelectorAll('.header__item--cart'),function(e){return e.getBoundingClientRect().width>0})[0]}
  function volar(img){
    var meta=carroBarra();if(!meta||quieto||!img||!img.animate)return;
    var a=img.getBoundingClientRect(),b=meta.getBoundingClientRect(),t=Math.min(a.width,a.height,180);
    var x0=a.left+a.width/2,y0=a.top+a.height/2,dx=b.left+b.width/2-x0,dy=b.top+b.height/2-y0;
    var v=document.createElement('div');v.className='mc-e-vuelo';v.setAttribute('aria-hidden','true');v.style.cssText='left:'+(x0-t/2)+'px;top:'+(y0-t/2)+'px;width:'+t+'px;height:'+t+'px';
    var c=document.createElement('img');c.src=img.currentSrc||img.src;c.alt='';v.appendChild(c);document.body.appendChild(v);
    v.animate([{transform:'translateX(0)'},{transform:'translateX('+dx+'px)'}],{duration:820,easing:'cubic-bezier(.25,.6,.35,1)',fill:'forwards'});
    var y=c.animate([{transform:'translateY(0) scale(1)',borderRadius:'16px'},{transform:'translateY('+(dy*.35)+'px) scale(.7)',borderRadius:'40%',offset:.45},{transform:'translateY('+dy+'px) scale(.14)',borderRadius:'50%',opacity:.75}],{duration:820,easing:'cubic-bezier(.55,0,.85,.4)',fill:'forwards'});
    y.onfinish=function(){v.remove();meta.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:460,easing:'ease-out'})};
  }

  /* ---- Ficha técnica ---- */
  var dlg=document.createElement('dialog');dlg.className='mc-e-ficha';dlg.setAttribute('aria-labelledby','mc-e-ficha-t');
  dlg.innerHTML='<button type="button" class="mc-e-ficha__x" aria-label="Cerrar ficha técnica">×</button><figure class="mc-e-ficha__img"></figure><div class="mc-e-ficha__txt"><div class="mc-e-ficha__cab"><div><p class="mc-e-ficha__k">Ficha técnica</p><h2 class="mc-e-ficha__t" id="mc-e-ficha-t" tabindex="-1"></h2><p class="mc-e-ficha__sub"></p></div><span class="mc-e-sca" hidden></span></div><div class="mc-e-ficha__cuerpo" aria-live="polite"></div><div class="mc-e-ficha__pie"><a class="mc-e-ficha__link" href="#">Ver ficha completa <span aria-hidden="true">→</span></a><button type="button" class="mc-e-ficha__carro">'+CARRO+'<span>Agregar al carro</span></button></div></div>';
  document.body.appendChild(dlg);
  var fImg=dlg.querySelector('.mc-e-ficha__img'),fT=dlg.querySelector('.mc-e-ficha__t'),fSub=dlg.querySelector('.mc-e-ficha__sub'),fC=dlg.querySelector('.mc-e-ficha__cuerpo'),fL=dlg.querySelector('.mc-e-ficha__link'),fSca=dlg.querySelector('.mc-e-sca');
  var actual=null,volver=null;
  function tx(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
  function lista(cls,pares){return pares.length?'<dl class="'+cls+'">'+pares.map(function(p){return '<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd></div>'}).join('')+'</dl>':''}
  function svg(d){return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+d+'</svg>'}
  var ICO={
    v60:'<path d="M4 6h16l-5 9H9z"/><path d="M9 15v2h6v-2"/><path d="M6 20h12"/><path d="M20 8h1.5a1.5 1.5 0 0 1 0 3H18.5"/>',
    aero:'<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="7" y="7.5" width="10" height="11" rx="1"/><path d="M7 12h10"/><path d="M5 21h14"/><path d="M9 18.5V21M15 18.5V21"/>',
    prensa:'<path d="M12 2.5v5"/><circle cx="12" cy="2.5" r=".8"/><rect x="6" y="7.5" width="12" height="13" rx="1.5"/><path d="M6 11.5h12"/><path d="M18 10h1.5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H18"/>',
    cafe:'<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(30 12 12)"/><path d="M15.5 4.8c-3 2.5-1 6.5-3.5 7.7s-4 3.3-3.6 6.7"/>',
    agua:'<path d="M12 3c3.2 4.4 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.8-6.6 6-11z"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.8 2.8"/>',
    tiempo:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M12 13.5l2.5 1.5M10 3h4"/>',
    paso:'<path d="M5 9c3-4 11-4 14 0"/><path d="M19 9l.5-3.5M19 9l-3.4-.6"/><path d="M5 15c3 4 11 4 14 0"/><path d="M5 15l-.5 3.5M5 15l3.4.6"/>'
  };
  function icoMetodo(n){return /aero/i.test(n)?ICO.aero:/prensa|french/i.test(n)?ICO.prensa:ICO.v60}
  function icoPaso(t){return /de café|café,/i.test(t)?ICO.cafe:/agua/i.test(t)?ICO.agua:/tiempo|min\b|\d:\d\d|espera/i.test(t)?ICO.tiempo:ICO.paso}
  var nRec=0;
  function recetas(slug,rec){
    if(!rec.length)return '';
    var id='mc-e-rec-'+(++nRec);
    var tabs=rec.map(function(r,i){return '<button type="button" role="tab" class="mc-e-rec__tab" id="'+id+'-t'+i+'" aria-controls="'+id+'-p'+i+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+svg(icoMetodo(r.n))+'<span>'+esc(r.n)+'</span></button>'}).join('');
    var pans=rec.map(function(r,i){return '<ol class="mc-e-rec__pasos" role="tabpanel" id="'+id+'-p'+i+'" aria-labelledby="'+id+'-t'+i+'"'+(i===0?'':' hidden')+'>'+r.p.map(function(t){return '<li><span class="mc-e-rec__ico">'+svg(icoPaso(t))+'</span><span>'+esc(t)+'</span></li>'}).join('')+'</ol>'}).join('');
    return '<section class="mc-e-rec" aria-label="Recetas"><p class="mc-e-rec__k">Recetas</p><div class="mc-e-rec__tabs" role="tablist" aria-label="Método de preparación">'+tabs+'</div>'+pans+'</section>';
  }
  function recTab(b){
    var box=b.closest('.mc-e-rec');[].forEach.call(box.querySelectorAll('.mc-e-rec__tab'),function(t){var on=t===b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});
  }
  function cuerpo(slug,doc){
    var f=doc&&doc.querySelector('.mc-ficha'),sb=SAB[slug]||['',''],h='';
    if(!f){
      h+='<ul class="mc-e-chips" aria-label="Notas de sabor">'+notas(sb[1],6).map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul>';
      h+=lista('mc-e-perfil',[COMP[slug]?['Composición',COMP[slug]]:null,sb[0]?['Acidez',sb[0]]:null].filter(Boolean));
      return h+'<p class="mc-e-ficha__pend"><b>Ficha técnica pendiente.</b> Este café aún no tiene origen, varietal ni altitud publicados en su página.</p>';
    }
    var se=f.querySelector('.mc-ficha-sello'),sello=se?(se.children.length?[].map.call(se.children,tx).join(' '):tx(se)):'';
    var ns=[].map.call(f.querySelectorAll('.mc-ficha-notas li'),tx).filter(Boolean);
    var perfil=[].map.call(f.querySelectorAll('.mc-ficha-perfil > div'),function(x){return [tx(x.querySelector('dt')),tx(x.querySelector('dd'))]}).filter(function(p){return p[0]&&p[1]});
    if(sb[0]&&!perfil.some(function(p){return /acidez/i.test(p[0])}))perfil.push(['Acidez',sb[0]]);
    var tabla=[].map.call(f.querySelectorAll('.mc-ficha-tabla tr'),function(r){return [tx(r.querySelector('th')),tx(r.querySelector('td'))]}).filter(function(p){return p[0]&&p[1]});
    var rec=[].map.call(f.querySelectorAll('.mc-ficha-recetas'),function(d){return {n:tx(d.querySelector('summary')),p:[].map.call(d.querySelectorAll('li'),tx).filter(Boolean)}}).filter(function(r){return r.n&&r.p.length});
    var m=sello.match(/^\s*([\d.,+]+)\s*(.*)$/);fSca.hidden=!sello;fSca.innerHTML=sello?(m?'<b>'+esc(m[1])+'</b><small>'+esc(m[2]||'SCA')+'</small>':'<small>'+esc(sello)+'</small>'):'';fSca.setAttribute('aria-label','Puntaje '+sello);
    h+='<div class="mc-e-ficha__fila">'+(ns.length?'<ul class="mc-e-chips" aria-label="Notas de sabor">'+ns.map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul>':'')+'</div>';
    h+=recetas(slug,rec)+lista('mc-e-perfil',perfil)+lista('mc-e-tabla',tabla);
    return h;
  }
  function abrirFicha(card,desde){
    var slug=card.getAttribute('data-slug'),nombre=card.querySelector('.mc-card__n').textContent.trim(),sb=SAB[slug];
    actual=card;volver=desde;
    fImg.innerHTML=sb&&img(0,slug)?'<img src="'+img(0,slug)+'" alt="Tabla de sabor de '+esc(nombre)+': '+esc(sb[1])+(sb[0]?'. Acidez '+sb[0].toLowerCase():'')+'" width="800" height="1067" decoding="async">':'';
    fT.textContent=nombre;fSub.textContent=(card.querySelector('.mc-e-sub')||{}).textContent||'';
    fSca.hidden=true;fL.href='/'+slug+'#ficha-tecnica';fC.innerHTML='<p class="mc-e-ficha__carga">Cargando ficha técnica…</p>';
    if(!dlg.open){dlg.showModal();document.documentElement.classList.add('mc-e-sin-scroll')}
    fT.focus({preventScroll:true});dlg.querySelector('.mc-e-ficha__txt').scrollTop=0;
    pagina(slug).then(function(d){if(actual!==card)return;var tiene=!!d.doc.querySelector('.mc-ficha');fC.innerHTML=cuerpo(slug,d.doc);fL.firstChild.textContent=tiene?'Ver ficha completa ':'Ver página del café '},function(){if(actual===card)fC.innerHTML='<p class="mc-e-ficha__carga">No se pudo cargar aquí. Ábrela en la página del café.</p>'});
  }
  dlg.addEventListener('close',function(){document.documentElement.classList.remove('mc-e-sin-scroll');if(volver&&volver.isConnected)volver.focus({preventScroll:true});actual=null});
  dlg.addEventListener('click',function(e){
    if(e.target===dlg||e.target.closest('.mc-e-ficha__x')){dlg.close();return}
    var rt=e.target.closest('.mc-e-rec__tab');if(rt){recTab(rt);return}
    if(e.target.closest('.mc-e-ficha__carro')){var c=actual;volver=null;dlg.close();var b=c&&c.querySelector('.mc-e-agregar');if(b){var r=c.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)c.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});abrir(b)}}
  });
  dlg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('.mc-e-rec__tab');if(!t||!/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key))return;var ts=[].slice.call(t.parentNode.children),i=ts.indexOf(t),n=e.key==='Home'?0:e.key==='End'?ts.length-1:(i+(e.key==='ArrowRight'?1:-1)+ts.length)%ts.length;e.preventDefault();recTab(ts[n]);ts[n].focus()});
  document.addEventListener('click',function(e){
    if(dlg.contains(e.target))return;
    var fi=e.target.closest('.mc-cat [data-mc-e-ficha]');
    if(fi&&!(fi.tagName==='A'&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button))){e.preventDefault();abrirFicha(fi.closest('.mc-card'),fi);return}
    var b=e.target.closest('.mc-e-agregar');if(b){if(b.getAttribute('aria-expanded')==='true')cerrar(document.getElementById(b.getAttribute('aria-controls')));else abrir(b);return}
    var x=e.target.closest('.mc-e-q__x');if(x){cerrar(x.closest('.mc-e-q')).focus();return}
    if(e.target===velo){var q=document.querySelector('.mc-e-q:not([hidden])');if(q)cerrar(q).focus();return}
    var ok=e.target.closest('.mc-e-q__ok');
    if(ok){agregarReal(ok);return}
    var abierto=document.querySelector('.mc-e-q:not([hidden])');if(abierto&&!abierto.contains(e.target)&&!matchMedia('(max-width:767.98px)').matches)cerrar(abierto);
  });
  document.addEventListener('change',function(e){var r=e.target;if(r.hasAttribute&&r.hasAttribute('data-precio')){var q=r.closest('.mc-e-q');if(q)q.querySelector('.mc-e-q__p').textContent=pesos(+r.getAttribute('data-precio'))}});
  document.addEventListener('keydown',function(e){if(e.key!=='Escape'||dlg.open)return;var q=document.querySelector('.mc-e-q:not([hidden])');if(q)cerrar(q).focus()});
})();
