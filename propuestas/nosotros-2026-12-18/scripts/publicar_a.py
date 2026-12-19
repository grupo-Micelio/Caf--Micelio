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

# HTML provisional: mientras el dueño no sube las 16 fotos de personas (no pasan por el repositorio público),
# cada una parte con una foto de la casa ya subida (o la inicial, en los retratos) y lleva en data-mc-foto su
# dirección final: el script la cambia sola cuando el archivo existe en el tema.
def inicial(letra):
    return ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%23515E52'/%3E"
            "%3Ctext x='48' y='62' text-anchor='middle' font-family='Lato,Arial,sans-serif' font-size='40' font-weight='700' fill='%23F4EFE6'%3E"
            + letra + "%3C/text%3E%3C/svg%3E")
PROV = {'a-vale': BASE + 'mc-n-barra.webp', 'a-leo': BASE + 'mc-n-taza.webp', 'a-stefan': BASE + 'mc-n-tueste.webp',
        'premio-2025': BASE + 'mc-n-c-casa.webp', 'premio-2026': BASE + 'mc-n-c-cafes.webp', 'equipo': BASE + 'mc-n-c-casa.webp',
        'h-2022': BASE + 'mc-n-g-lago.webp', 'h-2024': BASE + 'mc-n-g-letrero.webp', 'h-2025': BASE + 'mc-n-g-vitrina.webp',
        'h-casa': BASE + 'mc-n-c-casa.webp', 'h-tostaduria': BASE + 'mc-n-g-tostador.webp', 'h-apertura': BASE + 'mc-n-g-latte.webp',
        'g-barra': BASE + 'mc-n-productores.webp',
        'p-vale': inicial('V'), 'p-leo': inicial('L'), 'p-stefan': inicial('S')}
prov, hechos = h, 0
for clave, reemplazo in PROV.items():
    final = BASE + 'mc-n-' + clave + '.webp'
    patron = re.compile(r'<img src="' + re.escape(final) + r'"([^>]*?) alt="([^"]*)"([^>]*)>')
    assert len(patron.findall(prov)) == 1, clave
    def cambio(m, reemplazo=reemplazo, final=final, clave=clave):
        alt = m.group(2) if clave.startswith('p-') else ''   # la inicial sí representa a la persona
        return ('<img src="' + reemplazo + '"' + m.group(1) + ' alt="' + alt + '"' + m.group(3)
                + ' data-mc-foto="' + final + '" data-mc-alt="' + m.group(2) + '">')
    prov = patron.sub(cambio, prov)
    hechos += 1
assert hechos == 16 and prov.count('data-mc-foto=') == 16
assert all((BASE + 'mc-n-' + c + '.webp') not in re.sub(r'data-mc-foto="[^"]*"', '', prov) for c in PROV)
open(os.path.join(OUT, 'a-publicar-provisional.html'), 'w', encoding='utf-8').write(prov)

# CSS: bloque común de base.css + a.css + ajuste en vivo del tema Beer
base = open(os.path.join(B, 'base.css'), encoding='utf-8').read()
i = base.index('PUBLICAR · NOSOTROS 18 dic · común')
i = base.rindex('/*', 0, i)
fin = '/* ===== FIN común NOSOTROS 18 dic ===== */'
j = base.index(fin) + len(fin)
comun = base[i:j]
a = open(os.path.join(B, 'a.css'), encoding='utf-8').read().strip()
# Ajustes en vivo (tema Beer), medidos el 19-dic comparando estilos calculados con la maqueta:
# 1) Beer pinta "h1 *, h2 *, h3 *" con su verde y line-height 1: los hijos de los títulos heredan del título.
#    Va al comienzo (especificidad 0,1,0) para que las reglas propias de más abajo sigan mandando.
reset = '.mc-nos h1,.mc-nos h2,.mc-nos h3,.mc-nos p{margin:0}'
assert comun.count(reset) == 1
comun = comun.replace(reset, reset + '\n/* Beer pinta "h1 *" con su color y line-height 1: los hijos de los títulos heredan del título */\n'
                      '.mc-nos :where(h1,h2,h3,h4,h5,h6) *{color:inherit;line-height:inherit;font-family:inherit}')
# 2) La tienda carga Lato 300/400/700 y no la 900 de la maqueta: se trae solo para esta página con nombre propio.
FUENTE = ('@font-face{font-family:"Lato Nosotros";font-weight:900;font-style:normal;font-display:swap;'
          'src:url(' + BASE + 'mc-n-lato-900.woff2) format("woff2")}\n')
vivo = ('/* Ajuste en vivo (tema Beer): la portada parte justo bajo la barra, igual que Mayoristas */\n'
        'html body div.main-container.main-container.main-container.main-container.main-container:has(.mc-nos)'
        '{padding-top:var(--header-height,72px)!important}\n'
        '/* Beer corta palabras largas (overflow-wrap:break-word); la maqueta no */\n'
        '.mc-nos{overflow-wrap:normal}\n')
cuerpo = comun + '\n' + a + '\n' + vivo
n900 = len(re.findall(r'font:900 [^;}]*?Lato,sans-serif', cuerpo)) + cuerpo.count('font-weight:900')
cuerpo = re.sub(r'(font:900 [^;}]*?)Lato,sans-serif', r'\1"Lato Nosotros",Lato,sans-serif', cuerpo)
cuerpo = cuerpo.replace('font-weight:900', 'font-weight:900;font-family:"Lato Nosotros",Lato,sans-serif')
assert cuerpo.count('"Lato Nosotros",Lato') == n900 == 8, n900
css = ('/* ===== NOSOTROS 18 dic · propuesta A "Los tres" (común + A). Deshacer: borrar hasta FIN NOSOTROS 18 dic ===== */\n'
       + FUENTE + cuerpo + '/* ===== FIN NOSOTROS 18 dic ===== */\n')
assert css.count('url(') == 1 and '{{' not in css and '{%' not in css
assert css.count('{') == css.count('}'), 'llaves descuadradas'
open(os.path.join(OUT, 'a-publicar.css'), 'w', encoding='utf-8').write(css)

# JS
js = open(os.path.join(B, 'a.js'), encoding='utf-8').read().strip()
assert '{{' not in js and '{%' not in js and '</script' not in js
bloque = '<!-- NOSOTROS 18 dic -->\n<script id="micelio-nosotros-a-js">\n' + js + '\n</script>\n<!-- FIN NOSOTROS 18 dic -->'
open(os.path.join(OUT, 'a-publicar.js.html'), 'w', encoding='utf-8').write(bloque)

print('html', len(h), 'provisional', len(prov), 'css', len(css), 'js', len(bloque), 'llaves', css.count('{'))
