import { getBlogPosts } from 'app/blog/utils'
import { projects, readingPaths } from './projects/data'

export const baseUrl = 'https://carolinezhang.vercel.app'

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let routes = [
    '', '/about', '/cv', '/pdf', '/projects', '/blog',
    ...projects.map((project) => `/projects/${project.slug}`),
    ...readingPaths.map((path) => `/paths/${path.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogs]
}
