import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/constants'
import { PRIVACY_META } from '@/lib/privacy'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: new Date(PRIVACY_META.lastUpdatedIso),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
