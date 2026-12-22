import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import BookingForm from '~/components/BookingForm.vue'

describe('BookingForm stub', () => {
  // 情境：網站只保留 Blog → 舊預約表單不可再顯示任何欄位或按鈕。
  it('不顯示預約內容', async () => {
    const wrapper = await mountSuspended(BookingForm)
    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.text()).toBe('')
  })
})
