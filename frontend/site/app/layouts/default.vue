<script setup lang="ts">
const { siteUrl } = useRuntimeConfig().public

// 全站只保留 Blog，結構化資料只描述網站與文章集合。
useJsonLd(() => [
  {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/blog`,
    name: '聖儀堂中醫診所',
    inLanguage: 'zh-Hant-HK',
  },
  {
    '@type': 'Blog',
    '@id': `${siteUrl}/blog#blog`,
    url: `${siteUrl}/blog`,
    name: '聖儀堂中醫文章',
    inLanguage: 'zh-Hant-HK',
    publisher: { '@type': 'Organization', name: '聖儀堂中醫診所' },
  },
])
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only z-50 rounded-full bg-cocoa px-5 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >跳至主要內容</a
    >
    <SiteHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
