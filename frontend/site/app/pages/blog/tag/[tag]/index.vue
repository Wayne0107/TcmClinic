<script setup lang="ts">
const route = useRoute()
const tag = route.params.tag as string
</script>

<template>
  <BlogListing :page="1" :tag="tag" />
</template>
