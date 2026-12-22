<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
</script>

<template>
  <BlogListing :page="1" :category-slug="slug" />
</template>
