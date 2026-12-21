# Handboek Vriendenvilla

Website vriendenvilla.nl: vakantiehuizen in Albufeira, Lloret de Mar en Chersonissos voor vriendengroepen van 16 en 17 jaar. Eigenaar: Hugo (16). Alle teksten op de site zijn in het Nederlands.

## Werkafspraken (altijd volgen)

1. **Eerst een concept, dan pas live.** Bij elke aanpassing aan de site: maak de wijziging lokaal, stuur Hugo een schermafbeelding (telefoon, en laptop als het uitmaakt) met kort wat er verandert, en wacht op zijn "ja". Pas daarna committen en pushen naar `main`. Uitzondering: alleen als Hugo zelf zegt "zet het gelijk live".
2. **Pushen naar `main` = live.** GitHub Actions (`.github/workflows/deploy.yml`) uploadt elke push via FTP naar Hostinger. De FTP-gegevens staan als secrets in GitHub.
3. **Na elke wijziging in `index.html`:** `node tools/build.js` draaien, zodat de bestemmingspagina's, privacypagina, sitemap, robots.txt en llms.txt bijgewerkt zijn.
4. **Mobile first.** Altijd testen op 320, 360 en 390 px breed én op laptop. Niets mag buiten beeld vallen.
5. **Geen persoonlijke gegevens** van Hugo op de site of in de repo (geen telefoonnummer, geen privé-e-mail). Commits met het noreply-adres van GitHub.
6. **Taken zelf bijhouden.** Hugo wil dat Claude alle taken zelf opslaat en onthoudt. Elke nieuwe taak, afspraak of afgeronde stap meteen in dit handboek zetten (en committen), zodat een volgende sessie weet wat er speelt.
7. **Preview in de Claude-app bijwerken.** Na elke livegang ook het Claude-artifact "Vriendenvilla" (claude.ai/artifact/Ne1JKAuHE2xYb4bEdzq4Pu) opnieuw publiceren, anders ziet Hugo daar een oude versie.
8. **Artikelen linken naar elkaar.** Elk gidsartikel linkt naar minstens 1 ander artikel (en krijgt er minstens 1 binnen). `tools/build.js` zet onder elk artikel automatisch een blok "Lees ook" (functie `leesOok`) en controleert dit bij elke build; geeft de build "LET OP, interne links", dan eerst oplossen. Nieuwe artikelen komen in `tools/artikelen.js`.

## Opbouw van de site (afgesproken met Hugo, 16 december 2026)
Vaste structuur: **land → stad → onderwerp → item**. Elke nieuwe pagina komt op deze plek; nieuwe steden krijgen dezelfde blokken.
```
/                                        homepage: zoeken + alle huizen
/<land>/                                 land: regels (toestemming ouders, alcohol, papieren), steden
/<land>/<stad>/                          stad: overzicht + korte tips
/<land>/<stad>/huizen/                   alle huizen in die stad
/<land>/<stad>/huizen/<huis>/            één huis (pagina per huis)
/<land>/<stad>/met-reisleiding/          Summerbash-huizen in die stad (alleen een lijst, geen pagina per huis)
/gidsen/<onderwerp>/                     algemene gidsen die voor elk land gelden
/over/<pagina>/                          over de site (bijv. zo-checken-wij)
```
- Landen: `portugal`, `spanje`, `griekenland`. Steden: `albufeira`, `lloret-de-mar`, `chersonissos`.
- Adressen: kleine letters, Nederlandse woorden, streepjes, geen jaartallen, altijd eindigend op `/`. Eén pagina = één adres; een adres verandert nooit meer. Moet het toch: 301-doorverwijzing in `.htaccess`.
- Kruimelpad + BreadcrumbList-schema op elke pagina (Vriendenvilla › Land › Stad › Onderwerp › Item).
- Interne links: omhoog (stad, land), opzij (andere onderwerpen in dezelfde stad), omlaag (items), plus "Lees ook" (regel 8).
- **Verhuizing live (16 december 2026).** `tools/build.js` maakt alles op de nieuwe adressen (helpers `LAND`, `CITY`, `HPATH`, `UP`) en zet de 301's van de oude adressen in `.htaccess` (blok tussen `# BEGIN doorverwijzingen` en `# EINDE doorverwijzingen`; niet met de hand aanpassen). Mappen zonder eigen pagina (`/portugal/`, `/…/huizen/`, `/over/`; `/gidsen/` bestaat sinds 17 december) sturen tijdelijk (302) door; vervangen zodra die pagina's er zijn. `/privacy/` blijft. Hugo: nieuwe sitemap indienen in Search Console.
- **Concepten `concept/artikelen` en `concept/summerbash-3` moeten nog worden aangepast aan de nieuwe opbouw** voordat ze live gaan (artikelen onder `/gidsen/`, Summerbash-lijsten onder `/<land>/<stad>/met-reisleiding/`).

## Taken voor later (niet vergeten)

- [x] **Cookiemelding en privacypagina aangepast voor statistiekcookies** (december 2026). De site gebruikt nu Google Tag Manager `GTM-NT72BGT5`, dat **alleen na toestemming** laadt (code in `.ckb`-script in `index.html` en `COOKIE_HTML` in `tools/build.js`). Klikken worden naar `dataLayer` gestuurd met `vvTrack()`: `meer_info`, `bekijk_aanbieder`, `deel_whatsapp`. Komt er ooit een nieuw soort cookie of script bij (bijv. advertenties), dan opnieuw de cookiemelding en de privacypagina aanpassen en eerst een concept sturen.
- [x] **Booking-huizen met ster uit Gmail in een overzicht gezet** (december 2026). Google Spreadsheet "booking-huizen-16plus" in Hugo's Google Drive (tabblad "Booking 16+"), 16 huizen (20 december 2026: +4 via de zondagtaak: Royal Hill Villa (Chersonissos), Villa Las Palmas, Villa Bellegarde en Quinta Pedra Dos Bicos (Albufeira); alle 4 live, nu 16 huizen op de site). Kolommen: naam, plaats, land, aantal personen, Booking-link, wat de verhuurder zei, Stay22-link. Claude kan erin schrijven via de Google Sheets-koppeling.
- [x] **Stay22-affiliate links** voor alle 12 huizen. Hugo's Stay22-code (aid) is `villaswithpadel`. Formaat (door Hugo gekozen: "link A", komt direct op de villapagina): `https://www.stay22.com/allez/booking?aid=villaswithpadel&link=<Booking-link, URL-encoded>`. Geen datum of groep meegeven: dan stuurt Stay22 naar een zoekpagina in plaats van de villa. Getest door Hugo (incognito): de knop komt direct op de villapagina. Wie ingelogd is op Booking met een eerdere zoekopdracht (data waarop het huis vol is), komt op de zoekresultaten uit; dat komt door Booking, niet door de link.
- [x] **Wekelijkse taak** "Wekelijks: Booking-huizen met ster naar spreadsheet" (elke zondag 19:47, Amsterdam) zet nieuwe huizen met ster uit Gmail in de spreadsheet, inclusief Stay22-link, en werkt dit handboek bij. Alleen lezen in Gmail. De taak draait in de Claude-sessie waarin Gmail en Google Sheets al gekoppeld zijn (losse koppelingen aan een taak toevoegen kan niet in deze organisatie). Hugo hoeft niets te doen. Let op: de spreadsheet gebruikt een puntkomma in formules: `=HYPERLINK(G14;"Open op Booking")` (met een komma geeft het #ERROR!).
- Live 21 december 2026: **Albufeira Villa: Private Pool, Walk to Oura Beach** (ja door Hugo nagevraagd, geen mail; 6 personen, 11 met slaapbank; foto van Hugo). Let op: "Walk to Oura Beach, Bright Apt & Terrace with AC" is een ander adres en zei NEE.
- Veld `peopleTxt` in `INFO` (21 december 2026): tekst in plaats van een aantal personen, voor complexen met veel verschillende appartementen (Quinta Pedra Dos Bicos). Zonder `sleeps` blijft het huis bij elke groepsgrootte in het filter.
- **Live 21 december 2026** (was `concept/meer-verkeer`): 2 nieuwe gidsen `/gidsen/kosten-vakantie-met-vrienden/` en `/gidsen/vliegveld-naar-je-vakantiehuis/` (cijfers = de indicaties van de bestemmingspagina's), blok "Populaire gidsen" (`#populair`) op de homepage, WhatsApp-deelknop (`SHARE` in `tools/build.js`, event `deel_whatsapp` met `plek: gids/bestemming`) onder alle gidsen en bestemmingspagina's.
- **Concept `concept/verkeer-2`** (21 december 2026, wacht op "ja"): 7 nieuwe gidsen (`wat-te-doen-albufeira`, `wat-te-doen-lloret-de-mar`, `wat-te-doen-chersonissos`, `waar-slapen-albufeira-lloret-chersonissos`, `beste-periode-vakantie-met-vrienden`, `busreis-lloret-de-mar`, `veilig-op-vakantie-met-vrienden`); blok "Gidsen over <stad>" op de bestemmingspagina's; blok "Handig voor jullie reis" op elke huispagina; fout hersteld: huisnamen in het donkere huizenblok op de bestemmingspagina's waren onzichtbaar (`.hlist a` had kleur van het blok). 27 gidsen, 49 URL's in de sitemap.
- [x] **Foto's en de servercache (21 december 2026):** de server van Hostinger onthoudt bestanden, ook een 404. Vervang je een foto, geef hem dan een nieuwe bestandsnaam (bv. `-2`, `-3`). Vraag een nieuwe foto pas op nadat de deploy gelukt is, anders onthoudt de server "niet gevonden". Alle 16 huizen hebben nu een foto.
- [x] **Zondagtaak zet nieuwe huizen ook zelf live** (afspraak met Hugo, 21 december 2026; uitzondering op regel 1, geen concept nodig): nieuwe huizen met ster én een duidelijk ja én een duidelijke bestemming (Albufeira, Lloret de Mar of Chersonissos) gaan via `node tools/huis-toevoegen.js <json>` + `node tools/build.js` direct live. Naam = Booking-naam tot de eerste " - ". Tekst (`desc`, kenmerken `f`, zwembad, aantal personen) alleen uit feiten in de mail of de Booking-naam, niets verzinnen. Geen foto van Booking halen: zonder foto toont de site "Foto's bekijk je op Booking.com". Foto komt erbij als Hugo hem stuurt (in de chat, of per mail aan zichzelf met onderwerp "Foto <naam huis>"; de taak leest die bijlage alleen). Twijfel over ja of plaats: alleen in de spreadsheet en melden. Daarna deploy checken en de Claude-preview bijwerken.
- Live 21 december 2026: Villa Las Palmas (foto img/villa-las-palmas.webp, door Hugo gestuurd) en Villa Bellegarde (foto img/villa-bellegarde-4.webp, grote versie van Hugo (nieuwe naam per versie, omdat de server oude foto's onthoudt)). Royal Hill Villa (Chersonissos, foto img/royal-hill-villa.webp) en Quinta Pedra Dos Bicos (Albufeira, foto img/quinta-pedra-dos-bicos.webp) live na bevestiging plaats door Hugo.
- [ ] **Hugo vult zelf aan in de spreadsheet:** aantal personen per huis (Booking blokkeert automatisch uitlezen) en plaatsen met "(controleren)".
- [x] **Aris Studios en Villa Mimosa** zijn door Hugo zelf nagevraagd: die mogen ook op de site (alle 12 huizen kloppen).
- [x] **Echte huizen live gezet** (15 december 2026): 12 huizen met Stay22-links, voorbeeldhuizen eruit. Onbekende gegevens (prijs, loopafstand, foto's) laat de site weg (`null` in de lijst `H`).
- [ ] **Aantal personen**: live voor Erofili (2–6 per appartement) en Aris Studios (2–7). Full private villa (Albufeira): 12 in bedden, 14 met slaapbank (veld `sofa`; filter telt het maximum, maar met "Geen stapelbedden of slaapbank" aangevinkt alleen de echte bedden), van Hugo. #418: 6 personen, of 12 met 2 appartementen (veld `multi`, live 16 december). Groepsfilter live: 4, 6, 8, 10, 12, 14+ (2 weggehaald op verzoek van Hugo). Villa Chrisa: 6 in bedden, 8 met slaapbank (van Hugo, live 16 december). Bereik tonen met `sleepsTxt` en `sleepsNote` in `INFO`.
- [x] **WhatsApp-knop op elke huiskaart** (16 december 2026), in plaats van "Prijs per datum op Booking.com". Klasse `.wacard`, telt als `deel_whatsapp` met `plek: kaart`. Tekst "Deel met vrienden" (13px, logo 18px); op smalle kaarten (`@container` max. 300px) "Delen", dan zijn Delen en Meer info even breed (40px hoog). Op laptop verhouding 1.35 : 1. Hugo wil op grote schermen de volledige tekst. Komt er ooit een echte prijs (`price`), dan toont de kaart die prijs weer in plaats van de knop.
- [x] **Hoofdfoto per huis** (alle 12 klaar, 15 december 2026): Hugo stuurt per huis 1 foto (hij heeft toestemming van de verhuurders). **Afspraak (15 december 2026): foto's die Hugo stuurt meteen aan het juiste huis koppelen en direct live zetten, zonder concept.** Opslaan als `img/<huis-id>.webp` (max. 1200 px breed, kwaliteit 80) en het pad in de kolom foto-URL van `H` zetten. Bij twijfel welk huis: eerst vragen. Klaar: Villa Aliki, Villa On The Mountain By The Sea (heette eerst "Dream Villa Stalis"; Booking-URL blijft dream-villa-stalis), Villa Chrisa Seaview, Maison De Mare, Full private villa - 300sqm Hammam… (heette eerst "Villa Redonda"; Booking-URL blijft villa-redonda; foto img/villa-redonda.webp), Villa con Infinity pool, Villa Crisandra, Erofili Apartments, 4BR Newly Renovated Retreat, Aris Studios, Villa Mimosa, #418 Cozy & Bright Apartment.
- [ ] **Stay22 stuurt soms naar zoekresultaten** (getest 15 december 2026): dezelfde Stay22-link gaat bij alle huizen willekeurig naar de villapagina of naar `searchresults.html?dest_type=hotel`. Dat beslist Stay22 zelf (waarschijnlijk 'Optimized Redirect'/Roam), niet de link. Hugo vindt het voorlopig goed zo ("fixen we later"). Later: Stay22 vragen of directe link met aid=1607597&label=villaswithpadel ook commissie geeft. Zelf de Booking-link met Stay22's aid omzeilen alleen als Stay22 bevestigt dat de commissie dan blijft tellen.
- [x] **Huiskaarten tonen kenmerken** (15 december 2026): het zinnetje (`extra`) staat niet meer op de kaart, wel de kenmerken uit `INFO.f`. `extra` staat nog onder "Wat moet je regelen?" in de detailweergave.
- [x] **Korte info en kenmerken per huis** live (15 december 2026): object `INFO` in `index.html`, in eigen woorden samengevat uit openbare advertenties (Booking blokkeert automatisch uitlezen). Hugo kan tekst of screenshots van Booking sturen om aan te vullen.
- [ ] **Villa Mimosa:** op Airbnb staat dat de familie geen jongerengroepen accepteert. Hugo zegt het te hebben nagevraagd; laat hem checken dat het antwoord via Booking zwart op wit staat.
- [x] **Homepage vindbaar in Google** (15 december 2026): noindex eraf, homepage staat in `sitemap.xml`.
- [x] **Google Search Console** is door Hugo ingesteld (domein geverifieerd, sitemap ingediend).
- [x] **Aantal personen gevonden** (via openbare zoekresultaten) voor Villa Aliki (8), Maison De Mare (10), Villa con Infinity pool (12) en Villa Crisandra (15); de rest zie de regel hierboven.
- [ ] **Hugo:** oude `concept/*`-branches op GitHub verwijderen.
- [ ] **In Google Tag Manager een Google Analytics-tag instellen** (doet Hugo zelf in tagmanager.google.com): tag "Google-tag" met zijn Metings-ID (G-…), trigger "Initialization – All Pages", en daarna **Verzenden/Publiceren**. Zonder deze stap meet GTM nog niets.
- [ ] **Pagina per huis** maken (met VacationRental-schema) zodra de echte huizen er zijn.
- [ ] **E-mailadres toevoegen (later, als Hugo het aanmaakt).** Er is nog geen e-mailadres, dus de privacypagina noemt nu geen contactadres. Zodra Hugo een adres heeft (bijv. info@vriendenvilla.nl via Hostinger E-mails): vul `CONTACT` in `tools/build.js` in, draai `node tools/build.js` en stuur eerst een concept. Belangrijk: volgens de AVG hoort een privacyverklaring een contactmogelijkheid te hebben, dus dit niet te lang laten liggen.

## Openstaande concepten (16 december 2026), wachten op Hugo
- **Live 17 december 2026** (was `concept/artikelen-2`): 9 gidsartikelen onder `/gidsen/<slug>/` (`tools/artikelen.js`), overzicht `/gidsen/` met tips per bestemming + alle artikelen, menu "Tips" vervangen door "Gidsen", Tips-blok van de homepage gehaald. Korte paden in artikelteksten ("../borg-vakantiehuis/") zet `simplePage` om via `MOVE`.
- **Live 17 december 2026** (was `concept/meer-artikelen`): 7 nieuwe artikelen voor 16- en 17-jarigen op basis van Google-zoeksuggesties (zie `tools/zoekvragen.md`), allemaal onder `/gidsen/`: `uitgaan-albufeira`, `uitgaan-lloret-de-mar`, `uitgaan-chersonissos`, `albufeira-lloret-of-chersonissos` (vergelijking: wie kiest wat), `jongerenreis-of-zelf-villa-huren`, `paklijst-jongerenvakantie`, `ouders-overtuigen-vakantie-met-vrienden`. Bestemmingspagina's linken bij Uitgaan naar `/gidsen/uitgaan-<stad>/`. Het live artikel `uitgaan-met-16-of-17` is positiever gemaakt. Tabel `.cmp` met meer kolommen: `data-k` per cel voor labels op mobiel. Volgende ronde: kosten en vervoer per stad (lijst in `tools/zoekvragen.md`).
- **Afspraak artikelen:** schrijven voor de jeugd die zoekt (16 en 17 jaar). Onderwerpen kiezen uit echte zoekvragen. **Alle artikelen onder `/gidsen/`** (Hugo, 17 december; niet onder `/<land>/<stad>/`). **Positief schrijven:** negatieve dingen liever niet benoemen, geen boetes of verboden als hoofdpunt; wel feitelijk juist blijven (alcohol 18+, ID meenemen, officiële leeftijdsregel kort en neutraal). Nooit schrijven dat clubs zich niet aan de wet houden of dat je regels kunt omzeilen.
- `concept/summerbash-3`: keuze "Met reisleiding" in het zoekvak met Summerbash-huizen in dezelfde kaarten. Links via TradeTracker: `https://summerbash.nl/affiliate/?tt=40867_12_525531_vriendenvilla&r=<pagina, URL-encoded>`. Aanbod uit `tools/summerbash.py` (leest summerbash.nl, ±15 min; alleen "Unlocked 16+"/"Limited 15-17", geen 18+-regel, niet "unavailable") → `tools/summerbash.json` → `node tools/build.js`. Stand 16 december: 84 huizen. Plan: wekelijks draaien in de zondagtaak (na Hugo's akkoord). Artikelplan: `tools/artikelplan.md`.

## SEO-audit (16 december 2026), score 74/100
Live sinds 16 december 2026 (getest: http→https, www→zonder www, 404, huispagina's, geen Google Fonts):
- `.htaccess`: https afdwingen + www → vriendenvilla.nl (301) + eigen `404.html`. **Na livegang direct testen** (http, www, gewone pagina's, 404); bij problemen `.htaccess` terugdraaien.
- Lettertypen staan zelf op de site (`fonts/`, OFL-licentie), geen Google Fonts meer; privacytekst aangepast.
- Huizen als gewone tekst in `index.html` (tussen `<!--HUIZEN-->` en `<!--/HUIZEN-->`, gemaakt door `tools/build.js`), op de bestemmingspagina's en in `llms.txt`.
- Pagina per huis: `huis/<id>/` (gemaakt door `tools/build.js`) met schema House/Apartment + BreadcrumbList, in de sitemap. WhatsApp-delen linkt nu naar die pagina.
- Meta-description homepage zonder "prijzen".
Nog open (kansen): ItemList-schema homepage, width/height op kaartfoto's.

## GEO (live 16 december 2026)
- Gidspagina `vakantiehuis-huren-16-jaar/` (titel: "Vakantiehuis huren zonder 18-plusser", niet "met 16": Hugo vond dat onduidelijk) en `zo-checken-wij/` (gemaakt door `tools/build.js`, functie `simplePage`). Eigen cijfers in `STATS` in `tools/build.js` (79 vragen, 33 antwoorden, 13 ja, geteld in Gmail op 16 december 2026); bijwerken als er veel nieuwe antwoorden zijn.
- Organization-schema met beschrijving, WebPage met datePublished/dateModified, AI-bots expliciet in robots.txt, gidsen in llms.txt.
- Geen naam van Hugo op de site (hij gaf geen toestemming). Later: Instagram/TikTok + sameAs. Volgende GEO-check: maart 2027 (zie `tools/aeo-geo-strategy.md`).

## Belangrijk om te weten

- Na de verhuizing liep de upload vast op "550 /albufeira: No such file or directory" (de uploadtool wilde een map verwijderen die al weg was). Opgelost met een nieuwe statusfile (`state-name: .ftp-deploy-sync-state-v2.json` in deploy.yml). Gebeurt het weer: `state-name` ophogen (v3).
- De FTP-upload naar Hostinger mislukt soms met "Timeout (control socket)" (2 keer op 15/16 december). Dan de run opnieuw starten (`gh run rerun <id>`); dat werkte steeds. Altijd na een push controleren of de run gelukt is.

- Huizen staan in de lijst `H` in `index.html`; topkeuzes in `TOP`; reisinfo per bestemming in `GUIDE`.
- De afstand tot de Strip wordt omgerekend naar loopminuten (80 meter per minuut).
- Uitgaansinfo gaat over plekken waar **Nederlanders** uitgaan (bron: Summerbash), niet over Britse bronnen.
- Geen verzonnen ervaringen, reviews of namen van "jongeren die er zijn geweest".
- Bij boeken: een 18-plusser moet verplicht boeken, maar hoeft niet mee.
