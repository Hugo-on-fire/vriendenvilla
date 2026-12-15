# Handboek Vriendenvilla

Website vriendenvilla.nl: vakantiehuizen in Albufeira, Lloret de Mar en Chersonissos voor vriendengroepen van 16 en 17 jaar. Eigenaar: Hugo (16). Alle teksten op de site zijn in het Nederlands.

## Werkafspraken (altijd volgen)

1. **Eerst een concept, dan pas live.** Bij elke aanpassing aan de site: maak de wijziging lokaal, stuur Hugo een schermafbeelding (telefoon, en laptop als het uitmaakt) met kort wat er verandert, en wacht op zijn "ja". Pas daarna committen en pushen naar `main`. Uitzondering: alleen als Hugo zelf zegt "zet het gelijk live".
2. **Pushen naar `main` = live.** GitHub Actions (`.github/workflows/deploy.yml`) uploadt elke push via FTP naar Hostinger. De FTP-gegevens staan als secrets in GitHub.
3. **Na elke wijziging in `index.html`:** `node tools/build.js` draaien, zodat de bestemmingspagina's, privacypagina, sitemap, robots.txt en llms.txt bijgewerkt zijn.
4. **Mobile first.** Altijd testen op 320, 360 en 390 px breed én op laptop. Niets mag buiten beeld vallen.
5. **Geen persoonlijke gegevens** van Hugo op de site of in de repo (geen telefoonnummer, geen privé-e-mail). Commits met het noreply-adres van GitHub.

## Taken voor later (niet vergeten)

- [x] **Cookiemelding en privacypagina aangepast voor statistiekcookies** (december 2026). De site gebruikt nu Google Tag Manager `GTM-NT72BGT5`, dat **alleen na toestemming** laadt (code in `.ckb`-script in `index.html` en `COOKIE_HTML` in `tools/build.js`). Klikken worden naar `dataLayer` gestuurd met `vvTrack()`: `meer_info`, `bekijk_aanbieder`, `deel_whatsapp`. Komt er ooit een nieuw soort cookie of script bij (bijv. advertenties), dan opnieuw de cookiemelding en de privacypagina aanpassen en eerst een concept sturen.
- [ ] **In Google Tag Manager een Google Analytics-tag instellen** (doet Hugo zelf in tagmanager.google.com): tag "Google-tag" met zijn Metings-ID (G-…), trigger "Initialization – All Pages", en daarna **Verzenden/Publiceren**. Zonder deze stap meet GTM nog niets.
- [ ] **noindex van de homepage halen** zodra er echte huizen op staan (nu staan er voorbeeldhuizen). Daarna de homepage in `sitemap.xml` laten komen (gebeurt vanzelf via `tools/build.js`).
- [ ] **Pagina per huis** maken (met VacationRental-schema) zodra de echte huizen er zijn.
- [ ] **E-mailadres toevoegen (later, als Hugo het aanmaakt).** Er is nog geen e-mailadres, dus de privacypagina noemt nu geen contactadres. Zodra Hugo een adres heeft (bijv. info@vriendenvilla.nl via Hostinger E-mails): vul `CONTACT` in `tools/build.js` in, draai `node tools/build.js` en stuur eerst een concept. Belangrijk: volgens de AVG hoort een privacyverklaring een contactmogelijkheid te hebben, dus dit niet te lang laten liggen.

## Belangrijk om te weten

- Huizen staan in de lijst `H` in `index.html`; topkeuzes in `TOP`; reisinfo per bestemming in `GUIDE`.
- De afstand tot de Strip wordt omgerekend naar loopminuten (80 meter per minuut).
- Uitgaansinfo gaat over plekken waar **Nederlanders** uitgaan (bron: Summerbash), niet over Britse bronnen.
- Geen verzonnen ervaringen, reviews of namen van "jongeren die er zijn geweest".
- Bij boeken: een 18-plusser moet verplicht boeken, maar hoeft niet mee.
