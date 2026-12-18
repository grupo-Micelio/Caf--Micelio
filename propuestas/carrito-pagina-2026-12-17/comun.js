/* CARRITO PÁGINA 17 dic (propuesta, sin publicar): textos comunes para las opciones A y C.
   Solo cambia textos y clases; no toca el carro ni los botones de cantidad. */
(function(){
 var main=document.querySelector('main.cart-page');if(!main||main.mcCP)return;main.mcCP=1;
 document.querySelectorAll('.store-product__option').forEach(function(o){
  var t=o.textContent.trim(),i=t.indexOf(':');if(i>0){o.textContent=t.slice(i+1).trim()}});
 var tt=document.querySelector('.cart-page__title');if(tt)tt.innerHTML='Tu <b>carrito</b>';
 var pay=document.querySelector('.store-totals__button');if(pay)pay.innerHTML='Ir a pagar <span aria-hidden="true">→</span>';
 var seg=document.querySelector('.store-totals__link');if(seg)seg.textContent='Seguir comprando';
 /* El cotizador de envío queda plegado: se abre con "Calcular envío a mi comuna". */
 var blk=document.querySelector('.cart-summary__block');
 if(blk&&!blk.querySelector('details')){
  var d=document.createElement('details');d.className='mc-cp-envio';
  var s=document.createElement('summary');s.textContent='Calcular envío a mi comuna';d.appendChild(s);
  var est=blk.querySelector('#estimate_shipping');if(est)d.appendChild(est);
  var ti=blk.querySelector('.cart-summary__title');if(ti)ti.style.display='none';
  blk.appendChild(d);
 }
 /* La fila Envío: aclaración corta bajo el monto. */
 var rows=document.querySelectorAll('.store-totals__content > .d-flex');
 rows.forEach(function(r){var l=r.firstElementChild;if(l&&/Env/.test(l.textContent)&&!r.nextElementSibling.classList.contains('mc-cp-nota')){
  var n=document.createElement('p');n.className='mc-cp-nota';n.textContent='Retiro gratis en Los Tilos 669, Puerto Varas. El envío final se confirma al pagar.';r.parentNode.insertBefore(n,r.nextSibling)}});
 /* Celular: barra fija con total y botón. */
 var tot=[].filter.call(rows,function(r){return /Total/.test(r.textContent)})[0];
 if(tot&&pay&&!document.querySelector('.mc-cp-barra')){
  var b=document.createElement('div');b.className='mc-cp-barra';
  b.innerHTML='<div><span>Total</span><b>'+tot.lastElementChild.textContent.trim()+'</b></div><a href="'+pay.getAttribute('href')+'">Ir a pagar →</a>';
  document.body.appendChild(b);
 }
})();
