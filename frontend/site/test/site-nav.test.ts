import { describe, expect, it } from 'vitest'
import { BLOG_CATEGORIES } from '#shared/utils/blog'
import { isNavActive, mainNav } from '~/utils/nav'

describe('mainNav', () => {
  // 情境：潘醫師要求選單有首頁、診所資料與醫師資料，中醫文章底下展開分類。
  it('主選單包含首頁、中醫文章、診所資料與醫師資料', () => {
    expect(mainNav.map(({ label, to }) => ({ label, to }))).toEqual([
      { label: '首頁', to: '/' },
      { label: '中醫文章', to: '/blog' },
      { label: '診所資料', to: '/clinic' },
      { label: '醫師資料', to: '/doctors' },
    ])
    expect(mainNav[1]?.children).toEqual(
      BLOG_CATEGORIES.map((category) => ({
        label: category.name,
        to: `/blog/category/${category.slug}`,
      })),
    )
  })
})

describe('isNavActive', () => {
  const blog = mainNav[1]!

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
