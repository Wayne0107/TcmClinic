<script setup lang="ts">
// 文章分享：WhatsApp、Facebook 與複製連結；不載入第三方分享程式。
const props = defineProps<{ title: string; url: string }>()
const copied = ref(false)

const whatsappHref = computed(
  () => `https://wa.me/?text=${encodeURIComponent(`${props.title}\n${props.url}`)}`,
)
const facebookHref = computed(
  () => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(props.url)}`,
)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-2" aria-label="分享文章">
    <span class="mr-1 text-sm tracking-[0.08em] text-muted">分享</span>
    <a
      :href="whatsappHref"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 py-2 text-sm text-cocoa hover:border-blush hover:text-rose"
    >
      WhatsApp
    </a>
    <a
      :href="facebookHref"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 py-2 text-sm text-cocoa hover:border-blush hover:text-rose"
    >
      Facebook
    </a>
    <button
      type="button"
      class="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 py-2 text-sm text-cocoa hover:border-blush hover:text-rose"
      @click="copyLink"
    >
      {{ copied ? '已複製連結' : '複製連結' }}
    </button>
  </div>
</template>
