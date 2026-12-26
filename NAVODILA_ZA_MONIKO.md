# Navodila za Moniko — Prevzem in urejanje portfelja (`monikaklobcar.com`)

Dobrodošla v svojem novem, hitrem in preprostem portfelju! Ta dokument vsebuje celoten popis vseh računov, naslovov, navodil za vsakodnevno urejanje (brez programiranja) ter navodil za nadaljnje prilagoditve s **ChatGPT** in **Codexom**.

> **Varnostna opomba:** Gesla in žetoni (tokens) iz varnostnih razlogov **niso zapisani v tej datoteki**, saj je repozitorij javen. Gesla dobiš ločeno od Jana in si jih shrani v svoj upravitelj gesel (npr. Apple Passwords / 1Password / Chrome).

---

## 1. Popis vseh storitev, naslovov in uporabniških imen

| Storitev | Namen | Naslov (URL) | Prijava / Uporabniško ime | Kje je geslo | Strošek |
|---|---|---|---|---|---|
| **Nova spletna stran (Beta)** | Živi predogled nove strani | https://beta.monikaklobcar.com/ | Javno (brez prijave) | — | Vključeno v obstoječi Neoserv |
| **GitHub Pages (Rezervni predogled)** | Samodejni predogled iz GitHuba | https://monikaklobcar.github.io/monikaklobcar-web/ | Javno (brez prijave) | — | **0 €** (brezplačno) |
| **Pages CMS (Tvoj urejevalnik)** | Dodajanje projektov, slik, videa, besedil, trgovine | https://app.pagescms.org | Prijava z GitHub računom **`monikaklobcar`** | Isti kot GitHub | **0 €** (brezplačno) |
| **GitHub** | Shramba kode, slik in samodejne objave | https://github.com/monikaklobcar/monikaklobcar-web | Uporabniško ime: **`monikaklobcar`** (`monika.klobcar@gmail.com`) | Tvoj GitHub račun + Mac Keychain / PAT token | **0 €** (brezplačno) |
| **Cal.com** | Rezervacije uvodnih klicev (*Book a Call*) | Nadzorna plošča: https://app.cal.com <br> Javna povezava: https://cal.com/monikaklobcar/30min | **Sign in with Google** (`monika.klobcar@gmail.com`) | Tvoj Google račun | **0 €** (brezplačni paket) |
| **Neoserv cPanel** | Gostovanje, domene, SSL, FTP | Tvoj Neoserv cPanel naslov | Glavni cPanel račun (`monikakl`) | Tvoji Neoserv podatki | Obstoječi paket |
| **Neoserv FTP (samodejni prenos)** | Prenos zgrajene strani na `beta.monikaklobcar.com` | Strežnik: `ftp.monikaklobcar.com` (port `21`, FTPS) | **`deploy-beta@monikaklobcar.com`** (omejen samo na mapo `beta.monikaklobcar.com`) | Varno shranjeno v GitHub Secrets (`FTP_PASSWORD`) | Vključeno |
| **Obstoječa stran (Produkcija)** | Stara WordPress stran (nedotaknjena!) | https://monikaklobcar.com | Obstoječa WP prijava | Obstoječe geslo | Obstoječi paket |

---

## 2. Kako sama urejaš vsebino (brez programiranja — Pages CMS)

Za vsakodnevno delo **ne potrebuješ kode, terminala ali Gita**. Vse dela v brskalniku s kateregakoli računalnika:

1. Odpri **https://app.pagescms.org** in se prijavi z GitHub računom **`monikaklobcar`**.
2. Izberi projekt **`monikaklobcar/monikaklobcar-web`** (veja `main`).
3. V levem meniju imaš 4 razdelke:
   - **Nastavitve strani:**
     - **Privzeti jezik strani:** preklop med `Angleščina (EN)` in `Slovenščina (SL)`.
     - **Prikaži trgovino (Shop):** eno stikalo za prikaz ali skritje trgovine v meniju in na strani.
     - **Cal.com povezava (Book a Call):** trenutno `monikaklobcar/30min` (če vneseš samo `monikaklobcar`, bodo obiskovalci videli izbiro med 15 min in 30 min; če izprazniš, se prikaže testni obrazec).
     - **Video za glavno pasico (Showreel MP4/WebM):** tukaj zamenjaš testni `showreel-demo.mp4` s svojim videom (priporočeno MP4/H.264, 16:9 ali široki format, 10–25 s, brez zvoka, do ~8 MB). Če video izbrišeš, se samodejno vrne vgrajeni animirani Showreel!
     - **Naslovna slika videa (Poster):** opcijska slika, ki se pokaže med nalaganjem videa.
     - **Uvodna izjava in O meni:** besedila v EN in SL, portretna slika in 3 poudarjene številke.
   - **Projekti (Portfelj):**
     - Tukaj je že uvoženih vseh **49 tvojih projektov** (v EN in SL) v 7 kategorijah:
       - *Books* in *Boardgames* → vodoravni drsni trakovi
       - *Character Design* → 3-stolpčne kartice
       - *AR/VR* → 2-stolpčna temna predstavitev s 3D nagibom
       - *Cartoons & Animation*, *Conceptual Illustration*, *Personal Work* → *Masonry* galerija
     - **Slik ni treba ročno pomanjševati!** Naloži izvirne JPG/PNG/WebP/GIF slike — Astro jih ob objavi samodejno pretvori v lahke **AVIF/WebP** različice za telefon in računalnik (animirani GIF-i pa ostanejo animirani).
     - Kljukica **Prikaži na domači strani** določa, katere knjige se prikažejo v izboru na začetni strani; **Vrstni red** (manjša številka = višje) določa razvrstitev.
   - **Trgovina (Izdelki):** trenutno vsebuje 4 vzorčne izdelke — zamenjaj jih s svojimi (ali začasno izklopi stikalo *Prikaži trgovino*).
   - **Naročniki (Vrteča pasica):** trenutno prikazuje 10 tvojih pravih naročnikov — lahko dodaš nove ali naložiš njihove PNG/SVG logotipe.
4. Po vsaki spremembi klikni **Save** (zgoraj desno).
   - GitHub Actions samodejno zgradi novo različico in jo v **~1–2 minutah** objavi na **https://beta.monikaklobcar.com/**!

---

## 3. Upravljanje rezervacij klicev (Cal.com)

- **Nadzorna plošča:** https://app.cal.com
- **Povezan koledar:** Google Calendar (`monika.klobcar@gmail.com`).
  - Na https://app.cal.com/apps/installed/calendar lahko kadarkoli vklopiš/izklopiš dodatne pod-koledarje (`Family`, `Šolske počitnice`, `Work Drive`, `Pujskohišica`), da sistem v tistih terminih ne ponuja prostih ur.
- **Ročno potrjevanje:** pri `30 min meeting` je vklopljeno **Requires confirmation** — ko nekdo zaprosi za termin, prejmeš e-mail z gumboma **Confirm (Potrdi)** / **Decline (Zavrni)**, med čakanjem pa je termin že blokiran pred dvojno rezervacijo.
- **Ure razpoložljivosti:** nastavljaš na https://app.cal.com/availability (trenutno pon–pet, 9:00–17:00, časovni pas Ljubljana).
- **Več dolžin sestanka (npr. 15 min in 30 min):** pri `30 min meeting` lahko vklopiš *Allow multiple durations*, izbereš obe dolžini (`15` in `30`) in klikneš *Save*.

---

## 4. Kako nadaljuješ popravke s ChatGPT in Codexom

V korenu repozitorija je že pripravljena datoteka **`AGENTS.md`**, ki jo **Codex samodejno prebere** takoj, ko odpreš repozitorij `monikaklobcar/monikaklobcar-web`.

### Delo v Codexu (najhitreje za spremembe dizajna in kode)
1. Odpri Codex (https://chatgpt.com/codex) in poveži svoj GitHub račun **`monikaklobcar`**.
2. Izberi repozitorij **`monikaklobcar/monikaklobcar-web`** (veja `main`).
3. Napiši, kaj želiš spremeniti (npr. *»Na domači strani zmanjšaj višino Hero pasice na telefonu na 220px«* ali *»Dodaj ikoni za Instagram in LinkedIn v nogo strani«*).
4. Codex naredi spremembo in preveri gradnjo (`npm run build`). Ko spremembo združiš (*Merge*) v `main`, se stran v ~1 minuti samodejno posodobi na **https://beta.monikaklobcar.com/**!

### Delo v navadnem ChatGPT (za besedila, ideje ali pomoč)
Če odpiraš nov pogovor v ChatGPT, na začetku prilepi ta kratek uvod:

> Delava na moji novi portfeljski spletni strani (Astro 5 static + Tailwind CSS v4 + Astro Content Collections + Pages CMS). Repozitorij je `monikaklobcar/monikaklobcar-web` (navodila za arhitekturo so v `AGENTS.md`). Stran je dvojezična (EN/SL), testno objavljena na `https://beta.monikaklobcar.com/`, vsebino urejam prek Pages CMS (`.pages.yml`), rezervacije tečejo prek Cal.com (`monikaklobcar/30min`). Pri kodi uporabljamo konvencijo poimenovanja spremenljivk `vVariableName`. Pomagaj mi pri naslednjem koraku: ...

---

## 5. Kaj je že narejeno in kaj še ostane (z oceno trajanja)

### Že zaključeno ✅
- Astro 5 statična hrbtenica + Tailwind CSS + popolna dvojezičnost (`EN` / `SL`).
- Vseh 7 kategorij dela s specifičnimi postavitvami (*Strips*, *Character Sheets*, *AR/VR 3D Tilt*, *Masonry*) + *Lightbox* + vrteča pasica 10 pravih naročnikov.
- Uvoženih vseh **49 pravih projektov** z obstoječe strani (z očiščenimi naročniki in angleškimi prevodi) ter Monikin pravi portret na strani *About*.
- Samodejna optimizacija slik v AVIF/WebP + ohranjanje animiranih GIF-ov.
- Podpora za **Hero video** (MP4/WebM + Poster) z nalaganjem v Pages CMS in vključenim testnim videom.
- Delujoč slovenski **Pages CMS** (`app.pagescms.org`) brez napak.
- Povezan **Cal.com** (`monikaklobcar/30min`) z Google Koledarjem in ročnim potrjevanjem (*Requires confirmation*).
- Samodejna objava ob vsaki spremembi na **https://beta.monikaklobcar.com/** (in GitHub Pages).

### Preostala opravila pred preklopom na pravo domeno `monikaklobcar.com`

| Opravilo | Kje ga opraviš | Okvirno trajanje |
|---|---|---|
| 1. Pregled vseh 49 projektov (vrstni red, kategorije, kateri 4 so na prvi strani, dodaten izbor slik iz arhiva) | Pages CMS → *Projekti* | 30–60 min |
| 2. Zamenjava testnega Hero videa s tvojim kratkim Showreel videom (MP4, do ~8 MB) | Pages CMS → *Nastavitve strani* | 15 min (+ priprava videa) |
| 3. Odločitev glede **Trgovine** (dodati prave izdelke ali izklopiti stikalo `vShowShop`) in **privzetega jezika** (`EN` ali `SL`) | Pages CMS → *Trgovina* & *Nastavitve* | 15–30 min |
| 4. Pregled biografije na *About* ter nastavitev želenih pod-koledarjev (`Family`, počitnice) in ur na Cal.com | Pages CMS + Cal.com | 15 min |
| 5. Po želji: dodajanje povezav na družbena omrežja (LinkedIn, Instagram, Facebook) in SEO/favicon ikone | Codex / ChatGPT | 15–20 min |
| 6. **Končni preklop na `monikaklobcar.com`:** varnostna kopija stare WordPress strani v Neoserv cPanelu + preusmeritev FTP računa na `public_html` + sprememba `SITE_URL` v `.github/workflows/deploy.yml` | Neoserv cPanel + GitHub Secrets + Codex | 20–30 min |
