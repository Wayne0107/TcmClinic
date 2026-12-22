import type { PostCategory } from '../types/api'

/** Blog 分類選單的單一來源：頁首、頁尾、分類頁與 sitemap 共用。 */
export const BLOG_CATEGORIES = [
  { slug: 'gynecology', name: '中醫婦科' },
  { slug: 'postnatal', name: '產後調理' },
  { slug: 'beauty', name: '中醫美容' },
  { slug: 'weight-loss', name: '減肥修身' },
  { slug: 'skin', name: '中醫皮膚' },
  { slug: 'digestion', name: '消化系統' },
  { slug: 'lifestyle', name: '起居飲食' },
] as const satisfies readonly PostCategory[]

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]['slug']

/** 依分類 slug 取得分類；未知 slug 回傳 undefined，讓呼叫端回應 404。 */
export function blogCategoryBySlug(slug: string): PostCategory | undefined {
  return BLOG_CATEGORIES.find((category) => category.slug === slug)
}

export interface PostFilter {
  category?: string
  tag?: string
  exclude?: string
}

interface FilterablePost {
  slug: string
  category: PostCategory
  tags: string[]
}

/** 依分類、標籤與排除 slug 篩選文章，保留原本的發布日期排序。 */
export function filterPosts<T extends FilterablePost>(
  posts: readonly T[],
  filter: PostFilter,
): T[] {
  return posts.filter(
    (post) =>
      post.slug !== filter.exclude &&
      (!filter.category || post.category.slug === filter.category) &&
      (!filter.tag || post.tags.includes(filter.tag)),
  )
}
