<template>
  <div id="InmueblesStore">
    <router-view />
    <HeaderPage title="Inmuebles" />

    <!-- Backdrop para cerrar filtro en mobile -->
    <div
      v-if="openFiltro"
      class="filter-backdrop fixed inset-0 bg-black/50 z-[1045] backdrop-blur-[2px] animate-fadeIn md:hidden"
      @click="toggleFiltro"
    ></div>

    <div class="container mx-auto px-4 w-full max-w-[1320px] section-page py-10">
      <!-- Header con título y botón filtros -->
      <div class="page-header mb-6 pb-4 border-b-2 border-gray-200">
        <div class="flex items-center justify-between">
          <div class="col">
            <h2 class="sub-title text-2xl md:text-3xl uppercase font-bold text-gray-600 tracking-wide m-0">Propiedades</h2>
          </div>
          <div class="col-auto">
            <button
              @click="toggleFiltro"
              class="btn-toggle-filter inline-flex items-center gap-2 py-2.5 px-5 font-semibold text-sm md:text-base border-2 border-gray-300 rounded-md transition-all duration-300 hover:scale-105"
              :class="{'bg-[var(--tm-color)] border-[var(--tm-color)] text-white': openFiltro, 'bg-white text-gray-700 hover:border-gray-400': !openFiltro}"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="transition-transform duration-300 group-hover:scale-110">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              <span class="hidden md:inline">{{ openFiltro ? 'Ocultar' : 'Mostrar' }} Filtros</span>
              <span class="md:hidden">Filtros</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Panel de Filtros -->
      <transition
        enter-active-class="transition duration-300 ease-out origin-top"
        enter-from-class="transform -translate-y-4 opacity-0 scale-y-95"
        enter-to-class="transform translate-y-0 opacity-100 scale-y-100"
        leave-active-class="transition duration-200 ease-in origin-top"
        leave-from-class="transform translate-y-0 opacity-100 scale-y-100"
        leave-to-class="transform -translate-y-4 opacity-0 scale-y-95"
      >
        <div
          v-show="openFiltro"
          class="filtros-panel bg-white rounded-xl shadow-lg mb-8 overflow-hidden border border-gray-200 md:relative md:z-0 fixed top-0 left-0 right-0 bottom-0 z-[1050] md:h-auto md:max-h-none h-full max-h-screen md:overflow-visible overflow-y-auto"
        >
          <div class="filtros-wrapper p-6 md:p-8 min-h-screen md:min-h-0">
            <div class="filtros-header flex justify-between items-center mb-6 pb-4 border-b-2 border-gray-200 md:hidden">
              <h3 class="filtros-title text-xl font-bold text-gray-600 uppercase tracking-wide m-0">Filtrar propiedades</h3>
              <button
                class="btn-close-filtros flex items-center justify-center bg-transparent border-0 text-3xl text-gray-500 p-0 w-9 h-9 cursor-pointer transition-all duration-200 rounded-lg hover:text-red-500 hover:bg-gray-100 hover:rotate-90"
                type="button"
                @click.stop="toggleFiltro"
                aria-label="Cerrar filtros"
              >
                <span>&times;</span>
              </button>
            </div>
            <div class="filtros-content">
              <Filtro
                v-model:overlay="inmueblesData.overlay"
                @close-filter="toggleFiltro"
              />
            </div>
          </div>
        </div>
      </transition>

      <!-- Contenido principal - Listado -->
      <div class="main-content relative min-h-[200px]">
        <!-- Loading Overlay -->
        <div v-if="inmueblesData.overlay" class="absolute inset-0 bg-white/80 z-50 flex items-center justify-center rounded-lg backdrop-blur-sm">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--tm-color)]"></div>
        </div>
        
        <Pagination class="-mx-3" :data="inmueblesData" inmueble />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, computed } from 'vue'
import HeaderPage from '@/components/layout/HeaderPage.vue'
import Pagination from '@/components/layout/Pagination.vue'
import Filtro from '@/components/layout/Filter.vue'
import { useInmueblesStore } from '@/store/appInmuebles'

const inmueblesStore = useInmueblesStore()
const openFiltro = ref(false)

const inmueblesData = computed(() => inmueblesStore.inmuebles)

const toggleFiltro = () => {
  openFiltro.value = !openFiltro.value
}

watch(openFiltro, (isOpen) => {
  if (window.innerWidth <= 767) {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

onMounted(() => {
  inmueblesStore.getInmuebles()
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fadeIn {
  animation: fadeIn 0.3s ease;
}
</style>
