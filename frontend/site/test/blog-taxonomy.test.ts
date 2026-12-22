import { describe, expect, it } from 'vitest'
import { BLOG_CATEGORIES, blogCategoryBySlug, filterPosts } from '#shared/utils/blog'
import postsJson from '../server/mock/posts.json'
import { postTaxonomy } from '../server/mock/post-taxonomy'

describe('Blog 分類', () => {
  // 情境：分類選單的每個分類都要能找到名稱，文章列表才不會出現空白分類。
  it('可依 slug 找到分類，未知 slug 回傳 undefined', () => {
    expect(blogCategoryBySlug('gynecology')?.name).toBe('中醫婦科')
    expect(blogCategoryBySlug('unknown')).toBeUndefined()
  })

  // 情境：現有文章全部要歸入分類並帶標籤，分類選單點進去才有文章。
  it('現有文章都有分類與標籤，且每個分類都有文章', () => {
    const categorySlugs = new Set(BLOG_CATEGORIES.map((category) => category.slug))
    const usedCategories = new Set<string>()

    for (const post of postsJson) {
      const taxonomy = postTaxonomy[post.slug]
      expect(taxonomy, post.slug).toBeDefined()
      expect(categorySlugs.has(taxonomy!.category)).toBe(true)
      expect(taxonomy!.tags.length).toBeGreaterThan(0)
      usedCategories.add(taxonomy!.category)
    }

    expect(usedCategories).toEqual(categorySlugs)
  })
})

describe('filterPosts', () => {
  const posts = [
    { slug: 'a', category: { slug: 'gynecology', name: '中醫婦科' }, tags: ['月經'] },
    { slug: 'b', category: { slug: 'beauty', name: '中醫美容' }, tags: ['暗瘡'] },
    { slug: 'c', category: { slug: 'gynecology', name: '中醫婦科' }, tags: ['月經', '經痛'] },
  ]

  // 情境：點分類選單或標籤 → 只顯示符合條件的文章；相關文章可排除目前文章。
  it('可依分類、標籤與排除 slug 篩選', () => {
    expect(filterPosts(posts, { category: 'gynecology' }).map((post) => post.slug)).toEqual([
      'a',
      'c',
    ])
    expect(filterPosts(posts, { tag: '暗瘡' }).map((post) => post.slug)).toEqual(['b'])
    expect(
      filterPosts(posts, { category: 'gynecology', exclude: 'a' }).map((post) => post.slug),
    ).toEqual(['c'])
  })
})
