# Genera opcion-a.html, opcion-b.html y opcion-c.html (Código Personalizado de Contacto, custom-code-47097).
# @A@ = carpeta de activos (en vivo: https://assets.jumpseller.com/store/micelio-cafe/themes/996583/)
import os
D = os.path.dirname(os.path.abspath(__file__))
IG = "https://www.instagram.com/grupo.miceliocafe/"
WA = "https://wa.me/56986712768?text=Hola%20Micelio%2C%20les%20escribo%20desde%20la%20web%20(Contacto)."
AG = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2bIqW9YIW0MUycphdlROIRnot1irm9QFyBUvf6ed4DEJ2UA_9cPfbLpqQv35bEp2remcoy-cP0"
MAPA = "https://www.google.com/maps/dir/?api=1&amp;destination=Los+Tilos+669,+Puerto+Varas,+Chile"
SV = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
ICON = {
 "ig": f'<svg {SV}><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
 "wa": f'<svg {SV}><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9.2 8.4c.4-.5 1.1-.5 1.4 0l.7 1.4c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.2-.2.5-.3.8-.2l1.4.7c.5.3.5 1 0 1.4-.6.6-1.6.9-2.6.5a8.4 8.4 0 0 1-4.8-4.8c-.4-1-.1-2 .5-2.6z"/></svg>',
 "ag": f'<svg {SV}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/></svg>',
 "pin": f'<svg {SV}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
}
def boton(href, icon, b, small, nueva=True):
    t = ' target="_blank" rel="noopener"' if nueva else ''
    return f'<a class="mc-cx2__circ" href="{href}"{t}><span class="mc-cx2__o">{ICON[icon]}</span><b>{b}</b></a>'  # sin subtextos (pedido del dueño 17-dic 22:19)
BOTONES = "\n        ".join([
    boton(IG, "ig", "Instagram", "Síguenos"),
    boton(WA, "wa", "WhatsApp", "Escríbenos"),
    boton(AG, "ag", "Agenda tu reunión", "Videollamada"),
    boton(MAPA, "pin", "Cómo llegar", "Puerto Varas"),
])
ALT = "Fachada azul de Micelio Café en Puerto Varas al atardecer, con el letrero iluminado"
def foto(op):
    if op == "c":
        return (f'<picture><source media="(max-width:991px)" srcset="@A@mc-ct-casa-c.webp">'
                f'<img src="@A@mc-ct-casa-c-h.webp" alt="{ALT}" width="2336" height="1314" fetchpriority="high"></picture>')
    return (f'<picture><source media="(max-width:991px)" srcset="@A@mc-ct-casa-m.webp">'
            f'<img src="@A@mc-ct-casa.webp" alt="{ALT}" width="1080" height="1350" fetchpriority="high"></picture>')
EXTRA = {
 "a": '<div class="mc-cx2__extra"><div class="mc-cx2__dib" aria-hidden="true"><img src="@A@mc-planta-04-tres-hojas.webp" alt="" loading="lazy"><img src="@A@mc-planta-02-flores.webp" alt="" loading="lazy"><img src="@A@mc-planta-05-rama-brotes.webp" alt="" loading="lazy"></div></div>',
 "b": '<div class="mc-cx2__extra"><div class="mc-cx2__taza" aria-hidden="true"><img src="@A@mc-v-latte.webp" alt="" loading="lazy"></div></div>',
 "c": '',
}
CIERRE = f'''<div class="mc-cx2-cierre">
  <div class="mc-cierre" role="region" aria-labelledby="mc-cierre-t">
    <div class="mc-cierre__foto" aria-hidden="true"></div>
    <div class="mc-cierre__red" aria-hidden="true"></div>
    <div class="mc-cierre__in">
      <h2 class="mc-cierre__t" id="mc-cierre-t">Únete a la red de <span class="mc-cierre__m">Micelio</span></h2>
      <p class="mc-cierre__sub">El buen café te espera.</p>
      <a class="mc-cierre__btn" href="{IG}" target="_blank" rel="noopener">Síguenos en Instagram <span aria-hidden="true">→</span></a>
      <p class="mc-cierre__lugar">@grupo.miceliocafe</p>
    </div>
  </div>
</div>'''
NOMBRE = {"a": "A · Dibujos y red", "b": "B · La red une los botones con una taza", "c": "C · Casa azul de borde a borde"}
for op in "abc":
    html = f'''<!-- CONTACTO 17 dic · opción {NOMBRE[op]} · custom-code-47097 (/contact). CSS en contacto.css, script en contacto.js. -->
<section class="mc-cx2 mc-cx2--{op}" aria-labelledby="mc-cx2-t">
  <div class="mc-cx2__card">
    <figure class="mc-cx2__foto">{foto(op)}</figure>
    <div class="mc-cx2__txt">
      <div class="mc-cx2__svg" aria-hidden="true"></div>
      <h1 class="mc-cx2__t" id="mc-cx2-t"><span class="mc-sr">Contacto de Micelio Café: </span>Estamos cerca.</h1>
      <p class="mc-cx2__sub">Escríbenos, agenda una reunión o pasa por un café.</p>
      <nav class="mc-cx2__circs" aria-label="Formas de contactarnos">
        {BOTONES}
      </nav>
      {EXTRA[op]}
    </div>
  </div>
</section>
{CIERRE}
'''
    open(os.path.join(D, f"opcion-{op}.html"), "w").write(html)
# Versión publicada (opción C, elegida por el dueño 17-dic 22:19): envoltorio .mc-ct, sin capa de red, activos del tema
TEMA = "https://assets.jumpseller.com/store/micelio-cafe/themes/996583/"
c = open(os.path.join(D, "opcion-c.html")).read()
c = c.replace('      <div class="mc-cx2__svg" aria-hidden="true"></div>\n', '').replace('      \n    </div>', '    </div>')
c = c.replace("@A@", TEMA)
cab, cuerpo = c.split("\n", 1)
c = cab.replace("opción C · Casa azul de borde a borde", "PUBLICADO opción C · Casa azul de borde a borde").replace("CSS en contacto.css, script en contacto.js.", "CSS: bloque \"CONTACTO 17 dic\" en layout.liquid; script micelio-contacto-js.") + '\n<div class="mc-ct">\n' + cuerpo.rstrip() + '\n</div>\n'
open(os.path.join(D, "publicado-c.html"), "w").write(c)
print("ok")
