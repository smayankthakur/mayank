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
    { url: 'https://mayank.sitelytc.com/careers', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://mayank.sitelytc.com/work-with-me', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://mayank.sitelytc.com/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];
}
