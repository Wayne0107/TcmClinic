import { describe, expect, it } from 'vitest'
import { mainNav } from '~/utils/nav'

describe('主選單導覽', () => {
  // 情境：潘醫師要求選單有首頁、診所資料與醫師資料，不加未提到的項目。
  it('只顯示首頁、中醫文章、診所資料與醫師資料', () => {
    expect(mainNav.map((item) => item.label)).toEqual(['首頁', '中醫文章', '診所資料', '醫師資料'])
  })
})
