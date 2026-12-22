<script setup lang="ts">
// 麵包屑：畫面 + BreadcrumbList JSON-LD。網站只保留 Blog，起點固定為中醫文章。
const props = defineProps<{ items: { name: string; path?: string }[] }>()
const { siteUrl } = useRuntimeConfig().public
const route = useRoute()

const all = computed(() => [{ name: '中醫文章', path: '/blog' }, ...props.items])
useJsonLd(() =>
  schema.breadcrumbs(
    all.value.map((item) => ({ name: item.name, path: item.path ?? route.path })),
    siteUrl,
  ),
)
</script>

<template>
  <nav aria-label="麵包屑" class="text-[13px] tracking-[0.06em] text-muted">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
      <li
        v-for="(item, index) in all"
        :key="`${item.name}-${index}`"
        class="flex items-center gap-2"
      >
        <span v-if="index > 0" aria-hidden="true" class="text-blush">/</span>
        <NuxtLink
          v-if="item.path && index < all.length - 1"
          :to="item.path"
          class="hover:text-rose"
        >
          {{ item.name }}
        </NuxtLink>
        <span v-else aria-current="page" class="text-body">{{ item.name }}</span>
      </li>
    </ol>
  </nav>
</template>
