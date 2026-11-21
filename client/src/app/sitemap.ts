import { MetadataRoute } from 'next';

import { getInternalRequestHeaders } from '@/server/requestDiagnostics';
import { CANONICAL_SITE_URL } from '@/lib/publicSite';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = CANONICAL_SITE_URL;
  
  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/discover`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/suggest`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/login`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/signup`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Fetch dynamic roaster routes (only if API is available)
  let roasterRoutes: MetadataRoute.Sitemap = [];
  try {
    const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const apiUrl = process.env.DOCKER_ENV === 'true' && configuredApiUrl.includes('localhost')
      ? configuredApiUrl.replace('localhost', 'server')
      : configuredApiUrl;

    let page = 1;
    let totalPages = 1;

    do {
      const roastersUrl = `${apiUrl}/api/roasters?limit=100&page=${page}&verified=true&deprecated=false`;
      const response = await fetch(roastersUrl, {
        next: { revalidate: 3600 },
        headers: getInternalRequestHeaders(roastersUrl, {
          REQUEST_DIAGNOSTIC_SECRET: process.env.REQUEST_DIAGNOSTIC_SECRET,
          NEXT_PUBLIC_SITE_URL: CANONICAL_SITE_URL,
          RENDER_EXTERNAL_URL: process.env.RENDER_EXTERNAL_URL,
        }),
      });

      if (!response.ok) {
        roasterRoutes = [];
        break;
      }

      const data = await response.json();
      const roasters = Array.isArray(data.roasters) ? data.roasters : [];
      totalPages = Number(data.pagination?.pages) || 1;

      roasterRoutes.push(...roasters.flatMap((roaster: { id?: string; updatedAt?: string | null }) => {
        if (!roaster.id) return [];
        const updated = roaster.updatedAt ? new Date(roaster.updatedAt) : undefined;
        const hasValidDate = updated instanceof Date && !isNaN(updated.getTime());
        return [{
          url: `${baseUrl}/roasters/${encodeURIComponent(roaster.id)}`,
          ...(hasValidDate ? { lastModified: updated } : {}),
          changeFrequency: 'weekly' as const,
          priority: 0.8,
        }];
      }));
      page += 1;
    } while (page <= totalPages);
  } catch (error) {
    console.error('Failed to fetch roasters for sitemap:', error);
    roasterRoutes = [];
  }

  return [...staticRoutes, ...roasterRoutes];
}
