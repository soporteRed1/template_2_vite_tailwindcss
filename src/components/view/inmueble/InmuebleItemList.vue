<template>
  <div class="InmuebleItemList bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-300">
    <router-link
      :to="{
        name: 'inmuebles-detalle',
        params: {slug: item.slug}
      }"
      class="flex gap-4 no-underline text-inherit"
    >
      <!-- Thumbnail -->
      <div class="thumbnail-container flex-shrink-0 w-32 h-24 overflow-hidden rounded-lg">
        <img
          :src="item.inmueble_imagenes.length > 0 ? imgStorageURL(item.inmueble_imagenes[0].url) : configuracion.logo"
          :alt="item.titulo_inmueble"
          loading="lazy"
          class="w-full h-full object-cover"
          :class="{'object-contain p-2': !(item.inmueble_imagenes.length)}"
        >
      </div>

      <!-- Content -->
      <div class="flex-grow min-w-0">
        <div class="flex items-start justify-between gap-4">
          <!-- Main Info -->
          <div class="flex-grow min-w-0">
            <!-- Badges -->
            <div class="flex gap-2 mb-2">
              <span class="badge-item tipo inline-flex items-center py-1 px-2 rounded-md text-xs font-semibold text-white bg-gradient-to-br from-amber-500 to-orange-600">
                {{item.tipo_inmueble.tipo}}
              </span>
              <span class="badge-item tipoNegocio inline-flex items-center py-1 px-2 rounded-md text-xs font-semibold text-white bg-gradient-to-br from-emerald-500 to-emerald-700">
                {{item.tipo_negocio.tipo}}
              </span>
            </div>

            <!-- Price - Highlighted -->
            <div class="property-price mb-2">
              <div v-if="item.selling_price" class="precio-item venta">
                <span class="price-amount font-bold text-lg text-emerald-600">{{ formatPrice(item.selling_price) }}</span>
                <span class="price-label text-xs text-gray-500 ml-1">Venta</span>
              </div>
              <div v-if="item.rental_price" class="precio-item alquiler">
                <span class="price-amount font-bold text-base text-blue-600">{{ formatPrice(item.rental_price) }}</span>
                <span class="price-label text-xs text-gray-500 ml-1">Alquiler</span>
              </div>
            </div>

            <!-- Title -->
            <h3 class="tituloInmuebleItem text-lg font-semibold text-gray-800 line-clamp-1 mb-2">{{ item.titulo_inmueble.toLowerCase() }}</h3>

            <!-- Location -->
            <div class="property-location flex items-center gap-1.5 text-sm text-gray-500 mb-3" v-if="getCiudadEstado(item)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0 opacity-70">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{{getCiudadEstado(item)}}</span>
            </div>

            <!-- Features Grid -->
            <div class="property-features flex flex-wrap gap-2 mb-3">
              <div class="feature-item flex items-center gap-2 py-1.5 px-2.5 bg-gray-50 rounded-md">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gray-500">
                  <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                <div class="feature-content">
                  <span class="feature-value font-semibold text-xs text-gray-800">{{item.habitaciones}}</span>
                  <span class="feature-label text-xs text-gray-500 ml-1">Hab.</span>
                </div>
              </div>

              <div class="feature-item flex items-center gap-2 py-1.5 px-2.5 bg-gray-50 rounded-md">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gray-500">
                  <path d="M12 2.25a.75.75 0 00-.75.75v2.25a.75.75 0 00.75.75h2.25a.75.75 0 00.75-.75V3a.75.75 0 00-.75-.75H12zM12 9a.75.75 0 00-.75.75v2.25a.75.75 0 00.75.75h2.25a.75.75 0 00.75-.75V9.75A.75.75 0 0014.25 9H12z"></path>
                </svg>
                <div class="feature-content">
                  <span class="feature-value font-semibold text-xs text-gray-800">{{item.banos}}</span>
                  <span class="feature-label text-xs text-gray-500 ml-1">Baños</span>
                </div>
              </div>

              <div class="feature-item flex items-center gap-2 py-1.5 px-2.5 bg-gray-50 rounded-md" v-if="item.cantidad_parqueadero">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gray-500">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polygon points="10,8 16,12 10,16 10,8"></polygon>
                </svg>
                <div class="feature-content">
                  <span class="feature-value font-semibold text-xs text-gray-800">{{item.cantidad_parqueadero}}</span>
                  <span class="feature-label text-xs text-gray-500 ml-1">Parq.</span>
                </div>
              </div>
            </div>

            <!-- Area Information - Always at the end -->
            <div class="flex items-center gap-2 py-2 px-3 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg border border-gray-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-gray-600">
                <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"></path>
                <path d="M8 5a2 2 0 012-2h4a2 2 0 012 2v0M8 5a2 2 0 012-2h4a2 2 0 012 2v0"></path>
              </svg>
              <div class="area-content">
                <span class="area-value font-bold text-sm text-gray-800">{{item.area_lote}} m²</span>
                <span class="area-label text-xs text-gray-500 ml-2">Área del lote</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup>
import { imgStorageURL } from "@/core/helpers"
import { useConfiguracion } from '@/composables/useConfiguracion'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const { configuracion } = useConfiguracion()

const getCiudadEstado = (item) => {
  return item.ciudad_id ? item.ciudad_id.name + ', ' + item.estado_id.name : ''
}

const formatPrice = (value) => {
  let precio = parseInt(value)
  let divisa = Intl.NumberFormat("es-CO")
  precio = divisa.format(precio)
  return `$ ${precio} COP`
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>
