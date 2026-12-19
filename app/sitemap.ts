import type { MetadataRoute } from 'next';
import { PHONES } from '../data/phones';
import { INFO_SLUGS } from '../lib/info';
import { SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/catalog`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/compare`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/edit`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    ...PHONES.map((phone) => ({
      url: `${SITE_URL}/phones/${phone.id}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...INFO_SLUGS.map((slug) => ({
      url: `${SITE_URL}/info/${slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
