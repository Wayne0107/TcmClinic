<script setup lang="ts">
// 頁尾只保留 Blog 分類與文章免責提示，不再顯示診所服務、聯絡或預約內容。
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-slate text-on-slate">
    <div class="wrap grid gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:py-20">
      <div>
        <h2 class="font-serif text-lg font-semibold tracking-[0.14em]">聖儀堂中醫診所</h2>
        <p class="mt-1 font-latin text-sm tracking-[0.08em] text-slate-muted">SHENG YI TANG TCM</p>
        <p class="mt-4 max-w-md text-sm leading-[1.9] text-slate-muted">
          分享中醫婦科、產後調理、美容、減肥修身、皮膚、消化與起居飲食知識。
        </p>
      </div>

      <nav aria-labelledby="footer-categories">
        <h2 id="footer-categories" class="text-sm tracking-[0.14em] text-blush">文章分類</h2>
        <ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
          <li>
            <NuxtLink to="/blog" class="hover:text-blush">全部文章</NuxtLink>
          </li>
          <li v-for="link in blogCategoryLinks" :key="link.to">
            <NuxtLink :to="link.to" class="hover:text-blush">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-white/10">
      <div class="wrap space-y-3 py-6 text-xs leading-6 text-slate-muted">
        <p>本站文章只作一般健康教育用途，不能取代註冊中醫師或醫生的面診、診斷與治療。</p>
        <p>© {{ year }} 聖儀堂中醫診所</p>
      </div>
    </div>
  </footer>
</template>
