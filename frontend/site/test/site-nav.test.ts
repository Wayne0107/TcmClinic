import { describe, expect, it } from 'vitest'
import { BLOG_CATEGORIES } from '#shared/utils/blog'
import { isNavActive, mainNav } from '~/utils/nav'

describe('mainNav', () => {
  // 情境：網站只保留 Blog → 主選單只能有「中醫文章」，底下展開文章分類。
  it('只保留中醫文章與分類下拉選單', () => {
    expect(mainNav).toHaveLength(1)
    expect(mainNav[0]).toMatchObject({ label: '中醫文章', to: '/blog' })
    expect(mainNav[0]?.children).toEqual(
      BLOG_CATEGORIES.map((category) => ({
        label: category.name,
        to: `/blog/category/${category.slug}`,
      })),
    )
  })
})

describe('isNavActive', () => {
  const blog = mainNav[0]!

  // 情境：在文章、分類或分頁底下 → 「中醫文章」選單維持高亮。
  it('Blog 子頁讓中醫文章選單高亮', () => {
    expect(isNavActive(blog, '/blog')).toBe(true)
    expect(isNavActive(blog, '/blog/category/gynecology')).toBe(true)
    expect(isNavActive(blog, '/blog/example-post')).toBe(true)
  })

  // 情境：路徑只是前綴相同（/blogger 對 /blog）→ 不高亮。
  it('前綴相同但不是 Blog 子頁時不高亮', () => {
    expect(isNavActive(blog, '/blogger')).toBe(false)
    expect(isNavActive(blog, '/about')).toBe(false)
  })
})
