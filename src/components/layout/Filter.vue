<template>
  <div class="filtro-container w-full">
    <form class="filterForm bg-transparent p-0" @submit.prevent>
      <!-- Botón cerrar (solo mobile) -->
      <div class="mobile-header md:hidden flex justify-end mb-4 pb-3 border-b-2 border-gray-200">
        <button
          class="btn-close-mobile flex items-center justify-center bg-gray-50 border-0 text-3xl leading-none text-gray-500 p-0 w-10 h-10 cursor-pointer transition-all duration-200 rounded-lg hover:text-red-500 hover:bg-red-50 hover:rotate-90"
          type="button"
          @click.stop.prevent="$emit('close-filter')"
          aria-label="Cerrar filtros"
        >
          <span>&times;</span>
        </button>
      </div>

      <!-- Grid de filtros -->
      <div class="filters-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6">
        <div
          v-for="(item, prop) in filtros"
          :key="prop"
          class="filter-group mb-0"
        >
          <label class="block font-semibold text-gray-600 mb-2 text-sm capitalize">{{ item.label }}</label>
          <component
            v-model="item.value"
            v-bind="item.props"
            :is="item.component === 'v-select' ? vSelect : item.component"
            :disabled="item.props.options ? item.props.options.length == 0 : false"
            @update:modelValue="setFilters"
            class="w-full"
            :class="{'opacity-60 cursor-not-allowed': item.props.options && item.props.options.length == 0}"
          />
        </div>
      </div>

      <!-- Botón limpiar -->
      <div class="button-container flex justify-end pt-2 border-t border-gray-200 md:flex-row flex-col gap-3">
        <button
          @click="clearFiltro"
          class="clear-button inline-flex items-center justify-center gap-2 font-semibold py-2.5 px-6 transition-all duration-300 border-2 border-[var(--tm-color)] text-[var(--tm-color)] bg-transparent hover:-translate-y-0.5 hover:shadow-md rounded-md w-full md:w-auto"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="transition-transform duration-300 group-hover:-rotate-12">
            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
          <span>Limpiar Filtros</span>
        </button>

        <!-- Botón Aplicar (solo mobile) -->
        <button
          @click.stop.prevent="$emit('close-filter')"
          class="apply-button md:hidden inline-flex items-center justify-center gap-2 font-semibold py-3 px-4 transition-all duration-300 border-2 border-[var(--tm-color)] bg-[var(--tm-color)] text-white rounded-md w-full hover:scale-105 active:scale-95"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Aplicar</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useInmueblesStore } from '@/store/appInmuebles'
import vSelect from 'vue-select'
import 'vue-select/dist/vue-select.css'

const props = defineProps(['overlay'])
const emit = defineEmits(['close-filter', 'update:overlay'])

const router = useRouter()
const route = useRoute()
const inmueblesStore = useInmueblesStore()

const timeout = ref(null)

const filtros = computed(() => inmueblesStore.filtros.filtro)

const getUbicacion = ({ id, location, prop }) => {
  inmueblesStore.getUbicacion({ id, location, prop })
}

const getInmuebles = async (data = null) => {
  inmueblesStore.setDataFilter(data)
  emit('update:overlay', true)
  await inmueblesStore.getInmuebles()
  emit('update:overlay', false)
}

const setFilters = () => {
  clearTimeout(timeout.value)
  timeout.value = setTimeout(() => {
    let body = {}
    
    for (let prop in filtros.value) {
      if (filtros.value[prop].value)
        body[prop] = filtros.value[prop].value
      else
        delete body[prop]
    }
    
    router.replace({
      query: {
        ...route.query,
        filter: Object.keys(body).length == 0 ? undefined : JSON.stringify(body)
      }
    })
    
    getInmuebles(Object.keys(body).length == 0 ? null : body)
  }, 1000)
}

const clearFiltro = () => {
  for (let prop in filtros.value)
    filtros.value[prop].value = null

  router.replace({
    query: {}
  })

  getInmuebles()
}

const resetUbicacion = (propsList, prop) => {
  let keys = [...propsList]
  let index = keys.indexOf(prop)
  
  if (prop) {
    keys.shift() // Remove first element? Logic copied from original
    // Actually original logic:
    // keys = props.map(item => item) -> copy
    // if prop: keys.shift(); keys.splice(0, index);
    // This seems to remove everything up to the current prop from the list of props to reset?
    // Let's replicate exact logic.
    // Original:
    // let keys = props.map(item => item),
    //     index = keys.indexOf(prop);
    // if (prop) {
    //     keys.shift();
    //     keys.splice(0, index);
    // }
    
    // Wait, keys.shift() removes the first element ('pais_id').
    // keys.splice(0, index) removes elements from 0 to index.
    // If prop is 'estado_id' (index 1), keys was ['pais', 'estado', 'ciudad'...].
    // shift -> ['estado', 'ciudad'...]
    // splice(0, 1) -> ['ciudad'...]
    // So it resets everything AFTER the current prop.
    
    // Re-implementing:
    keys.shift()
    keys.splice(0, index)
  }
  
  for (let key of keys) {
    if (filtros.value[key]) {
      filtros.value[key].value = null
      if (filtros.value[key].props) {
        filtros.value[key].props.options = []
      }
    }
  }
}

const watchUbicaciones = () => {
  let propsList = ['pais_id', 'estado_id', 'ciudad_id', 'zona_id', 'barrio_id']
  
  for (let prop of propsList) {
    watch(() => filtros.value[prop]?.value, (id) => {
      resetUbicacion(propsList, prop)
      
      if (prop !== propsList[propsList.length - 1] && id != null) {
        let index = propsList.indexOf(prop)
        getUbicacion({
          id,
          location: filtros.value[prop].api,
          prop: propsList[index + 1]
        })
      }
    })
  }
}

onMounted(() => {
  inmueblesStore.getFilters()
  // Initial load for Colombia (id 48)
  if (filtros.value["pais_id"]) {
      getUbicacion({ id: 48, location: filtros.value["pais_id"].api, prop: 'estado_id' })
  }
  watchUbicaciones()
})
</script>

<style>
@reference "tailwindcss";

/* Vue Select Customization for Tailwind */
.v-select {
  @apply text-sm;
}

.vs__dropdown-toggle {
  @apply border border-gray-300 rounded-md py-1 px-2 bg-white transition-all duration-200 min-h-[42px] flex items-center;
}

.vs__dropdown-toggle:hover {
  @apply border-gray-400;
}

.vs__selected {
  @apply m-0 p-0 border-0 text-gray-600 font-medium text-sm w-full overflow-hidden text-ellipsis whitespace-nowrap block;
}

.vs__search {
  @apply m-0 p-0 text-sm border-0 flex-1;
}

.vs__search::placeholder {
  @apply text-gray-400;
}

.vs__actions {
  @apply p-0 flex items-center gap-1;
}

.vs__clear,
.vs__open-indicator {
  @apply fill-gray-500;
}

.vs__clear:hover {
  @apply fill-red-500;
}

.vs--open .vs__dropdown-toggle {
  @apply border-[var(--tm-color)] ring-1 ring-[var(--tm-color)];
}

.vs__dropdown-menu {
  @apply border border-gray-300 rounded-md shadow-lg mt-1 py-1 max-h-60 z-50;
}

.vs__dropdown-option {
  @apply py-2 px-3 text-sm text-gray-600 transition-all duration-150 cursor-pointer whitespace-normal break-words;
}

.vs__dropdown-option:hover {
  @apply bg-gray-50;
}

.vs__dropdown-option--highlight {
  @apply bg-[var(--tm-color)] text-white;
}

.vs__dropdown-option--selected {
  @apply bg-gray-100 text-[var(--tm-color)] font-medium relative;
}
</style>
