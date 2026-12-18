# Arma "propuesta-X-web-y-celular.jpg": web (1920 reducida) a la izquierda y celular (390) en dos columnas a la derecha.
import sys
from PIL import Image, ImageDraw, ImageFont
F = '/home/user/work/build/assets/lato/'
def fuente(peso, t):
    for f in ['/usr/share/fonts/truetype/lato/Lato-%s.ttf' % peso, '/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if peso == 'Bold' else '')]:
        try: return ImageFont.truetype(f, t)
        except Exception: pass
    return ImageFont.load_default()
NOMBRES = {'a': 'Propuesta A · "Los tres"', 'b': 'Propuesta B · "La barra"', 'c': 'Propuesta C · "La red"'}
def componer(p, salida):
    web = Image.open(f'out/{p}-web.png').convert('RGB')
    cel = Image.open(f'out/{p}-cel.png').convert('RGB')
    WW = 1200; web = web.resize((WW, round(web.height * WW / web.width)), Image.LANCZOS)
    cel = cel.resize((390, round(cel.height * 390 / cel.width)), Image.LANCZOS)
    # cortar el celular cerca de la mitad, en una franja lisa (entre secciones), no en medio de una foto
    from PIL import ImageStat
    m0 = cel.height // 2; mejor, puntaje = m0, None
    for y in range(max(0, m0 - 900), min(cel.height - 1, m0 + 900), 4):
        banda = cel.crop((0, y, 390, y + 24)).convert('L')
        st = ImageStat.Stat(banda); L = st.mean[0]
        if not (226 <= L <= 243): continue          # solo el fondo de la página, entre secciones
        v = st.stddev[0] + abs(y - m0) / 120
        if puntaje is None or v < puntaje: mejor, puntaje = y + 12, v
    mitad = max(mejor, cel.height - mejor)
    col1, col2 = cel.crop((0, 0, 390, mejor)), cel.crop((0, mejor, 390, cel.height))
    M, T, G = 48, 120, 40
    alto = T + max(web.height, mitad + 34) + M
    ancho = M + WW + 60 + 390 * 2 + G + M
    lienzo = Image.new('RGB', (ancho, alto), (238, 240, 236))
    d = ImageDraw.Draw(lienzo)
    d.text((M, 34), NOMBRES[p], font=fuente('Bold', 40), fill=(57, 67, 58))
    d.text((M, T - 30), 'Web 1920 px', font=fuente('Regular', 20), fill=(102, 118, 103))
    x2 = M + WW + 60
    d.text((x2, T - 30), 'Celular 390 px (sigue en la segunda columna)', font=fuente('Regular', 20), fill=(102, 118, 103))
    lienzo.paste(web, (M, T))
    lienzo.paste(col1, (x2, T)); lienzo.paste(col2, (x2 + 390 + G, T))
    d.rectangle((M - 1, T - 1, M + WW, T + web.height), outline=(200, 205, 196))
    lienzo.save(salida, quality=80, optimize=True, progressive=True)
    return lienzo.size
if __name__ == '__main__':
    destino = sys.argv[1]
    for p in sys.argv[2:]:
        s = componer(p, f'{destino}/propuesta-{p}-web-y-celular.jpg'); print(p, s)
