import type { Paged, Post, PostSummary } from '#shared/types/api'

/*
 * Blog 資料存取（docs/FRONTEND.md §3：頁面與元件不得直接呼叫 API，一律經由 composable）。
 * 目前文章由 server/api 的 mock 回應；日後接正式文章 API 時只改這一層。
 */

export interface PostQuery {
  page?: number
  pageSize?: number
  category?: string
  tag?: string
  exclude?: string
}

export function usePosts(query: PostQuery) {
  const key = [
    'posts',
    query.category ?? '',
    query.tag ?? '',
    query.exclude ?? '',
    query.page ?? 1,
    query.pageSize ?? '',
  ].join('-')
  return useFetch<Paged<PostSummary>>('/api/posts', { key, query })
}

export function usePost(slug: string) {
  return useFetch<Post>(`/api/posts/${encodeURIComponent(slug)}`, { key: `post-${slug}` })
}
