<script setup lang="ts">
import manifest from '#shared/image-manifest.json'
import type { ImageRef } from '#shared/types/api'

// 宣傳單張：整張顯示不裁切；點擊在新分頁開啟最大尺寸原圖（單張文字多，手機可用雙指放大閱讀）
defineProps<{ flyers: ImageRef[] }>()

function fullSize(src: string) {
  const widths = (manifest as Record<string, { widths: number[] }>)[src]?.widths ?? [800]
  return `/images/${src}-${widths.at(-1)}.webp`
}
</script>

<template>
  <ul class="grid gap-8 lg:grid-cols-2">
    <li v-for="f in flyers" :key="f.src">
      <figure>
        <a
          :href="fullSize(f.src)"
          target="_blank"
          rel="noopener"
          class="group block overflow-hidden border border-blush bg-paper shadow-sm"
        >
          <ResponsiveImage
            :src="f.src"
            :alt="f.alt"
            sizes="(min-width: 1024px) 560px, 92vw"
            class="w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span class="sr-only">（在新分頁開啟大圖）</span>
        </a>
        <figcaption class="mt-3 text-center text-[13.5px] text-muted">
          點擊單張可開啟大圖
        </figcaption>
      </figure>
    </li>
  </ul>
</template>
