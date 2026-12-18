# Uso: python3 -I crop.py salida W H archivo fx fy [zoom] [q]
# fx, fy: punto focal (0..1) del recorte; zoom>=1 acerca.
import sys
from PIL import Image, ImageOps
try:
    import pillow_heif; pillow_heif.register_heif_opener()
except Exception:
    pass
def crop(src, W, H, fx, fy, zoom=1.0):
    im = Image.open(src); im = ImageOps.exif_transpose(im).convert('RGB')
    iw, ih = im.size
    r = W / H
    if iw / ih > r:
        ch = ih / zoom; cw = ch * r
    else:
        cw = iw / zoom; ch = cw / r
    cx = fx * iw; cy = fy * ih
    x0 = min(max(cx - cw / 2, 0), iw - cw); y0 = min(max(cy - ch / 2, 0), ih - ch)
    im = im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch)))
    return im.resize((W, H), Image.LANCZOS)
if __name__ == '__main__':
    out, W, H, src, fx, fy = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], float(sys.argv[5]), float(sys.argv[6])
    zoom = float(sys.argv[7]) if len(sys.argv) > 7 else 1.0
    q = int(sys.argv[8]) if len(sys.argv) > 8 else 80
    im = crop(src, W, H, fx, fy, zoom)
    if out.endswith('.webp'):
        im.save(out, 'WEBP', quality=q, method=6)
    else:
        im.save(out, quality=q)
    print(out, im.size)
