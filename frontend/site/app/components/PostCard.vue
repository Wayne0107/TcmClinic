<script setup lang="ts">
import type { PostSummary } from '#shared/types/api'

// 文章卡：分類、作者、日期、閱讀時間與標籤都顯示，方便由分類選單進入後辨認內容。
defineProps<{ post: PostSummary; featured?: boolean; headingLevel?: 'h2' | 'h3' }>()
</script>

<template>
  <article class="group h-full bg-white" :class="featured ? 'md:grid md:grid-cols-2' : ''">
    <NuxtLink
      :to="`/blog/${post.slug}`"
      class="block overflow-hidden"
      tabindex="-1"
      aria-hidden="true"
    >
      <ResponsiveImage
        :src="post.cover.src"
        :alt="post.cover.alt"
        :sizes="
          featured
            ? '(min-width: 768px) 560px, 90vw'
            : '(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw'
        "
        :priority="featured"
        class="aspect-[3/2] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </NuxtLink>
    <div class="p-6" :class="featured ? 'md:flex md:flex-col md:justify-center md:p-10' : ''">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs tracking-[0.06em]">
        <NuxtLink
          :to="`/blog/category/${post.category.slug}`"
          class="rounded-full bg-petal px-3 py-1 font-medium text-cocoa-2 hover:bg-blush-bg hover:text-rose"
        >
          {{ post.category.name }}
        </NuxtLink>
        <time :datetime="post.publishedAt.slice(0, 10)" class="text-blush-ink tabular-nums">
          {{ formatDate(post.publishedAt) }}
        </time>
        <span class="text-muted">{{ post.readingMinutes }} 分鐘閱讀</span>
      </div>

      <component
        :is="headingLevel ?? 'h3'"
        class="mt-3 font-sans font-bold tracking-[0.04em] text-cocoa"
        :class="featured ? 'text-2xl leading-[1.5]' : 'text-lg leading-[1.6]'"
      >
        <NuxtLink :to="`/blog/${post.slug}`" class="group-hover:text-rose">
          {{ post.title }}
        </NuxtLink>
      </component>
      <p class="mt-3 text-sm leading-[1.8] text-muted" :class="featured ? '' : 'line-clamp-3'">
        {{ post.excerpt }}
      </p>
      <p class="mt-4 text-xs tracking-[0.06em] text-muted">作者：{{ post.authorName }}</p>

      <ul v-if="post.tags.length" class="mt-4 flex flex-wrap gap-2" aria-label="文章標籤">
        <li v-for="tag in post.tags" :key="tag">
          <NuxtLink
            :to="`/blog/tag/${encodeURIComponent(tag)}`"
            class="text-xs tracking-[0.06em] text-cocoa hover:text-rose"
          >
            #{{ tag }}
          </NuxtLink>
        </li>
      </ul>

      <NuxtLink
        :to="`/blog/${post.slug}`"
        class="mt-5 inline-block text-sm font-medium tracking-[0.06em] text-cocoa hover:text-rose"
      >
        閱讀全文 →<span class="sr-only">：{{ post.title }}</span>
      </NuxtLink>
    </div>
  </article>
</template>
