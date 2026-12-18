# Corta una captura de página completa en trozos para revisarla. Uso: python3 -I trozos.py captura.png ancho_salida alto_trozo prefijo
import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src, W, H, pre = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
im = Image.open(src).convert('RGB'); r = W / im.width
im = im.resize((W, round(im.height * r)), Image.LANCZOS)
n = 0
for y in range(0, im.height, H):
    im.crop((0, y, W, min(y + H, im.height))).save(f'{pre}-{n}.jpg', quality=80); n += 1
print(n, 'trozos', im.size)
