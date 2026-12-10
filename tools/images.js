// Maakt de deelafbeeldingen (og.png, og-<bestemming>.png) en favicons. Gebruik: node tools/images.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const house = '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#1d1400"/></svg>';
const og = (title, sub) => `<html><head><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet"><style>
body{margin:0;width:1200px;height:630px;background:linear-gradient(180deg,#0b6fb8,#08527f);font-family:"Plus Jakarta Sans",sans-serif;color:#fff;position:relative;overflow:hidden}
.w{position:absolute;inset:auto 0 0 0;height:170px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='170'%3E%3Cpath d='M0 50q50-22 100 0t100 0M0 110q50-22 100 0t100 0' fill='none' stroke='%23fff' stroke-opacity='.14' stroke-width='3'/%3E%3C/svg%3E")}
.logo{position:absolute;left:80px;top:70px;display:flex;align-items:center;gap:14px;background:#ffc94a;color:#1d1400;border-radius:20px;padding:16px 26px;font-weight:800;font-size:44px;letter-spacing:-.02em}
.logo svg{width:44px;height:44px}.logo i{font-style:normal;border-right:4px solid #1d140040;padding-right:18px}
h1{position:absolute;left:80px;right:80px;top:200px;margin:0;font-size:68px;line-height:1.05;letter-spacing:-.02em;font-weight:800}
p{position:absolute;left:80px;bottom:80px;margin:0;font-size:32px;font-weight:700;color:#ffe2d9;background:#ff5d3a;color:#fff;border-radius:16px;padding:12px 22px}
</style></head><body><div class="w"></div><div class="logo">${house}<i>16+</i><span>Vriendenvilla</span></div><h1>${title}</h1><p>${sub}</p></body></html>`;
const icon = `<html><body style="margin:0;width:180px;height:180px;background:#ffc94a;display:grid;place-items:center">${house.replace('<svg','<svg width="120" height="120"')}</body></html>`;
const svgFav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#ffc94a"/><path transform="translate(4 4)" d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#1d1400"/></svg>\n`;
(async () => {
  const b = await chromium.launch();
  const shots = [['og.png','Vakantiehuizen voor vriendengroepen zonder 18&#8209;plusser','Albufeira · Lloret de Mar · Chersonissos'],
    ['og-albufeira.png','Vakantie met vrienden in Albufeira','Huizen vanaf 16 jaar + alle tips'],
    ['og-lloret-de-mar.png','Vakantie met vrienden in Lloret de Mar','Huizen vanaf 16 jaar + alle tips'],
    ['og-chersonissos.png','Vakantie met vrienden in Chersonissos','Huizen vanaf 16 jaar + alle tips']];
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [f, t, s] of shots) { await p.setContent(og(t, s), { waitUntil: 'networkidle' }); await p.screenshot({ path: path.join(ROOT, f) }); }
  const q = await b.newPage({ viewport: { width: 180, height: 180 } });
  await q.setContent(icon); await q.screenshot({ path: path.join(ROOT, 'apple-touch-icon.png') });
  const r = await b.newPage({ viewport: { width: 32, height: 32 } });
  await r.setContent(`<html><body style="margin:0">${svgFav}</body></html>`); await r.screenshot({ path: path.join(ROOT, 'favicon-32.png'), omitBackground: true });
  fs.writeFileSync(path.join(ROOT, 'favicon.svg'), svgFav);
  await b.close(); console.log('afbeeldingen klaar');
})();
