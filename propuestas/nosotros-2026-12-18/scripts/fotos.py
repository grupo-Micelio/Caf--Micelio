# Prepara las fotos de las 3 propuestas de Nosotros (webp). Uso: python3 -I fotos.py
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from crop import crop
from PIL import Image, ImageOps
from concurrent.futures import ProcessPoolExecutor
M = '/mnt/user-data/uploads/Micelio Website/'
CA, NO, MO = M + 'Fotos casa azul/', M + 'Fotos Nosotro/', M + 'Fotos momentos/'
CV = M + 'packaging/Granos disponibles y productos disponibles/Contenido visual/'
WA = M + 'web-assets/fotos-web-2026-12-12/'
RE = '/home/user/Caf--Micelio/propuestas/nosotros-2026-12-12/fotos/'
CT = '/home/user/Caf--Micelio/propuestas/contacto-2026-12-17/activos/'
OUT = '/home/user/work/build/fotos/'
W = 'WhatsApp Image 2026-12-16 at '
J = [
 # portadas
 ('mc-n-a-vale', CA+'DSC03486.jpg', 960, 1080, .5, .40, 1, 76),
 ('mc-n-a-leo', CA+'DSC03404.jpg', 960, 1080, .5, .40, 1, 76),
 ('mc-n-a-stefan', CA+'DSC08068.jpg', 960, 1080, .5, .40, 1, 76),
 ('mc-n-b-hero', CA+'DSC03486.jpg', 2880, 1080, .5, .33, 1, 72),  # cara completa y el vertido
 ('mc-n-b-hero-m', CA+'DSC03486.jpg', 780, 1440, .5, .42, 1, 74),
 ('mc-n-c-hero', CA+'DSC02740.jpg', 2880, 1080, .5, .45, 1, 72),
 ('mc-n-c-hero-m', CA+'DSC02740.jpg', 780, 1440, .74, .5, 1, 74),
 # reconocimientos
 ('mc-n-premio-2025', NO+'Leo-Vale.jpeg', 960, 640, .5, .5, 1, 80),
 ('mc-n-premio-2026', NO+'Leo-stefan-vale.jpeg', 768, 512, .5, .44, 1, 82),
 # recorrido
 ('mc-n-bosque', '/home/user/work/hongos-live.png', 745, 931, .52, .5, 1, 80),
 ('mc-n-productores', RE+'mc-f-verde-b.webp', 787, 984, .5, .5, 1, 80),
 ('mc-n-tueste', CV+'DSC06432.jpg', 1000, 1250, .5, .5, 1, 76),
 ('mc-n-barra', CA+'DSC02876.jpg', 1000, 1250, .5, .5, 1, 76),
 ('mc-n-taza', NO+'IMG_8106.HEIC', 1000, 1250, .5, .5, 1, 76),
 # historia
 ('mc-n-h-2022', MO+W+'22.17.40 (3).jpeg', 600, 750, .5, .5, 1, 80),
 ('mc-n-h-2025', MO+W+'22.17.40 (2).jpeg', 600, 750, .5, .5, 1, 80),
 ('mc-n-h-casa', MO+W+'22.17.39.jpeg', 600, 750, .55, .5, 1, 80),
 ('mc-n-h-tostaduria', MO+W+'22.17.40 (1).jpeg', 600, 750, .5, .45, 1, 80),
 ('mc-n-h-apertura', MO+W+'22.17.39 (1).jpeg', 600, 750, .5, .45, 1, 80),
 ('mc-n-h-2027', CV+'DSC06419.jpg', 600, 750, .5, .5, 1, 80),
 # equipo
 ('mc-n-equipo', NO+'Leo-stefan-vale.jpeg', 768, 960, .5, .45, 1, 82),
 ('mc-n-p-vale', WA+'mc-f-persona-a.webp', 480, 480, .5, .40, 1.45, 82),
 ('mc-n-p-leo', WA+'mc-f-persona-b.webp', 480, 480, .44, .42, 1.6, 82),
 ('mc-n-p-stefan', CA+'DSC08068.jpg', 480, 480, .5, .31, 2.6, 82),
 ('mc-n-t-vale', CA+'DSC03481.jpg', 640, 800, .5, .30, 1.0, 78),
 ('mc-n-t-leo', CA+'DSC03336.jpg', 640, 800, .5, .40, 1.05, 78),
 ('mc-n-t-stefan', CA+'DSC08102.jpg', 640, 800, .5, .38, 1.05, 78),
 # aprendizajes
 ('mc-n-l-explica', CA+'DSC02851.jpg', 720, 900, .5, .5, 1, 78),
 ('mc-n-l-pequeno', CA+'DSC03426.jpg', 720, 900, .5, .55, 1, 78),
 ('mc-n-l-red', CA+'DSC03555.jpg', 720, 900, .5, .5, 1, 78),
 # galería
 ('mc-n-g-barra', CV+'DSC06441.jpg', 1200, 1200, .45, .45, 1, 76),
 ('mc-n-g-negroni', CA+'DSC02815.jpg', 720, 900, .5, .5, 1, 80),
 ('mc-n-g-vitrina', CA+'DSC03302.jpg', 720, 900, .5, .5, 1, 78),
 ('mc-n-g-espresso', CA+'DSC03262.jpg', 720, 900, .5, .55, 1, 78),
 ('mc-n-g-latte', CV+'DSC06338.jpg', 720, 900, .5, .62, 1.2, 78),
 ('mc-n-g-lago', CA+'DSC02793.jpg', 720, 900, .5, .55, 1, 80),
 ('mc-n-g-tostador', NO+'IMG_8905.HEIC', 720, 900, .5, .45, 1, 78),
 ('mc-n-g-letrero', NO+'WhatsApp Image 2026-12-15 at 00.01.07.jpeg', 600, 750, .5, .5, 1, 66),
 ('mc-n-g-cata', CA+'DSC02853.jpg', 720, 900, .5, .5, 1, 78),
 ('mc-n-g-taza', CA+'DSC03555.jpg', 720, 900, .5, .55, 1, 78),
 # cierre
 ('mc-n-c-cafes', CA+'DSC03419.jpg', 960, 640, .5, .62, 1, 76),
 ('mc-n-c-casa', CT+'mc-ct-casa-c-h.webp', 960, 640, .36, .5, 1, 78),  # fachada de /contact (ya es activo del tema)
]
def job(j):
    name, src, w, h, fx, fy, z, q = j
    im = crop(src, w, h, fx, fy, z)
    im.save(OUT + name + '.webp', 'WEBP', quality=q, method=6)
    return name, os.path.getsize(OUT + name + '.webp')
def calle():
    im = ImageOps.exif_transpose(Image.open(NO + 'Calle estación.jpeg')).convert('RGB')
    im = im.crop((0, 274, 600, 1024)).resize((600, 750), Image.LANCZOS)
    im.save(OUT + 'mc-n-h-2024.webp', 'WEBP', quality=80, method=6)
    return 'mc-n-h-2024', os.path.getsize(OUT + 'mc-n-h-2024.webp')
if __name__ == '__main__':
    with ProcessPoolExecutor(6) as ex:
        res = list(ex.map(job, J))
    res.append(calle())
    tot = 0
    for n, s in res:
        tot += s; print(f'{n:22s} {s//1024:5d} KB')
    print('total', tot // 1024, 'KB')
