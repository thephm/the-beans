import { MetadataRoute } from 'next';
import { CANONICAL_SITEMAP_URL } from '@/lib/publicSite';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/settings/',
          '/profile/edit',
        ],
      },
    ],
    sitemap: CANONICAL_SITEMAP_URL,
  };
}
