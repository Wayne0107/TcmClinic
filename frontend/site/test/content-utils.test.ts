import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import RichText from '~/components/RichText.vue'

describe('RichText stub', () => {
  // 情境：網站只保留 Blog → 舊內容元件不可再輸出診所頁面文字。
  it('不顯示舊內容', async () => {
    const wrapper = await mountSuspended(RichText)
    expect(wrapper.text()).toBe('')
  })
})
