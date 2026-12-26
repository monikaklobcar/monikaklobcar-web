# Monika Klobčar — Portfelj (Astro + Pages CMS)

Sodobna statična portfeljska spletna stran za ilustratorko **Moniko Klobčar** (`monikaklobcar.com`), zgrajena z **Astro** (`output: 'static'`), **Tailwind CSS**, **Astro Content Collections** in konfiguracijo za **Pages CMS**.

## Računi in ključni naslovi

- **GitHub račun:** `monikaklobcar` (`monika.klobcar@gmail.com`)
- **GitHub repozitorij:** https://github.com/monikaklobcar/monikaklobcar-web
- **Beta spletna stran (Neoserv):** https://beta.monikaklobcar.com/
- **Predogled (GitHub Pages):** https://monikaklobcar.github.io/monikaklobcar-web/
- **Urejevalnik za Moniko (Pages CMS):** https://app.pagescms.org (prijava z GitHub računom `monikaklobcar`)
- **Rezervacije klicev (Cal.com):** https://cal.com/monikaklobcar/30min (račun `monika.klobcar@gmail.com`)
- **Produkcijska domena (kasneje):** `monikaklobcar.com` (trenutno se je ne dotikamo)

## Ključne lastnosti

- **Dvojezičnost (EN / SL):** popolna podpora za angleški in slovenski jezik s preklopnikom `EN | SL` v glavi. Privzeti jezik je trenutno **angleščina (`en`)** in ga je mogoče kadarkoli spremeniti v `Nastavitve strani` v Pages CMS (`vDefaultLang`).
- **Vseh 7 kategorij dela s specifičnimi postavitvami:**
  - *Books* in *Boardgames*: vodoravni projektni trakovi (*Strips*) s puščicami in nalaganjem dodatnih projektov.
  - *Character Design*: 3-stolpčna mreža kartic (*Character Sheets*).
  - *AR/VR*: 2-stolpčna temna predstavitev s 3D nagibom ob premiku miške.
  - *Cartoons & Animation*, *Conceptual Illustration*, *Personal Work*: uredniška *Masonry* galerija.
- **Samodejna optimizacija slik:** vse slike v `src/assets/images/` Astro samodejno pretvori v **AVIF** in **WebP** v več odzivnih velikostih (`sharp`), animirani GIF-i pa ostanejo animirani. Uporabniku slik nikoli ni treba ročno pomanjševati.
- **Globalno stikalo za trgovino (`vShowShop`):** trenutno vklopljeno (`true`); z enim klikom v Pages CMS je mogoče trgovino skriti ali znova prikazati.
- **Book a Call (Cal.com):** trenutno v **testnem stanju**. Ko Monika ustvari račun na [cal.com](https://cal.com) in v Pages CMS pod *Nastavitve strani → Cal.com povezava* vnese svoj naslov (npr. `monika-klobcar/25min`), se gumb samodejno preklopi na pravi Cal.com koledar.

## Struktura podatkov (Astro Content Collections)

- `src/content/projects/` — projekti (`.md`) za vseh 7 kategorij (49 uvoženih projektov z obstoječe strani)
- `src/content/shop/` — izdelki trgovine (`.md`)
- `src/content/clients/` — logotipi naročnikov za vrtečo pasico (`.json`)
- `src/content/settings/site.json` — globalne nastavitve (`vDefaultLang`, `vShowShop`, `vCalComLink`, besedila za *Home* in *About*)

## Ukazi za razvoj

```bash
npm install
npm run dev       # lokalni razvojni strežnik (http://localhost:4321/)
npm run build     # gradnja statične strani v dist/
npm run preview   # predogled zgrajene strani
```

## Zajem vsebine z obstoječe strani (`monikaklobcar.com`)

```bash
npm run fetch:legacy   # varno zajame besedila in slike v začasno mapo _import_staging/
npm run import:legacy  # uvozi potrjene projekte iz _import_staging/proposal.json v src/content/projects/
```

## Navodila za Moniko (urejanje strani s kateregakoli računalnika)

1. Odpri https://app.pagescms.org in se prijavi z GitHub računom **`monikaklobcar`** (`monika.klobcar@gmail.com`).
2. Izberi repozitorij **`monikaklobcar/monikaklobcar-web`**.
3. V levem meniju lahko brez programiranja urejaš:
   - **Projekti (Portfelj)** — dodajanje novih projektov, nalaganje slik poljubne velikosti, izbira kategorije in obkljukanje *Prikaži na domači strani*.
   - **Trgovina (Izdelki)** — dodajanje/urejanje grafik in knjig.
   - **Naročniki (Vrteča pasica)** — dodajanje logotipov naročnikov.
   - **Nastavitve strani** — stikalo za prikaz/skritje trgovine (`vShowShop`), vnos **Cal.com** povezave (`vCalComLink`), izbira privzetega jezika (`EN` / `SL`) in urejanje besedila *O meni*.
4. Ob kliku na **Save** se spletna stran v približno minuti samodejno posodobi.

## Prva aktivacija objave (enkratni postopek)

1. Potisni lokalno kodo na GitHub:
   ```bash
   cd /Volumes/Data/monikaklobcar-web
   git push -u origin main
   ```
2. V repozitoriju https://github.com/monikaklobcar/monikaklobcar-web odpri **Settings → Pages** in pod **Build and deployment → Source** izberi **GitHub Actions**.
3. Ko se pod zavihkom **Actions** obarva zelena kljukica, je predogled v živo na:
   https://monikaklobcar.github.io/monikaklobcar-web/
4. **Ne pozabi na Cal.com:** ko boš pripravljena na pravo rezerviranje klicev, ustvari brezplačni račun na https://cal.com in v Pages CMS v polje *Cal.com povezava* vnesi svoj naslov (npr. `monika-klobcar/25min`).
