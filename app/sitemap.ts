import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://mayank.sitelytc.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    { url: 'https://mayank.sitelytc.com/case-studies', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
