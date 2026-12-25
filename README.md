# Monika Klobčar — Portfelj (Astro + Pages CMS)

Sodobna statična portfeljska spletna stran za ilustratorko **Moniko Klobčar** (`monikaklobcar.com`), zgrajena z **Astro** (`output: 'static'`), **Tailwind CSS**, **Astro Content Collections** in konfiguracijo za **Pages CMS**.

## Ključne lastnosti

- **Dvojezičnost (EN / SL):** popolna podpora za angleški in slovenski jezik z gumbom za preklop v glavi. Privzeti jezik je mogoče kadarkoli spremeniti v `src/content/settings/site.json` (`vDefaultLang: "en"` ali `"sl"`) ali neposredno v Pages CMS.
- **Vseh 7 kategorij dela s specifičnimi postavitvami:**
  - *Books* in *Boardgames*: vodoravni projektni trakovi (*Strips*) s puščicami in nalaganjem dodatnih projektov.
  - *Character Design*: 3-stolpčna mreža kartic (*Character Sheets*).
  - *AR/VR*: 2-stolpčna temna predstavitev s 3D nagibom ob premiku miške.
  - *Cartoons & Animation*, *Conceptual Illustration*, *Personal Work*: uredniška *Masonry* galerija.
- **Samodejna optimizacija slik:** vse slike v `src/assets/images/` Astro samodejno pretvori v **AVIF** in **WebP** v več odzivnih velikostih (`sharp`). Uporabniku slik nikoli ni treba ročno pomanjševati.
- **Globalno stikalo za trgovino (`vShowShop`):** z enim klikom v Pages CMS je mogoče prikazati ali skriti trgovino.
- **Book a Call (Cal.com):** ko je v nastavitvah vnesena povezava `vCalComLink`, se v modalnem oknu odpre pravi Cal.com koledar; dokler je polje prazno, deluje interaktivno testno stanje.
- **Lightbox:** podpora za povečavo slik, puščice in tipkovnico (`Esc`, `←`, `→`).

## Struktura podatkov (Astro Content Collections)

Podatki so strogo ločeni od oblikovanja:
- `src/content/projects/` — projekti (`.md`) za vseh 7 kategorij
- `src/content/shop/` — izdelki trgovine (`.md`)
- `src/content/clients/` — logotipi naročnikov za vrtečo pasico (`.json`)
- `src/content/settings/site.json` — globalne nastavitve (`vDefaultLang`, `vShowShop`, `vCalComLink`, besedila za *Home* in *About*)

## Ukazi za razvoj

```bash
npm install
npm run dev       # lokalni razvojni strežnik
npm run build     # gradnja statične strani v dist/
npm run preview   # predogled zgrajene strani
```

## Zajem vsebine z obstoječe strani (`monikaklobcar.com`)

Skripta v dveh varnih korakih zajame besedila in slike z obstoječe strani:

1. **Zajem in priprava predloga (ne spreminja `src/content/projects/`):**
   ```bash
   npm run fetch:legacy
   ```
   Rezultati se shranijo v začasno mapo `_import_staging/` (pregled v `_import_staging/PROPOSAL.md` in uredljiv seznam v `_import_staging/proposal.json`).

2. **Uvoz potrjenih projektov:**
   ```bash
   npm run import:legacy
   ```

## Kako Monika ureja stran s svojega računalnika (GitHub + Pages CMS)

1. Ustvari nov repozitorij na GitHubu in potisni to mapo na vejo `main`:
   ```bash
   git add .
   git commit -m "Initial Astro portfolio backbone"
   git branch -M main
   git remote add origin <URL-TVOJEGA-REPOZITORIJA>
   git push -u origin main
   ```
2. V nastavitvah GitHub repozitorija (*Settings → Pages*) izberi **Source: GitHub Actions**. Ob vsaki spremembi bo `.github/workflows/deploy.yml` samodejno zgradil in objavil predogled strani na GitHub Pages (brez poseganja v produkcijsko domeno `monikaklobcar.com`).
3. Na [app.pagescms.org](https://app.pagescms.org) se Monika prijavi z GitHub računom in izbere ta repozitorij. Pages CMS samodejno prebere `.pages.yml` in ji prikaže preprost slovenski vmesnik za dodajanje projektov, slik, naročnikov, izdelkov in nastavitev — brez programiranja ali lokalnega Gita.
