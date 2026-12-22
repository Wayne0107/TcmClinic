<script setup lang="ts">
import { doctorInfo } from '~/utils/clinic-info'

useSiteSeo({
  title: '醫師資料｜聖儀堂中醫診所',
  description: '聖儀堂中醫診所醫師資料。',
  exact: true,
  path: '/doctors',
})
</script>

<template>
  <div>
    <PageHero eyebrow="DOCTORS" title="醫師資料" :breadcrumbs="[{ name: '醫師資料' }]" />
    <section class="section bg-stone pt-12 md:pt-16">
      <div class="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div class="space-y-8">
          <article
            v-for="doctor in doctorInfo"
            :key="doctor.name"
            class="border border-line bg-white p-6 md:p-8"
          >
            <div class="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
              <ResponsiveImage
                v-if="doctor.photo"
                :src="doctor.photo.src"
                :alt="doctor.photo.alt"
                sizes="(min-width: 768px) 220px, 80vw"
                class="arch aspect-[4/5] w-full max-w-[220px] object-cover object-top"
              />
              <div>
                <h2 class="font-serif text-2xl font-bold tracking-[0.08em] text-cocoa">
                  {{ doctor.displayName }}
                </h2>
                <p class="mt-2 text-[15px] text-blush-ink">{{ doctor.headline }}</p>
                <p
                  v-for="paragraph in doctor.bio"
                  :key="paragraph"
                  class="mt-5 text-[15px] leading-8"
                >
                  {{ paragraph }}
                </p>
                <ul class="mt-6 space-y-2 text-[14.5px] leading-7">
                  <li v-for="highlight in doctor.highlights" :key="highlight" class="flex gap-2">
                    <span aria-hidden="true" class="text-blush">✿</span>
                    <span>{{ highlight }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
        <BlogSidebar class="h-fit lg:sticky lg:top-28" />
      </div>
    </section>
  </div>
</template>
