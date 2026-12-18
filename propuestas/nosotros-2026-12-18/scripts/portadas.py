# Compara las tres portadas (web 1920 y celular 390). Uso: python3 -I portadas.py salida.jpg
import sys
from PIL import Image, ImageDraw, ImageFont
def f(t, b=False):
    try: return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if b else ''), t)
    except Exception: return ImageFont.load_default()
N = {'a':'A · "Los tres"','b':'B · "La barra"','c':'C · "La red"'}
filas = []
for p in 'abc':
    w = Image.open(f'out/{p}-web.png').convert('RGB').crop((0,0,1920,804)).resize((1100,461), Image.LANCZOS)
    c = Image.open(f'out/{p}-cel.png').convert('RGB'); c = c.crop((0,0,780,1584)).resize((227,461), Image.LANCZOS)
    filas.append((p,w,c))
M, G, T = 40, 24, 56
W = M + 1100 + G + 227 + M; H = 70 + sum(T + 461 + 30 for _ in filas) + 10
lz = Image.new('RGB', (W, H), (238,240,236)); d = ImageDraw.Draw(lz)
d.text((M, 22), 'Portadas de Nosotros: web 1920 y celular 390', font=f(30, True), fill=(57,67,58))
y = 70
for p, w, c in filas:
    d.text((M, y + 14), 'Propuesta ' + N[p], font=f(24, True), fill=(57,67,58))
    y += T; lz.paste(w, (M, y)); lz.paste(c, (M + 1100 + G, y)); y += 461 + 30
lz.save(sys.argv[1], quality=82, optimize=True); print(lz.size)
