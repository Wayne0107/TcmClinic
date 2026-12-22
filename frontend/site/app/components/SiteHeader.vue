<script setup lang="ts">
import type { NavLink } from '~/utils/nav'

// 頂部導覽：只保留「中醫文章」，桌面版 hover／鍵盤 focus 展開分類，手機版展開分類清單。
const route = useRoute()
const open = ref(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')

const isActive = (item: NavLink) => isNavActive(item, route.path)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
watch(open, (value) => {
  if (import.meta.client) document.documentElement.style.overflow = value ? 'hidden' : ''
})
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    menuButton.value?.focus()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
  >
    <div class="wrap flex h-[68px] max-w-[1320px] items-center justify-between gap-6 md:h-20">
      <NuxtLink to="/blog" class="flex shrink-0 items-center gap-3 whitespace-nowrap">
        <img
          src="/logo-96.webp"
          alt=""
          width="44"
          height="44"
          class="size-11 rounded-full border border-line"
        />
        <span class="flex flex-col leading-tight">
          <span class="font-serif text-[19px] font-bold tracking-[0.18em] text-cocoa md:text-xl"
            >聖儀堂中醫診所</span
          >
          <span class="font-latin text-[13px] tracking-[0.12em] text-blush-ink"
            >SHENG YI TANG TCM</span
          >
        </span>
      </NuxtLink>

      <nav aria-label="主要導覽" class="hidden md:block">
        <ul class="flex items-center">
          <li v-for="item in mainNav" :key="item.to" class="group relative">
            <NuxtLink
              :to="item.to"
              class="flex items-center gap-1 rounded-full px-4 py-2 text-[15px] tracking-[0.12em] whitespace-nowrap transition-colors hover:text-rose"
              :class="isActive(item) ? 'text-rose' : 'text-slate'"
              :aria-current="route.path === item.to ? 'page' : undefined"
            >
              {{ item.label }}
              <svg
                v-if="item.children"
                aria-hidden="true"
                viewBox="0 0 20 20"
                class="size-3.5 opacity-60"
              >
                <path
                  fill="currentColor"
                  d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z"
                />
              </svg>
            </NuxtLink>
            <div
              v-if="item.children"
              class="invisible absolute top-full right-0 w-52 pt-3 opacity-0 transition-opacity duration-150 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:visible group-hover:opacity-100"
            >
              <ul
                class="border border-line border-t-2 border-t-blush bg-white p-2 shadow-[var(--shadow-soft)]"
              >
                <li v-for="child in item.children" :key="child.to">
                  <NuxtLink
                    :to="child.to"
                    class="block px-4 py-3 text-[15px] tracking-[0.08em] hover:bg-blush-bg"
                    :class="route.path === child.to ? 'font-semibold text-rose' : 'text-cocoa-2'"
                    :aria-current="route.path === child.to ? 'page' : undefined"
                  >
                    {{ child.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>

      <button
        ref="menuButton"
        type="button"
        class="grid size-11 shrink-0 place-items-center rounded-full border border-line text-cocoa md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? '關閉選單' : '開啟選單'"
        @click="open = !open"
      >
        <svg v-if="!open" aria-hidden="true" viewBox="0 0 24 24" class="size-5">
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.8"
            d="M4 7h16M4 12h16M4 17h16"
          />
        </svg>
        <svg v-else aria-hidden="true" viewBox="0 0 24 24" class="size-5">
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.8"
            d="m6 6 12 12M18 6 6 18"
          />
        </svg>
      </button>
    </div>

    <div
      v-show="open"
      id="mobile-menu"
      class="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-white md:hidden"
    >
      <nav aria-label="手機版導覽" class="wrap py-6">
        <ul class="divide-y divide-line">
          <li v-for="item in mainNav" :key="item.to" class="py-4">
            <NuxtLink :to="item.to" class="block font-serif text-lg tracking-[0.12em] text-cocoa">
              {{ item.label }}
            </NuxtLink>
            <ul v-if="item.children" class="mt-3 grid grid-cols-2 gap-2">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                  :to="child.to"
                  class="block bg-blush-bg px-4 py-3 text-[15px]"
                  :class="route.path === child.to ? 'font-semibold text-rose' : 'text-cocoa-2'"
                  :aria-current="route.path === child.to ? 'page' : undefined"
                >
                  {{ child.label }}
                </NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
