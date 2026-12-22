import { describe, expect, it } from 'vitest'
import { mainNav } from '~/utils/nav'

describe('Blog-only 導覽', () => {
  // 情境：網站只保留 Blog → 主選單不可再出現預約或其他診所頁面。
  it('主選單只保留中醫文章', () => {
    expect(mainNav.map((item) => item.label)).toEqual(['中醫文章'])
  })
})
