// Prueba local del subidor: rutas simuladas, sin red real. node probar_subida.js
const { chromium } = require('playwright');
const fs = require('fs'), crypto = require('crypto');
const script = fs.readFileSync('/home/user/work/scripts/subir_fotos_nosotros.js', 'utf8');
const ZIP = '/mnt/project-files/web/nosotros-2026-12-18/fotos-personas-A.zip';
const esperado = JSON.parse(fs.readFileSync('/tmp/zip16-sha.json', 'utf8'));
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const subidos = {}; const errores = [];
  await p.route('https://micelio-cafe.jumpseller.com/admin/cl/themes/code/996583/data', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"draft":null}' }));
  await p.route('https://micelio-cafe.jumpseller.com/admin/cl/themes/code/996583/schema', async r => {
    const req = r.request();
    if (req.method() !== 'POST') { errores.push('metodo ' + req.method()); return r.fulfill({ status: 405, body: '' }); }
    const buf = req.postDataBuffer(); const ct = req.headers()['content-type'] || '';
    const bound = '--' + ct.split('boundary=')[1];
    const partes = buf.toString('latin1').split(bound).slice(1, -1);
    let ruta = null, datos = null, nombreArchivo = null;
    for (const parte of partes) {
      const i = parte.indexOf('\r\n\r\n'); const cab = parte.slice(0, i); const cuerpo = parte.slice(i + 4, parte.length - 2);
      if (/name="paths\[\]"/.test(cab)) ruta = cuerpo;
      if (/name="files\[\]"/.test(cab)) { datos = Buffer.from(cuerpo, 'latin1'); nombreArchivo = (cab.match(/filename="([^"]+)"/) || [])[1]; }
    }
    const n = (ruta || '').replace('assets/', '');
    const h = datos ? crypto.createHash('sha256').update(datos).digest('hex') : null;
    if (subidos[n]) { return r.fulfill({ status: 200, contentType: 'application/json', body: '{"error":true,"message":"File already exists"}' }); }
    subidos[n] = { ruta, nombreArchivo, bytes: datos ? datos.length : 0, shaOk: h === esperado[n], xrw: req.headers()['x-requested-with'] };
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ error: false, results: [{ path: ruta }] }) });
  });
  await p.route('https://assets.jumpseller.com/**', r => {
    const n = new URL(r.request().url()).pathname.split('/').pop();
    if (subidos[n]) return r.fulfill({ status: 200, contentType: 'image/webp', body: fs.readFileSync('/tmp/zip16/' + n) });
    return r.fulfill({ status: 403, body: 'denied' });
  });
  await p.goto('https://micelio-cafe.jumpseller.com/admin/cl/themes/code/996583/data');
  console.log('inyectar:', await p.evaluate(script));
  await p.waitForFunction(() => window.__fotos && window.__fotos.revisado, null, { timeout: 60000 });
  const antes = await p.evaluate(() => ({ ok: window.__fotos.ok, faltan: Object.values(window.__fotos.est).filter(e => e === 'falta').length, titulo: document.title }));
  console.log('antes:', JSON.stringify(antes));
  await p.screenshot({ path: '/tmp/subidor-antes.png' });
  // archivo equivocado primero
  fs.writeFileSync('/tmp/otro.zip', fs.readFileSync('/tmp/zipprueba/prueba.zip'));
  await p.setInputFiles('#in', '/tmp/otro.zip');
  await p.waitForTimeout(800);
  console.log('equivocado:', await p.textContent('#r'));
  await p.setInputFiles('#in', ZIP);
  await p.waitForFunction(() => window.__fotos.fin === true, null, { timeout: 120000 });
  const fin = await p.evaluate(() => ({ ok: window.__fotos.ok, r: document.getElementById('r').textContent, recibidas: window.__fotos.recibidas }));
  console.log('fin:', JSON.stringify(fin));
  const n = Object.keys(subidos);
  console.log('subidos:', n.length, 'sha ok:', n.filter(k => subidos[k].shaOk).length, 'rutas ok:', n.filter(k => subidos[k].ruta === 'assets/' + k && subidos[k].nombreArchivo === k).length, 'xrw:', n.filter(k => subidos[k].xrw === 'XMLHttpRequest').length);
  console.log('errores:', errores.join(';') || 'ninguno');
  // segunda vez: no debe volver a subir
  await p.setInputFiles('#in', ZIP); await p.waitForTimeout(1500);
  console.log('repetir: subidos', Object.keys(subidos).length, '|', await p.textContent('#r'));
  await p.screenshot({ path: '/tmp/subidor-fin.png' });
  await b.close();
})();
