import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const vCategoryEnum = z.enum([
  'books',
  'boardgames',
  'cartoons',
  'conceptual',
  'character',
  'arvr',
  'personal',
]);

const vProjectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleSl: z.string().optional(),
      category: vCategoryEnum,
      client: z.string().optional(),
      year: z.string().optional(),
      role: z.string().optional(),
      roleSl: z.string().optional(),
      badge: z.string().optional(),
      badgeSl: z.string().optional(),
      medium: z.string().optional(),
      mediumSl: z.string().optional(),
      description: z.string(),
      descriptionSl: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      panels: z
        .array(
          z.object({
            image: image(),
            caption: z.string(),
            captionSl: z.string().optional(),
          })
        )
        .min(1),
    }),
});

const vShopCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shop' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleSl: z.string().optional(),
      price: z.string(),
      tag: z.string().optional(),
      tagSl: z.string().optional(),
      description: z.string().optional(),
      descriptionSl: z.string().optional(),
      image: image(),
      buyUrl: z.string().optional(),
      available: z.boolean().default(true),
      order: z.number().default(100),
    }),
});

const vClientsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/clients' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      logo: image().optional(),
      svgMarkup: z.string().optional(),
      url: z.string().optional(),
      order: z.number().default(100),
    }),
});

const vSettingsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/settings' }),
  schema: ({ image }) =>
    z.object({
      vSiteTitle: z.string(),
      vDefaultLang: z.enum(['en', 'sl']).default('en'),
      vShowShop: z.boolean().default(true),
      vCalComLink: z.string().optional().default(''),
      vHeroVideoUrl: z.string().optional().default(''),
      vHeroVideoPoster: image().optional(),
      vHeroVideoLabelEn: z.string().optional().default('Showreel'),
      vHeroVideoLabelSl: z.string().optional().default('Showreel'),
      vHeroStatementEn: z.string(),
      vHeroStatementSl: z.string(),
      vContactEmail: z.string().optional().default('hello@monikaklobcar.com'),
      vLocationEn: z.string().default('Ljubljana, Slovenia'),
      vLocationSl: z.string().default('Ljubljana, Slovenija'),
      vAboutHeadlineEn: z.string(),
      vAboutHeadlineSl: z.string(),
      vAboutBioEn: z.string(),
      vAboutBioSl: z.string(),
      vAboutPortrait: image().optional(),
      vAboutStats: z
        .array(
          z.object({
            value: z.string(),
            labelEn: z.string(),
            labelSl: z.string(),
          })
        )
        .default([]),
    }),
});

export const collections = {
  projects: vProjectsCollection,
  shop: vShopCollection,
  clients: vClientsCollection,
  settings: vSettingsCollection,
};
