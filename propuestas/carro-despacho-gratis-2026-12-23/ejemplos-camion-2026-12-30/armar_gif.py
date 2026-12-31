# Arma las animaciones (GIF) de los tres ejemplos del camión a partir de las filmaciones de film2.js.
# Uso (dentro de la réplica del carro, después de node film2.js para cada ejemplo y vista): python3 -I armar_gif.py comparacion | tira N | contexto N
import json, sys, os, subprocess, shutil, bisect
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__)) + '/'
B = AQUI + 'film2/'; SAL = AQUI + 'gifs/'
PAPEL = (238, 240, 236); BOSQUE = (57, 67, 58); MID = (81, 94, 82); SAGE = (102, 118, 103); BLANCO = (255, 255, 255); NIEBLA = (156, 161, 149)
NOMBRES = {1: 'el camión siempre en marcha', 2: 'el camión recorre el hilo', 3: 'el camión llega y se detiene'}
def fuente(peso, t): return ImageFont.truetype(AQUI + 'fuentes/lato-%s.ttf' % peso, t)

class Film:
    def __init__(s, nom):
        s.d = B + nom + '/'; T = json.load(open(s.d + 'tiempos.json')); s.C = T['cuadros']; s.M = T['marcas']; s.clip = T['clip']
        s.ts = [c['t'] for c in s.C]; s._i = None; s._im = None
    def idx(s, fase, dt): return max(0, bisect.bisect_right(s.ts, s.M[fase] + dt) - 1)
    def img(s, i):
        if s._i != i: s._im = Image.open(s.d + 'c%04d.png' % (i + 1)).convert('RGB'); s._i = i
        return s._im

def guion(paso):
    """Bucle como lista de (fase, ms desde la marca). Parte con el carro abierto y el hilo en reposo, para que el primer cuadro ya muestre algo."""
    def tramo(f, a, b):
        out = []; t = a
        while t < b: out.append((f, t)); t += paso
        return out
    return tramo('abre', 1900, 2990) + tramo('suma', -330, 2400) + tramo('cierra', -300, 640) + tramo('abre', -550, 1900)

def redonda(tam, r):
    m = Image.new('L', tam, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, tam[0] - 1, tam[1] - 1), r, fill=255); return m

TW, TH = 716, 150
def tira(f, i, previa):
    """Acercamiento al hilo y su mensaje (del celular, al doble de tamaño). None si el carro está cerrado."""
    c = f.C[i]; m = c['m']
    if (not m) or m[2] < 10: return None
    if c.get('salto') and previa is not None: return previa
    x = int(round((m[0] - f.clip['x'] - 12) * 2)); y = int(round((m[1] - f.clip['y'] - 10) * 2))
    return f.img(i).crop((x, y, x + TW, y + TH))

def tarjeta(L, d, xy, t, mascara):
    if t is None:
        L.paste(Image.new('RGB', (TW, TH), BLANCO), xy, mascara)
        txt = 'Carro cerrado'; f = fuente('400', 22); w = d.textlength(txt, font=f); d.text((xy[0] + (TW - w) / 2, xy[1] + TH / 2 - 14), txt, font=f, fill=NIEBLA)
    else: L.paste(t, xy, mascara)

def codificar(dirc, salida, paso, colores=256, dither='bayer:bayer_scale=5'):
    fps = '%d/%d' % (1000, paso)
    filtro = '[0:v]split[a][b];[a]palettegen=max_colors=%d:stats_mode=full[p];[b][p]paletteuse=dither=%s:diff_mode=rectangle' % (colores, dither)
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', fps, '-i', dirc + 'f%04d.png', '-filter_complex', filtro, '-loop', '0', salida], capture_output=True, text=True)
    if r.returncode: print(r.stderr); sys.exit(1)
    print(os.path.basename(salida), round(os.path.getsize(salida) / 1024), 'KB', len(os.listdir(dirc)), 'cuadros', 'cada', paso, 'ms')

def limpia(n):
    dirc = SAL + 'tmp-' + n + '/'; shutil.rmtree(dirc, ignore_errors=True); os.makedirs(dirc); return dirc

def comparacion(paso=50):
    films = {n: Film('cel-cam%d' % n) for n in (1, 2, 3)}; G = guion(paso); dirc = limpia('comparacion'); mascara = redonda((TW, TH), 16)
    W = TW + 80; fila = 34 + TH + 26; H = 112 + 3 * fila + 14; prev = {1: None, 2: None, 3: None}
    fT = fuente('900', 30); fL = fuente('700', 21); fC = fuente('400', 21)
    for k, (fase, dt) in enumerate(G):
        L = Image.new('RGB', (W, H), PAPEL); d = ImageDraw.Draw(L)
        d.text((40, 28), 'Tres ejemplos del camión en movimiento', font=fT, fill=BOSQUE)
        d.text((40, 70), 'Al llegar a los $49.000' if fase == 'suma' and dt >= 0 else 'Al abrir el carro', font=fC, fill=SAGE)
        for n in (1, 2, 3):
            y = 112 + (n - 1) * fila
            d.text((42, y), 'Ejemplo %d: %s' % (n, NOMBRES[n]), font=fL, fill=MID)
            f = films[n]; t = tira(f, f.idx(fase, dt), prev[n]); prev[n] = t if t is not None else prev[n]
            tarjeta(L, d, (40, y + 34), t, mascara)
        L.save(dirc + 'f%04d.png' % (k + 1))
    codificar(dirc, SAL + 'comparacion-3-ejemplos.gif', paso)

def una_tira(n, paso=50):
    f = Film('cel-cam%d' % n); G = guion(paso); dirc = limpia('tira%d' % n); mascara = redonda((TW, TH), 16); prev = None
    for k, (fase, dt) in enumerate(G):
        L = Image.new('RGB', (TW + 40, TH + 40), PAPEL); d = ImageDraw.Draw(L)
        t = tira(f, f.idx(fase, dt), prev); prev = t if t is not None else prev
        tarjeta(L, d, (20, 20), t, mascara); L.save(dirc + 'f%04d.png' % (k + 1))
    codificar(dirc, SAL + 'ejemplo-%d-de-cerca.gif' % n, paso)

def contexto(n, paso=60):
    fe = Film('esc-cam%d' % n); fc = Film('cel-cam%d' % n); G = guion(paso); dirc = limpia('contexto%d' % n)
    we, he = fe.clip['width'], fe.clip['height']; wc, hc = fc.clip['width'], fc.clip['height']
    W = 40 + we + 30 + wc + 40; y0 = 122; H = y0 + max(he, hc) + 36; me = redonda((we, he), 18); mc = redonda((wc, hc), 18)
    fT = fuente('900', 30); fL = fuente('700', 21)
    for k, (fase, dt) in enumerate(G):
        L = Image.new('RGB', (W, H), PAPEL); d = ImageDraw.Draw(L)
        d.text((40, 30), 'Ejemplo %d: %s' % (n, NOMBRES[n]), font=fT, fill=BOSQUE)
        d.text((42, 82), 'Computador', font=fL, fill=MID); d.text((40 + we + 32, 82), 'Celular', font=fL, fill=MID)
        L.paste(fe.img(fe.idx(fase, dt)).resize((we, he), Image.LANCZOS), (40, y0), me)
        L.paste(fc.img(fc.idx(fase, dt)).resize((wc, hc), Image.LANCZOS), (40 + we + 30, y0), mc)
        L.save(dirc + 'f%04d.png' % (k + 1))
    codificar(dirc, SAL + 'ejemplo-%d-computador-y-celular.gif' % n, paso)

if __name__ == '__main__':
    os.makedirs(SAL, exist_ok=True); que = sys.argv[1] if len(sys.argv) > 1 else 'comparacion'
    if que == 'comparacion': comparacion()
    elif que == 'tira': una_tira(int(sys.argv[2]))
    elif que == 'contexto': contexto(int(sys.argv[2]))
