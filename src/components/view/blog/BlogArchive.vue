<template>
  <div class="blogArchive">
    <Pagination class="-mx-3" :data="blogs.grid" :perPage="5" blog />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Pagination from '@/components/layout/Pagination.vue'
import { useBlogStore } from '@/store/appBlog'

const blogStore = useBlogStore()
const blogs = computed(() => blogStore.blogs)
</script>
