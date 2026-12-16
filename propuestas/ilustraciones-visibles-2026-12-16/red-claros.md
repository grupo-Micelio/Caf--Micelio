# Cambio en micelio-red-js (layout.liquid) para que la red rodee las ilustraciones

1. Antes del script de la red:

```js
window.MC_RED_CLAROS=[['.mc-cafes-head','::before',1.12],['.mc-cafes-head','::after',1.12],['.mc-cafes-head','::hb',1.12],['.mc-cafes-head','::ha',1.12],['.mc-home-bottom','::before',.95],['.mc-home-bottom','::after',.95],['.mc-colec','::before',1.1],['.mc-colec','::after',1.1]];
```

`::hb` y `::ha` son el ::before y el ::after de `.mc-home-header` dentro del elemento. El tercer valor agranda o achica la elipse.

2. `enZona` revisa primero los claros (elipses):

```js
var claros = [];
function enZona(x, y){ for(var q = 0; q < claros.length; q++){ var c = claros[q], dx = (x - c[0])/c[2], dy = (y - c[1])/c[3]; if(dx*dx + dy*dy < 1) return true; } var l = zonas[franja(y)]; /* resto igual */
```

3. Al final de `limpiar()`, después de armar `zonas`:

```js
claros = [];
(window.MC_RED_CLAROS || []).forEach(function(c){ $$(c[0]).forEach(function(el){
  var ps = c[1], src = el; if(ps === '::hb' || ps === '::ha'){ src = el.querySelector('.mc-home-header'); ps = ps === '::hb' ? '::before' : '::after'; if(!src) return; }
  var p = getComputedStyle(src, ps); if(p.content === 'none' || p.display === 'none') return;
  var w = parseFloat(p.width), h = parseFloat(p.height), l = parseFloat(p.left), t = parseFloat(p.top);
  if(!(w > 0 && h > 0) || isNaN(l) || isNaN(t)) return;
  var r = el.getBoundingClientRect(), f = c[2] || 1;
  claros.push([r.left + el.clientLeft + l + w/2, r.top + scrollY + el.clientTop + t + h/2, w/2*f, h/2*f]);
}); });
```
