import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type vSiteSettingsData = CollectionEntry<'settings'>['data'];

export async function vGetSiteSettings(): Promise<vSiteSettingsData> {
  const vEntries = await getCollection('settings');
  const vSiteEntry = vEntries.find((vItem) => vItem.id === 'site') ?? vEntries[0];

  if (!vSiteEntry) {
    throw new Error('Missing site settings in src/content/settings/site.json');
  }

  return vSiteEntry.data;
}

export function vNormalizeCalComSlug(vRawLink: string | undefined): string {
  const vTrimmed = (vRawLink || '').trim();
  if (!vTrimmed) return '';
  return vTrimmed
    .replace(/^https?:\/\/(www\.)?cal\.com\//i, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
}
