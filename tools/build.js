// Bouwt de bestemmingspagina's, sitemap.xml en llms.txt uit de gegevens in index.html.
// Gebruik: node tools/build.js   (vanuit de hoofdmap van de repository)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://vriendenvilla.nl/';
// Contactadres voor de privacypagina. Leeg = nog geen e-mailadres (zie CLAUDE.md, taak 'Contactadres').
const CONTACT = '';
const UPDATED = '16 december 2026', UPDATED_ISO = '2026-12-16';
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const grab = name => { const i = src.indexOf(`const ${name} = {`); const j = src.indexOf('\n};', i); return src.slice(i, j + 3); };
const { DEST, GUIDE } = new Function(grab('DEST') + grab('GUIDE') + 'return {DEST,GUIDE};')();
const SLUG = { albufeira: 'albufeira', lloret: 'lloret-de-mar', chersonissos: 'chersonissos' };
// Huizen uit index.html (lijst H + INFO), voor de huispagina's, de tekstlijst op de homepage, bestemmingspagina's en llms.txt.
const HOUSES = (() => {
  const a = src.indexOf('const H = ['), b = src.indexOf('}));', a) + 4;
  const i = src.indexOf('const INFO = '), j = src.indexOf('};', i) + 2;
  const { H, INFO } = new Function(src.slice(i, j) + src.slice(a, b) + 'return {H,INFO};')();
  return H.map(h => { h.id = h.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); return Object.assign(h, INFO[h.id] || {}); });
})();
const people = h => h.sleeps == null ? (h.peopleTxt || '') : `${h.sleepsTxt || h.sleeps} personen${h.sleepsNote ? ' ' + h.sleepsNote : ''}${h.sofa ? ` (${h.sofa} met slaapbank)` : ''}${h.multi ? ` (${h.sleeps * h.multi} met ${h.multi} appartementen)` : ''}`;
const houseFacts = h => [people(h), h.rooms != null ? `${h.rooms} slaapkamers` : '', h.pool && !(h.f||[]).some(x=>/zwembad/i.test(x)) ? 'zwembad' : '', ...(h.f || [])].filter(Boolean);
const FONTS = pre => `<link rel="preload" href="${pre}fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${[['Inter','inter',[400,500,600,700]],['Plus Jakarta Sans','plus-jakarta-sans',[500,700,800]]].flatMap(([fam,f,ws])=>ws.map(w=>`@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(${pre}fonts/${f}-latin-${w}-normal.woff2) format('woff2')}`)).join('\n')}</style>`;
// Opbouw (zie CLAUDE.md): /<land>/<stad>/, /<land>/<stad>/huizen/<huis>/, /gidsen/<slug>/, /over/<slug>/
const LAND = { albufeira: 'portugal', lloret: 'spanje', chersonissos: 'griekenland' };
const CITY = k => `${LAND[k]}/${SLUG[k]}/`;            // pad vanaf de root, bijv. portugal/albufeira/
const HPATH = h => `${CITY(h.d)}huizen/${h.id}/`;       // bijv. portugal/albufeira/huizen/villa-crisandra/
const UP = p => '../'.repeat(p.split('/').filter(Boolean).length); // van een pad terug naar de root
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const CSS = `:root{color-scheme:light dark;--bg:light-dark(#fffaf2,#0b1620);--ink:light-dark(#0f1d2b,#eaf1f8);--soft:light-dark(#566575,#a3b3c4);--card:light-dark(#ffffff,#132434);--line:light-dark(#e6dccb,#22364a);--sea:#0b6fb8;--deep:#073b5c;--coral:#ff5d3a;--sun:#ffc94a;--tint:light-dark(#f4f7fa,#1a2d40)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;line-height:1.12;margin:0;text-wrap:balance;-webkit-hyphens:auto;hyphens:auto;overflow-wrap:break-word}
a{color:inherit}
.wrap{max-width:900px;margin:0 auto;padding-inline:max(5vw,16px)}
nav{position:sticky;top:0;z-index:5;background:var(--sea);color:#fff}
nav .wrap{display:flex;align-items:center;gap:12px;min-height:60px;max-width:1240px}
.logo{display:flex;align-items:center;gap:8px;margin-right:auto;text-decoration:none;background:var(--sun);color:#1d1400;border-radius:12px;padding:8px 12px;line-height:1}
.logo svg{width:22px;height:22px;flex:none}
.logo span,.logo i{flex:none;white-space:nowrap;font:800 20px "Plus Jakarta Sans",sans-serif;letter-spacing:-.02em;font-style:normal}
.logo i{border-right:2px solid #1d140040;padding-right:9px;margin-right:1px}
.cta{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:12px;background:var(--coral);color:#fff;text-decoration:none;font:700 15px "Plus Jakarta Sans",sans-serif;white-space:nowrap}
.hero{background:linear-gradient(180deg,var(--sea),#0a5f9e);color:#fff;padding-block:clamp(28px,5vw,56px)}
.crumbs{font-size:14px;color:#cfe3f3;margin:0 0 12px}
.crumbs a{color:#fff}
.hero h1{font-size:clamp(28px,4.4vw,44px)}
.hero .lead{font-size:18px;margin:14px 0 0;color:#e2f0fa;max-width:62ch}
.quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:20px 0 0}
.quick div{background:#ffffff1c;border-radius:14px;padding:10px 12px}
.quick dt{font-size:13px;color:#cfe3f3}
.quick dd{margin:2px 0 0;font-weight:700}
@media(min-width:700px){.quick{grid-template-columns:repeat(4,minmax(0,1fr))}}
.toc{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 0;padding:0;list-style:none}
.toc a{display:inline-flex;min-height:40px;align-items:center;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);text-decoration:none;font-weight:600;font-size:15px}

.hlist{list-style:none;padding:0;margin:0 0 18px;display:grid;gap:8px}.hlist li{background:var(--card);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column}.hlist a{font-weight:700;color:var(--ink)}.hlist span{font-size:14px;color:var(--soft)}
main section{padding-block:26px;border-bottom:1px solid var(--line)}
main h2{font-size:clamp(22px,3vw,28px);margin-bottom:10px;scroll-margin-top:72px}
.answer{font-size:17px;font-weight:600;margin:0 0 14px}
table{width:100%;border-collapse:collapse;font-size:15px}
td{padding:9px 0;border-bottom:1px solid var(--line)}
td:last-child{text-align:right;font-weight:600;white-space:nowrap;padding-left:12px}
tr.tot td{border:0;font:800 17px "Plus Jakarta Sans",sans-serif}
tr.tot td:last-child{color:var(--coral)}
ul.list{list-style:none;padding:0;margin:0;display:grid;gap:10px}
ul.list li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
ul.list b{display:block}
ul.list span{color:var(--soft);font-size:15px}
ul.tips{padding-left:20px;margin:14px 0 0}
ul.tips li{margin:6px 0}
.note{font-size:14px;color:var(--soft);margin:12px 0 0}
.book{background:var(--deep);color:#fff;border-radius:20px;padding:24px;margin:28px 0}
.book h2{color:#fff}
.book p{margin:6px 0 16px;color:#cfe3f3}
.meta{font-size:14px;color:var(--soft);padding-block:20px 8px}
.others{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 28px}
footer{background:#0b1620;color:#a9b8c8;font-size:14px;padding:28px 0}
footer a{color:#fff}
@media(max-width:400px){.logo svg{display:none}.logo span,.logo i{font-size:18px}.cta{padding:0 12px;font-size:14px}}
.share{margin:28px 0;padding:18px;border-radius:16px;background:light-dark(#e9f8ee,#10291b);border:1px solid light-dark(#bfe8cc,#1f4a30)}.share p{margin:0 0 12px}.share .cta{background:#25D366;color:#063b1d}
.hc{margin:28px 0}.hc h2{margin-bottom:12px}.hcg{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}.hcg a{display:block;border-radius:16px;overflow:hidden;background:var(--card);border:1px solid var(--line);color:inherit;text-decoration:none}.hcg a:hover{border-color:var(--sea)}.hcg img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}.hcg b{display:block;padding:10px 14px 2px;font:700 16px/1.3 'Plus Jakarta Sans',sans-serif}.hcg span{display:block;padding:0 14px 12px;font-size:14px;color:var(--soft)}`;
const COOKIE_CSS = `.ckb{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:600px;margin:0 auto;background:#fff;color:#16222c;border-radius:16px;padding:16px 18px;box-shadow:0 14px 40px -12px #0007;font:15px/1.55 Inter,system-ui,sans-serif}
.ckb[hidden]{display:none}
.ckb p{margin:0 0 14px}
.ckb a{color:#0c5560;font-weight:700}
.ckbtns{display:flex;gap:10px}
.ckbtns button{min-height:44px;padding:0 20px;border-radius:12px;font:700 15px "Plus Jakarta Sans",sans-serif;cursor:pointer}
.ck1{border:2px solid #f5bf2f;background:#f5bf2f;color:#16222c}
.ck2{border:2px solid #16222c;background:#fff;color:#16222c}
@media(max-width:600px){.ckb{bottom:8px;left:8px;right:8px}}`;
const COOKIE_HTML = P => `<div class="ckb" id="ckb" hidden role="dialog" aria-label="Cookies" aria-describedby="cktxt">
<p id="cktxt">We meten met cookies hoe de site gebruikt wordt, om hem te verbeteren. Alleen als je dat goed vindt. <a href="${P}privacy/">Privacy en cookies</a></p>
<div class="ckbtns"><button type="button" class="ck1" id="ckyes">Akkoord</button><button type="button" class="ck2" id="ckno">Weigeren</button></div>
</div>
<script>
{
// Statistieken via Google Tag Manager. Laadt ALLEEN na toestemming ("Akkoord").
const GTM_ID = 'GTM-NT72BGT5';
const KEY = 'vv-consent', box = document.getElementById('ckb');
window.dataLayer = window.dataLayer || [];
const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
const loadGTM = () => {
  if (!GTM_ID || window.__vvgtm) return; window.__vvgtm = 1;
  dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID; document.head.appendChild(s);
};
const save = ok => { try { localStorage.setItem(KEY, JSON.stringify({ stat: ok, t: Date.now() })); } catch (e) {} box.hidden = true; if (ok) loadGTM(); else if (window.__vvgtm) location.reload(); };
const c = get();
if (c) { if (c.stat) loadGTM(); } else box.hidden = false;
document.getElementById('ckyes').onclick = () => save(true);
document.getElementById('ckno').onclick = () => save(false);
window.vvCookies = () => { box.hidden = false; };
// Klikken meten (wordt alleen naar Google gestuurd als Tag Manager geladen is)
window.vvTrack = (event, data) => { dataLayer.push(Object.assign({ event }, data || {})); };
}
</script>`;
const house = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>';
const QUESTION = { kosten:'Wat kost een week {d}?', uitgaan:'Waar gaan Nederlanders uit in {d}?', vervoer:'Hoe kom je overal in {d}?', afspreken:'Waar spreek je af in {d}?', slapen:'Waar slaap je het best in {d}?', overdag:'Wat kun je overdag doen in {d}?', tips:'Tips van insiders voor {d}' };

const PUB_DEST = '2026-12-10';
const pages = [];
// WhatsApp-deelknop onder gidsen en bestemmingspagina's (jongeren delen in groepsapps)
const SHARE = (url, txt, plek) => `<div class="share"><p><b>Ga je met vrienden?</b> Stuur deze pagina in jullie groepsapp, dan weet iedereen waar jullie aan toe zijn.</p><a class="cta" href="https://wa.me/?text=${encodeURIComponent(txt + ' ' + url)}" target="_blank" rel="noopener" onclick="window.vvTrack&&vvTrack('deel_whatsapp',{plek:'${plek}'})">Deel in de groepsapp</a></div>`;
// Foto-kaarten van huizen onder gidsen: bij een stadsgids de huizen in die stad, anders een mix (meer klikken naar de huizen)
const CITYKEY = slug => /albufeira/.test(slug) && !/lloret|chersonissos/.test(slug) ? 'albufeira' : /lloret/.test(slug) && !/albufeira|chersonissos/.test(slug) ? 'lloret' : /chersonissos/.test(slug) && !/albufeira|lloret/.test(slug) ? 'chersonissos' : null;
const HOUSECARDS = (slug, R) => { const k = CITYKEY(slug); const withImg = HOUSES.filter(h => h.img);
  const pick = k ? withImg.filter(h => h.d === k).slice(0, 3) : ['albufeira', 'lloret', 'chersonissos'].flatMap(d => withImg.filter(h => h.d === d).slice(0, 1));
  if (!pick.length) return '';
  const name = k ? DEST[k].name : null;
  return `<section class="hc"><h2>${name ? `Huizen in ${name} waar 16+ mag` : 'Huizen waar 16+ mag'}</h2><div class="hcg">${pick.map(h => `<a href="${R}${HPATH(h)}" onclick="window.vvTrack&&vvTrack('huiskaart_gids',{huis:'${esc(h.name).replace(/'/g, '')}'})"><img src="${R}${esc(h.img)}" alt="${esc(h.name)}" loading="lazy" width="1024" height="683"><b>${esc(h.name)}</b><span>${esc([DEST[h.d].name, people(h)].filter(Boolean).join(' · '))}</span></a>`).join('')}</div></section>`; };
for (const [k, D] of Object.entries(DEST)) {
  const G = GUIDE[k], slug = SLUG[k], url = SITE + CITY(k), R = UP(CITY(k));
  const T = Object.fromEntries(G.topics.map(t => [t.id, t]));
  const title = `Vakantie met vrienden in ${D.name} (16+) | Vriendenvilla`;
  const desc = `${T.kosten.answer} Waar Nederlanders uitgaan, waar je slaapt, vervoer en tips voor je vakantie met vrienden in ${D.name}.`.slice(0, 158);
  const q = id => QUESTION[id].replace('{d}', D.name);
  const faq = G.topics.filter(t => t.answer).map(t => ({ '@type':'Question', name:q(t.id), acceptedAnswer:{ '@type':'Answer', text:t.answer } }));
  const ld = { '@context':'https://schema.org', '@graph':[
    { '@type':'WebPage', '@id':url, url, name:title, description:desc, inLanguage:'nl-NL', datePublished:PUB_DEST, dateModified:UPDATED_ISO, isPartOf:{ '@id':SITE+'#website' }, about:{ '@type':'TouristDestination', name:D.name, containedInPlace:{ '@type':'Country', name:D.land.split(' · ')[0] } } },
    { '@type':'BreadcrumbList', itemListElement:[ { '@type':'ListItem', position:1, name:'Vriendenvilla', item:SITE }, { '@type':'ListItem', position:2, name:D.name, item:url } ] },
    { '@type':'FAQPage', mainEntity:faq } ] };
  const section = t => `<section id="${t.id}"><h2>${esc(q(t.id))}</h2>
${t.answer ? `<p class="answer">${t.answer}</p>` : ''}
${t.rows ? `<table><tbody>${t.rows.map((r,i)=>`<tr${i===t.rows.length-1?' class="tot"':''}><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>` : ''}
${t.list ? `<ul class="list">${t.list.map(([b,x])=>`<li><b>${b}</b><span>${x}</span></li>`).join('')}</ul>` : ''}
${t.tips ? `<ul class="tips">${t.tips.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
${t.note ? `<p class="note">${t.note}</p>` : ''}${t.id === 'uitgaan' ? `<p class="note"><a href="${R}gidsen/uitgaan-${SLUG[k]}/">Uitgaan in ${D.name} met 16 of 17: alle tips →</a></p>` : ''}</section>`;
  const others = Object.entries(DEST).filter(([o]) => o !== k).map(([o, v]) => `<a class="cta" style="background:var(--sea)" href="${R}${CITY(o)}">${v.name}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b6fb8">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${R}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Vriendenvilla">
<meta property="og:locale" content="nl_NL">
<meta property="og:title" content="Vakantie met vrienden in ${esc(D.name)} vanaf 16 jaar">
<meta property="og:description" content="${esc(T.kosten.answer)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og-${slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Vakantie met vrienden in ${esc(D.name)} vanaf 16 jaar">
<meta name="twitter:description" content="${esc(T.kosten.answer)}">
<meta name="twitter:image" content="${SITE}og-${slug}.png">
<link rel="preload" href="${R}fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(${R}fonts/inter-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(${R}fonts/inter-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(${R}fonts/inter-latin-600-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(${R}fonts/inter-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:500;font-display:swap;src:url(${R}fonts/plus-jakarta-sans-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:700;font-display:swap;src:url(${R}fonts/plus-jakarta-sans-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:800;font-display:swap;src:url(${R}fonts/plus-jakarta-sans-latin-800-normal.woff2) format('woff2')}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}
${COOKIE_CSS}</style>
</head>
<body>
<nav><div class="wrap"><a class="logo" href="${R}" aria-label="Vriendenvilla, vakantiehuizen vanaf 16 jaar">${house}<i>16+</i><span>Vriendenvilla</span></a><a class="cta" href="${R}#${k}">Bekijk huizen</a></div></nav>
<header class="hero"><div class="wrap">
<p class="crumbs"><a href="${R}">Vriendenvilla</a> › ${D.land.split(' · ')[0]} › ${D.name}</p>
<h1>Vakantie met vrienden in ${D.name}: alles wat je moet weten</h1>
<p class="lead">${D.land}. ${G.intro} ${T.kosten.answer}</p>
<dl class="quick">${G.quick.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</div></header>
<main class="wrap">
<ul class="toc">${G.topics.map(t=>`<li><a href="#${t.id}">${t.name}</a></li>`).join('')}</ul>
${G.topics.map(section).join('\n')}
<div class="book"><h2>Vakantiehuizen in ${D.name} vanaf 16 jaar</h2><p>Bij deze huizen heeft de verhuurder bevestigd dat jullie groep zonder 18-plusser mag verblijven.</p>
<ul class="hlist">${HOUSES.filter(h=>h.d===k).map(h=>`<li><a href="${R}${HPATH(h)}">${esc(h.name)}</a><span>${esc([h.type, ...houseFacts(h)].join(' · '))}</span></li>`).join('')}</ul>
<a class="cta" href="${R}#${k}">Bekijk huizen in ${D.name}</a></div>
<p class="meta">Laatst bijgewerkt: ${UPDATED}. Prijzen en clubnamen zijn een indicatie op basis van reisgidsen en jongerenreisorganisaties; check ze altijd vóór je vertrek.</p>
<section><h2>Gidsen over ${D.name}</h2><ul class="tips"><li><a href="${R}gidsen/uitgaan-${slug}/">Uitgaan in ${D.name} met 16 of 17</a></li>${k==='lloret'?`<li><a href="${R}gidsen/uitgaansstraat-lloret-de-mar/">De uitgaansstraat in Lloret de Mar</a></li>`:`<li><a href="${R}gidsen/strip-${slug}/">De Strip in ${D.name}: waar ligt hij?</a></li>`}<li><a href="${R}gidsen/wat-te-doen-${slug}/">Wat te doen in ${D.name} met vrienden</a></li><li><a href="${R}gidsen/waar-slapen-albufeira-lloret-chersonissos/">Waar slaap je het best?</a></li><li><a href="${R}gidsen/kosten-vakantie-met-vrienden/">Wat kost een week?</a></li><li><a href="${R}gidsen/vliegveld-naar-je-vakantiehuis/">Van het vliegveld naar je huis</a></li>${k==='lloret'?`<li><a href="${R}gidsen/busreis-lloret-de-mar/">Met de bus naar Lloret de Mar</a></li>`:''}<li><a href="${R}gidsen/albufeira-lloret-of-chersonissos/">Albufeira, Lloret of Chersonissos?</a></li></ul></section>
${SHARE(url, `Vakantie met vrienden in ${D.name} (16+): alle tips`, 'bestemming')}
<p><b>Andere bestemmingen</b></p><div class="others">${others}</div>
</main>
<footer><div class="wrap"><b style="color:#fff">Vriendenvilla</b> · Vakantiehuizen en reisinfo voor vriendengroepen onder de 18 · <a href="${R}">Naar de homepage</a><br><span style="font-size:13px;opacity:.75">Links naar aanbieders zijn partnerlinks.</span> · <a href="${R}privacy/">Privacy en cookies</a> · <a href="#" onclick="vvCookies();return false">Cookie-instellingen</a></div></footer>
${COOKIE_HTML(R)}
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, CITY(k)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, CITY(k), 'index.html'), html);
  pages.push({ url, D, G, T });
}

// ---------- privacy- en cookiepagina. Statistiekcookies via Google Tag Manager (alleen na toestemming).
{
  const url = SITE + 'privacy/';
  const P = (h, b) => `<section><h2>${h}</h2>${b}</section>`;
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Privacy en cookies | Vriendenvilla</title>
<meta name="description" content="Hoe Vriendenvilla omgaat met je gegevens en cookies: statistiekcookies alleen met jouw toestemming, geen advertentiecookies.">
<link rel="canonical" href="${url}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="icon" href="../favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preload" href="../fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(../fonts/inter-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(../fonts/inter-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(../fonts/inter-latin-600-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(../fonts/inter-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:500;font-display:swap;src:url(../fonts/plus-jakarta-sans-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:700;font-display:swap;src:url(../fonts/plus-jakarta-sans-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:800;font-display:swap;src:url(../fonts/plus-jakarta-sans-latin-800-normal.woff2) format('woff2')}</style>
<style>${CSS}
main section p,main section li{max-width:68ch}
main section ul{padding-left:20px}
${COOKIE_CSS}</style>
</head>
<body>
<nav><div class="wrap"><a class="logo" href="../" aria-label="Vriendenvilla, vakantiehuizen vanaf 16 jaar">${house}<i>16+</i><span>Vriendenvilla</span></a><a class="cta" href="../#alle-huizen">Bekijk huizen</a></div></nav>
<header class="hero"><div class="wrap">
<p class="crumbs"><a href="../">Vriendenvilla</a> › Privacy en cookies</p>
<h1>Privacy en cookies</h1>
<p class="lead">Kort gezegd: we gebruiken alleen statistiekcookies als jij daar toestemming voor geeft, en we plaatsen geen advertentiecookies.</p>
</div></header>
<main class="wrap">
${P('Wie zijn wij?', `<p>Vriendenvilla (vriendenvilla.nl) helpt vriendengroepen van 16 en 17 jaar een vakantiehuis te vinden. ${CONTACT ? `Vragen over privacy? Mail naar <b>${CONTACT}</b>.` : ''}</p>`)}
${P('Welke gegevens verzamelen wij?', `<p>Je hoeft geen account te maken en er zijn geen formulieren. Alleen als je daar toestemming voor geeft, meten we met Google Analytics hoe de site wordt gebruikt: welke pagina's en huizen worden bekeken en op welke knoppen wordt geklikt. Dat zijn gegevens over gebruik, niet over wie je bent.</p>`)}
${P('Cookies en opslag op je apparaat', `<ul><li><b>Statistiekcookies (alleen met toestemming):</b> via Google Tag Manager laden we Google Analytics. Dat plaatst cookies om te meten hoeveel bezoekers we hebben en wat ze op de site doen. Zonder jouw toestemming wordt dit niet geladen. Google verwerkt deze gegevens voor ons; dat kan ook buiten de EU gebeuren, onder het EU-VS-gegevensprivacykader.</li><li><b>Geen advertentiecookies:</b> we plaatsen geen cookies om je te volgen voor advertenties.</li><li><b>Zoekfilters:</b> je keuzes in het zoekvak (zoals de oudste in de groep en de groepsgrootte) bewaart je browser in zijn eigen opslag, zodat je ze bij een volgend bezoek niet opnieuw hoeft in te vullen. Die gegevens blijven op je apparaat; wij krijgen ze niet.</li><li><b>Je cookiekeuze:</b> je browser onthoudt of je statistiekcookies hebt geaccepteerd of geweigerd, zodat de melding niet steeds terugkomt.</li></ul><p>Je kunt je keuze altijd wijzigen via <a href="#" onclick="vvCookies();return false">Cookie-instellingen</a>, en alles wissen via de instellingen van je browser.</p>`)}
${P('Links naar aanbieders', `<p>Klik je op een knop als "Bekijk op Booking.com", dan ga je naar de website van die aanbieder. Daar gelden hun eigen privacy- en cookiebeleid. Die websites kunnen een cookie plaatsen waarmee ze zien dat je via Vriendenvilla kwam (een partnerlink).</p>`)}
${P('Delen via WhatsApp', `<p>De deelknop opent WhatsApp op je eigen telefoon of computer met een bericht dat je zelf verstuurt. Wij zien niet wat je deelt of met wie.</p>`)}
${P('Hosting en lettertypen', `<ul><li><b>Hosting:</b> de website staat bij Hostinger. Zoals bij elke website houdt de server korte logboeken bij (zoals je IP-adres en welke pagina is opgevraagd) voor beveiliging en het oplossen van storingen.</li><li><b>Lettertypen:</b> de lettertypen staan op onze eigen website. Er gaat daarvoor niets naar Google of een andere partij.</li></ul>`)}
${P('Google Search Console', `<p>We gebruiken Google Search Console om te zien hoe de site in Google wordt gevonden. Dit plaatst geen cookies bij jou.</p>`)}
${P('Jouw rechten', `<p>Je hebt het recht om te vragen welke gegevens we van je hebben, en om die te laten aanpassen of verwijderen${CONTACT ? `. Mail daarvoor naar ${CONTACT}` : ''}. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>`)}
<p class="meta">Laatst bijgewerkt: ${UPDATED}.</p>
</main>
<footer><div class="wrap"><b style="color:#fff">Vriendenvilla</b> · <a href="../">Naar de homepage</a></div></footer>
${COOKIE_HTML('../')}
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, 'privacy'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'privacy', 'index.html'), html);
}
// sitemap: alleen pagina's die Google mag opnemen (homepage alleen als die niet op noindex staat)

// Pagina per huis: /<land>/<stad>/huizen/<id>/
const TYPE = { Villa:'House', Huis:'House', Appartement:'Apartment', Studio:'Apartment' };
const housePages = [];
for (const h of HOUSES) {
  const D = DEST[h.d], url = SITE + HPATH(h), R = UP(HPATH(h)), land = D.land.split(' · ')[0];
  const facts = houseFacts(h);
  // Titel max. 60 tekens: probeer lang → korter → naam ingekort op een heel woord
  const fit = (n, max) => { if (n.length <= max) return n; const c = n.slice(0, max + 1); return c.slice(0, c.lastIndexOf(' ')).replace(/[\s,–-]+$/, ''); };
  const title = [`${h.name} in ${D.name} (16+) | Vriendenvilla`, `${h.name}, ${D.name} | Vriendenvilla`, `${h.name} (16+) | Vriendenvilla`]
    .find(t => t.length <= 60) || `${fit(h.name, 60 - ' (16+) | Vriendenvilla'.length)} (16+) | Vriendenvilla`;
  const desc = `${h.type} in ${D.name} waar je met vrienden vanaf 16 jaar mag verblijven, zonder 18-plusser. ${people(h) ? people(h).charAt(0).toUpperCase() + people(h).slice(1) + '.' : ''} Door de verhuurder bevestigd.`.replace(/\s+/g,' ').slice(0, 158);
  const img = h.img ? SITE + h.img.split('?')[0] : `${SITE}og-${SLUG[h.d]}.png`;
  const about = h.desc || `${h.type} in ${D.name}.`;
  const ld = { '@context':'https://schema.org', '@graph':[
    { '@type':'WebPage', '@id':url, url, name:title, description:desc, inLanguage:'nl-NL', dateModified:UPDATED_ISO, isPartOf:{ '@id':SITE+'#website' }, primaryImageOfPage:img, mainEntity:{ '@id':url+'#huis' } },
    Object.assign({ '@type':TYPE[h.type] || 'Accommodation', '@id':url+'#huis', name:h.name, description:about, image:img,
      address:{ '@type':'PostalAddress', addressLocality:D.name, addressCountry:{ Portugal:'PT', Spanje:'ES', Griekenland:'GR' }[land] || land } },
      h.rooms != null ? { numberOfRooms:h.rooms } : {},
      h.sleeps != null ? { occupancy:{ '@type':'QuantitativeValue', maxValue:Math.max(h.sleeps*(h.multi||1), h.sofa||0), unitText:'personen' } } : {},
      (h.f||[]).length ? { amenityFeature:(h.f||[]).map(x=>({ '@type':'LocationFeatureSpecification', name:x, value:true })) } : {}),
    { '@type':'BreadcrumbList', itemListElement:[ { '@type':'ListItem', position:1, name:'Vriendenvilla', item:SITE }, { '@type':'ListItem', position:2, name:D.name, item:SITE+CITY(h.d) }, { '@type':'ListItem', position:3, name:h.name, item:url } ] } ] };
  const wa = 'https://wa.me/?text=' + encodeURIComponent(`Kijk dit huis in ${D.name}! 🏖️\n${h.name}: 16+ toegestaan${h.sleeps!=null?', '+people(h):''}.\n👉 ${url}`);
  const pic = h.img ? `<img class="hpic" src="${R}${esc(h.img)}" alt="${esc(h.name)} in ${esc(D.name)}" width="1024" height="683" loading="eager">` : '';
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b6fb8">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${R}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vriendenvilla">
<meta property="og:locale" content="nl_NL">
<meta property="og:title" content="${esc(h.name)} – ${esc(D.name)}, 16+ toegestaan">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(h.name)} – ${esc(D.name)}, 16+ toegestaan">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
${FONTS(R)}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}
${COOKIE_CSS}
.hpic{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:18px;margin:22px 0 6px}
.ok{background:#e3f4ea;border:1px solid #9fd3b3;border-radius:14px;padding:12px 16px;margin:18px 0}
.facts{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:14px 0}.facts li{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-weight:600;font-size:15px}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0}.acts .wa{background:#25D366;color:#063b1d}</style>
</head>
<body>
<nav><div class="wrap"><a class="logo" href="${R}" aria-label="Vriendenvilla, vakantiehuizen vanaf 16 jaar">${house}<i>16+</i><span>Vriendenvilla</span></a><a class="cta" href="${R}#alle-huizen">Alle huizen</a></div></nav>
<header class="hero"><div class="wrap">
<p class="crumbs"><a href="${R}">Vriendenvilla</a> › ${land} › <a href="${R}${CITY(h.d)}">${D.name}</a> › ${esc(h.name)}</p>
<h1>${esc(h.name)}</h1>
<p class="lead">${esc(h.type)} in ${D.name}, ${land}. Hier mag je met vrienden vanaf 16 jaar verblijven, zonder 18-plusser.</p>
</div></header>
<main class="wrap">
${pic}
<p class="ok"><b>16+ toegestaan.</b> De verhuurder bevestigde op ${esc(h.checked || '10 december 2026')} dat een groep van 16-jarigen hier zonder 18-plusser mag verblijven. Boeken moet wel door iemand van 18 jaar of ouder; die hoeft niet mee.</p>
<section><h2>Over dit huis</h2><p>${esc(about)}</p>
<ul class="facts">${facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
<section><h2>Wat moet je regelen?</h2><ul class="tips"><li>${esc(h.extra)}</li>${h.multi?`<li>Met meer dan ${h.sleeps} personen? Boek ${h.multi} appartementen (tot ${h.sleeps*h.multi} personen) en vraag de verhuurder of ze naast elkaar liggen.</li>`:''}<li>Geldig paspoort of ID-kaart voor iedereen.</li><li>Lees de huisregels bij ${esc(h.via)} nog even na voordat je betaalt.</li></ul></section>
<div class="acts"><a class="cta" href="${esc(h.url)}" target="_blank" rel="noopener sponsored">Bekijk op ${esc(h.via)} →</a><a class="cta wa" href="${esc(wa)}" target="_blank" rel="noopener">Deel met vrienden</a></div>
<p class="meta">Meer foto's, prijzen per datum en de beschikbaarheid zie je op ${esc(h.via)}. Info samengevat uit openbare advertenties; laatst bijgewerkt: ${UPDATED}.</p>
<p><b>Meer over ${D.name}</b>: <a href="${R}${CITY(h.d)}">wat een week kost, waar Nederlanders uitgaan en hoe je overal komt</a>.</p>
<section><h2>Handig voor jullie reis</h2><ul class="tips"><li><a href="${R}gidsen/wat-te-doen-${SLUG[h.d]}/">Wat te doen in ${D.name} met vrienden</a></li><li><a href="${R}gidsen/uitgaan-${SLUG[h.d]}/">Uitgaan in ${D.name} met 16 of 17</a></li><li><a href="${R}gidsen/vliegveld-naar-je-vakantiehuis/">Van het vliegveld naar je huis</a></li><li><a href="${R}gidsen/toestemmingsformulier-ouders-vakantie/">Toestemmingsformulier van je ouders</a></li><li><a href="${R}gidsen/paklijst-jongerenvakantie/">Paklijst</a></li></ul></section>
</main>
<footer><div class="wrap"><b style="color:#fff">Vriendenvilla</b> · <a href="${R}">Naar de homepage</a><br><span style="font-size:13px;opacity:.75">Links naar aanbieders zijn partnerlinks.</span> · <a href="${R}privacy/">Privacy en cookies</a></div></footer>
${COOKIE_HTML(R)}
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, HPATH(h)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, HPATH(h), 'index.html'), html);
  housePages.push({ url, h, D });
}
// oude huispagina's opruimen (huizen die niet meer in de lijst staan)
// huispagina's van huizen die niet meer in de lijst staan opruimen
for (const k of Object.keys(DEST)) { const dir = path.join(ROOT, CITY(k), 'huizen'); if (fs.existsSync(dir)) for (const d of fs.readdirSync(dir)) if (!HOUSES.some(h => h.id === d && h.d === k)) fs.rmSync(path.join(dir, d), { recursive: true }); }
// oude adressen (voor de verhuizing van 16 december 2026) opruimen; de 301's staan in .htaccess
for (const d of ['huis', 'albufeira', 'lloret-de-mar', 'chersonissos', 'vakantiehuis-huren-16-jaar', 'zo-checken-wij']) if (fs.existsSync(path.join(ROOT, d))) fs.rmSync(path.join(ROOT, d), { recursive: true });

// Huizen als gewone tekst in index.html (voor zoekmachines en AI; JavaScript vervangt dit door de kaarten)
{
  const START = '<!--HUIZEN-->', END = '<!--/HUIZEN-->';
  const list = `${START}<ul class="hstatic">${HOUSES.map(h => `<li><a href="${HPATH(h)}">${esc(h.name)}</a> – ${esc(DEST[h.d].name)}, ${esc([h.type.toLowerCase(), ...houseFacts(h)].join(', '))}. 16+ toegestaan, door de verhuurder bevestigd.</li>`).join('')}</ul>${END}`;
  let idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (idx.includes(START)) idx = idx.slice(0, idx.indexOf(START)) + list + idx.slice(idx.indexOf(END) + END.length);
  else idx = idx.replace('<div class="grid" id="list"></div>', `<div class="grid" id="list">${list}</div>`);
  fs.writeFileSync(path.join(ROOT, 'index.html'), idx);
}

// GEO-pagina's: gids + methode (eigen cijfers uit Gmail, geteld op 16 december 2026)
const STATS = { gevraagd: 79, antwoorden: 33, ja: 13, tot: '16 december 2026' };
const PUBLISHED = '2026-12-10';
// Gidsartikelen staan in tools/artikelen.js; ze komen onder /gidsen/<slug>/ (zie opbouw in CLAUDE.md)
const { ARTIKELEN } = require('./artikelen.js');
const APATH = a => a.path || 'gidsen/' + a.slug; // artikelen met path staan onder een stad, bijv. portugal/albufeira/uitgaan
const GPATH = slug => { const a = ARTIKELEN.find(x => x.slug === slug); return slug === 'zo-checken-wij' ? 'over/zo-checken-wij' : a ? APATH(a) : 'gidsen/' + slug; };
// "Lees ook": elk artikel linkt naar minstens 3 andere gidsen (afspraak met Hugo, regel 8 in CLAUDE.md)
const ALLG = [{ slug: 'vakantiehuis-huren-16-jaar', h1: 'Vakantiehuis huren zonder 18-plusser: zo werkt het' }, ...ARTIKELEN.map(a => ({ slug: a.slug, h1: a.h1 })), { slug: 'zo-checken-wij', h1: 'Zo checken wij de huizen' }];
const leesOok = slug => { const i = ALLG.findIndex(g => g.slug === slug), n = ALLG.length; const pick = [1, 2, 3].map(k => ALLG[(i + k) % n]).filter(g => g.slug !== slug);
  return `<section class="leesook"><h2>Lees ook</h2><ul class="tips">${pick.map(g => `<li><a href="@@${GPATH(g.slug)}/">${esc(g.h1)}</a></li>`).join('')}<li><a href="@@gidsen/">Alle gidsen</a></li></ul></section>`; };
// Korte paden in teksten ("../borg-vakantiehuis/", "../albufeira/") omzetten naar de echte opbouw
const MOVE = Object.assign({ 'zo-checken-wij': 'over/zo-checken-wij', 'vakantiehuis-huren-16-jaar': 'gidsen/vakantiehuis-huren-16-jaar', 'gidsen': 'gidsen' },
  Object.fromEntries(ARTIKELEN.map(a => [a.slug, APATH(a)])), Object.fromEntries(Object.keys(DEST).map(k => [SLUG[k], CITY(k).slice(0, -1)])));
const simplePage = ({ slug, title, desc, h1, lead, body, ld, pub, parent }) => {
  const url = SITE + slug + '/', R = UP(slug + '/');
  // links in de tekst: oude korte paden omzetten naar de opbouw
  body = body.replace(/"\.\.\/([a-z0-9-]+)\//g, (m, x) => MOVE[x] ? `"@@${MOVE[x]}/` : m).replace(/"\.\.\//g, '"@@').replace(/"@@/g, '"' + R);
  const graph = [{ '@type':'WebPage', '@id':url, url, name:title, description:desc, inLanguage:'nl-NL', datePublished:pub, dateModified:UPDATED_ISO, isPartOf:{ '@id':SITE+'#website' }, publisher:{ '@id':SITE+'#org' } },
    { '@type':'BreadcrumbList', itemListElement:[ { '@type':'ListItem', position:1, name:'Vriendenvilla', item:SITE }, ...(parent ? [{ '@type':'ListItem', position:2, name:parent.name, item:SITE + parent.path }] : []), { '@type':'ListItem', position:parent ? 3 : 2, name:h1, item:url } ] }, ...(ld || [])];
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b6fb8">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${R}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Vriendenvilla">
<meta property="og:locale" content="nl_NL">
<meta property="og:title" content="${esc(h1)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(h1)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}og.png">
${FONTS(R)}
<script type="application/ld+json">${JSON.stringify({ '@context':'https://schema.org', '@graph':graph })}</script>
<style>${CSS}
${COOKIE_CSS}
.cmp td{white-space:normal!important;vertical-align:top;text-align:left!important;font:400 15px/1.5 Inter,sans-serif}.cmp td:first-child{width:46%;padding-right:12px}.cmp:has(thead) td:first-child{width:22%;font-weight:700}.cmp th{text-align:left;font:700 15px/1.4 Inter,sans-serif;padding:8px 12px 8px 0}.cmp:has(thead) td{padding-left:0;padding-right:12px}@media(max-width:600px){.cmp tr{display:block;padding:10px 0;border-bottom:1px solid var(--line)}.cmp td{display:block;width:auto!important;border:0;padding:2px 0}.cmp thead{display:none}.cmp td[data-k]::before{content:attr(data-k) ': ';font-weight:700}.cmp td[data-k]{padding-left:12px!important}.cmp tr:has(td[data-k]) td:first-child{font-weight:700}}
.dgrid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.dcard{display:flex;flex-direction:column;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;text-decoration:none;color:inherit}.dcard b{font:800 20px "Plus Jakarta Sans",sans-serif}.dcard .dl{font-size:13px;color:var(--soft)}.dcard dl{display:grid;gap:4px;margin:4px 0}.dcard dt{font-size:12px;color:var(--soft)}.dcard dd{margin:0;font-weight:700;font-size:15px}.dcard .more{margin-top:auto;font-weight:700;color:var(--sea)}
.steps{padding-left:22px}.steps li{margin:0 0 10px}
.stat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}.stat div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center}.stat b{display:block;font:800 30px "Plus Jakarta Sans",sans-serif}.stat span{font-size:14px;color:var(--soft)}</style>
</head>
<body>
<nav><div class="wrap"><a class="logo" href="${R}" aria-label="Vriendenvilla, vakantiehuizen vanaf 16 jaar">${house}<i>16+</i><span>Vriendenvilla</span></a><a class="cta" href="${R}#alle-huizen">Bekijk huizen</a></div></nav>
<header class="hero"><div class="wrap">
<p class="crumbs"><a href="${R}">Vriendenvilla</a> › ${parent ? `<a href="${R}${parent.path}">${esc(parent.name)}</a> › ` : ''}${esc(h1)}</p>
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
</div></header>
<main class="wrap">
${body}
${slug.startsWith('gidsen/') ? HOUSECARDS(slug, R) : ''}
${SHARE(url, h1, 'gids')}
<p class="meta">Gepubliceerd: ${(([y,m,d])=>`${+d} ${['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'][m-1]} ${y}`)(pub.split('-'))} · Laatst bijgewerkt: ${UPDATED}.</p>
</main>
<footer><div class="wrap"><b style="color:#fff">Vriendenvilla</b> · <a href="${R}">Naar de homepage</a> · <a href="${R}gidsen/vakantiehuis-huren-16-jaar/">Huren zonder 18-plusser</a> · <a href="${R}over/zo-checken-wij/">Zo checken wij</a> · <a href="${R}gidsen/">Alle gidsen</a><br><span style="font-size:13px;opacity:.75">Links naar aanbieders zijn partnerlinks.</span> · <a href="${R}privacy/">Privacy en cookies</a></div></footer>
${COOKIE_HTML(R)}
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, slug, 'index.html'), html);
  return url;
};
const GIDS_FAQ = [
  ['Mag je met 16 of 17 jaar zelf een vakantiehuis boeken?', 'Nee, meestal niet. Op Booking.com, Airbnb en Vrbo moet degene die boekt 18 jaar of ouder zijn. Een ouder of een andere volwassene boekt dan op eigen naam; die hoeft niet mee op vakantie, als de verhuurder heeft bevestigd dat de groep zelf mag verblijven.'],
  ['Mag een groep van 16-jarigen zonder volwassene in een vakantiehuis verblijven?', 'Dat beslist de verhuurder. Veel verhuurders willen minstens één gast van 18 of ouder, maar een deel staat groepen vanaf 16 jaar toe, soms met voorwaarden zoals een borg of een noodnummer van een ouder. Vraag het daarom altijd vooraf aan de verhuurder, schriftelijk.'],
  ['Wie moet boeken als iedereen in de groep 16 of 17 is?', 'Iemand van 18 jaar of ouder, meestal een ouder van iemand uit de groep. Die boekt op eigen naam en is het aanspreekpunt voor de verhuurder. Spreek vooraf af wie de borg betaalt en hoe jullie de kosten verdelen.'],
  ['Heb je een toestemmingsformulier van je ouders nodig?', 'Vaak wel. Sommige verhuurders vragen een getekend toestemmingsformulier van je ouders, met een kopie van hun ID. Ook bij de grens of het vliegveld kan het handig zijn. Neem het voor de zekerheid mee.'],
  ['Mag je op vakantie alcohol drinken als je 16 of 17 jaar bent?', 'Nee. In Portugal, Spanje en Griekenland mag je pas vanaf 18 jaar alcohol kopen of drinken.'],
];
const gidsUrl = simplePage({
  slug:'gidsen/vakantiehuis-huren-16-jaar', pub:PUBLISHED,
  title:'Vakantiehuis huren zonder 18-plusser | Vriendenvilla',
  desc:'Met vrienden van 16 of 17 jaar een vakantiehuis huren zonder 18-plusser? Een ouder boekt, de verhuurder moet akkoord zijn. Zo regel je het.',
  h1:'Vakantiehuis huren zonder 18-plusser: zo werkt het',
  lead:'Kort antwoord: je kunt met 16 of 17 jaar niet zelf boeken, maar een ouder (18+) kan het huis voor jullie boeken. Jullie gaan dan samen zonder volwassene, <b>als de verhuurder heeft bevestigd dat dat mag</b>.',
  body:`<section><h2>Hoe boek je een vakantiehuis als je 16 of 17 jaar bent?</h2>
<p class="answer">Een volwassene boekt, en de verhuurder geeft vooraf schriftelijk toestemming voor een groep zonder 18-plusser. Dat gaat in 6 stappen:</p>
<ol class="steps">
<li><b>Kies een huis waar 16+ mag.</b> Op <a href="../#alle-huizen">Vriendenvilla</a> staan alleen huizen waarvan de verhuurder dat heeft bevestigd.</li>
<li><b>Vraag het zelf nog een keer na.</b> Stuur via Booking.com ("Stel een vraag") een bericht met jullie leeftijd, groepsgrootte en data. Bewaar het antwoord.</li>
<li><b>Laat een ouder (18+) boeken.</b> Die boekt op eigen naam en hoeft niet mee.</li>
<li><b>Regel de papieren.</b> Een toestemmingsformulier van je ouders met een kopie van hun ID, en een geldig paspoort of ID-kaart voor iedereen.</li>
<li><b>Spreek de borg en de kosten af.</b> Veel verhuurders vragen een borg, soms per persoon en contant.</li>
<li><b>Lees de huisregels.</b> Vaak geldt: geen feesten, rust na een bepaalde tijd. Houd je daaraan, anders kun je worden weggestuurd.</li>
</ol></section>
<section><h2>Welke manier van boeken werkt met 16 of 17 jaar?</h2>
<table class="cmp"><tbody>
<tr><td><b>Zelf boeken op Booking.com, Airbnb of Vrbo</b></td><td>Nee. De boeker moet 18 of ouder zijn.</td></tr>
<tr><td><b>Een ouder boekt een huis waar de verhuurder "ja" zei</b></td><td>Ja. Jullie verblijven zelf, de ouder hoeft niet mee.</td></tr>
<tr><td><b>Een ouder boekt zonder het te vragen</b></td><td>Riskant. Staat in de huisregels "minimaal één gast 18+", dan kan de verhuurder jullie weigeren.</td></tr>
<tr><td><b>Een jongerenreis met reisleiding</b></td><td>Ja, vaak vanaf 15 of 16 jaar. Je boekt de hele reis bij de reisorganisatie.</td></tr>
</tbody></table></section>
<section><h2>Hoeveel verhuurders zeggen ja?</h2>
<p class="answer">Niet veel. Tot ${STATS.tot} stelden wij via Booking.com ${STATS.gevraagd} vragen aan verhuurders in Albufeira, Lloret de Mar en Chersonissos. Daarop kwamen ${STATS.antwoorden} antwoorden, en ${STATS.ja} keer was het een duidelijk ja voor een groep van 16-jarigen zonder volwassene.</p>
<p>Lees <a href="../zo-checken-wij/">hoe wij de huizen checken</a>.</p></section>
<section><h2>Veelgestelde vragen</h2>
${GIDS_FAQ.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}</section>
<div class="book"><h2>Huizen waar 16+ mag</h2><p>Bekijk de huizen in Albufeira, Lloret de Mar en Chersonissos waar de verhuurder groepen vanaf 16 jaar heeft bevestigd.</p><a class="cta" href="../#alle-huizen">Bekijk alle huizen</a></div>` + leesOok('vakantiehuis-huren-16-jaar'),
  ld:[{ '@type':'FAQPage', mainEntity:GIDS_FAQ.map(([q,a])=>({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } })) }]
});
const checkUrl = simplePage({
  slug:'over/zo-checken-wij', pub:'2026-12-16',
  title:'Zo checken wij de huizen | Vriendenvilla',
  desc:`Bij elk huis op Vriendenvilla heeft de verhuurder zelf bevestigd dat groepen vanaf 16 jaar mogen verblijven. Zo werkt onze check, met cijfers.`,
  h1:'Zo checken wij de huizen',
  lead:'Op Vriendenvilla staat een huis pas als de verhuurder zelf schriftelijk heeft bevestigd dat een groep van 16-jarigen er zonder volwassene mag verblijven.',
  body:`<section><h2>Hoe controleert Vriendenvilla of 16+ mag?</h2>
<ol class="steps">
<li><b>Huizen zoeken.</b> We zoeken vakantiehuizen en appartementen in Albufeira, Lloret de Mar en Chersonissos, vooral voor groepen.</li>
<li><b>De verhuurder vragen.</b> Via Booking.com sturen we elke verhuurder een bericht, bijvoorbeeld: "Can a group of 16-year-olds stay at the villa without an adult?"</li>
<li><b>Alleen bij een duidelijk ja.</b> Zegt de verhuurder duidelijk ja, dan zetten we het huis op de site, met de datum van dat antwoord.</li>
<li><b>Voorwaarden overnemen.</b> Noemt de verhuurder voorwaarden, zoals een borg, een noodnummer van een ouder of "geen feesten", dan zetten we die bij het huis onder "Wat moet je regelen?".</li>
<li><b>Info samenvatten.</b> Aantal personen, slaapkamers en kenmerken vatten we samen uit openbare advertenties. Die kunnen afwijken: check ze bij het boeken.</li>
<li><b>Elke week bijwerken.</b> Nieuwe antwoorden van verhuurders verwerken we wekelijks.</li>
</ol></section>
<section><h2>De cijfers tot nu toe</h2>
<div class="stat"><div><b>${STATS.gevraagd}</b><span>vragen gesteld</span></div><div><b>${STATS.antwoorden}</b><span>antwoorden</span></div><div><b>${STATS.ja}</b><span>duidelijk ja</span></div></div>
<p>Stand op ${STATS.tot}. Een antwoord van een verhuurder geldt voor dat moment: huisregels kunnen veranderen. Vraag het daarom vóór het boeken zelf nog een keer na.</p></section>
<section><h2>Wat Vriendenvilla niet doet</h2>
<ul class="tips"><li>We verzinnen geen reviews of ervaringen.</li><li>We zetten geen huizen op de site waarvan de verhuurder niet duidelijk ja heeft gezegd.</li><li>Je boekt niet bij ons, maar rechtstreeks bij de aanbieder.</li></ul></section>
<div class="book"><h2>Bekijk de huizen</h2><p>Alle huizen waar de verhuurder groepen vanaf 16 jaar heeft bevestigd.</p><a class="cta" href="../#alle-huizen">Bekijk alle huizen</a> <a class="cta" style="background:var(--sea)" href="../vakantiehuis-huren-16-jaar/">Zo boek je zonder 18-plusser</a></div>` + leesOok('zo-checken-wij')
});

// 301-doorverwijzingen van oude adressen (verhuizing 16 december 2026) en tijdelijke (302) doorverwijzingen
// voor mappen in de opbouw die nog geen eigen pagina hebben. Staat in .htaccess tussen de markeringen.
{
  const START = '# BEGIN doorverwijzingen (gemaakt door tools/build.js)', END = '# EINDE doorverwijzingen';
  const r = [];
  for (const k of Object.keys(DEST)) r.push(`RewriteRule ^${SLUG[k]}/?$ /${CITY(k)} [R=301,L]`);
  for (const h of HOUSES) r.push(`RewriteRule ^huis/${h.id}/?$ /${HPATH(h)} [R=301,L]`);
  r.push('RewriteRule ^huis/?$ /#alle-huizen [R=301,L,NE,QSD]');
  r.push('RewriteRule ^vakantiehuis-huren-16-jaar/?$ /gidsen/vakantiehuis-huren-16-jaar/ [R=301,L]');
  r.push('RewriteRule ^zo-checken-wij/?$ /over/zo-checken-wij/ [R=301,L]');
  // gidsen die ooit (in een concept) direct onder de hoofdmap stonden, en de oude uitgaanspagina's per stad
  for (const g of ARTIKELEN) r.push(`RewriteRule ^${g.slug}/?$ /gidsen/${g.slug}/ [R=301,L]`);
  for (const k of Object.keys(DEST)) r.push(`RewriteRule ^${CITY(k)}uitgaan/?$ /gidsen/uitgaan-${SLUG[k]}/ [R=301,L]`);
  r.push('# tijdelijk (302) tot deze pagina\'s bestaan');
  for (const k of Object.keys(DEST)) { r.push(`RewriteRule ^${LAND[k]}/?$ /${CITY(k)} [R=302,L]`); r.push(`RewriteRule ^${CITY(k)}huizen/?$ /#${k} [R=302,L,NE,QSD]`); }
  r.push('RewriteRule ^over/?$ /over/zo-checken-wij/ [R=302,L]');
  const f = path.join(ROOT, '.htaccess');
  let ht = fs.readFileSync(f, 'utf8');
  const blk = `${START}\n${r.join('\n')}\n${END}`;
  if (ht.includes(START)) ht = ht.slice(0, ht.indexOf(START)) + blk + ht.slice(ht.indexOf(END) + END.length);
  else ht = ht.replace('# 3. Eigen pagina als iets niet bestaat', blk + '\n\n# 3. Eigen pagina als iets niet bestaat');
  fs.writeFileSync(f, ht);
}

// Gidsartikelen + overzichtspagina /gidsen/ (tips per bestemming + alle artikelen)
const artUrls = ARTIKELEN.map(a => ({ url: simplePage({ slug: APATH(a), pub: a.pub || '2026-12-17', parent: a.parent, title: a.title, desc: a.desc, h1: a.h1, lead: a.lead, body: a.body + leesOok(a.slug),
  ld: a.faq ? [{ '@type':'FAQPage', mainEntity: a.faq.map(([q, x]) => ({ '@type':'Question', name: q, acceptedAnswer: { '@type':'Answer', text: x } })) }] : [] }), a }));
const GIDSEN = [{ url: gidsUrl, h1: 'Vakantiehuis huren zonder 18-plusser: zo werkt het', desc: 'Wie boekt, welke manieren werken, stappenplan en veelgestelde vragen.' },
  ...artUrls.map(({ url, a }) => ({ url, h1: a.h1, desc: a.desc })),
  { url: checkUrl, h1: 'Zo checken wij de huizen', desc: 'Onze methode en cijfers.' }];
const gidsenUrl = simplePage({ slug: 'gidsen', pub: '2026-12-17',
  title: 'Gidsen en tips: vakantie met vrienden 16+ | Vriendenvilla',
  desc: 'Tips per bestemming (Albufeira, Lloret, Kreta) en gidsen over boeken zonder 18-plusser, toestemmingsformulier, borg, uitgaan en eindexamenreis.',
  h1: 'Gidsen en tips voor je vakantie met vrienden',
  lead: 'Alles wat je moet weten als je met vrienden van 16 of 17 jaar op vakantie gaat, op één plek.',
  body: `<section><h2>Tips per bestemming</h2><p>Wat een week kost, waar Nederlanders uitgaan, waar je het best slaapt en hoe je overal komt.</p>
<div class="dgrid">${Object.entries(DEST).map(([k, D]) => `<a class="dcard" href="@@${CITY(k)}"><b>${D.name}</b><span class="dl">${esc(D.land)}</span><span>${esc(GUIDE[k].intro)}</span><dl>${GUIDE[k].quick.slice(0, 2).map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl><span class="more">Alle tips over ${D.name} &rarr;</span></a>`).join('')}</div></section>
<section><h2>Artikelen</h2><ul class="hlist">${GIDSEN.map(g => `<li><a href="${g.url.replace(SITE, '@@')}">${esc(g.h1)}</a><span>${esc(g.desc)}</span></li>`).join('')}</ul></section>`,
  ld: [{ '@type':'ItemList', itemListElement: GIDSEN.map((g, i) => ({ '@type':'ListItem', position: i + 1, url: g.url, name: g.h1 })) }] });
const homeIndexable = !/name="robots" content="noindex/.test(src);
const urls = [...(homeIndexable ? [SITE] : []), gidsenUrl, gidsUrl, ...artUrls.map(x => x.url), checkUrl, ...pages.map(p => p.url), ...housePages.map(p => p.url)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${UPDATED_ISO}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `# Zoekmachines en AI-assistenten zijn welkom
User-agent: *
Allow: /

${['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User','Google-Extended','Applebot-Extended','Bingbot'].map(b=>`User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}sitemap.xml
`);
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# Vriendenvilla

> Vriendenvilla (vriendenvilla.nl) is een Nederlandse website voor vriendengroepen van 16 en 17 jaar die op vakantie willen zonder 18-plusser. De site verzamelt vakantiehuizen en appartementen in Albufeira (Portugal), Lloret de Mar (Spanje) en Chersonissos (Kreta, Griekenland) waar zulke groepen mogen verblijven, en geeft praktische reisinfo: kosten, uitgaan, vervoer, slapen en veiligheid.

Belangrijk:
- Boeken moet verplicht door iemand van 18 jaar of ouder (meestal een ouder); die hoeft niet mee op vakantie.
- Alcohol kopen of drinken mag in Portugal, Spanje en Griekenland pas vanaf 18 jaar.
- Prijzen zijn indicaties voor het hoogseizoen (juli/augustus). Laatst bijgewerkt: ${UPDATED}.

## Gidsen
- [Vakantiehuis huren zonder 18-plusser: zo werkt het](${gidsUrl}): wie boekt, welke manieren werken, stappenplan en veelgestelde vragen.
- [Zo checken wij de huizen](${checkUrl}): methode en cijfers (${STATS.gevraagd} vragen aan verhuurders, ${STATS.antwoorden} antwoorden, ${STATS.ja} keer duidelijk ja, stand ${STATS.tot}).

${artUrls.map(({url,a}) => `- [${a.h1}](${url}): ${a.desc}`).join('\n')}
- [Alle gidsen en tips](${gidsenUrl})

## Bestemmingen
${pages.map(p => `- [Vakantie met vrienden in ${p.D.name}](${p.url}): ${p.T.kosten.answer}`).join('\n')}

## Huizen (16+ toegestaan zonder 18-plusser, door de verhuurder bevestigd)
${housePages.map(({url,h,D}) => `- [${h.name}](${url}): ${h.type} in ${D.name}; ${houseFacts(h).join(', ')}.`).join('\n')}

## Overig
- [Homepage met vakantiehuizen](${SITE}): zoeken op oudste in de groep, groepsgrootte en loopminuten naar de Strip.
`);
console.log('gebouwd:', pages.map(p => p.url).join(', '), '| huispagina\'s:', housePages.length, '| sitemap-urls:', urls.length);

// Controle (afspraak met Hugo, regel 8): elk gidsartikel linkt naar minstens 1 ander artikel en krijgt er minstens 1 binnen.
{
  const paths = ALLG.map(g => GPATH(g.slug) + '/'), inc = Object.fromEntries(paths.map(x => [x, 0])), fout = [];
  for (const p of paths) {
    const h = fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8'), main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    const outs = new Set([...main.matchAll(/href="([^"#]+)"/g)].map(m => path.relative(ROOT, path.resolve(ROOT, p, m[1])) + '/').filter(x => x !== p && paths.includes(x)));
    if (!outs.size) fout.push(`${p} linkt naar geen enkel ander artikel`);
    outs.forEach(x => inc[x]++);
  }
  for (const [p, n] of Object.entries(inc)) if (!n) fout.push(`${p} krijgt van geen enkel artikel een link`);
  if (fout.length) { console.error('LET OP, interne links:\n- ' + fout.join('\n- ')); process.exitCode = 1; }
  else console.log(`interne links ok: ${paths.length} artikelen linken allemaal naar elkaar`);
}
