import type { Paged, PostSummary } from '#shared/types/api'
import { blogCategoryBySlug, filterPosts } from '#shared/utils/blog'
import { posts, toSummary } from '../../utils/mock-db'

export default defineEventHandler((event): Paged<PostSummary> => {
  const query = getQuery(event)
  const pageSize = Math.min(Math.max(Number(query.pageSize) || 15, 1), 100)
  const category = typeof query.category === 'string' ? query.category : undefined
  const tag = typeof query.tag === 'string' ? query.tag : undefined
  const exclude = typeof query.exclude === 'string' ? query.exclude : undefined

  if (category && !blogCategoryBySlug(category))
    throw createError({ statusCode: 404, message: '找不到文章分類' })

  const filtered = filterPosts(posts, { category, tag, exclude })
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const page = Number(query.page) || 1
  if (page < 1 || page > totalPages) throw createError({ statusCode: 404, message: '頁數不存在' })

  return {
    items: filtered.slice((page - 1) * pageSize, page * pageSize).map(toSummary),
    page,
    pageSize,
    totalCount: filtered.length,
  }
})
