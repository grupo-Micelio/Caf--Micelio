# Versión para la tienda de la propuesta A de Nosotros: HTML, CSS y JS con las rutas de activos del tema.
# Uso: python3 -I publicar_a.py <carpeta build> <carpeta salida>
import os, re, sys

B, OUT = sys.argv[1], sys.argv[2]
BASE = 'https://assets.jumpseller.com/store/micelio-cafe/themes/996583/'
os.makedirs(OUT, exist_ok=True)

# HTML del Código personalizado (custom-code-70521). El tema ya trae su <main>: aquí va un <div>.
h = open(os.path.join(B, 'a-cuerpo.html'), encoding='utf-8').read().strip()
h = h.replace('<main class="mc-nos mc-nos--a" id="mc-nosotros">', '<div class="mc-nos mc-nos--a" id="mc-nosotros">', 1)
assert h.endswith('</main>'), 'el cuerpo debe terminar en </main>'
h = h[:-len('</main>')] + '</div>\n'
# Sellos de las tarjetas: los del tema miden 144 px; se suben versiones de 480 px con nombre propio
h = h.replace('assets/mc-sa100-2025.webp', 'assets/mc-n-sello-2025.webp').replace('assets/mc-sa100-2026.webp', 'assets/mc-n-sello-2026.webp')
h = re.sub(r'(["\s,])(?:fotos|assets)/', lambda m: m.group(1) + BASE, h)
assert 'fotos/' not in h.replace(BASE, '') and '"assets/' not in h
open(os.path.join(OUT, 'a-publicar.html'), 'w', encoding='utf-8').write(h)

# CSS: bloque común de base.css + a.css + ajuste en vivo del tema Beer
base = open(os.path.join(B, 'base.css'), encoding='utf-8').read()
i = base.index('PUBLICAR · NOSOTROS 18 dic · común')
i = base.rindex('/*', 0, i)
fin = '/* ===== FIN común NOSOTROS 18 dic ===== */'
j = base.index(fin) + len(fin)
comun = base[i:j]
a = open(os.path.join(B, 'a.css'), encoding='utf-8').read().strip()
vivo = ('/* Ajuste en vivo (tema Beer): la portada parte justo bajo la barra, igual que Mayoristas */\n'
        'html body div.main-container.main-container.main-container.main-container.main-container:has(.mc-nos)'
        '{padding-top:var(--header-height,72px)!important}\n')
css = ('/* ===== NOSOTROS 18 dic · propuesta A "Los tres" (común + A). Deshacer: borrar hasta FIN NOSOTROS 18 dic ===== */\n'
       + comun + '\n' + a + '\n' + vivo + '/* ===== FIN NOSOTROS 18 dic ===== */\n')
assert 'url(' not in css and '{{' not in css and '{%' not in css
assert css.count('{') == css.count('}'), 'llaves descuadradas'
open(os.path.join(OUT, 'a-publicar.css'), 'w', encoding='utf-8').write(css)

# JS
js = open(os.path.join(B, 'a.js'), encoding='utf-8').read().strip()
assert '{{' not in js and '{%' not in js and '</script' not in js
bloque = '<!-- NOSOTROS 18 dic -->\n<script id="micelio-nosotros-a-js">\n' + js + '\n</script>\n<!-- FIN NOSOTROS 18 dic -->'
open(os.path.join(OUT, 'a-publicar.js.html'), 'w', encoding='utf-8').write(bloque)

print('html', len(h), 'css', len(css), 'js', len(bloque), 'llaves', css.count('{'))
