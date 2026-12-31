# Saca de la maqueta (v2src/, con los tres ejemplos del camión) la versión final de cada ejemplo, con solo lo que ese ejemplo usa,
# y arma el tema completo de cada una: finales/N/hilo-despacho.{js,css} y vfN/micelio-ux.{js,css}  (N = 1, 2, 3).
# Uso (dentro de la réplica del carro): python3 -I finales.py
import os
B = os.path.dirname(os.path.abspath(__file__)) + '/'
INI, FIN = '/* HILO DESPACHO GRATIS 24 dic */', '/* FIN HILO DESPACHO GRATIS 24 dic */'

class Texto:
    def __init__(s, t): s.t = t
    def cambia(s, a, b, veces=1):
        assert s.t.count(a) == veces, (a[:90], s.t.count(a)); s.t = s.t.replace(a, b)
    def tramo(s, desde, hasta, nuevo):
        """Reemplaza desde el inicio de `desde` hasta justo antes de `hasta`."""
        assert s.t.count(desde) == 1 and s.t.count(hasta) == 1, (desde[:60], hasta[:60])
        i = s.t.index(desde); j = s.t.index(hasta); assert j > i; s.t = s.t[:i] + nuevo + s.t[j:]

CAMION_COMENTARIO = {
    1: 'el carro se abre, el recorrido se llena otra vez desde el inicio. El camión del sello va en marcha mientras falte para el despacho gratis.',
    2: 'el carro se abre, el recorrido se llena otra vez desde el inicio. El camión va en la punta del hilo y lo recorre.',
    3: 'el carro se abre, el recorrido se llena otra vez desde el inicio y el camión llega a su círculo y se detiene.',
}

def js(n):
    T = Texto(open(B + 'v2src/hilo-despacho.js', encoding='utf-8').read())
    T.cambia('el carro se abre, el recorrido se llena otra vez desde el inicio y el camión se mueve.', CAMION_COMENTARIO[n])
    T.tramo(' /* MAQUETA 30 dic:', ' /* Orden del catálogo */', '')
    T.cambia("mod.setAttribute('data-camion',CAM);", '')
    con_ruta = " var CAMION='<svg class=\"mc-env__cam\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">'+CARRO+'<path class=\"mc-env__cam-r\" d=\"M1.5 21.6h21\"/></svg>';\n"
    con_viento = " var CAMION2='<svg class=\"mc-env__cam\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path class=\"mc-env__cam-v\" d=\"M-7.5 9.2h5M-5.5 13.4h3.4\"/>'+CARRO+'</svg>';\n"
    punta = "(CAM===2?'<span class=\"mc-env__movil\">'+CAMION2+'</span>':'<i class=\"mc-env__punta\"></i>')"
    sello = "(CAM===2?'':CAM===3?'<span class=\"mc-env__vent\">'+CAMION+'</span>':CAMION)+OK"
    giro = "  if(CAM===2){var w=via.clientWidth||300;via.style.setProperty('--a',(Math.atan2(alturaEn(path,Math.min(100,p+1.5))-alturaEn(path,Math.max(0,p-1.5)),.03*w)*180/Math.PI*.8).toFixed(1))}\n"
    al_abrir = "pon(mod,0);mod.style.setProperty('--env-dur',Math.round(durAbrir(pct)+160)+'ms');mod.classList.add('is-llega');"
    primera = "if(nuevo){if(!QUIETO){pon(mod,0);mod.style.setProperty('--env-dur',Math.round(durAbrir(pct))+'ms');mod.classList.add('is-llega')}llevar(mod,pct,durAbrir(pct))}"
    if n == 2:
        T.cambia(con_ruta, ''); T.cambia(con_viento, con_viento.replace('var CAMION2=', 'var CAMION='))
        T.cambia(punta, "'<span class=\"mc-env__movil\">'+CAMION+'</span>'"); T.cambia(sello, 'OK')
        T.cambia(giro, "  /* el camión se inclina con la pendiente del hilo */\n" + giro.replace('  if(CAM===2){var w=', '  var w=').replace(".toFixed(1))}\n", ".toFixed(1));\n"))
    else:
        T.cambia(con_viento, '')
        T.cambia(punta, "'<i class=\"mc-env__punta\"></i>'")
        T.cambia(sello, ("'<span class=\"mc-env__vent\">'+CAMION+'</span>'" if n == 3 else 'CAMION') + '+OK')
        T.cambia(giro, '')
    if n != 3:   # solo el ejemplo 3 usa is-llega y --env-dur (la llegada del camión a su círculo)
        T.cambia(al_abrir, 'pon(mod,0);')
        T.cambia(primera, 'if(nuevo){if(!QUIETO)pon(mod,0);llevar(mod,pct,durAbrir(pct))}')
        T.cambia("mod.classList.remove('is-andando','is-llega')", "mod.classList.remove('is-andando')", 2)
    if n == 1:   # el ejemplo 1 tampoco usa is-andando
        T.cambia(' Mientras avanza, el módulo lleva la clase is-andando */', ' */')
        T.cambia("{++turno;mod.classList.remove('is-andando');pon(mod,a);", '{++turno;pon(mod,a);')
        T.cambia("  mod.classList.add('is-andando');\n", '')
        T.cambia("else{mod.classList.remove('is-andando');if(alLlegar)alLlegar(true)}});", 'else if(alLlegar)alLlegar(true)});')
        T.cambia("mod.classList.remove('is-andando','is-red');", "mod.classList.remove('is-red');")
    # Ordenar las uniones de texto que quedaron partidas
    if n == 2: T.cambia("'</svg></div>'+'<span class=\"mc-env__movil\">'+CAMION+'</span>'+'</div>'+", "'</svg></div><span class=\"mc-env__movil\">'+CAMION+'</span></div>'+")
    else: T.cambia("'</svg></div>'+'<i class=\"mc-env__punta\"></i>'+'</div>'+", "'</svg></div><i class=\"mc-env__punta\"></i></div>'+")
    if n == 3: T.cambia("'<span class=\"mc-env__sello\">'+'<span class=\"mc-env__vent\">'+CAMION+'</span>'+OK+", "'<span class=\"mc-env__sello\"><span class=\"mc-env__vent\">'+CAMION+'</span>'+OK+")
    for resto in ('CAM=', 'CAM===', 'CAMION2', 'MC_ENVIO_CAMION', 'MAQUETA', 'data-camion'): assert resto not in T.t, resto
    if n != 3: assert 'is-llega' not in T.t and 'env-dur' not in T.t
    if n == 1: assert 'is-andando' not in T.t
    return T.t

CSS = {
1: '''/* 30 dic: el camión del sello va en marcha (un camino corre bajo sus ruedas) mientras falte para el despacho gratis */
.mc-env__cam{overflow:visible}
.mc-env__cam-r{opacity:0;stroke-width:1.5;stroke-dasharray:3.4 3}
@keyframes mcEnvBote{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.1px)}}
@keyframes mcEnvCamino{to{stroke-dashoffset:6.4}}
@media (prefers-reduced-motion:no-preference){
.mc-env[data-estado="falta"] .mc-env__cam-c{animation:mcEnvBote .46s ease-in-out infinite}
.mc-env[data-estado="falta"] .mc-env__cam-r{opacity:1;animation:mcEnvCamino .4s linear infinite}
}
''',
2: '''/* 30 dic: el camión recorre el hilo (va en la punta); el círculo del final lleva un visto tenue hasta que el pedido llega al mínimo */
.mc-env__cam{overflow:visible}
@keyframes mcEnvBote{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.1px)}}
@keyframes mcEnvViento{0%{opacity:0;transform:translateX(3px)}35%{opacity:.85}100%{opacity:0;transform:translateX(-4px)}}
.mc-env__movil{position:absolute;left:calc(var(--p,0) * 1%);top:var(--y,14px);width:22px;height:22px;margin:-17.8px 0 0 -11px;color:var(--env-bosque);pointer-events:none;transition:opacity .22s ease,transform .22s ease}
.mc-env__movil svg{display:block;width:22px;height:22px;overflow:visible;fill:#fff;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;transform:rotate(calc(var(--a,0) * 1deg));transform-origin:50% 79%}
.mc-env__movil path{vector-effect:none}
.mc-env__movil .mc-env__cam-v{fill:none;stroke-width:1.4;opacity:0}
.mc-env[data-estado="logrado"] .mc-env__movil{opacity:0;transform:translateX(14px) scale(.6)}
.mc-env[data-estado="falta"] .mc-env__sello .mc-env__ok{display:block;stroke-width:1.9;color:var(--env-mist)}
@media (prefers-reduced-motion:no-preference){
.mc-env.is-andando .mc-env__movil .mc-env__cam-c{animation:mcEnvBote .3s ease-in-out infinite}
.mc-env.is-andando .mc-env__movil .mc-env__cam-v{animation:mcEnvViento .42s linear infinite}
}
''',
3: '''/* 30 dic: el camión llega a su círculo mientras el hilo se llena y se detiene; vuelve a andar mientras el hilo avanza */
.mc-env__cam{overflow:visible}
.mc-env__cam-r{opacity:0;stroke-width:1.5;stroke-dasharray:3.4 3}
@keyframes mcEnvBote{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.1px)}}
@keyframes mcEnvCamino{to{stroke-dashoffset:6.4}}
@keyframes mcEnvLlega{0%{transform:translateX(-27px)}72%{transform:translateX(1.6px)}86%{transform:translateX(-.5px) rotate(-3deg)}100%{transform:none}}
.mc-env__vent{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;overflow:hidden}
.mc-env[data-estado="logrado"] .mc-env__vent{display:none}
@media (prefers-reduced-motion:no-preference){
.mc-env__cam-r{transition:opacity .25s ease}
.mc-env.is-andando[data-estado="falta"] .mc-env__cam-c{animation:mcEnvBote .46s ease-in-out infinite}
.mc-env.is-andando[data-estado="falta"] .mc-env__cam-r{opacity:1;animation:mcEnvCamino .4s linear infinite}
.mc-env.is-llega .mc-env__cam{animation:mcEnvLlega var(--env-dur,1.3s) cubic-bezier(.3,.6,.2,1) both}
}
''',
}

def css(n):
    T = Texto(open(B + 'v2src/hilo-despacho.css', encoding='utf-8').read())
    T.tramo('/* 30 dic: el camión en movimiento. MAQUETA', '/* Ideas de un toque: fila que se desliza */', CSS[n])
    if n == 2:   # el punto de la punta y el camión del sello ya no existen
        T.tramo('.mc-env__punta{position:absolute;', '.mc-env__sello{position:relative;', '')
        T.cambia('.mc-env[data-estado="logrado"] .mc-env__sello .mc-env__cam{display:none}\n', '')
    else:
        T.cambia('.mc-env__movil{transition:none}', '')
    for resto in ('data-camion', 'MAQUETA'): assert resto not in T.t, resto
    return T.t

def armar(n, bloques):
    os.makedirs(B + 'finales/%d' % n, exist_ok=True); os.makedirs(B + 'vf%d' % n, exist_ok=True)
    for ext in ('js', 'css'):
        nuevo = bloques[ext].strip(); assert nuevo.startswith(INI) and nuevo.endswith(FIN)
        open(B + 'finales/%d/hilo-despacho.%s' % (n, ext), 'w', encoding='utf-8').write(nuevo + '\n')
        vivo = open(B + 'final/micelio-ux.' + ext, encoding='utf-8').read()
        assert vivo.count(INI) == 1 and vivo.count(FIN) == 1
        i = vivo.find(INI); j = vivo.find(FIN, i) + len(FIN)
        open(B + 'vf%d/micelio-ux.%s' % (n, ext), 'w', encoding='utf-8').write(vivo[:i] + nuevo + vivo[j:])
        print('ejemplo', n, ext, 'bloque', j - i, '->', len(nuevo), 'archivo', len(vivo), '->', len(vivo) - (j - i) + len(nuevo))

if __name__ == '__main__':
    for n in (1, 2, 3): armar(n, {'js': js(n), 'css': css(n)})
