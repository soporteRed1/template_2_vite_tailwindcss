<template>
  <div class="flex flex-col w-full">
    <div class="flex flex-wrap -mx-3" v-if="data.data.length > 0">
      <div 
        v-for="(item, i) in data.data" 
        :key="i" 
        class="w-full md:w-1/2 p-3 flex flex-col"
        :class="{
          'lg:w-full': i === 0 && blog,
          'lg:w-1/3': inmueble || (blog && i !== 0)
        }"
      >
        <component 
          :is="blog ? BlogItem : (inmueble ? InmuebleItem : null)"
          :item="item" 
          :index="i" 
        />
      </div>
    </div>
    
    <div v-else class="p-3 w-full">
      <div class="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4" role="alert">
        <p class="font-bold">Información</p>
        <p>No hay {{ blog ? 'Blogs' : 'Inmuebles' }} registrados</p>
      </div>
    </div>

    <!-- Paginación -->
    <div class="flex justify-center mt-6" v-if="pages > 1">
      <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
        <button
          @click.prevent="prevPage"
          :disabled="pageOn === 1"
          class="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span class="sr-only">Anterior</span>
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clip-rule="evenodd" />
          </svg>
        </button>
        
        <button
          v-for="page in pages"
          :key="page"
          @click.prevent="setPage(page)"
          :class="[
            page === pageOn
              ? 'relative z-10 inline-flex items-center bg-[var(--tm-color)] px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tm-color)]'
              : 'relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
          ]"
        >
          {{ page }}
        </button>
        
        <button
          @click.prevent="nextPage"
          :disabled="pageOn === pages"
          class="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span class="sr-only">Siguiente</span>
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
          </svg>
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useStore } from 'vuex' // Note: We are using Pinia, so we need to adapt this.
import { useInmueblesStore } from '@/store/appInmuebles'
import { useBlogStore } from '@/store/appBlog'
import BlogItem from "@/components/view/blog/BlogItem.vue"
import InmuebleItem from "@/components/view/inmueble/InmuebleItem.vue"

const props = defineProps({
  blog: Boolean,
  inmueble: Boolean,
  data: {
    type: Object,
    required: true
  }
})

const inmueblesStore = useInmueblesStore()
const blogStore = useBlogStore()

const pageOn = ref(1)

const pages = computed(() => {
  return Math.ceil(props.data.total / props.data.per_page)
})

const getData = async (params) => {
  if (props.inmueble) {
    inmueblesStore.setOverlay(true)
    await inmueblesStore.getInmuebles(params)
    inmueblesStore.setOverlay(false)
  } else {
    blogStore.setOverlay(true)
    await blogStore.getBlogs(params)
    blogStore.setOverlay(false)
  }
}

const setPage = (page) => {
  pageOn.value = page
}

const nextPage = () => {
  if (pageOn.value < pages.value) {
    pageOn.value++
  }
}

const prevPage = () => {
  if (pageOn.value > 1) {
    pageOn.value--
  }
}

watch(pageOn, (newPage) => {
  if (pages.value > 1) {
    getData({ page: newPage })
  }
})

watch(pages, (newPages) => {
  if (newPages === 1) {
    pageOn.value = 1
  }
})
</script>
