<script setup lang="ts">
import { BLOG_CATEGORIES, blogCategoryBySlug } from '#shared/utils/blog'

// 中醫文章列表：全部文章、分類與標籤共用同一版面，每頁 15 篇。
const props = defineProps<{ page: number; categorySlug?: string; tag?: string }>()
const PAGE_SIZE = 15

const category = props.categorySlug ? blogCategoryBySlug(props.categorySlug) : undefined
if (props.categorySlug && !category)
  throw createError({ statusCode: 404, message: '找不到文章分類', fatal: true })

const { data: posts, error } = await usePosts({
  page: props.page,
  pageSize: PAGE_SIZE,
  category: category?.slug,
  tag: props.tag,
})
if (error.value || !posts.value)
  throw createError({ statusCode: 404, message: '找不到此頁', fatal: true })

const basePath = category
  ? `/blog/category/${category.slug}`
  : props.tag
    ? `/blog/tag/${encodeURIComponent(props.tag)}`
    : '/blog'
const path = props.page > 1 ? `${basePath}/page/${props.page}` : basePath
const title = category?.name ?? (props.tag ? `#${props.tag}` : '中醫文章')
const lead = category
  ? `聖儀堂中醫診所的${category.name}文章。`
  : props.tag
    ? `標籤為「${props.tag}」的中醫文章。`
    : '分享中醫婦科、產後調理、美容、減肥修身、皮膚、消化及起居飲食知識。'

const { siteUrl } = useRuntimeConfig().public
useSiteSeo({
  title:
    props.page > 1 ? `${title}｜第 ${props.page} 頁｜聖儀堂中醫診所` : `${title}｜聖儀堂中醫診所`,
  description: lead,
  exact: true,
  path,
})
useJsonLd(() => ({
  '@type': 'CollectionPage',
  name: title,
  url: `${siteUrl}${basePath}`,
  isPartOf: { '@id': `${siteUrl}/blog#blog` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: posts.value!.items.map((post, index) => ({
      '@type': 'ListItem',
      position: (props.page - 1) * PAGE_SIZE + index + 1,
      url: `${siteUrl}/blog/${post.slug}`,
      name: post.title,
    })),
  },
}))

const featured = computed(() => (props.page === 1 ? posts.value!.items[0] : undefined))
const rest = computed(() => (featured.value ? posts.value!.items.slice(1) : posts.value!.items))
const breadcrumbs = computed(() => (category || props.tag ? [{ name: title }] : []))
</script>

<template>
  <div v-if="posts">
    <PageHero eyebrow="HEALTH JOURNAL" :title="title" :lead="lead" :breadcrumbs="breadcrumbs">
      <nav aria-label="文章分類" class="mt-8">
        <ul class="flex flex-wrap gap-2">
          <li>
            <NuxtLink
              to="/blog"
              class="inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm tracking-[0.06em] transition-colors"
              :class="
                !category && !tag
                  ? 'border-cocoa bg-cocoa text-white'
                  : 'border-line bg-white text-cocoa hover:border-blush hover:text-rose'
              "
              :aria-current="!category && !tag ? 'page' : undefined"
            >
              全部文章
            </NuxtLink>
          </li>
          <li v-for="item in BLOG_CATEGORIES" :key="item.slug">
            <NuxtLink
              :to="`/blog/category/${item.slug}`"
              class="inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm tracking-[0.06em] transition-colors"
              :class="
                category?.slug === item.slug
                  ? 'border-cocoa bg-cocoa text-white'
                  : 'border-line bg-white text-cocoa hover:border-blush hover:text-rose'
              "
              :aria-current="category?.slug === item.slug ? 'page' : undefined"
            >
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </PageHero>

    <section class="section bg-stone pt-12 md:pt-16" :aria-label="`${title}列表`">
      <div class="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div>
          <template v-if="posts.items.length">
            <PostCard v-if="featured" :post="featured" featured heading-level="h2" class="mb-8" />
            <ul v-if="rest.length" class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <li v-for="post in rest" :key="post.slug">
                <PostCard :post="post" heading-level="h2" />
              </li>
            </ul>
            <PaginationNav
              :page="posts.page"
              :total-pages="Math.ceil(posts.totalCount / posts.pageSize)"
              :base-path="basePath"
            />
          </template>
          <p v-else class="bg-white px-6 py-16 text-center text-muted">這個分類暫時未有文章。</p>
        </div>
        <BlogSidebar class="h-fit lg:sticky lg:top-28" />
      </div>
    </section>
  </div>
</template>
