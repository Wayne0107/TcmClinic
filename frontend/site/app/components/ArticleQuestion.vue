<script setup lang="ts">
import { clinicInfo } from '~/utils/clinic-info'

// 文章下方留言問問題：開啟診所 WhatsApp，讓診所直接收到訊息，不在網站儲存留言。
const props = defineProps<{ title: string; url: string }>()
const question = ref('')
const whatsappHref = computed(() => {
  const message = `您好，我想就文章《${props.title}》留言問問題：\n\n${question.value.trim()}\n\n文章：${props.url}`
  return `https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(message)}`
})
const canSend = computed(() => question.value.trim().length > 0)
</script>

<template>
  <section class="mt-12 border border-line bg-white p-6" aria-labelledby="article-question-title">
    <h2
      id="article-question-title"
      class="font-serif text-xl font-bold tracking-[0.08em] text-cocoa"
    >
      留言問問題
    </h2>
    <label for="article-question" class="mt-5 block text-sm font-medium text-cocoa">
      你的問題
    </label>
    <textarea
      id="article-question"
      v-model="question"
      rows="5"
      class="mt-2 w-full border border-line bg-paper px-4 py-3 text-[15px] leading-7 text-body outline-none focus:border-blush"
      placeholder="請寫下想問的問題"
    />
    <a
      :href="canSend ? whatsappHref : undefined"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-primary mt-5"
      :class="{ 'pointer-events-none opacity-50': !canSend }"
      :aria-disabled="!canSend"
    >
      傳送到 WhatsApp
    </a>
    <p class="mt-3 text-sm leading-6 text-muted">按下後會開啟 WhatsApp，訊息會直接傳到診所。</p>
  </section>
</template>
