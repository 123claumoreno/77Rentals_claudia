// Renders contacto-es.html to PNG: node render.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, 'contacto-es.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const out = path.resolve(__dirname, '../exports');
  for (const [sel, name] of [['.post', 'contacto-es.png'], ['.story', 'contacto-es-estado.png']]) {
    await p.evaluate((sel) => document.querySelectorAll('.slide').forEach((e) => { e.style.display = e.matches(sel) ? '' : 'none'; }), sel);
    const s = await p.$(sel);
    const over = await s.evaluate((el) => [...el.children].some((c) => c.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom - (el.matches('.story') ? 250 : 30)));
    if (over) console.log(sel, 'content overflows');
    await s.screenshot({ path: path.join(out, name) });
  }
  console.log(await p.evaluate(() => [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
  await b.close();
})();
