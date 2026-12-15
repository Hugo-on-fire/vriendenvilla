// Bouwt de bestemmingspagina's, sitemap.xml en llms.txt uit de gegevens in index.html.
// Gebruik: node tools/build.js   (vanuit de hoofdmap van de repository)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://vriendenvilla.nl/';
// Contactadres voor de privacypagina. Leeg = nog geen e-mailadres (zie CLAUDE.md, taak 'Contactadres').
const CONTACT = '';
const UPDATED = '15 december 2026', UPDATED_ISO = '2026-12-15';
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const grab = name => { const i = src.indexOf(`const ${name} = {`); const j = src.indexOf('\n};', i); return src.slice(i, j + 3); };
const { DEST, GUIDE } = new Function(grab('DEST') + grab('GUIDE') + 'return {DEST,GUIDE};')();
const SLUG = { albufeira: 'albufeira', lloret: 'lloret-de-mar', chersonissos: 'chersonissos' };
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const CSS = `:root{color-scheme:light dark;--bg:light-dark(#fffaf2,#0b1620);--ink:light-dark(#0f1d2b,#eaf1f8);--soft:light-dark(#566575,#a3b3c4);--card:light-dark(#ffffff,#132434);--line:light-dark(#e6dccb,#22364a);--sea:#0b6fb8;--deep:#073b5c;--coral:#ff5d3a;--sun:#ffc94a;--tint:light-dark(#f4f7fa,#1a2d40)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;line-height:1.12;margin:0;text-wrap:balance}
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
@media(max-width:400px){.logo svg{display:none}.logo span,.logo i{font-size:18px}.cta{padding:0 12px;font-size:14px}}`;
const COOKIE_CSS = `.ckb{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:620px;margin:0 auto;background:#0b1620;color:#eaf1f8;border-radius:16px;padding:16px;box-shadow:0 18px 40px -16px #000a;font:14px/1.5 Inter,system-ui,sans-serif}
.ckb[hidden]{display:none}
.ckb p{margin:0 0 12px}
.ckb a{color:#ffc94a}
.ckopts{display:grid;gap:6px;margin:0 0 12px}
.ckopts[hidden]{display:none}
.ckopts label{display:flex;align-items:center;gap:10px;min-height:40px}
.ckopts input{width:20px;height:20px;accent-color:#ffc94a;flex:none}
.ckbtns{display:flex;flex-wrap:wrap;gap:8px}
.ckbtns button{flex:1 1 auto;min-height:44px;padding:0 14px;border-radius:12px;font:700 15px "Plus Jakarta Sans",sans-serif;cursor:pointer}
.ck1{border:0;background:#ffc94a;color:#1d1400}
.ck2{border:1px solid #ffffff55;background:transparent;color:#fff}
@media(max-width:600px){.ckb{bottom:8px;left:8px;right:8px}}`;
const COOKIE_HTML = P => `<div class="ckb" id="ckb" hidden role="dialog" aria-label="Cookies" aria-describedby="cktxt">
<p id="cktxt"><b>Cookies op Vriendenvilla</b><br>We gebruiken noodzakelijke opslag om de site te laten werken. Met jouw toestemming gebruiken we ook <b>statistiekcookies</b> (Google Analytics), zodat we zien welke pagina's en huizen populair zijn. <a href="${P}privacy/">Meer info</a></p>
<div class="ckopts" id="ckopts" hidden><label><input type="checkbox" checked disabled> Noodzakelijk (altijd aan)</label><label><input type="checkbox" id="ckstat"> Statistieken (Google Analytics)</label></div>
<div class="ckbtns"><button type="button" class="ck2" id="ckset">Instellingen</button><button type="button" class="ck2" id="ckno">Alleen noodzakelijk</button><button type="button" class="ck1" id="ckyes">Accepteren</button></div>
</div>
<script>
{
// Statistieken via Google Tag Manager. Laadt ALLEEN na toestemming.
const GTM_ID = 'GTM-NT72BGT5';
const KEY = 'vv-consent', box = document.getElementById('ckb'), opts = document.getElementById('ckopts'), stat = document.getElementById('ckstat'), yes = document.getElementById('ckyes');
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
yes.onclick = () => save(opts.hidden ? true : stat.checked);
document.getElementById('ckno').onclick = () => save(false);
document.getElementById('ckset').onclick = () => { opts.hidden = !opts.hidden; yes.textContent = opts.hidden ? 'Accepteren' : 'Keuze opslaan'; };
window.vvCookies = () => { stat.checked = !!(get() || {}).stat; opts.hidden = false; yes.textContent = 'Keuze opslaan'; box.hidden = false; };
// Klikken meten (wordt alleen naar Google gestuurd als Tag Manager geladen is)
window.vvTrack = (event, data) => { dataLayer.push(Object.assign({ event }, data || {})); };
}
</script>`;
const house = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>';
const QUESTION = { kosten:'Wat kost een week {d}?', uitgaan:'Waar gaan Nederlanders uit in {d}?', vervoer:'Hoe kom je overal in {d}?', afspreken:'Waar spreek je af in {d}?', slapen:'Waar slaap je het best in {d}?', overdag:'Wat kun je overdag doen in {d}?', tips:'Tips van insiders voor {d}' };

const pages = [];
for (const [k, D] of Object.entries(DEST)) {
  const G = GUIDE[k], slug = SLUG[k], url = SITE + slug + '/';
  const T = Object.fromEntries(G.topics.map(t => [t.id, t]));
  const title = `Vakantie met vrienden in ${D.name} (16+) | Vriendenvilla`;
  const desc = `${T.kosten.answer} Waar Nederlanders uitgaan, waar je slaapt, vervoer en tips voor je vakantie met vrienden in ${D.name}.`.slice(0, 158);
  const q = id => QUESTION[id].replace('{d}', D.name);
  const faq = G.topics.filter(t => t.answer).map(t => ({ '@type':'Question', name:q(t.id), acceptedAnswer:{ '@type':'Answer', text:t.answer } }));
  const ld = { '@context':'https://schema.org', '@graph':[
    { '@type':'WebPage', '@id':url, url, name:title, description:desc, inLanguage:'nl-NL', dateModified:UPDATED_ISO, isPartOf:{ '@id':SITE+'#website' }, about:{ '@type':'TouristDestination', name:D.name, containedInPlace:{ '@type':'Country', name:D.land.split(' · ')[0] } } },
    { '@type':'BreadcrumbList', itemListElement:[ { '@type':'ListItem', position:1, name:'Vriendenvilla', item:SITE }, { '@type':'ListItem', position:2, name:D.name, item:url } ] },
    { '@type':'FAQPage', mainEntity:faq } ] };
  const section = t => `<section id="${t.id}"><h2>${esc(q(t.id))}</h2>
${t.answer ? `<p class="answer">${t.answer}</p>` : ''}
${t.rows ? `<table><tbody>${t.rows.map((r,i)=>`<tr${i===t.rows.length-1?' class="tot"':''}><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>` : ''}
${t.list ? `<ul class="list">${t.list.map(([b,x])=>`<li><b>${b}</b><span>${x}</span></li>`).join('')}</ul>` : ''}
${t.tips ? `<ul class="tips">${t.tips.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
${t.note ? `<p class="note">${t.note}</p>` : ''}</section>`;
  const others = Object.entries(DEST).filter(([o]) => o !== k).map(([o, v]) => `<a class="cta" style="background:var(--sea)" href="../${SLUG[o]}/">${v.name}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b6fb8">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="icon" href="../favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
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
<meta name="twitter:image" content="${SITE}og-${slug}.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}
${COOKIE_CSS}</style>
</head>
<body>
<nav><div class="wrap"><a class="logo" href="../" aria-label="Vriendenvilla, vakantiehuizen vanaf 16 jaar">${house}<i>16+</i><span>Vriendenvilla</span></a><a class="cta" href="../#${k}">Bekijk huizen</a></div></nav>
<header class="hero"><div class="wrap">
<p class="crumbs"><a href="../">Vriendenvilla</a> › ${D.name}</p>
<h1>Vakantie met vrienden in ${D.name}: alles wat je moet weten</h1>
<p class="lead">${D.land}. ${G.intro} ${T.kosten.answer}</p>
<dl class="quick">${G.quick.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</div></header>
<main class="wrap">
<ul class="toc">${G.topics.map(t=>`<li><a href="#${t.id}">${t.name}</a></li>`).join('')}</ul>
${G.topics.map(section).join('\n')}
<div class="book"><h2>Vakantiehuizen in ${D.name} vanaf 16 jaar</h2><p>Huizen en appartementen waar jullie groep zonder 18-plusser mag verblijven, met loopminuten naar de Strip.</p><a class="cta" href="../#${k}">Bekijk huizen in ${D.name}</a></div>
<p class="meta">Laatst bijgewerkt: ${UPDATED}. Prijzen en clubnamen zijn een indicatie op basis van reisgidsen en jongerenreisorganisaties; check ze altijd vóór je vertrek.</p>
<p><b>Andere bestemmingen</b></p><div class="others">${others}</div>
</main>
<footer><div class="wrap"><b style="color:#fff">Vriendenvilla</b> · Vakantiehuizen en reisinfo voor vriendengroepen onder de 18 · <a href="../">Naar de homepage</a><br><span style="font-size:13px;opacity:.75">Links naar aanbieders zijn partnerlinks.</span> · <a href="../privacy/">Privacy en cookies</a> · <a href="#" onclick="vvCookies();return false">Cookie-instellingen</a></div></footer>
${COOKIE_HTML('../')}
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, slug, 'index.html'), html);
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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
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
${P('Hosting en lettertypen', `<ul><li><b>Hosting:</b> de website staat bij Hostinger. Zoals bij elke website houdt de server korte logboeken bij (zoals je IP-adres en welke pagina is opgevraagd) voor beveiliging en het oplossen van storingen.</li><li><b>Lettertypen:</b> de lettertypen worden geladen via Google Fonts. Je browser maakt daarvoor verbinding met Google, waarbij je IP-adres naar Google gaat.</li></ul>`)}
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
// sitemap: alleen pagina's die Google mag opnemen (de homepage staat nog op noindex zolang er voorbeeldhuizen op staan)
const homeIndexable = !/name="robots" content="noindex/.test(src);
const urls = [...(homeIndexable ? [SITE] : []), ...pages.map(p => p.url)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${UPDATED_ISO}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
`);
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# Vriendenvilla

> Vriendenvilla (vriendenvilla.nl) is een Nederlandse website voor vriendengroepen van 16 en 17 jaar die op vakantie willen zonder 18-plusser. De site verzamelt vakantiehuizen en appartementen in Albufeira (Portugal), Lloret de Mar (Spanje) en Chersonissos (Kreta, Griekenland) waar zulke groepen mogen verblijven, en geeft praktische reisinfo: kosten, uitgaan, vervoer, slapen en veiligheid.

Belangrijk:
- Boeken moet verplicht door iemand van 18 jaar of ouder (meestal een ouder); die hoeft niet mee op vakantie.
- Alcohol kopen of drinken mag in Portugal, Spanje en Griekenland pas vanaf 18 jaar.
- Prijzen zijn indicaties voor het hoogseizoen (juli/augustus). Laatst bijgewerkt: ${UPDATED}.

## Bestemmingen
${pages.map(p => `- [Vakantie met vrienden in ${p.D.name}](${p.url}): ${p.T.kosten.answer}`).join('\n')}

## Overig
- [Homepage met vakantiehuizen](${SITE}): zoeken op oudste in de groep, groepsgrootte en loopminuten naar de Strip.
`);
console.log('gebouwd:', pages.map(p => p.url).join(', '), '| sitemap-urls:', urls.length);
