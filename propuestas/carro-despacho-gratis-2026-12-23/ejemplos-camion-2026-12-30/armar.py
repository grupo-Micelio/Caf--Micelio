# Arma v2/micelio-ux.{js,css}: los archivos que están en vivo (final/) con los bloques del hilo reemplazados por los de v2src/.
# Uso (dentro de la réplica del carro): python3 -I armar.py
import os
B = os.path.dirname(os.path.abspath(__file__)) + '/'
INI, FIN = '/* HILO DESPACHO GRATIS 24 dic */', '/* FIN HILO DESPACHO GRATIS 24 dic */'
os.makedirs(B + 'v2', exist_ok=True)
for ext in ('js', 'css'):
    vivo = open(B + 'final/micelio-ux.' + ext, encoding='utf-8').read()
    nuevo = open(B + 'v2src/hilo-despacho.' + ext, encoding='utf-8').read().strip()
    assert vivo.count(INI) == 1 and vivo.count(FIN) == 1, 'el bloque del hilo no está una sola vez en final/micelio-ux.' + ext
    assert nuevo.startswith(INI) and nuevo.endswith(FIN)
    i = vivo.find(INI); j = vivo.find(FIN, i) + len(FIN)
    out = vivo[:i] + nuevo + vivo[j:]
    open(B + 'v2/micelio-ux.' + ext, 'w', encoding='utf-8').write(out)
    print(ext, len(vivo), '->', len(out), 'bloque', j - i, '->', len(nuevo))
