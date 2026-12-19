// Contraste y tamaño mínimo de los textos de la maqueta A: node contraste.js [archivo.html]
const { chromium } = require('playwright');
const archivo = process.argv[2] || '/home/user/work/build/a.html';
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[390, 844], [1920, 1080]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    await p.addInitScript(() => document.documentElement.classList.add('mc-captura'));
    await p.goto('file://' + archivo);
    await p.waitForTimeout(1500);
    const res = await p.evaluate(() => {
      const num = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const q = m[1].split(',').map(x => parseFloat(x)); return { r: q[0], g: q[1], b: q[2], a: q.length > 3 ? q[3] : 1 }; };
      const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
      const mezcla = (arriba, abajo) => ({ r: arriba.r * arriba.a + abajo.r * (1 - arriba.a), g: arriba.g * arriba.a + abajo.g * (1 - arriba.a), b: arriba.b * arriba.a + abajo.b * (1 - arriba.a), a: 1 });
      const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
      const fondo = el => {
        const capas = []; let e = el, imagen = false;
        while (e && e.nodeType === 1) {
          const cs = getComputedStyle(e);
          if (cs.backgroundImage && cs.backgroundImage !== 'none') imagen = true;
          const c = num(cs.backgroundColor);
          if (c && c.a > 0) { capas.push(c); if (c.a >= 1) break; }
          // una foto detrás (hermana posicionada) cuenta como imagen
          if (e.classList && (e.classList.contains('mc-nos-hero') || e.classList.contains('mc-a-hero'))) imagen = true;
          e = e.parentElement;
        }
        let base = { r: 255, g: 255, b: 255, a: 1 };
        for (let i = capas.length - 1; i >= 0; i--) base = mezcla(capas[i], base);
        return { color: base, imagen };
      };
      const raiz = document.getElementById('mc-nosotros');
      const vistos = new Map();
      const tw = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
      let nodo;
      while ((nodo = tw.nextNode())) {
        const txt = nodo.nodeValue.replace(/\s+/g, ' ').trim();
        if (!txt) continue;
        const el = nodo.parentElement, cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
        if (el.closest('[aria-hidden="true"]') && !el.closest('.mc-nos-cinta, .mc-a-cinta')) { /* decorativo: se informa igual */ }
        const c = num(cs.color); if (!c) continue;
        const f = fondo(el);
        const texto = c.a < 1 ? mezcla(c, f.color) : c;
        const l1 = lum(texto), l2 = lum(f.color);
        const razon = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        const px = parseFloat(cs.fontSize), peso = parseInt(cs.fontWeight, 10) || 400;
        const grande = px >= 24 || (px >= 18.66 && peso >= 700);
        const clave = [el.className || el.tagName, hex(texto), hex(f.color), px, peso, f.imagen].join('|');
        if (!vistos.has(clave)) vistos.set(clave, { sel: (el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ').join('.') : '')), padre: el.parentElement ? (el.parentElement.className || el.parentElement.tagName) : '', texto: hex(texto), fondo: hex(f.color), imagen: f.imagen, px, peso, razon: Math.round(razon * 100) / 100, grande, ej: txt.slice(0, 38), n: 0, oculto: !!el.closest('[aria-hidden="true"]') });
        vistos.get(clave).n++;
      }
      return [...vistos.values()];
    });
    const malos = res.filter(x => (!x.imagen && x.razon < (x.grande ? 3 : 4.5)) || x.px < 12);
    console.log(`\n== ${w}px: ${res.length} estilos de texto, ${malos.length} bajo norma (contraste < 4,5 o < 3 en grande, o letra < 12 px)`);
    for (const x of malos) console.log(`  ${x.razon.toFixed(2)}:1  ${x.px}px/${x.peso}  ${x.texto} sobre ${x.fondo}${x.oculto ? ' [aria-hidden]' : ''}  ${x.sel}  (en ${String(x.padre).slice(0, 40)})  ×${x.n}  "${x.ej}"`);
    const salvia = res.filter(x => x.texto === '#667667' && !malos.includes(x));
    console.log(`  otros textos en #667667 que pasan la norma: ${salvia.length}`);
    for (const x of salvia) console.log(`    ${x.razon.toFixed(2)}:1 ${x.px}px/${x.peso} sobre ${x.fondo} ${x.sel} (en ${String(x.padre).slice(0, 40)}) ×${x.n} "${x.ej}"`);
    const img = res.filter(x => x.imagen);
    console.log(`  sobre foto o degradado (revisar a ojo): ${img.length}`);
    for (const x of img) console.log(`    ${x.px}px/${x.peso} ${x.texto} ${x.sel} ×${x.n} "${x.ej}"`);
    await ctx.close();
  }
  await b.close();
})();
