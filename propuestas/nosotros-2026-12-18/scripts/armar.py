# Arma la maqueta completa de cada propuesta: barra + cuerpo + pie + red. Uso: python3 -I armar.py a b c
import sys
B = '/home/user/work/build/'
HDR = '''<header class="mx-hdr"><div class="mx-hdr__in">
  <span class="mx-hdr__menu" aria-hidden="true"><i></i></span>
  <nav class="mx-hdr__nav mx-hdr__nav--l"><a href="/all">Producto<span class="mx-hdr__chev"></span></a><a href="/mayoristas">Mayoristas</a></nav>
  <a class="mx-hdr__logo" href="/"><img src="assets/micelio-sello-blanco.webp" alt="Micelio"></a>
  <img class="mx-hdr__word" src="assets/micelio-palabra-blanco.webp" alt="">
  <nav class="mx-hdr__nav mx-hdr__nav--r"><a class="is-on" href="/nosotros">Nosotros</a><a href="/contact">Contacto</a><span class="mx-hdr__cart" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.3a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg></span></nav>
</div></header>'''
PIE = '''<footer class="mc-pie2 mc-pie2--b">
  <div class="mc-pie2__eje mc-pie2__fila">
    <div class="mc-pie2__marca">
      <a class="mc-pie2__logo" href="/"><img src="assets/micelio-sello-blanco.webp" alt="Micelio" width="257" height="200"></a>
      <p><a href="#">Los Tilos 669, Puerto Varas</a><span>Lunes a domingo, 08:00 a 21:00</span></p>
      <div class="mc-pie2__redes">
        <a class="mc-pie2__red" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/></svg></a>
        <a class="mc-pie2__red" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-4.1A8 8 0 1 1 8.3 19L4 20z"/><path d="M9.3 8.6c-.3 2.6 3 5.9 5.7 5.9l.9-1.2-1.7-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-1.7z"/></svg></a>
      </div>
    </div>
    <nav class="mc-pie2__col"><div class="mc-pie2__tit">Tienda</div><a href="#">Cafés</a><a href="#">Accesorios</a><a href="#">Mayoristas</a></nav>
    <nav class="mc-pie2__col"><div class="mc-pie2__tit">Micelio</div><a href="#">Nosotros</a><a href="#">Contacto</a></nav>
    <nav class="mc-pie2__col mc-pie2__col--legal"><div class="mc-pie2__tit">Legal</div><a href="#">Términos y condiciones</a><a href="#">Política de reembolso</a><a href="#">Política de privacidad</a></nav>
  </div>
  <div class="mc-pie2__eje mc-pie2__base"><div class="mc-pie2__copy">© 2026 Micelio Café. Todos los derechos reservados. · Powered by Jumpseller</div></div>
</footer>'''
for p in sys.argv[1:]:
    cuerpo = open(B + p + '-cuerpo.html', encoding='utf-8').read()
    html = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nosotros · propuesta {p.upper()}</title>
<link rel="stylesheet" href="base.css"><link rel="stylesheet" href="assets/red.css"><link rel="stylesheet" href="{p}.css">
<script>if(location.hash.indexOf('captura')>-1)document.documentElement.classList.add('mc-captura')</script>
</head><body>
<div id="micelio-red" aria-hidden="true"></div>
{HDR}
{cuerpo}
{PIE}
<script src="{p}.js"></script>
<script src="assets/red.js"></script>
</body></html>'''
    open(B + p + '.html', 'w', encoding='utf-8').write(html)
    print('armado', p + '.html', len(html))
