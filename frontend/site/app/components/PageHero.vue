<script setup lang="ts">
// Blog 內頁頁首：麵包屑 + 英文小標 + H1 + 導言。
const props = defineProps<{
  eyebrow?: string
  title: string
  lead?: string
  breadcrumbs: { name: string; path?: string }[]
}>()
</script>

<template>
  <section class="bg-blush-bg">
    <div class="wrap py-10 md:py-16">
      <SiteBreadcrumbs :items="props.breadcrumbs" />
      <p v-if="props.eyebrow" class="eyebrow mt-8">{{ props.eyebrow }}</p>
      <h1
        :class="props.eyebrow ? 'mt-2' : 'mt-8'"
        class="font-serif text-[2rem] leading-[1.35] font-bold tracking-[0.12em] text-cocoa md:text-[2.75rem]"
      >
        {{ props.title }}
      </h1>
      <span class="mt-5 block h-px w-12 bg-blush" aria-hidden="true" />
      <p v-if="props.lead" class="mt-6 max-w-2xl text-[15.5px] leading-8 text-body md:text-[17px]">
        {{ props.lead }}
      </p>
      <slot />
    </div>
  </section>
</template>
