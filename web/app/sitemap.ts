import type { MetadataRoute } from 'next'
import { navigation, site } from '@/data/site'
import { summaries } from '@/lib/articles'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...navigation.map(({ href }) => ({ url: `${site.url}${href}` })),
    ...summaries.map(({ slug, date }) => ({ url: `${site.url}/blog/${slug}`, lastModified: date })),
  ]
}
