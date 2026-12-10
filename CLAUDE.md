# Handboek Vriendenvilla

Website vriendenvilla.nl: vakantiehuizen in Albufeira, Lloret de Mar en Chersonissos voor vriendengroepen van 16 en 17 jaar. Eigenaar: Hugo (16). Alle teksten op de site zijn in het Nederlands.

## Werkafspraken (altijd volgen)

1. **Eerst een concept, dan pas live.** Bij elke aanpassing aan de site: maak de wijziging lokaal, stuur Hugo een schermafbeelding (telefoon, en laptop als het uitmaakt) met kort wat er verandert, en wacht op zijn "ja". Pas daarna committen en pushen naar `main`. Uitzondering: alleen als Hugo zelf zegt "zet het gelijk live".
2. **Pushen naar `main` = live.** GitHub Actions (`.github/workflows/deploy.yml`) uploadt elke push via FTP naar Hostinger. De FTP-gegevens staan als secrets in GitHub.
3. **Na elke wijziging in `index.html`:** `node tools/build.js` draaien, zodat de bestemmingspagina's, privacypagina, sitemap, robots.txt en llms.txt bijgewerkt zijn.
4. **Mobile first.** Altijd testen op 320, 360 en 390 px breed én op laptop. Niets mag buiten beeld vallen.
5. **Geen persoonlijke gegevens** van Hugo op de site of in de repo (geen telefoonnummer, geen privé-e-mail). Commits met het noreply-adres van GitHub.

## Taken voor later (niet vergeten)

- [ ] **Cookiemelding en privacypagina aanpassen zodra de site cookies gaat plaatsen.** Nu plaatst de site géén cookies (alleen localStorage voor zoekfilters en de cookiemelding) en de teksten zeggen dat ook. Zodra er Google Analytics, een advertentie- of trackingscript, of een ander cookie bij komt:
  - vervang de informatieve melding `.ckb` door de echte toestemmingsmelding uit `tools/cookie-toestemming-later.html` (in `index.html` én `COOKIE_HTML`/`COOKIE_CSS` in `tools/build.js`), en laad het script pas ná toestemming;
  - werk de privacypagina bij (sectie "Cookies en opslag", "Welke gegevens verzamelen wij?", de intro en de omschrijving) en de datum "Laatst bijgewerkt";
  - stuur Hugo eerst een concept.
- [ ] **noindex van de homepage halen** zodra er echte huizen op staan (nu staan er voorbeeldhuizen). Daarna de homepage in `sitemap.xml` laten komen (gebeurt vanzelf via `tools/build.js`).
- [ ] **Pagina per huis** maken (met VacationRental-schema) zodra de echte huizen er zijn.
- [ ] **E-mailadres toevoegen (later, als Hugo het aanmaakt).** Er is nog geen e-mailadres, dus de privacypagina noemt nu geen contactadres. Zodra Hugo een adres heeft (bijv. info@vriendenvilla.nl via Hostinger E-mails): vul `CONTACT` in `tools/build.js` in, draai `node tools/build.js` en stuur eerst een concept. Belangrijk: volgens de AVG hoort een privacyverklaring een contactmogelijkheid te hebben, dus dit niet te lang laten liggen.

## Belangrijk om te weten

- Huizen staan in de lijst `H` in `index.html`; topkeuzes in `TOP`; reisinfo per bestemming in `GUIDE`.
- De afstand tot de Strip wordt omgerekend naar loopminuten (80 meter per minuut).
- Uitgaansinfo gaat over plekken waar **Nederlanders** uitgaan (bron: Summerbash), niet over Britse bronnen.
- Geen verzonnen ervaringen, reviews of namen van "jongeren die er zijn geweest".
- Bij boeken: een 18-plusser moet verplicht boeken, maar hoeft niet mee.
