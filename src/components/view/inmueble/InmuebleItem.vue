<template>
  <div
    class="InmuebleItem flex flex-col flex-grow h-full transition-transform duration-300 ease-out hover:-translate-y-1"
  >
    <router-link
      :to="{
        name: 'inmuebles-detalle',
        params: { slug: item.slug },
      }"
      class="InmuebleItemWrapper flex flex-col flex-grow overflow-hidden rounded-xl border border-gray-200 relative bg-white text-inherit no-underline h-full shadow-sm hover:shadow-lg hover:border-black transition-all duration-300"
    >


      <!-- Thumbnail con overlay hover -->
      <div class="thumbnail-container relative overflow-hidden">
        <figure
          class="thumbnailInmuebleItem relative pt-[65%] m-0 overflow-hidden group"
          :class="{ default: !item.inmueble_imagenes.length }"
        >
          <!-- Badges Overlay (Attached to left) -->
          <div class="badgesInmuebleItem absolute top-3 left-0 z-10 gap-2 flex flex-col">
            <span class="badge-item tipo inline-flex items-center py-1.5 px-3 rounded-r-lg rounded-l-none text-xs font-semibold text-white shadow-md bg-gradient-to-br from-amber-500 to-orange-600">
              {{ item.tipo_inmueble.tipo }}
            </span>
            <span class="badge-item tipoNegocio inline-flex items-center py-1.5 px-3 rounded-r-lg rounded-l-none text-xs font-semibold text-white shadow-md bg-gradient-to-br from-emerald-500 to-emerald-600">
              {{ item.tipo_negocio.tipo }}
            </span>
          </div>

          <img
            :src="
              item.inmueble_imagenes.length > 0
                ? imgStorageURL(item.inmueble_imagenes[0].url)
                : configuracion.logo
            "
            :alt="item.titulo_inmueble"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-400 group-hover:scale-110"
            :class="{
              'object-contain p-[15%]': !item.inmueble_imagenes.length,
            }"
          />

          <!-- Shadow effect at bottom -->
          <div
            class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          ></div>
        </figure>
      </div>

      <!-- Contenido -->
      <div class="content-wrapper flex flex-col flex-grow p-5">
        <!-- Title with maximum of two lines -->
        <h3
          class="tituloInmuebleItem text-lg mb-3 leading-tight font-semibold capitalize text-gray-800 line-clamp-2"
        >
          {{ item.titulo_inmueble.toLowerCase() }}
        </h3>

        <!-- Location with icon -->
        <div
          class="property-location flex items-center gap-1.5 text-sm text-gray-500 mb-4"
          v-if="getCiudadEstado(item)"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="shrink-0 opacity-70"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>{{ getCiudadEstado(item) }}</span>
        </div>

        <!-- Elegant dividing line -->
        <div
          class="divider w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-4"
        ></div>

        <!-- Price highlighted in solid-color box -->
        <div class="price-container mb-4">
          <div
            v-if="item.selling_price"
            class="price-box bg-emerald-600 text-white py-3 px-4 rounded-lg text-center mb-2"
          >
            <div class="price-label text-xs font-medium mb-1 opacity-90">
              VENTA
            </div>
            <div class="price-amount font-bold text-xl">
              {{ formatPrice(item.selling_price) }}
            </div>
          </div>
          <div
            v-if="item.rental_price"
            class="price-box bg-blue-600 text-white py-3 px-4 rounded-lg text-center mb-2"
          >
            <div class="price-label text-xs font-medium mb-1 opacity-90">
              ALQUILER
            </div>
            <div class="price-amount font-bold text-lg">
              {{ formatPrice(item.rental_price) }}
            </div>
          </div>
          <div
            v-if="validAdmin(item.precio_administracion)"
            class="price-box bg-gray-600 text-white py-3 px-4 rounded-lg text-center"
          >
            <div class="price-label text-xs font-medium mb-1 opacity-90">
              ADMINISTRACIÓN
            </div>
            <div class="price-amount font-bold text-lg">
              {{ formatPrice(item.precio_administracion) }}
            </div>
          </div>
        </div>

        <!-- Feature labels in 2x2 grid -->
        <div class="features-grid grid grid-cols-2 gap-4 mb-4">
          <div class="feature-item flex flex-col items-center">
            <span class="feature-label text-xs font-semibold text-gray-700 mb-1"
              >HAB.</span
            >
            <span class="feature-value text-sm font-bold text-gray-800">{{
              item.habitaciones
            }}</span>
          </div>

          <div class="feature-item flex flex-col items-center">
            <span class="feature-label text-xs font-semibold text-gray-700 mb-1"
              >BAÑOS</span
            >
            <span class="feature-value text-sm font-bold text-gray-800">{{
              item.banos
            }}</span>
          </div>

          <div
            class="feature-item flex flex-col items-center"
            v-if="item.cantidad_parqueadero"
          >
            <span class="feature-label text-xs font-semibold text-gray-700 mb-1"
              >PARQ.</span
            >
            <span class="feature-value text-sm font-bold text-gray-800">{{
              item.cantidad_parqueadero
            }}</span>
          </div>

          <div
            class="feature-item flex flex-col items-center"
            v-if="item.pisos"
          >
            <span class="feature-label text-xs font-semibold text-gray-700 mb-1"
              >PISOS</span
            >
            <span class="feature-value text-sm font-bold text-gray-800">{{
              item.pisos
            }}</span>
          </div>
        </div>

        <!-- Lot area on secondary card with soft red background and black hover effect -->
        <div
          class="area-card bg-gray-100 transition-colors duration-300 py-3 px-4 rounded-lg border border-red-100 mt-auto"
        >
          <div class="flex items-center gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="text-black-300 hover:text-white"
            >
              <path
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"
              ></path>
              <path
                d="M8 5a2 2 0 012-2h4a2 2 0 012 2v0M8 5a2 2 0 012-2h4a2 2 0 012 2v0"
              ></path>
            </svg>
            <div class="area-info">
              <span class="area-value font-semibold text-sm"
                >{{ item.area_lote }} m²</span
              >
              <span class="area-label text-xs opacity-75 block"
                >Área del lote</span
              >
            </div>
          </div>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup>
import { imgStorageURL } from "@/core/helpers";
import { useConfiguracion } from "@/composables/useConfiguracion";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const { configuracion } = useConfiguracion();

const getCiudadEstado = (item) => {
  return item.ciudad_id ? item.ciudad_id.name + ", " + item.estado_id.name : "";
};

const validAdmin = (precio) => {
  const precioInt = parseInt(precio);
  return precioInt && precioInt > 0;
};

const formatPrice = (value) => {
  let precio = parseInt(value);
  let divisa = Intl.NumberFormat("es-CO");
  precio = divisa.format(precio);
  return `$ ${precio} COP`;
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
</script>
