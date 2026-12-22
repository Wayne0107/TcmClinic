<script setup lang="ts">
// 中醫文章：分類、標籤、作者、分享與同分類相關文章。
const route = useRoute()
const slug = route.params.slug as string

const { data: post } = await usePost(slug)
if (!post.value) throw createError({ statusCode: 404, message: '找不到文章', fatal: true })
const p = post.value
const { data: related } = await usePosts({
  category: p.category.slug,
  exclude: p.slug,
  pageSize: 3,
})
const { siteUrl } = useRuntimeConfig().public
const articleUrl = `${siteUrl}/blog/${p.slug}`

useSiteSeo({
  title: p.seoTitle,
  description: p.metaDescription,
  path: `/blog/${p.slug}`,
  type: 'article',
  image: `/images/${p.cover.src}-1200.webp`,
  imageAlt: p.cover.alt,
  publishedTime: p.publishedAt,
  modifiedTime: p.updatedAt,
})
useJsonLd(() => ({
  '@type': 'BlogPosting',
  '@id': `${articleUrl}#article`,
  headline: p.title,
  description: p.excerpt,
  image: `${siteUrl}/images/${p.cover.src}-1200.webp`,
  datePublished: p.publishedAt,
  dateModified: p.updatedAt,
  inLanguage: 'zh-Hant-HK',
  articleSection: p.category.name,
  keywords: p.tags.join(', '),
  author: { '@type': 'Organization', name: p.authorName },
  publisher: { '@type': 'Organization', name: '聖儀堂中醫診所' },
  isPartOf: { '@id': `${siteUrl}/blog#blog` },
  mainEntityOfPage: articleUrl,
}))

const html = sanitizeArticleHtml(p.contentHtml)
const showUpdated = p.updatedAt.slice(0, 10) !== p.publishedAt.slice(0, 10)
</script>

<template>
  <article v-if="post">
    <header class="bg-blush-bg">
      <div class="wrap-narrow py-10 md:py-16">
        <SiteBreadcrumbs
          :items="[
            { name: post.category.name, path: `/blog/category/${post.category.slug}` },
            { name: post.title },
          ]"
        />
        <div class="mt-8 flex flex-wrap items-center gap-2">
          <NuxtLink
            :to="`/blog/category/${post.category.slug}`"
            class="rounded-full bg-petal px-3 py-1 text-xs font-medium tracking-[0.08em] text-cocoa-2 hover:bg-white hover:text-rose"
          >
            {{ post.category.name }}
          </NuxtLink>
          <NuxtLink
            v-for="tag in post.tags"
            :key="tag"
            :to="`/blog/tag/${encodeURIComponent(tag)}`"
            class="text-xs tracking-[0.06em] text-cocoa hover:text-rose"
          >
            #{{ tag }}
          </NuxtLink>
        </div>
        <h1
          class="mt-5 font-serif text-[1.85rem] leading-[1.45] font-bold tracking-[0.06em] text-cocoa md:text-[2.4rem]"
        >
          {{ post.title }}
        </h1>
        <div class="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-muted">
          <span>作者：{{ post.authorName }}</span>
          <span>
            發布：
            <time :datetime="post.publishedAt.slice(0, 10)">
              {{ formatDate(post.publishedAt) }}
            </time>
          </span>
          <span v-if="showUpdated">
            更新：
            <time :datetime="post.updatedAt.slice(0, 10)">{{ formatDate(post.updatedAt) }}</time>
          </span>
          <span>{{ post.readingMinutes }} 分鐘閱讀</span>
        </div>
        <BlogShare :title="post.title" :url="articleUrl" class="mt-7" />
      </div>
    </header>

    <div class="wrap-narrow">
      <ResponsiveImage
        :src="post.cover.src"
        :alt="post.cover.alt"
        sizes="(min-width: 820px) 760px, 92vw"
        priority
        class="mt-10 aspect-[16/9] w-full object-cover"
      />
    </div>

    <div
      class="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,760px)_240px] lg:justify-center"
    >
      <div>
        <!-- eslint-disable-next-line vue/no-v-html -- 內文已以 sanitize-html 消毒（sanitizeArticleHtml），只保留文章標籤 -->
        <div class="prose-tcm" v-html="html" />

        <aside
          class="mt-12 border-l-2 border-blush bg-blush-bg/70 px-6 py-5 text-[14px] leading-7 text-muted"
        >
          本文只作一般健康教育用途，不能取代註冊中醫師或醫生的面診、診斷與治療。
        </aside>

        <section class="mt-10 border border-line bg-white p-6" aria-labelledby="author-title">
          <p class="text-xs tracking-[0.12em] text-blush-ink">作者</p>
          <h2
            id="author-title"
            class="mt-2 font-serif text-xl font-bold tracking-[0.08em] text-cocoa"
          >
            {{ post.authorName }}
          </h2>
          <p class="mt-3 text-sm leading-7 text-muted">
            由潘巧儀註冊中醫主理，分享中醫婦科、產後調理、美容、減肥修身、皮膚、消化與起居飲食知識。
          </p>
        </section>

        <BlogShare :title="post.title" :url="articleUrl" class="mt-10" />

        <ArticleQuestion :title="post.title" :url="articleUrl" />

        <p class="mt-10">
          <NuxtLink :to="`/blog/category/${post.category.slug}`" class="text-link">
            ← 返回{{ post.category.name }}
          </NuxtLink>
        </p>
      </div>
      <BlogSidebar class="h-fit lg:sticky lg:top-28" />
    </div>

    <section
      v-if="related?.items.length"
      class="section bg-stone pt-14 md:pt-16"
      aria-labelledby="related-title"
    >
      <div class="wrap">
        <h2
          id="related-title"
          class="font-serif text-2xl font-bold tracking-[0.1em] text-cocoa md:text-3xl"
        >
          相關文章
        </h2>
        <ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="item in related.items" :key="item.slug">
            <PostCard :post="item" />
          </li>
        </ul>
      </div>
    </section>
  </article>
</template>
