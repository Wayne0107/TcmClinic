import { BLOG_CATEGORIES } from '#shared/utils/blog'

// 網站導覽結構（單一來源）：首頁、中醫文章、診所資料與醫師資料。
export interface NavLink {
  label: string
  to: string
  children?: NavLink[]
}

/** 「中醫文章」底下的分類，格式比照參考網站的分類下拉選單。 */
export const blogCategoryLinks: NavLink[] = BLOG_CATEGORIES.map((category) => ({
  label: category.name,
  to: `/blog/category/${category.slug}`,
}))

export const mainNav: NavLink[] = [
  { label: '首頁', to: '/' },
  { label: '中醫文章', to: '/blog', children: blogCategoryLinks },
  { label: '診所資料', to: '/clinic' },
  { label: '醫師資料', to: '/doctors' },
]

/** 目前路徑是否在此連結（或其子頁）之下 */
export function isNavActive(link: NavLink, path: string): boolean {
  const own = path === link.to || (link.to !== '/' && path.startsWith(`${link.to}/`))
  return own || (link.children?.some((child) => isNavActive(child, path)) ?? false)
}
