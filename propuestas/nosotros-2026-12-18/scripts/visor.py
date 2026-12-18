# Arma la carpeta del visor interactivo (artefacto privado de claude.ai) desde build/.
# Uso: python3 -I visor.py <carpeta build> <visor/index.html> <carpeta de salida>
# Cambios frente a build/: Lato desde Google Fonts (sin archivos de fuente propios),
# sin barra de scroll en el marco de celular, y los enlaces internos (/all, /cafes, #) no navegan.
import os, re, shutil, sys

B, IDX, OUT = sys.argv[1:4]
GF = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,400&display=swap">')
SB = '<style>@media (max-width:500px){html{scrollbar-width:none}html::-webkit-scrollbar{display:none}}</style>'
CL = ('<script>document.addEventListener("click",function(e){var a=e.target.closest&&'
      'e.target.closest(\'a[href^="/"],a[href="#"]\');if(a)e.preventDefault();},true);</script>')

os.makedirs(OUT, exist_ok=True)
usados = set()
for p in 'abc':
    h = open(f'{B}/{p}.html', encoding='utf-8').read()
    h = h.replace('<link rel="stylesheet" href="base.css">', GF + '<link rel="stylesheet" href="base.css">', 1)
    h = h.replace('</head>', SB + '\n</head>', 1)
    h = h.replace('<script src="assets/red.js"></script>\n', '<script src="assets/red.js"></script>\n' + CL + '\n', 1)
    open(f'{OUT}/{p}.html', 'w', encoding='utf-8').write(h)
    for f in (f'{p}.css', f'{p}.js'):
        shutil.copy(f'{B}/{f}', f'{OUT}/{f}')
    texto = h + open(f'{B}/{p}.css', encoding='utf-8').read() + open(f'{B}/{p}.js', encoding='utf-8').read()
    usados |= set(re.findall(r'((?:fotos|assets)/[A-Za-z0-9._-]+\.(?:webp|svg|css|js))', texto))

base = open(f'{B}/base.css', encoding='utf-8').read()
base = re.sub(r'@font-face\{[^}]*\}\n?', '', base)
open(f'{OUT}/base.css', 'w', encoding='utf-8').write(base)
usados |= set(re.findall(r'((?:fotos|assets)/[A-Za-z0-9._-]+\.(?:webp|svg))', base))

for r in sorted(usados):
    os.makedirs(os.path.dirname(f'{OUT}/{r}'), exist_ok=True)
    shutil.copy(f'{B}/{r}', f'{OUT}/{r}')
shutil.copy(IDX, f'{OUT}/index.html')
print(sum(len(fs) for _, _, fs in os.walk(OUT)), 'archivos en', OUT)
