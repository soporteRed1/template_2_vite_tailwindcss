<template>
  <section id="Inmueble" class="sectionTemplate py-10 bg-white relative z-10">
    <div class="container mx-auto px-4 w-full max-w-[340px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] xxl:max-w-[1320px]">
      <div class="flex flex-wrap -mx-4">
        <div class="w-full px-4">
          <h2 class="titleDefault flex flex-col mb-6 text-4xl uppercase font-bold items-center after:content-[''] after:block after:w-20 after:border-b-4 after:border-[var(--tm-color)] after:mt-1.5">Inmuebles</h2>

          <!-- View Toggle Buttons -->
          <div class="flex justify-center mb-8">
            <div class="bg-gray-100 p-1 rounded-lg flex">
              <button
                @click="toggleViewMode('grid')"
                :class="[
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2',
                  viewMode === 'grid'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                ]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7"></rect>
                  <rect x="14" y="3" width="7" height="7"></rect>
                  <rect x="14" y="14" width="7" height="7"></rect>
                  <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
                Cuadrícula
              </button>
              <button
                @click="toggleViewMode('list')"
                :class="[
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2',
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                ]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="8" y1="6" x2="21" y2="6"></line>
                  <line x1="8" y1="12" x2="21" y2="12"></line>
                  <line x1="8" y1="18" x2="21" y2="18"></line>
                  <line x1="3" y1="6" x2="3.01" y2="6"></line>
                  <line x1="3" y1="12" x2="3.01" y2="12"></line>
                  <line x1="3" y1="18" x2="3.01" y2="18"></line>
                </svg>
                Lista
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid View -->
      <div v-if="viewMode === 'grid'" class="flex flex-wrap -mx-4">
        <div v-for="item in inmueblesList" :key="item.id" class="w-full md:w-1/4 px-4 mb-8 flex flex-col">
          <InmuebleItem :item="item"/>
        </div>
      </div>

      <!-- List View -->
      <div v-else class="flex flex-col gap-4">
        <div v-for="item in inmueblesList" :key="item.id">
          <InmuebleItemList :item="item"/>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import InmuebleItem from "./InmuebleItem.vue"
import InmuebleItemList from "./InmuebleItemList.vue"
import { useInmueblesStore } from '@/store/appInmuebles'

const inmueblesStore = useInmueblesStore()
const inmueblesList = computed(() => inmueblesStore.list)
const viewMode = ref('grid') // 'grid' or 'list'

const toggleViewMode = (mode) => {
  viewMode.value = mode
}

onMounted(() => {
  inmueblesStore.getListInmuebles()
})
</script>
