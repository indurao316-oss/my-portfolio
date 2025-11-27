import { MetadataRoute } from 'next'
import projectsData from '@/data/projects.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://indurao.dev'

  const projects = projectsData.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: new Date(project.completedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const routes = ['', '/about', '/skills', '/experience', '/projects', '/contact'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1.0 : 0.8,
    })
  )

  return [...routes, ...projects]
}
