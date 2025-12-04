<template>
  <div class="metaDataInmueble border-b border-gray-200 pb-4 mb-4">
    <div class="preciosInmueble mb-5">
      <div class="valor venta flex flex-col mb-4" v-if="detail.selling_price">
        <span class="label text-base block mb-1.5 text-gray-600">Venta:</span>
        <b class="text-3xl leading-none text-[var(--tm-color)]">{{ formatPrice(detail.selling_price) }}</b>
      </div>
      <div class="valor alquiler flex flex-col mb-4" v-if="detail.rental_price">
        <span class="label text-base block mb-1.5 text-gray-600">Alquiler:</span>
        <b class="text-3xl leading-none text-[var(--tm-color)]">{{ formatPrice(detail.rental_price) }}</b>
      </div>
      <div v-if="validAdmin(detail.precio_administracion)" class="valor alquiler flex flex-col mb-4">
        <span class="label text-base block mb-1.5 text-gray-600">Admistración:</span>
        <b class="valor text-3xl leading-none text-[var(--tm-color)]">{{ formatPrice(detail.precio_administracion) }}</b>
      </div>
    </div>
    <div class="metaInmueble text-sm mt-5">
      <div class="meta tipo flex mt-1" v-show="detail.tipo_inmueble">
        <span class="label text-gray-600">Tipo de inmueble:</span>
        <span class="value ml-auto pl-2 font-medium">{{ detail.tipo_inmueble?.tipo }}</span>
      </div>
      <div class="meta tipo flex mt-1" v-show="detail.tipo_negocio">
        <span class="label text-gray-600">Tipo de negocio:</span>
        <span class="value ml-auto pl-2 font-bold">{{ detail.tipo_negocio?.tipo }}</span>
      </div>
      <div class="meta tipo flex mt-1 pt-1.5 border-t border-gray-200" v-if="detail.ciudad_id && detail.estado_id">
        <span class="label text-gray-600">Ubicación:</span>
        <span class="value ml-auto pl-2 font-medium">{{ detail.ciudad_id.name }}, {{ detail.estado_id.name }}</span>
      </div>
      <div class="anoConstrucion my-5 py-2.5 px-9 bg-gray-200 text-center text-base font-semibold rounded">
        Año de construccion: {{ detail.ano_construcion }}
      </div>
    </div>
    <div class="agenteInmueble flex flex-col items-center pt-4 border-t border-gray-200 mt-4">
      <!-- <figure v-if="detail.created_by.userdata.foto_persona" class="fotoAgenteInmueble w-full max-w-[180px] mb-2.5">
        <img class="img-fluid block mx-auto w-full h-auto rounded-full shadow-sm" :src="detail.created_by.userdata.foto_persona" alt="">
      </figure> -->
      <div class="nombreAgenteInmueble capitalize text-2xl font-normal text-center leading-snug">
        <!-- {{ detail.created_by.userdata.primer_nombre }} -->
        <span class="cargo block leading-none text-[0.65em] uppercase font-bold text-[var(--tm-cop)] mt-1">Agente inmobiliario</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  detail: {
    type: Object,
    required: true
  }
})

const validAdmin = (precio) => {
  const precioInt = parseInt(precio)
  return precioInt && precioInt > 0
}

const formatPrice = (value) => {
  let precio = parseInt(value)
  let divisa = Intl.NumberFormat("es-CO")
  precio = divisa.format(precio)
  return `$ ${precio} COP`
}
</script>

<style scoped>
.sideBarInmueble .metaDataInmueble .anoConstrucion {
  margin: 20px -35px;
  border-radius: 0;
}
</style>
