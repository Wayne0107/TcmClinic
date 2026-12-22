import { BLOG_CATEGORIES } from '#shared/utils/blog'
import { posts } from '../utils/mock-db'

export default defineEventHandler((event) => {
  const base = useRuntimeConfig(event).public.siteUrl
  const latest = posts[0]?.publishedAt
  const tags = [...new Set(posts.flatMap((post) => post.tags))]
  const urls: { loc: string; priority: number; changefreq: string; lastmod?: string }[] = [
    { loc: '/blog', priority: 1, changefreq: 'weekly', lastmod: latest },
    { loc: '/clinic', priority: 0.8, changefreq: 'monthly' },
    { loc: '/doctors', priority: 0.8, changefreq: 'monthly' },
    ...BLOG_CATEGORIES.map((category) => ({
      loc: `/blog/category/${category.slug}`,
      priority: 0.8,
      changefreq: 'weekly',
      lastmod: posts.find((post) => post.category.slug === category.slug)?.updatedAt,
    })),
    ...tags.map((tag) => ({
      loc: `/blog/tag/${encodeURIComponent(tag)}`,
      priority: 0.6,
      changefreq: 'weekly',
      lastmod: posts.find((post) => post.tags.includes(tag))?.updatedAt,
    })),
    ...posts.map((post) => ({
      loc: `/blog/${post.slug}`,
      priority: 0.7,
      changefreq: 'monthly',
      lastmod: post.updatedAt,
    })),
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${base}${url.loc}</loc>${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}<changefreq>${url.changefreq}</changefreq><priority>${url.priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>`
})
