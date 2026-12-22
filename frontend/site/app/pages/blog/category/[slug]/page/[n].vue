<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
const page = Number(route.params.n)
if (!Number.isInteger(page) || page < 2)
  throw createError({ statusCode: 404, message: '找不到此頁', fatal: true })
</script>

<template>
  <BlogListing :page="page" :category-slug="slug" />
</template>
