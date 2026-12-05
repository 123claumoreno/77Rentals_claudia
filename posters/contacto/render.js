// Renders a contact poster to PNG: node render.js [file.html] [prefix]
// Defaults: contacto-es.html -> contacto-es.png and contacto-es-estado.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [file = 'contacto-es.html', prefix = 'contacto-es'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, file), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const out = path.resolve(__dirname, '../exports');
  for (const [sel, name] of [['.post', prefix + '.png'], ['.story', prefix + '-estado.png']]) {
    await p.evaluate((sel) => document.querySelectorAll('.slide').forEach((e) => { e.style.display = e.matches(sel) ? '' : 'none'; }), sel);
    const s = await p.$(sel);
    const over = await s.evaluate((el) => [...el.children].some((c) => c.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom - (el.matches('.story') ? 250 : 30)));
    if (over) console.log(sel, 'content overflows');
    await s.screenshot({ path: path.join(out, name) });
  }
  console.log(await p.evaluate(() => [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
  await b.close();
})();
