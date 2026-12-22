import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ArticleQuestion from '~/components/ArticleQuestion.vue'
import BlogSidebar from '~/components/BlogSidebar.vue'

describe('Blog 旁邊超連結', () => {
  // 情境：潘醫師要求旁邊有診所資料與醫師資料超連結。
  it('只顯示診所資料與醫師資料兩個連結', async () => {
    const wrapper = await mountSuspended(BlogSidebar)
    const links = wrapper.findAll('a').map((link) => [link.text(), link.attributes('href')])
    expect(links).toEqual([
      ['診所資料 →', '/clinic'],
      ['醫師資料 →', '/doctors'],
    ])
  })
})

describe('文章留言問問題', () => {
  // 情境：讀者在文章下寫問題 → 傳送連結要直接開診所 WhatsApp，並帶文章與問題內容。
  it('把問題與文章連結帶到診所 WhatsApp', async () => {
    const wrapper = await mountSuspended(ArticleQuestion, {
      props: { title: '平台期與防復胖策略', url: 'https://syttcm.com/blog/example' },
    })
    await wrapper.find('textarea').setValue('想問平台期要怎樣調整？')
    const href = wrapper.find('a').attributes('href') ?? ''
    expect(href.startsWith('https://wa.me/85255123132?text=')).toBe(true)
    expect(decodeURIComponent(href)).toContain('平台期與防復胖策略')
    expect(decodeURIComponent(href)).toContain('想問平台期要怎樣調整？')
  })
})
