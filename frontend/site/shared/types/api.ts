// Blog 前台與 mock API 共用型別。網站只保留文章後，不再保留診所頁面與預約型別。

export interface ImageRef {
  src: string
  alt: string
}

export interface PostCategory {
  slug: string
  name: string
}

export interface PostSummary {
  slug: string
  title: string
  excerpt: string
  category: PostCategory
  tags: string[]
  /** 現有文章作者為診所（Organization），沒有個別醫師署名 */
  authorName: string
  cover: ImageRef
  publishedAt: string // ISO 8601 +08:00
  readingMinutes: number
}

export interface Post extends PostSummary {
  seoTitle: string
  metaDescription: string
  /** 經前端消毒後才輸出的 HTML（只保留文章標籤） */
  contentHtml: string
  updatedAt: string
}

/** 分頁回應（ADR-007、docs/FRONTEND.md §5.4） */
export interface Paged<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
}
