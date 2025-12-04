<template>
  <div class="blogContent">
    <picture class="imageBlogDetail block mb-5" v-if="detail && detail.image">
      <source media="(min-width:768px)" :srcset="detail.image">
      <img class="img-fluid w-full h-auto rounded" :src="detail.image" :alt="detail.titulo">
    </picture>
    <h2 class="titleBlogDetail text-2xl md:text-3xl font-bold mb-2 mt-5 text-gray-800" v-if="detail">{{ detail.titulo }}</h2>
    <div class="dateBlogDetail text-sm text-gray-500 mb-5 opacity-75" v-if="detail">
      {{ formatDateString(detail.created_at) }}
    </div>
    <div class="contentBlogDetail text-gray-700 leading-relaxed" v-if="detail" v-html="detail.contenido"></div>
    <div v-else class="text-center py-10">
      <p>Cargando...</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '@/store/appBlog'
import { formtDate } from "@/core/helpers"

const route = useRoute()
const blogStore = useBlogStore()

const detail = computed(() => {
  if (!blogStore.blogs.grid.data) return null
  return blogStore.blogs.grid.data.find(item => item.slug == route.params.slug)
})

const formatDateString = (date) => {
  if (!date) return ''
  const fDate = formtDate(date)
  return `${fDate.mes} ${fDate.dia} de ${fDate.año}`
}

onMounted(() => {
  if (!blogStore.blogs.grid.data || blogStore.blogs.grid.data.length === 0) {
    blogStore.getBlogs()
  }
})
</script>

<style scoped>
/* Add specific styles for blog content if needed */
:deep(.contentBlogDetail p) {
  margin-bottom: 1rem;
}
</style>
