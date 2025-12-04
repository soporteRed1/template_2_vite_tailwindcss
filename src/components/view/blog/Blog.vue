<template>
  <section id="Blog" class="sectionTemplate py-10 bg-white relative z-10">
    <div class="container mx-auto px-4 w-full max-w-[340px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] xxl:max-w-[1320px]">
      <div class="flex flex-wrap -mx-4">
        <div class="w-full px-4">
          <h2 class="titleDefault flex flex-col mb-9 text-4xl uppercase font-bold items-center after:content-[''] after:block after:w-20 after:border-b-4 after:border-[var(--tm-color)] after:mt-1.5">Blog</h2>
        </div>
      </div>
      <div class="flex flex-wrap -mx-4 justify-center">
        <div v-for="(item, index) in blogsList" :key="item.id" class="w-full md:w-1/2 lg:w-1/3 px-4 mb-8 flex flex-col">
          <BlogItem :item="item" :index="index"/>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import BlogItem from "./BlogItem.vue"
import { useBlogStore } from '@/store/appBlog'

const blogStore = useBlogStore()
const blogsList = computed(() => blogStore.list)

onMounted(() => {
  blogStore.getBlogs()
})
</script>
