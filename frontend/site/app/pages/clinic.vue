<script setup lang="ts">
import { clinicInfo } from '~/utils/clinic-info'

useSiteSeo({
  title: '診所資料｜聖儀堂中醫診所',
  description: clinicInfo.description,
  exact: true,
  path: '/clinic',
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="CLINIC"
      title="診所資料"
      :lead="clinicInfo.description"
      :breadcrumbs="[{ name: '診所資料' }]"
    />
    <section class="section bg-stone pt-12 md:pt-16">
      <div class="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div class="space-y-8">
          <section class="border border-line bg-white p-6 md:p-8" aria-labelledby="clinic-contact">
            <h2
              id="clinic-contact"
              class="font-serif text-2xl font-bold tracking-[0.08em] text-cocoa"
            >
              {{ clinicInfo.name }}
            </h2>
            <dl class="mt-6 space-y-4 text-[15px] leading-7">
              <div>
                <dt class="font-medium text-cocoa">電話／WhatsApp</dt>
                <dd>
                  <a :href="`tel:${clinicInfo.phoneE164}`" class="text-link">
                    {{ clinicInfo.phone }}
                  </a>
                </dd>
              </div>
              <div>
                <dt class="font-medium text-cocoa">診症時間</dt>
                <dd>{{ clinicInfo.hoursText }}</dd>
                <dd>{{ clinicInfo.closedNote }}</dd>
                <dd class="text-muted">{{ clinicInfo.hoursNote }}</dd>
              </div>
            </dl>
          </section>

          <section
            v-for="branch in clinicInfo.branches"
            :key="branch.name"
            class="border border-line bg-white p-6 md:p-8"
          >
            <h2 class="font-serif text-2xl font-bold tracking-[0.08em] text-cocoa">
              {{ branch.name }}
            </h2>
            <p class="mt-4 text-[15px] leading-7">{{ branch.address }}</p>
            <p class="mt-2 text-[15px] leading-7 text-muted">{{ branch.transport }}</p>
          </section>
        </div>
        <BlogSidebar class="h-fit lg:sticky lg:top-28" />
      </div>
    </section>
  </div>
</template>
