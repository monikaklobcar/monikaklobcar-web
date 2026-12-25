export type vLocale = 'en' | 'sl';

export type vCategorySlug =
  | 'books'
  | 'boardgames'
  | 'cartoons'
  | 'conceptual'
  | 'character'
  | 'arvr'
  | 'personal';

export const vSupportedLocales: readonly vLocale[] = ['en', 'sl'] as const;

export interface vCategoryMeta {
  slug: vCategorySlug;
  layoutType: 'strips' | 'character' | 'arvr' | 'masonry';
  labelEn: string;
  labelSl: string;
  shortLabelEn: string;
  shortLabelSl: string;
  layoutTagEn: string;
  layoutTagSl: string;
  layoutBadgeEn: string;
  layoutBadgeSl: string;
  subtitleEn: string;
  subtitleSl: string;
  dividerBefore?: boolean;
}

export const vCategories: readonly vCategoryMeta[] = [
  {
    slug: 'books',
    layoutType: 'strips',
    labelEn: 'Books',
    labelSl: 'Knjige',
    shortLabelEn: 'Books',
    shortLabelSl: 'Knjige',
    layoutTagEn: 'Strips',
    layoutTagSl: 'Trakovi',
    layoutBadgeEn: 'Endless Scroll · Horizontal Strips',
    layoutBadgeSl: 'Vodoravni drsni trakovi',
    subtitleEn:
      'Picture books, editorial spreads & illustrated tales — scroll horizontally through each project or click any panel for Lightbox.',
    subtitleSl:
      'Slikanice, knjižne ilustracije in pripovedni svetovi — podrsaj vodoravno skozi posamezen projekt ali klikni sliko za povečavo.',
  },
  {
    slug: 'boardgames',
    layoutType: 'strips',
    labelEn: 'Boardgames',
    labelSl: 'Namizne igre',
    shortLabelEn: 'Boardgames',
    shortLabelSl: 'Namizne igre',
    layoutTagEn: 'Strips',
    layoutTagSl: 'Trakovi',
    layoutBadgeEn: 'Endless Scroll · Horizontal Strips',
    layoutBadgeSl: 'Vodoravni drsni trakovi',
    subtitleEn:
      'Tabletop worlds, card decks, packaging & mischievous characters — including Umazana igra.',
    subtitleSl:
      'Svetovi namiznih iger, kompleti kart, embalaža in nagajivi liki — vključno z igro Umazana igra.',
  },
  {
    slug: 'cartoons',
    layoutType: 'masonry',
    labelEn: 'Cartoons & Animation',
    labelSl: 'Risanke in animacija',
    shortLabelEn: 'Cartoons & Anim.',
    shortLabelSl: 'Risanke in anim.',
    layoutTagEn: 'Gallery',
    layoutTagSl: 'Galerija',
    layoutBadgeEn: 'Editorial Masonry Grid',
    layoutBadgeSl: 'Uredniška galerija',
    subtitleEn:
      'Frame-by-frame motion loops, explainer stills, and playful animated narratives.',
    subtitleSl:
      'Animirane zanke, kadri za razlagalne videe in igrive animirane zgodbe.',
  },
  {
    slug: 'conceptual',
    layoutType: 'masonry',
    labelEn: 'Conceptual Illustration',
    labelSl: 'Konceptualna ilustracija',
    shortLabelEn: 'Conceptual Illus.',
    shortLabelSl: 'Konceptualna ilus.',
    layoutTagEn: 'Masonry',
    layoutTagSl: 'Masonry',
    layoutBadgeEn: 'Editorial Masonry Grid',
    layoutBadgeSl: 'Uredniška galerija',
    subtitleEn:
      'Editorial metaphors, magazine covers, and visual essays for print and digital publications.',
    subtitleSl:
      'Uredniške metafore, naslovnice revij in vizualni eseji za tiskane ter digitalne medije.',
  },
  {
    slug: 'character',
    layoutType: 'character',
    labelEn: 'Character Design',
    labelSl: 'Oblikovanje likov',
    shortLabelEn: 'Character Design',
    shortLabelSl: 'Oblikovanje likov',
    layoutTagEn: 'Sheets',
    layoutTagSl: 'Kartice',
    layoutBadgeEn: '3-Column Character Sheet Grid',
    layoutBadgeSl: '3-stolpčna mreža likov',
    subtitleEn:
      'Expressive mascots, turnarounds, and memorable protagonists crafted for brands, books, and games.',
    subtitleSl:
      'Izrazite maskote, študije likov in prepoznavni junaki za blagovne znamke, knjige in igre.',
  },
  {
    slug: 'arvr',
    layoutType: 'arvr',
    labelEn: 'AR/VR',
    labelSl: 'AR/VR',
    shortLabelEn: 'AR/VR',
    shortLabelSl: 'AR/VR',
    layoutTagEn: '3D Tilt',
    layoutTagSl: '3D nagib',
    layoutBadgeEn: '2-Column 3D Tilt Showcase',
    layoutBadgeSl: '2-stolpčna 3D predstavitev',
    subtitleEn:
      'Interactive spatial worlds where traditional illustration meets augmented and virtual reality.',
    subtitleSl:
      'Interaktivni prostorski svetovi, kjer se ilustracija sreča z obogateno in navidezno resničnostjo.',
  },
  {
    slug: 'personal',
    layoutType: 'masonry',
    labelEn: 'Personal Work',
    labelSl: 'Osebni projekti',
    shortLabelEn: 'Personal Work',
    shortLabelSl: 'Osebni projekti',
    layoutTagEn: 'Archive',
    layoutTagSl: 'Arhiv',
    layoutBadgeEn: 'Editorial Masonry Grid',
    layoutBadgeSl: 'Uredniška galerija',
    subtitleEn:
      'Experimental color studies, sketchbook wanderings, and self-initiated print editions.',
    subtitleSl:
      'Barvne študije, skicirke in omejene avtorske grafične naklade.',
    dividerBefore: true,
  },
] as const;

export const vCategoryMap: Record<vCategorySlug, vCategoryMeta> = vCategories.reduce(
  (vAcc, vCat) => {
    vAcc[vCat.slug] = vCat;
    return vAcc;
  },
  {} as Record<vCategorySlug, vCategoryMeta>
);

export const vTranslations = {
  en: {
    siteTagline: 'Illustrator & Visual Storyteller',
    navWork: 'WORK',
    navWorkCategories: 'Work Categories',
    navAbout: 'ABOUT',
    navBookCall: 'BOOK A CALL',
    navShop: 'SHOP',
    backToHome: '← Back to Home',
    featuredPortfolio: 'Featured Portfolio',
    selectedBooksTitle: 'Selected Projects — Books',
    seeAllWork: 'See all work',
    clickLightbox: 'Click to open Lightbox',
    loadMoreProjects: 'Load More Projects ↓',
    endOfArchive: 'You’ve reached the end of this archive',
    aboutTitle: 'About Monika',
    aboutSubtitle: 'Illustrator, character designer, and visual storyteller based in Ljubljana, Slovenia.',
    aboutBadge: 'Studio Profile',
    aboutBookBtn: 'Book a Discovery Call',
    shopTitle: 'Print & Book Shop',
    shopSubtitle: 'Limited-edition archival giclée prints, risographs, and signed tabletop editions.',
    shopBadge: 'Studio Shop',
    shopAddBtn: 'Add to Order Inquiry',
    shopBuyBtn: 'Order Edition',
    shopUnavailable: 'Currently Sold Out',
    shopHiddenTitle: 'Studio Shop is Currently Closed',
    shopHiddenDesc: 'New limited-edition prints and signed books are coming soon. Feel free to reach out for custom inquiries.',
    shopToastPrefix: 'Added to your inquiry list:',
    lightboxMedium: 'Medium & Tools',
    lightboxPanel: 'Panel',
    lightboxInquire: 'Inquire About Similar Project',
    bookingBadge: 'Discovery Call · 25 min',
    bookingTestBadge: 'Test Mode (Cal.com not linked yet)',
    bookingTitle: 'Let’s bring your world to life',
    bookingSubtitle:
      'Pick a day and time slot, and tell me briefly about your book, game, or character project.',
    bookingCalSubtitle: 'Choose a convenient time directly in my live Cal.com calendar.',
    bookingOpenCalNewTab: 'Open Cal.com in a new tab ↗',
    bookingDayLabel: '1. Select a Day',
    bookingTimeLabel: '2. Select a Time (CET)',
    bookingNameLabel: 'Your Name',
    bookingEmailLabel: 'Email Address',
    bookingCategoryLabel: 'Project Category',
    bookingNotesLabel: 'Project Brief (Optional)',
    bookingNotesPlaceholder: 'Timeline, number of illustrations, or initial idea...',
    bookingSubmitBtn: 'Confirm Call Request',
    bookingSuccessTitle: 'Call Requested!',
    bookingSuccessNote:
      'This is a test preview. Once a Cal.com link is entered in Pages CMS settings, this modal will display the live Cal.com scheduler.',
    bookingDoneBtn: 'Back to Portfolio',
    bookingCategories: [
      "Children's Book Illustration",
      'Boardgame Art & Packaging',
      'Character Design / Mascot',
      'AR/VR Visual Experience',
      'Cartoons & Animation',
      'Conceptual / Editorial Illustration',
    ],
    showreelScenes: [
      'Showreel — Fairy-Tale Forest',
      'Showreel — Board Games & Cards',
      'Showreel — AR/VR Spatial Portals',
      'Showreel — Character Sketchbook',
    ],
    footerRights: 'All rights reserved.',
  },
  sl: {
    siteTagline: 'Ilustratorka in vizualna pripovedovalka',
    navWork: 'DELO',
    navWorkCategories: 'Kategorije dela',
    navAbout: 'O MENI',
    navBookCall: 'REZERVIRAJ KLIC',
    navShop: 'TRGOVINA',
    backToHome: '← Nazaj na začetek',
    featuredPortfolio: 'Izbrani portfelj',
    selectedBooksTitle: 'Izbrani projekti — Knjige',
    seeAllWork: 'Poglej vsa dela',
    clickLightbox: 'Klikni za povečavo',
    loadMoreProjects: 'Prikaži več projektov ↓',
    endOfArchive: 'Dosegli ste konec arhiva v tej kategoriji',
    aboutTitle: 'O Moniki',
    aboutSubtitle: 'Ilustratorka, oblikovalka likov in vizualna pripovedovalka iz Ljubljane.',
    aboutBadge: 'Profil studia',
    aboutBookBtn: 'Rezerviraj uvodni klic',
    shopTitle: 'Trgovina grafik in knjig',
    shopSubtitle: 'Omejene serije arhivskih giclée grafik, risografij in podpisanih namiznih iger.',
    shopBadge: 'Trgovina',
    shopAddBtn: 'Dodaj v povpraševanje',
    shopBuyBtn: 'Naroči izdelek',
    shopUnavailable: 'Trenutno razprodano',
    shopHiddenTitle: 'Trgovina je trenutno zaprta',
    shopHiddenDesc: 'Kmalu prihajajo nove omejene serije grafik in podpisanih izdaj. Za povpraševanja me lahko vedno kontaktiraš.',
    shopToastPrefix: 'Dodano na seznam povpraševanja:',
    lightboxMedium: 'Tehnika in orodja',
    lightboxPanel: 'Slika',
    lightboxInquire: 'Povprašaj za podoben projekt',
    bookingBadge: 'Uvodni klic · 25 min',
    bookingTestBadge: 'Testno stanje (Cal.com še ni povezan)',
    bookingTitle: 'Oživimo vaš svet skupaj',
    bookingSubtitle:
      'Izberi dan in uro ter mi na kratko zaupaj, kakšno knjigo, igro ali lik ustvarjamo.',
    bookingCalSubtitle: 'Izberi prost termin neposredno v mojem Cal.com koledarju.',
    bookingOpenCalNewTab: 'Odpri Cal.com v novem zavihku ↗',
    bookingDayLabel: '1. Izberi dan',
    bookingTimeLabel: '2. Izberi uro (CET)',
    bookingNameLabel: 'Tvoje ime',
    bookingEmailLabel: 'E-poštni naslov',
    bookingCategoryLabel: 'Kategorija projekta',
    bookingNotesLabel: 'Kratek opis projekta (neobvezno)',
    bookingNotesPlaceholder: 'Časovnica, število ilustracij ali osnovna ideja...',
    bookingSubmitBtn: 'Potrdi povpraševanje za klic',
    bookingSuccessTitle: 'Povpraševanje zabeleženo!',
    bookingSuccessNote:
      'To je testno stanje. Ko bo v nastavitvah Pages CMS vnesena prava Cal.com povezava, se bo tukaj samodejno odprl pravi Cal.com koledar.',
    bookingDoneBtn: 'Nazaj na portfelj',
    bookingCategories: [
      'Ilustracija otroške knjige',
      'Namizne igre in embalaža',
      'Oblikovanje likov / maskota',
      'AR/VR vizualna izkušnja',
      'Risanke in animacija',
      'Konceptualna / uredniška ilustracija',
    ],
    showreelScenes: [
      'Showreel — Pravljični gozd',
      'Showreel — Namizne igre in karte',
      'Showreel — AR/VR prostorski portali',
      'Showreel — Skicirka likov',
    ],
    footerRights: 'Vse pravice pridržane.',
  },
} as const;

export function vGetDict(vLang: vLocale) {
  return vTranslations[vLang];
}

export function vPickLocalized(
  vLang: vLocale,
  vEnText: string | undefined,
  vSlText?: string | undefined
): string {
  if (vLang === 'sl' && vSlText && vSlText.trim().length > 0) {
    return vSlText;
  }
  return vEnText || vSlText || '';
}

export function vBuildUrl(vPath: string): string {
  const vRawBase = import.meta.env.BASE_URL || '/';
  const vNormalizedBase = vRawBase.endsWith('/') ? vRawBase : `${vRawBase}/`;
  const vCleanPath = vPath.startsWith('/') ? vPath.slice(1) : vPath;
  return `${vNormalizedBase}${vCleanPath}`;
}

export function vBuildLangUrl(vLang: vLocale, vSubPath = ''): string {
  const vCleanSub = vSubPath.replace(/^\/+/, '');
  if (!vCleanSub) {
    return vBuildUrl(`${vLang}/`);
  }
  return vBuildUrl(`${vLang}/${vCleanSub}`);
}
