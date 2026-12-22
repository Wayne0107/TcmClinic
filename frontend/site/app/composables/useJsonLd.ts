/** 輸出 JSON-LD；傳入 getter 以便資料載入後更新 */
export function useJsonLd(
  data: MaybeRefOrGetter<Record<string, unknown> | Record<string, unknown>[] | null | undefined>,
) {
  useHead(() => {
    const value = toValue(data)
    if (!value) return {}
    const graph = Array.isArray(value) ? value : [value]
    return {
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
        },
      ],
    }
  })
}

export const schema = {
  breadcrumbs(items: { name: string; path: string }[], siteUrl: string) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${siteUrl}${item.path}`,
      })),
    }
  },
}
