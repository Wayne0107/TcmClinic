// 網站只保留 Blog；舊 API 內容已清空，保留 stub 是為了讓 GitHub 連接器能一次推送。
export default defineEventHandler(() => {
  throw createError({ statusCode: 404, message: '找不到此 API' })
})
