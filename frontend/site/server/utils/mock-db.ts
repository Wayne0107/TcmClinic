// Blog mock 資料存取層：文章本體在 posts.json，分類與標籤在 post-taxonomy.ts。
import type { Post, PostSummary } from '#shared/types/api'
import { blogCategoryBySlug } from '#shared/utils/blog'
import postsJson from '../mock/posts.json'
import { postTaxonomy } from '../mock/post-taxonomy'

type StoredPost = Omit<Post, 'category' | 'tags'>

const CATEGORY_LINK_REPLACEMENTS: Record<string, string> = {
  '/gynecology': '/blog/category/gynecology',
  '/beauty': '/blog/category/beauty',
  '/slim': '/blog/category/weight-loss',
}

/**
 * 文章寫於完整診所網站時期，內文有連到已清空頁面的連結。
 * 分類相關連結改到 Blog 分類；其他舊頁面連結只保留文字，避免讀者點到 404。
 */
function rewriteLegacyLinks(contentHtml: string): string {
  return contentHtml.replace(
    /<a href="(\/[^"]*)">([\s\S]*?)<\/a>/g,
    (_match, href: string, label: string) => {
      if (href.startsWith('/blog')) return `<a href="${href}">${label}</a>`
      const replacement = CATEGORY_LINK_REPLACEMENTS[href]
      return replacement ? `<a href="${replacement}">${label}</a>` : label
    },
  )
}

export const posts: Post[] = (postsJson as StoredPost[])
  .map((post) => {
    const taxonomy = postTaxonomy[post.slug]
    const category = taxonomy ? blogCategoryBySlug(taxonomy.category) : undefined
    if (!taxonomy || !category) throw new Error(`文章缺少分類或標籤：${post.slug}`)
    return {
      ...post,
      category,
      tags: taxonomy.tags,
      contentHtml: rewriteLegacyLinks(post.contentHtml),
    }
  })
  .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export function toSummary({
  contentHtml: _contentHtml,
  seoTitle: _seoTitle,
  metaDescription: _metaDescription,
  updatedAt: _updatedAt,
  ...summary
}: Post): PostSummary {
  return summary
}
