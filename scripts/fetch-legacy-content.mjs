#!/usr/bin/env node
/**
 * Pomožna skripta za varen zajem obstoječih besedil in slik z https://monikaklobcar.com
 *
 * 1. Privzeti zagon (predogled in predlog — NE spreminja src/content/projects/):
 *      npm run fetch:legacy
 *    Zajame vse /portfolio/* projekte (ter /o-meni/ in /moje-stranke/) v začasno mapo
 *    _import_staging/ ter pripravi _import_staging/PROPOSAL.md in _import_staging/proposal.json.
 *
 * 2. Uvoz po pregledu predloga (zapiše v src/content/projects/ in src/assets/images/imported/):
 *      npm run import:legacy
 *    (Dodaj --overwrite, če želiš prepisati že uvožene projekte z enakim imenom.)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const vCurrentFile = fileURLToPath(import.meta.url);
const vProjectRoot = path.resolve(path.dirname(vCurrentFile), '..');
const vStagingDir = path.join(vProjectRoot, '_import_staging');
const vStagingImagesDir = path.join(vStagingDir, 'images');
const vProposalJsonPath = path.join(vStagingDir, 'proposal.json');
const vProposalMdPath = path.join(vStagingDir, 'PROPOSAL.md');

const vTargetProjectsDir = path.join(vProjectRoot, 'src/content/projects');
const vTargetAssetsDir = path.join(vProjectRoot, 'src/assets/images/imported');

const vBaseUrl = 'https://monikaklobcar.com/';
const vBaseHost = new URL(vBaseUrl).hostname.replace(/^www\./, '');
const vMaxProjects = 80;
const vDelayMs = 250;
const vFetchTimeoutMs = 18000;

const vCliArgs = new Set(process.argv.slice(2));
const vIsApplyMode = vCliArgs.has('--apply');
const vIsOverwrite = vCliArgs.has('--overwrite');
const vKeepAllPanels = vCliArgs.has('--all-panels');
const vMaxImportedPanels = vKeepAllPanels ? 999 : 10;

function vSleep(vMs) {
  return new Promise((vResolve) => setTimeout(vResolve, vMs));
}

function vSlugify(vInput) {
  return (
    String(vInput || 'project')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'project'
  );
}

function vDecodeHtmlEntities(vText) {
  return vText
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#8217;|&#8216;/g, "'")
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/&#(\d+);/g, (_vMatch, vCode) => String.fromCharCode(Number(vCode)));
}

function vStripTags(vHtml) {
  return vDecodeHtmlEntities(
    vHtml
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s+/g, '\n')
      .trim()
  );
}

function vMapCategory(vWpCategories, vTitle, vSkills, vBodyText) {
  const vCats = new Set(vWpCategories);
  const vTitleLower = vTitle.toLowerCase();
  const vTextLower = `${vTitle} ${vSkills} ${vBodyText}`.toLowerCase();

  // 1. Strong explicit category matches from WordPress + title
  if (vCats.has('vr-360') || /\b(vr|360°?|navidezna resničnost|obogatena resničnost)\b|ar-razglednica|\(ar\)/i.test(vTitleLower)) {
    return 'arvr';
  }
  if (vCats.has('druzabne-in-mobilne-igre') || /družabn|namizn|umazana igra|mobilna igra|boardgame/i.test(vTitleLower)) {
    return 'boardgames';
  }
  if (/slikanic|kartonk|uspavank|knjig|priročnik|brosur/i.test(vTitleLower)) {
    return 'books';
  }
  if (vCats.has('tv-koncepti-video-in-2d-animacija') || /animacij|risank|storyboard|tv\b|video/i.test(vTitleLower)) {
    return 'cartoons';
  }
  if (vCats.has('karakterji') && (/karakter|avatar|maskot|lik|vita/i.test(vTitleLower) || vCats.size === 1)) {
    return 'character';
  }
  if (/srečno|polet|razglednic|osebn|koledar/i.test(vTitleLower)) {
    return 'personal';
  }
  if (/slikanic|knjig|kartonk/i.test(vTextLower)) {
    return 'books';
  }
  if (vCats.has('karakterji')) {
    return 'character';
  }
  return 'conceptual';
}

async function vSafeFetch(vUrl) {
  const vController = new AbortController();
  const vTimer = setTimeout(() => vController.abort(), vFetchTimeoutMs);
  try {
    return await fetch(vUrl, {
      signal: vController.signal,
      headers: {
        'User-Agent': 'MonikaKlobcarPortfolioMigrator/1.1 (+https://monikaklobcar.com)',
        Accept: 'text/html,application/xhtml+xml,image/*;q=0.9,*/*;q=0.8',
      },
    });
  } finally {
    clearTimeout(vTimer);
  }
}

function vExtractPortfolioLinks(vHtml, vPageUrl) {
  const vLinks = new Set();
  const vHrefRegex = /<a[^>]+href=["']([^"']+)["']/gi;
  let vMatch;

  while ((vMatch = vHrefRegex.exec(vHtml)) !== null) {
    const vRawHref = vMatch[1].trim();
    if (!vRawHref || /^(mailto:|tel:|javascript:|#)/i.test(vRawHref)) continue;
    try {
      const vResolved = new URL(vRawHref, vPageUrl);
      const vResolvedHost = vResolved.hostname.replace(/^www\./, '');
      if (vResolvedHost !== vBaseHost) continue;
      if (!vResolved.pathname.startsWith('/portfolio/')) continue;
      if (vResolved.pathname === '/portfolio/' || vResolved.pathname === '/portfolio') continue;
      vResolved.hash = '';
      vResolved.search = '';
      vLinks.add(vResolved.toString());
    } catch {
      // Skip invalid URLs
    }
  }
  return [...vLinks];
}

function vExtractImagesFromFragment(vHtmlFragment, vPageUrl) {
  const vSeenUrls = new Set();
  const vResults = [];
  const vImgRegex = /<img\b[^>]*>/gi;
  let vMatch;

  while ((vMatch = vImgRegex.exec(vHtmlFragment)) !== null) {
    const vTag = vMatch[0];
    const vSrcMatch =
      vTag.match(/\bdata-src=["']([^"']+)["']/i) ||
      vTag.match(/\bdata-lazy-src=["']([^"']+)["']/i) ||
      vTag.match(/\bsrc=["']([^"']+)["']/i);
    const vAltMatch = vTag.match(/\balt=["']([^"']*)["']/i);
    const vSrcsetMatch = vTag.match(/\bsrcset=["']([^"']+)["']/i);

    let vChosenSrc = vSrcMatch ? vSrcMatch[1].trim() : '';

    if (vSrcsetMatch) {
      const vCandidates = vSrcsetMatch[1]
        .split(',')
        .map((vPart) => vPart.trim().split(/\s+/))
        .filter((vTokens) => vTokens[0])
        .sort((vA, vB) => {
          const vWidthA = parseInt((vA[1] || '0').replace(/\D/g, ''), 10) || 0;
          const vWidthB = parseInt((vB[1] || '0').replace(/\D/g, ''), 10) || 0;
          return vWidthB - vWidthA;
        });
      if (vCandidates[0]?.[0]) {
        vChosenSrc = vCandidates[0][0];
      }
    }

    if (!vChosenSrc || vChosenSrc.startsWith('data:')) continue;

    try {
      const vResolved = new URL(vChosenSrc, vPageUrl).toString();
      if (vSeenUrls.has(vResolved)) continue;
      vSeenUrls.add(vResolved);
      vResults.push({
        url: vResolved,
        alt: vAltMatch ? vDecodeHtmlEntities(vAltMatch[1].trim()) : '',
      });
    } catch {
      // Skip invalid URLs
    }
  }

  return vResults;
}

function vParsePortfolioPage(vHtml, vPageUrl) {
  // 1. WordPress categories from <body class="...">
  const vBodyTagMatch = vHtml.match(/<body[^>]+class=["']([^"']+)["']/i);
  const vBodyClasses = vBodyTagMatch ? vBodyTagMatch[1] : '';
  const vWpCategories = [...vBodyClasses.matchAll(/portfolio-category-([a-z0-9-]+)/gi)].map(
    (vM) => vM[1]
  );

  // 2. Scope strictly to .single-portfolio-container (before related portfolio grid)
  const vStartIdx = vHtml.indexOf('class="single-portfolio-container');
  const vScoped = vStartIdx >= 0 ? vHtml.slice(vStartIdx) : vHtml;

  // Title from <h1 class="item-title post-title">
  const vTitleMatch =
    vScoped.match(/<h1[^>]*class=["'][^"']*item-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i) ||
    vHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const vTitle = vStripTags(vTitleMatch?.[1] || '');

  // Extract Skills & Client from .project-meta
  const vMetaMatch = vScoped.match(/<div[^>]*class=["'][^"']*project-meta[^"']*["'][^>]*>([\s\S]*?)<!--\s*\/\.project-meta\s*-->/i);
  const vMetaHtml = vMetaMatch ? vMetaMatch[1] : '';
  const vSkillsMatch = vMetaHtml.match(/Skills[\s\S]*?<\/strong>\s*<span[^>]*>([\s\S]*?)<\/span>/i);
  const vClientMatch = vMetaHtml.match(/Client[\s\S]*?<\/strong>\s*<span[^>]*>([\s\S]*?)<\/span>/i);
  const vSkills = vSkillsMatch ? vStripTags(vSkillsMatch[1]) : '';
  const vClient = vClientMatch ? vStripTags(vClientMatch[1]) : '';

  // Strictly extract ONLY <section class="the-content single-item group">...</section>
  const vContentMatch = vScoped.match(
    /<section[^>]*class=["'][^"']*the-content[^"']*["'][^>]*>([\s\S]*?)<\/section>/i
  );
  const vContentHtml = vContentMatch ? vContentMatch[1] : '';

  // Extract clean text paragraphs from project content
  const vParagraphs = [];
  const vPRegex = /<(?:p|h2|h3)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3)>/gi;
  let vPMatch;
  while ((vPMatch = vPRegex.exec(vContentHtml)) !== null) {
    const vClean = vStripTags(vPMatch[1]).replace(/\s+/g, ' ').trim();
    if (vClean.length >= 10) {
      vParagraphs.push(vClean);
    }
  }

  const vImages = vExtractImagesFromFragment(vContentHtml, vPageUrl);

  // Guess year from first WordPress upload URL (/wp-content/uploads/YYYY/)
  const vYearMatch = vImages[0]?.url.match(/\/wp-content\/uploads\/(20\d{2})\//);
  const vYear = vYearMatch ? vYearMatch[1] : '';

  const vDescription =
    vParagraphs.slice(0, 2).join(' ').slice(0, 500) ||
    vSkills ||
    vTitle;

  return {
    title: vTitle,
    client: vClient,
    skills: vSkills,
    year: vYear,
    wpCategories: vWpCategories,
    description: vDescription,
    paragraphs: vParagraphs,
    images: vImages,
  };
}

function vExtFromContentType(vContentType, vImageUrl) {
  const vCt = (vContentType || '').toLowerCase();
  if (vCt.includes('jpeg') || vCt.includes('jpg')) return '.jpg';
  if (vCt.includes('png')) return '.png';
  if (vCt.includes('webp')) return '.webp';
  if (vCt.includes('avif')) return '.avif';
  if (vCt.includes('gif')) return '.gif';
  if (vCt.includes('svg')) return '.svg';

  const vExt = path.extname(new URL(vImageUrl).pathname).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg'].includes(vExt)) {
    return vExt;
  }
  return '.jpg';
}

async function vDownloadImage(vImageUrl, vSlug, vIndex) {
  try {
    const vResponse = await vSafeFetch(vImageUrl);
    if (!vResponse.ok) return null;

    const vContentType = vResponse.headers.get('content-type') || '';
    if (!vContentType.toLowerCase().startsWith('image/')) return null;

    const vBuffer = Buffer.from(await vResponse.arrayBuffer());
    if (vBuffer.length < 4096 && !vContentType.includes('svg')) {
      return null;
    }

    const vExt = vExtFromContentType(vContentType, vImageUrl);
    const vFileName = `${vSlug}-${String(vIndex + 1).padStart(2, '0')}${vExt}`;
    const vTargetDir = path.join(vStagingImagesDir, vSlug);
    await fs.mkdir(vTargetDir, { recursive: true });
    await fs.writeFile(path.join(vTargetDir, vFileName), vBuffer);

    return {
      localRelPath: path.posix.join('images', vSlug, vFileName),
      bytes: vBuffer.length,
    };
  } catch {
    return null;
  }
}

async function vRunFetchAndPropose() {
  console.log(`\n[fetch-legacy] Začenjam varen zajem portfelja z ${vBaseUrl} ...`);
  console.log(`[fetch-legacy] Čistim in pripravljam začasno mapo: ${vStagingDir}\n`);

  await fs.rm(vStagingDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
  await fs.mkdir(vStagingImagesDir, { recursive: true });

  const vErrors = [];

  // 1. Discover all /portfolio/* URLs from home page
  let vPortfolioUrls = [];
  try {
    const vHomeRes = await vSafeFetch(vBaseUrl);
    if (!vHomeRes.ok) throw new Error(`HTTP ${vHomeRes.status}`);
    const vHomeHtml = await vHomeRes.text();
    vPortfolioUrls = vExtractPortfolioLinks(vHomeHtml, vBaseUrl).slice(0, vMaxProjects);
    console.log(`  ✓ Na domači strani najdenih projektov (/portfolio/*): ${vPortfolioUrls.length}\n`);
  } catch (vErr) {
    const vMsg = vErr instanceof Error ? vErr.message : String(vErr);
    console.error(`[fetch-legacy] Napaka pri branju domače strani: ${vMsg}`);
    process.exit(1);
  }

  // 2. Also fetch /o-meni/ and /moje-stranke/ as reference pages
  const vInfoPages = {};
  for (const vInfoSlug of ['o-meni', 'moje-stranke']) {
    const vInfoUrl = `${vBaseUrl}${vInfoSlug}/`;
    try {
      const vRes = await vSafeFetch(vInfoUrl);
      if (vRes.ok) {
        const vHtml = await vRes.text();
        const vContentMatch = vHtml.match(
          /<(?:section|div)[^>]*class=["'][^"']*(?:the-content|main-content)[^"']*["'][^>]*>([\s\S]*?)<\/(?:section|div)>/i
        );
        const vFrag = vContentMatch ? vContentMatch[1] : vHtml;
        const vParas = [];
        const vPRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
        let vM;
        while ((vM = vPRe.exec(vFrag)) !== null) {
          const vTxt = vStripTags(vM[1]);
          if (vTxt.length >= 15 && !vTxt.includes('All rights reserved')) vParas.push(vTxt);
        }
        vInfoPages[vInfoSlug] = { url: vInfoUrl, paragraphs: vParas };
      }
    } catch {
      // Optional info page
    }
  }

  // 3. Fetch each /portfolio/* project cleanly
  const vProposals = [];
  for (let vI = 0; vI < vPortfolioUrls.length; vI += 1) {
    const vProjUrl = vPortfolioUrls[vI];
    const vSlug = vSlugify(new URL(vProjUrl).pathname.replace(/^\/portfolio\/|\/+$/g, ''));

    try {
      console.log(`  → (${vI + 1}/${vPortfolioUrls.length}) ${vSlug}`);
      const vRes = await vSafeFetch(vProjUrl);
      if (!vRes.ok) {
        vErrors.push({ url: vProjUrl, reason: `HTTP ${vRes.status}` });
        continue;
      }

      const vHtml = await vRes.text();
      const vParsed = vParsePortfolioPage(vHtml, vProjUrl);

      const vDownloadedPanels = [];
      for (let vImgIdx = 0; vImgIdx < vParsed.images.length; vImgIdx += 1) {
        const vImg = vParsed.images[vImgIdx];
        const vSaved = await vDownloadImage(vImg.url, vSlug, vImgIdx);
        if (vSaved) {
          vDownloadedPanels.push({
            sourceUrl: vImg.url,
            stagedImage: vSaved.localRelPath,
            bytes: vSaved.bytes,
            caption: vImg.alt || `${vParsed.title} #${vDownloadedPanels.length + 1}`,
          });
        }
      }

      if (vDownloadedPanels.length > 0) {
        const vCategory = vMapCategory(
          vParsed.wpCategories,
          vParsed.title,
          vParsed.skills,
          vParsed.description
        );
        vProposals.push({
          approved: true,
          slug: vSlug,
          sourceUrl: vProjUrl,
          suggestedCategory: vCategory,
          wpCategories: vParsed.wpCategories,
          title: vParsed.title || vSlug,
          client: vParsed.client,
          year: vParsed.year,
          medium: vParsed.skills,
          description: vParsed.description,
          paragraphs: vParsed.paragraphs,
          panels: vDownloadedPanels,
        });
      }

      await vSleep(vDelayMs);
    } catch (vErr) {
      vErrors.push({
        url: vProjUrl,
        reason: vErr instanceof Error ? vErr.message : String(vErr),
      });
    }
  }

  const vCategoryCounts = vProposals.reduce((vAcc, vP) => {
    vAcc[vP.suggestedCategory] = (vAcc[vP.suggestedCategory] || 0) + 1;
    return vAcc;
  }, {});

  const vManifest = {
    generatedAt: new Date().toISOString(),
    sourceSite: vBaseUrl,
    projectsDiscovered: vPortfolioUrls.length,
    proposedProjectsCount: vProposals.length,
    categoryCounts: vCategoryCounts,
    infoPages: vInfoPages,
    errors: vErrors,
    projects: vProposals,
  };

  await fs.writeFile(vProposalJsonPath, JSON.stringify(vManifest, null, 2), 'utf8');

  const vMdLines = [
    `# Predlog uvoza projektov z ${vBaseUrl}`,
    '',
    `- **Datum zajema:** ${vManifest.generatedAt}`,
    `- **Najdenih projektov (/portfolio/*):** ${vManifest.projectsDiscovered}`,
    `- **Pripravljenih predlogov s slikami:** ${vManifest.proposedProjectsCount}`,
    `- **Napake:** ${vErrors.length}`,
    '',
    '## Porazdelitev po predlaganih kategorijah',
    ...Object.entries(vCategoryCounts).map(([vCat, vCount]) => `- **${vCat}:** ${vCount}`),
    '',
    '> **Navodilo:** Preglej seznam spodaj (ali uredi `_import_staging/proposal.json` — npr. popravi `suggestedCategory` ali nastavi `approved: false`).',
    '> Ko želiš uvoziti potrjene projekte v `src/content/projects/`, poženi: `npm run import:legacy`',
    '',
    '## Seznam predlaganih projektov',
    '',
  ];

  for (const vProj of vProposals) {
    vMdLines.push(`### ${vProj.title}`);
    vMdLines.push(
      `- **Kategorija:** \`${vProj.suggestedCategory}\` | **Naročnik:** ${vProj.client || '—'} | **Leto:** ${vProj.year || '—'} | **Slike:** ${vProj.panels.length}`
    );
    vMdLines.push(`- **Vir:** ${vProj.sourceUrl}`);
    vMdLines.push(`- **Opis:** ${vProj.description}`);
    vMdLines.push('');
  }

  await fs.writeFile(vProposalMdPath, vMdLines.join('\n'), 'utf8');

  console.log('\n==============================================================');
  console.log(`Zajem zaključen! Pripravljenih čistih projektov: ${vProposals.length}`);
  console.log('Porazdelitev:', vCategoryCounts);
  console.log(`Pregled predloga: ${vProposalMdPath}`);
  console.log(`Uredljiv JSON:    ${vProposalJsonPath}`);
  console.log('V mapo src/content/projects/ še NI bilo nič zapisano.');
  console.log('==============================================================\n');
}

async function vRunApplyProposal() {
  let vRawManifest;
  try {
    vRawManifest = await fs.readFile(vProposalJsonPath, 'utf8');
  } catch {
    console.error(
      `[import-legacy] Manjka ${vProposalJsonPath}. Najprej poženi: npm run fetch:legacy`
    );
    process.exit(1);
  }

  const vManifest = JSON.parse(vRawManifest);
  const vApprovedProjects = (vManifest.projects || []).filter(
    (vItem) => vItem.approved !== false && Array.isArray(vItem.panels) && vItem.panels.length > 0
  );

  await fs.mkdir(vTargetProjectsDir, { recursive: true });
  await fs.mkdir(vTargetAssetsDir, { recursive: true });

  const vFeaturedBookSlugs = new Set([
    'vec-sebe-za-najmlajse',
    'slikanica-nejc-in-gasilec-sandi',
    'slikanica-medved-henri-in-najvecja-zmaga',
    'kartonke-za-pmsns',
  ]);

  let vCreatedCount = 0;
  let vSkippedCount = 0;

  for (let vIdx = 0; vIdx < vApprovedProjects.length; vIdx += 1) {
    const vProj = vApprovedProjects[vIdx];
    const vOutMdPath = path.join(vTargetProjectsDir, `imported-${vProj.slug}.md`);

    if (!vIsOverwrite) {
      try {
        await fs.access(vOutMdPath);
        console.log(`  ↷ Preskakujem (že obstaja): imported-${vProj.slug}.md`);
        vSkippedCount += 1;
        continue;
      } catch {
        // Proceed
      }
    }

    const vOutImgFolder = path.join(vTargetAssetsDir, vProj.slug);
    await fs.mkdir(vOutImgFolder, { recursive: true });

    const vSelectedPanels = vProj.panels.slice(0, vMaxImportedPanels);
    const vPanelLines = [];

    for (const vPanel of vSelectedPanels) {
      const vSrcImg = path.join(vStagingDir, vPanel.stagedImage);
      const vOrigName = path.basename(vPanel.stagedImage);
      const vOrigExt = path.extname(vOrigName).toLowerCase();
      const vBaseName = path.basename(vOrigName, vOrigExt);

      let vFinalFileName = vOrigName;
      const vDestRaw = path.join(vOutImgFolder, vOrigName);

      if (['.jpg', '.jpeg', '.png', '.webp'].includes(vOrigExt)) {
        // Normalize oversized legacy WordPress originals to crisp max-1600px WebP for fast Git & builds
        vFinalFileName = `${vBaseName}.webp`;
        const vDestWebp = path.join(vOutImgFolder, vFinalFileName);
        await sharp(vSrcImg)
          .rotate()
          .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 86 })
          .toFile(vDestWebp);
      } else {
        await fs.copyFile(vSrcImg, vDestRaw);
      }

      const vAstroImgPath = `../../assets/images/imported/${vProj.slug}/${vFinalFileName}`;
      vPanelLines.push(
        `  - image: ${JSON.stringify(vAstroImgPath)}\n    caption: ${JSON.stringify(vPanel.caption || vProj.title)}\n    captionSl: ${JSON.stringify(vPanel.caption || vProj.title)}`
      );
    }

    const vIsFeatured = vFeaturedBookSlugs.has(vProj.slug);

    const vMarkdown = [
      '---',
      `title: ${JSON.stringify(vProj.title)}`,
      `titleSl: ${JSON.stringify(vProj.title)}`,
      `category: ${JSON.stringify(vProj.suggestedCategory || 'books')}`,
      vProj.client ? `client: ${JSON.stringify(vProj.client)}` : null,
      vProj.year ? `year: ${JSON.stringify(vProj.year)}` : null,
      vProj.medium ? `medium: ${JSON.stringify(vProj.medium)}` : null,
      vProj.medium ? `mediumSl: ${JSON.stringify(vProj.medium)}` : null,
      `description: ${JSON.stringify(vProj.description || vProj.title)}`,
      `descriptionSl: ${JSON.stringify(vProj.description || vProj.title)}`,
      `featured: ${vIsFeatured}`,
      `order: ${vIdx + 1}`,
      'panels:',
      ...vPanelLines,
      '---',
      '',
      ...(vProj.paragraphs || []),
      '',
    ]
      .filter((vLine) => vLine !== null)
      .join('\n');

    await fs.writeFile(vOutMdPath, vMarkdown, 'utf8');
    console.log(`  ✓ Uvoženo: src/content/projects/imported-${vProj.slug}.md (${vPanelLines.length} slik)`);
    vCreatedCount += 1;
  }

  console.log(
    `\n[import-legacy] Končano! Ustvarjenih projektov: ${vCreatedCount}, preskočenih: ${vSkippedCount}.\n`
  );
}

if (vIsApplyMode) {
  vRunApplyProposal().catch((vErr) => {
    console.error('[import-legacy] Napaka:', vErr);
    process.exit(1);
  });
} else {
  vRunFetchAndPropose().catch((vErr) => {
    console.error('[fetch-legacy] Napaka:', vErr);
    process.exit(1);
  });
}
