import type { MetadataRoute } from 'next'
import { projects } from '@/lib/data/projects'
import { siteConfig } from '@/lib/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      changeFrequency: 'yearly' as const,
      priority: project.featured ? 0.8 : 0.5,
    })),
  ]
}
