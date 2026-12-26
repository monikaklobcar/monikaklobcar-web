# AGENTS.md — Monika Klobčar Portfolio (`monikaklobcar-web`)

This file gives **Codex**, **ChatGPT**, and any coding agent complete project context so you can safely make design, content, or feature updates without breaking the build, Pages CMS, or automated deployments.

---

## 1. Project Overview & Stack

- **Owner:** Monika Klobčar (illustrator & visual storyteller, `monikaklobcar.com`)
- **Framework:** Astro 5 (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript
- **Image Optimization:** Built-in Astro Assets (`sharp`), generating AVIF + WebP (`fallbackFormat="webp"`) automatically via `src/components/OptimizedImage.astro`. Animated `.gif` and `.svg` files pass through unmodified as `<img>`.
- **CMS:** Pages CMS (`https://app.pagescms.org`), configured in `.pages.yml` with Slovenian labels for non-technical editing.
- **Bilingual (i18n):** English (`en`, currently default) and Slovenian (`sl`), statically generated at `/`, `/en/...`, `/sl/...`.
- **Booking:** Cal.com official inline embed SDK (`https://app.cal.com/embed/embed.js`) inside `src/components/BookingModal.astro`, connected to `monikaklobcar/30min`.
- **Hosting & CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) deploys every push to `main` to:
  1. **Neoserv cPanel Beta:** `https://beta.monikaklobcar.com/` (FTPS via `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` GitHub Secrets; `BASE_PATH=/`)
  2. **GitHub Pages Preview:** `https://monikaklobcar.github.io/monikaklobcar-web/` (`BASE_PATH=/monikaklobcar-web/`)
  - **Production domain `monikaklobcar.com` is NOT touched yet.**

---

## 2. Strict Conventions (ALWAYS FOLLOW)

1. **Variable naming:** Use `vVariableName` for local variables, constants, helper functions, and Astro props in TypeScript/JavaScript/Astro code (keep external schema/API keys standard).
2. **Base-path-safe URLs:** Always build internal links and `public/` asset URLs using `vBuildUrl()` or `vBuildLangUrl()` from `src/utils/i18n.ts` so both root (`/`) and subpath (`/monikaklobcar-web/`) deployments work cleanly.
3. **Pages CMS compatibility (`.pages.yml`):**
   - Images uploaded via Pages CMS go to `src/assets/images` and write relative paths `../../assets/images/...` (matching Astro Content Collections depth `src/content/<collection>/<file>`).
   - Videos uploaded via Pages CMS go to `public/media` and write `/media/...`.
   - Any new field added to `src/content.config.ts` MUST also be added to `.pages.yml` with a clear Slovenian label so Monika can edit it in Pages CMS.
4. **Never commit secrets/passwords:** FTP credentials live strictly in GitHub Repository Secrets (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`). Never write credentials into code or Markdown files.
5. **Preserve `.well-known/**` in FTP deploy:** Keep `.well-known/**` excluded in `.github/workflows/deploy.yml` so Neoserv AutoSSL certificates renew cleanly.

---

## 3. Repository Map

- `astro.config.mjs` — Astro static config, `SITE_URL` / `BASE_PATH` env vars, `sharp` image service, Tailwind Vite plugin.
- `.pages.yml` — Pages CMS schema (Content: `settings`, `projects`, `shop`, `clients`; Media: `images`, `videos`).
- `.github/workflows/deploy.yml` — Builds & deploys to GitHub Pages + Neoserv FTPS (`beta.monikaklobcar.com`), with dedicated Astro image caches.
- `src/content.config.ts` — Zod schemas for `projects`, `shop`, `clients`, `settings`.
- `src/content/`
  - `settings/site.json` — Global settings (`vSiteTitle`, `vDefaultLang`, `vShowShop`, `vCalComLink`, `vHeroVideoUrl`, `vHeroVideoPoster`, About texts & portrait).
  - `projects/*.md` — 49 portfolio projects across 7 categories (`books`, `boardgames`, `cartoons`, `conceptual`, `character`, `arvr`, `personal`).
  - `shop/*.md` — Shop products (currently 4 sample items; toggle visibility via `vShowShop`).
  - `clients/*.json` — 10 real client logos for the infinite marquee.
- `src/styles/global.css` — Brand palette (`paper: #FAF8F5`, `paperDark: #F2EFE9`, `ink: #1E1D1B`, `inkMuted: #5C5852`, `terracotta: #D95D39`, `terracottaDark: #B84727`, `tealForest: #2E6F68`, `ochre: #E5A93B`), fonts (`Fraunces`, `Plus Jakarta Sans`), marquee & 3D tilt CSS.
- `src/utils/i18n.ts` — Full EN/SL UI dictionary, 7 categories metadata, `vBuildUrl`, `vBuildLangUrl`, `vPickLocalized`.
- `src/components/`
  - `Header.astro`, `Footer.astro` — Sticky nav with 7-category WORK dropdown, conditional SHOP (`vShowShop`), `EN | SL` toggle, BOOK A CALL pill.
  - `HeroShowreel.astro` — Plays uploaded MP4/WebM video (`vHeroVideoUrl`) with Play/Pause & Mute/Unmute; falls back to 4-scene animated Canvas Showreel if empty.
  - `ClientMarquee.astro` — Editorial statement + seamless infinite client marquee.
  - `ProjectStrip.astro` & `CategoryStripsView.astro` — Horizontal scrollable strips (`books`, `boardgames`, Home featured books).
  - `CategoryCharacterView.astro` — 3-column Character Sheet grid (`character`).
  - `CategoryArVrView.astro` — 2-column dark showcase with 3D mouse hover tilt (`arvr`).
  - `CategoryMasonryView.astro` — Editorial Masonry grid (`cartoons`, `conceptual`, `personal`).
  - `LightboxModal.astro` — Fullscreen image viewer (keyboard `Esc`, `←`, `→`) with optimized WebP zoom + inquiry trigger.
  - `BookingModal.astro` — Live Cal.com official inline embed (`vCalComLink`); interactive demo fallback when empty.
  - `OptimizedImage.astro` — `<Picture formats={['avif', 'webp']} fallbackFormat="webp">` for raster images; direct `<img>` for `.svg`/`.gif`.
- `scripts/fetch-legacy-content.mjs` — Safe 2-step legacy scraper/importer for `https://monikaklobcar.com` (`npm run fetch:legacy` → `_import_staging/`, `npm run import:legacy`).
- `_reference/pilot.html` — Original interactive HTML design reference.

---

## 4. Verification Commands

Always run before committing:
```bash
npx tsc --noEmit
ASTRO_TELEMETRY_DISABLED=1 npm run build
```
Local preview:
```bash
ASTRO_TELEMETRY_DISABLED=1 npm run dev
```

---

## 5. Switching from Beta to Production (`monikaklobcar.com`) Later

When Monika approves moving live to `monikaklobcar.com`:
1. In Neoserv cPanel, back up the old WordPress site first, then create a dedicated FTP account pointing to `public_html` (or update the FTP credentials in GitHub Secrets).
2. In `.github/workflows/deploy.yml`, change `SITE_URL: https://beta.monikaklobcar.com` to `SITE_URL: https://monikaklobcar.com`.
3. Push to `main`.
