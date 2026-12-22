<template>
  <aside class="border border-line bg-white p-6" aria-label="診所與醫師資料">
    <nav>
      <ul class="space-y-3">
        <li>
          <NuxtLink
            to="/clinic"
            class="flex min-h-11 items-center justify-between border-b border-line pb-3 font-serif text-lg font-bold tracking-[0.08em] text-cocoa hover:text-rose"
          >
            診所資料
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/doctors"
            class="flex min-h-11 items-center justify-between font-serif text-lg font-bold tracking-[0.08em] text-cocoa hover:text-rose"
          >
            醫師資料
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>
