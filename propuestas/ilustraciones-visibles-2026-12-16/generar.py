"""Genera ilustraciones.css (bloque ILUSTRACIONES VISIBLES 16 dic)."""
A = 'https://assets.jumpseller.com/store/micelio-cafe/themes/996583/'
S = 'html body section.mc-home-section.mc-cafes-head'
C = 'html body section.mc-home-section.mc-colec'
B = 'html body .mc-home-wrap.mc-home-bottom'
BASE = 'content:""!important;display:block!important;position:absolute!important;z-index:0!important;'
FIN = 'pointer-events:none!important}'
INV = 'filter:brightness(0) invert(1)!important;opacity:.55!important;'


def sg(x):
    return '-' if x < 0 else '+'


def fondo(img):
    return 'background:url(' + A + 'mc-planta-' + img + '.webp) center/contain no-repeat!important;'


def d(sel, img, w, x):
    return (sel + '{' + BASE + 'left:calc(50%% %s %dpx - %gpx)!important;' % (sg(x), abs(x), w / 2)
            + 'top:calc(50% - 65px)!important;right:auto!important;bottom:auto!important;'
            + 'width:%dpx!important;height:130px!important;transform:none!important;aspect-ratio:auto!important;' % w
            + fondo(img) + INV + FIN)


def e(sel, img, x):
    return (sel + '{' + BASE + 'left:calc(50%% %s %dpx - 65px)!important;' % (sg(x), abs(x))
            + 'top:-24px!important;right:auto!important;bottom:auto!important;'
            + 'width:130px!important;height:110px!important;transform:none!important;'
            + fondo(img) + 'opacity:.5!important;' + FIN)


def m(sel, img, left, wd):
    return (sel + '{' + BASE + 'left:' + left + '!important;top:10px!important;right:auto!important;bottom:auto!important;'
            + 'width:%dpx!important;height:60px!important;transform:none!important;aspect-ratio:auto!important;' % wd
            + fondo(img) + INV + FIN)


L = []
L.append('/* ===== ILUSTRACIONES VISIBLES 16 dic: dibujos mas grandes y nitidos en Inicio; la red los rodea (ver MC_RED_CLAROS en micelio-red-js) ===== */')
L.append(S + '{position:relative!important;overflow:visible!important}')
L.append(S + ' .mc-home-header{position:static!important}')
L.append(S + ' .mc-home-header>*{position:relative!important;z-index:2!important}')
L.append(S + '::before,' + S + '::after,' + S + ' .mc-home-header::before,' + S + ' .mc-home-header::after{content:none!important;display:none!important}')
L.append('@media (min-width:1344px){')
L.append(d(S + '::before', '04-tres-hojas', 153, -358))
L.append(d(S + '::after', '02-flores', 121, 358))
L.append(d(S + ' .mc-home-header::before', '05-rama-brotes', 149, -533))
L.append(d(S + ' .mc-home-header::after', '01-cerezas', 138, 533))
L.append('}')
L.append(B + '::before,' + B + '::after{display:none!important}')
L.append('@media (min-width:1344px){')
L.append(e(C + '::before', '03-hojas-densas', -543))
L.append(e(C + '::after', '05-rama-brotes', 543))
L.append('}')
L.append('@media (min-width:1700px){')
L.append(B + '::before,' + B + '::after{display:block!important;opacity:.4!important;width:min(250px,calc((100% - 1280px)/2 - 34px))!important;height:auto!important}')
L.append(B + '::before{left:20px!important;right:auto!important;top:36px!important;bottom:auto!important;aspect-ratio:595/640!important;background-position:center!important}')
L.append(B + '::after{right:20px!important;left:auto!important;top:470px!important;bottom:auto!important;aspect-ratio:640/601!important;background-position:center!important}')
L.append('}')
L.append('@media (max-width:1343px){')
L.append(m(S + '::before', '04-tres-hojas', 'calc(50% - 152px)', 71))
L.append(m(S + '::after', '02-flores', 'calc(50% + 94px)', 56))
L.append('}')
L.append('/* ===== FIN ILUSTRACIONES VISIBLES 16 dic ===== */')
css = '\n'.join(L) + '\n'
open('ilustraciones.css', 'w').write(css)
print(len(css), css.count('{'), css.count('}'))
