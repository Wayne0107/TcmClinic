import sanitizeHtml from 'sanitize-html'

/** 中醫文章內文允許的標籤；其餘一律移除（docs/FRONTEND.md §7 XSS） */
const ARTICLE_TAGS = ['p', 'h2', 'h3', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'br']

/**
 * 消毒文章 HTML 後才可交給 v-html。後端儲存時同樣要消毒，前端消毒不能取代後端。
 * 只保留 href（限 http(s) 與站內路徑）與 id（目錄錨點）。
 * 使用 sanitize-html，避免 DOMPurify／jsdom 在 Netlify Function 發生 ESM require 錯誤。
 */
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ARTICLE_TAGS,
    allowedAttributes: {
      a: ['href'],
      h2: ['id'],
      h3: ['id'],
    },
    allowedSchemes: ['http', 'https'],
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href?.trim()
        const isSafeHref = href && (/^https?:\/\//i.test(href) || /^\/(?!\/)/.test(href))
        return {
          tagName,
          attribs: isSafeHref && href ? { href } : ({} as Record<string, string>),
        }
      },
    },
  })
}
