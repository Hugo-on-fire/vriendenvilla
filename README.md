# Vriendenvilla

Website van [vriendenvilla.nl](https://vriendenvilla.nl): vakantiehuizen in Albufeira, Lloret de Mar en Chersonissos voor vriendengroepen van 16 en 17 jaar.

De hele site staat in `index.html`. Elke wijziging in `main` wordt via GitHub Actions automatisch naar Hostinger geüpload (zie `.github/workflows/deploy.yml`).

## Pagina's bijwerken

De bestemmingspagina's (`albufeira/`, `lloret-de-mar/`, `chersonissos/`), `sitemap.xml`, `robots.txt` en `llms.txt` worden gemaakt uit de gegevens in `index.html`:

    node tools/build.js

De deelafbeeldingen en favicons maak je met `node tools/images.js` (heeft Playwright nodig). De map `tools/` wordt niet naar de website geüpload.
