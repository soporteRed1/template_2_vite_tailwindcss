<template>
  <div id="InmuebleDetail">
    <HeaderPage :title="detail.titulo_inmueble" />
    <div class="container mx-auto px-4 w-full max-w-[1320px] section-page py-10">
      <div class="flex flex-wrap -mx-4">
        <div class="w-full lg:w-8/12 px-4 flex-grow">
          <div class="flex flex-wrap -mx-4">
            <div v-if="detail.inmueble_imagenes && detail.inmueble_imagenes.length > 0" class="w-full px-4 mb-3">
              <Slider :items="detail.inmueble_imagenes"></Slider>
            </div>
            <div class="w-full px-4 mb-3 lg:hidden">
              <MetaDataInmueble :detail="detail" />
            </div>
          </div>
          
          <div class="flex flex-wrap -mx-4 mb-2" v-if="detail.url_video">
            <div class="w-full px-4">
              <a 
                :href="detail.url_video" 
                target="_blank"
                class="flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300 w-full md:w-auto"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="w-5 h-5 fill-current">
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                </svg>
                <span>Ver video</span>
              </a>
            </div>
          </div>

          <div class="detalleInmueble leading-relaxed">
            <div class="col">
              <div class="wrapperDetalleInmueble descripcionGeneral">
                <h2 class="tituloDetalleInmueble text-xl uppercase font-bold mb-4 pb-1.5 border-b border-gray-200">Descripción general</h2>
                <div class="textoDetalleInmueble mb-4 text-gray-700">
                  <p v-html="detail.descripcion"></p>
                </div>
                <div class="flex flex-wrap -mx-4">
                  <div class="w-full px-4">
                    <div class="tableDetalleInmueble w-full md:columns-2 md:gap-8">
                      <div class="tableRow flex justify-between px-2 py-2 odd:bg-gray-100 border-b border-gray-100 last:border-b-0">
                        <span class="tableLablel text-gray-600">Habitaciones:</span>
                        <span class="tableValue font-semibold text-right">{{ detail.habitaciones }}</span>
                      </div>
                      <div class="tableRow flex justify-between px-2 py-2 odd:bg-gray-100 border-b border-gray-100 last:border-b-0">
                        <span class="tableLablel text-gray-600">Baños:</span>
                        <span class="tableValue font-semibold text-right">{{ detail.banos }}</span>
                      </div>
                      <div class="tableRow flex justify-between px-2 py-2 odd:bg-gray-100 border-b border-gray-100 last:border-b-0" v-if="detail.cantidad_parqueadero">
                        <span class="tableLablel text-gray-600">Parqueaderos:</span>
                        <span class="tableValue font-semibold text-right">{{ detail.cantidad_parqueadero }}</span>
                      </div>
                      <div class="tableRow flex justify-between px-2 py-2 odd:bg-gray-100 border-b border-gray-100 last:border-b-0">
                        <span class="tableLablel text-gray-600">Pisos:</span>
                        <span class="tableValue font-semibold text-right">{{ detail.pisos }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="wrapperDetalleInmueble attrGeneral mt-10">
                <h2 class="tituloDetalleInmueble text-xl uppercase font-bold mb-4 pb-1.5 border-b border-gray-200">Caracteristicas Inmueble</h2>

                <template v-for="feature in arrayFeatures" :key="feature.id">
                  <div class="mt-4 ml-2" v-if="detail[feature.namePath] && detail[feature.namePath].length > 0">
                    <h3 class="btn_feature flex justify-between items-center text-base pb-1 font-bold border-b border-[var(--tm-color)] cursor-pointer hover:opacity-80 transition-opacity" @click="handleFeature(feature)">
                      <span>{{ feature.nameMayus }}</span>
                      <svg class="size_svg h-4 text-[var(--tm-color)] mr-1 transition-transform duration-300" :class="{'rotate-180': selectFeature == feature.id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                        <path fill="currentColor" d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                      </svg>
                    </h3>
                    <ul class="attrList flex flex-wrap list-none p-0 -m-2 mt-2" v-show="selectFeature == feature.id">
                      <li class="itemAttrList flex items-center py-2 px-5 leading-relaxed border border-[var(--tm-color)] font-medium rounded m-2 text-sm text-gray-700" v-for="item in detail[feature.namePath]" :key="item.id">
                        <span class="textAttrList">{{ item.texto }}</span>
                      </li>
                    </ul>
                  </div>
                </template>
              </div>

              <div class="wrapperDetalleInmueble googleMaps mt-10">
                <h2 class="tituloDetalleInmueble text-xl uppercase font-bold mb-4 pb-1.5 border-b border-gray-200">Ubicación</h2>
                <Map v-if="detail.latitud && detail.longitud" class="flex-grow w-full h-[350px]" v-bind="map" />
              </div>

              <div class="wrapperDetalleInmueble areaGeneral mt-10">
                <h2 class="tituloDetalleInmueble text-xl uppercase font-bold mb-4 pb-1.5 border-b border-gray-200">Area del inmueble</h2>
                <div class="flex flex-wrap -mx-4">
                  <!-- Contenido del área del inmueble -->
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="w-full lg:w-4/12 px-4 flex flex-col">
          <SideBar>
            <div class="sideBarInmueble mt-8 lg:mt-0 border border-gray-200 p-5 md:p-9 rounded-md bg-white">
              <MetaDataInmueble class="hidden lg:block" :detail="detail" />
              <div class="formInmueble">
                <h3 class="title-form text-lg text-center mb-5 font-semibold">¿Te interesó este inmueble?</h3>
                <Form v-bind="form" />
              </div>
            </div>
          </SideBar>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useInmueblesStore } from '@/store/appInmuebles'
import HeaderPage from '@/components/layout/HeaderPage.vue'
import Slider from '../SliderInmuebleDetail.vue'
import Map from '@/components/layout/Map.vue'
import Form from '@/components/view/form/Form.vue'
import MetaDataInmueble from './MetaDataInmueble.vue'
import SideBar from '@/components/layout/SideBar.vue'

const route = useRoute()
const inmueblesStore = useInmueblesStore()

const detail = computed(() => inmueblesStore.detail || {})
const selectFeature = ref(null)

const arrayFeatures = [
  { id: 1, namePath: 'caracteristicas_internas', name: 'Características internas', nameMayus: 'INTERNAS' },
  { id: 2, namePath: 'caracteristicas_externas', name: 'Características externas', nameMayus: 'EXTERNAS' },
  { id: 3, namePath: 'caracteristicas_estado_construcion', name: 'Características estado construccion', nameMayus: 'ESTADO CONSTRUCCIÓN' },
  { id: 4, namePath: 'caracteristicas_tipo_fachada', name: 'Características tipo fachada', nameMayus: 'TIPO FACHADA' },
  { id: 5, namePath: 'caracteristicas_clasificacion', name: 'Características clasificación', nameMayus: 'CLASIFICACIÓN PROPIEDAD' },
  { id: 6, namePath: 'caracteristicas_orientacion', name: 'Características orientación', nameMayus: 'ORIENTACIÓN ZONA' },
  { id: 7, namePath: 'caracteristicas_ubicacion', name: 'Características ubicación', nameMayus: 'UBICACIÓN SITIOS CERCANOS' },
  { id: 8, namePath: 'caracteristicas_tarifas_adicionales_servicios_publico', name: 'Características tarifas adicionales', nameMayus: 'TARIFAS ADICIONALES' }
]

const map = computed(() => {
  const { titulo_inmueble, direccion, ciudad_id, estado_id, latitud, longitud } = detail.value
  return {
    nombre: titulo_inmueble,
    direccion,
    ciudad: ciudad_id?.name,
    estado: estado_id?.name,
    lat: latitud,
    lng: longitud,
  }
})

const form = computed(() => {
  return {
    api: 'api/clientes-interested',
    btn: { text: 'Estoy Interesado', class: 'block w-full' },
    id_property: detail.value.id,
    inputs: {
      name: {
        value: null,
        component: 'b-form-input',
        attr: {
          label: { class: 'col-12', label: 'Nombre completo:', labelFor: 'name' },
          input: { type: 'text', id: 'name', required: true }
        }
      },
      email: {
        value: null,
        component: 'b-form-input',
        attr: {
          label: { class: "col-12", label: "Correo electrónico:", labelFor: "email" },
          input: { type: 'email', id: 'email', required: true }
        }
      },
      cell_phone: {
        value: null,
        component: 'b-form-input',
        attr: {
          label: { class: "col-12", label: "Celular:", labelFor: "cell_phone" },
          input: { type: 'text', id: 'cell_phone', required: true }
        }
      },
    },
    modal: {
      title: '<span class="rol text-xl uppercase font-bold text-[var(--tm-cop)]">Agente inmobiliario</span>',
      showCloseButton: true,
      confirmButtonText: 'Cerrar',
      html: detail.value.created_by ? `
        <div class="agenteInmueble flex flex-col items-center">
          <figure class="fotoAgenteInmueble w-full max-w-[180px] mb-2.5">
            <img class="img-fluid block mx-auto w-full h-auto rounded-full shadow-sm" src="${detail.value.created_by.userdata.foto_persona}" alt="">
          </figure>
          <div class="nombreAgenteInmueble capitalize text-2xl font-normal text-center leading-snug">
            ${detail.value.created_by.userdata.primer_nombre}
            <a href="tel:${detail.value.created_by.userdata.celular_movil}" class="celular flex justify-center items-center text-xs mt-2 text-inherit no-underline">
              <span class="icon mr-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="w-3 h-3 fill-current"><path d="M320 0H64C37.5 0 16 21.5 16 48v416C16 490.5 37.5 512 64 512h256c26.5 0 48-21.5 48-48v-416C368 21.5 346.5 0 320 0zM240 447.1C240 456.8 232.8 464 224 464H159.1C151.2 464 144 456.8 144 448S151.2 432 160 432h64C232.8 432 240 439.2 240 447.1zM304 384h-224V64h224V384z"/></svg>
              </span>
              <span class="label">${detail.value.created_by.userdata.celular_movil}</span>
            </a>
            <a href="https://wa.me/57${detail.value.created_by.userdata.celular_movil}" target="_blank" class="btn-wa flex justify-center items-center normal-case text-base bg-[#56d062] text-white leading-none py-1.5 px-3 rounded mt-5 no-underline hover:opacity-90 transition-opacity">
              <span class="icon text-2xl mr-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="w-5 h-5 fill-current"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
              </span>
              <span class="label">Ir a WhatsApp</span>
            </a>
          </div>
        </div>
      ` : ''
    }
  }
})

const handleFeature = (feature) => {
  if (selectFeature.value == feature.id) {
    selectFeature.value = null
  } else {
    selectFeature.value = feature.id
  }
}

onMounted(() => {
  inmueblesStore.getDetailInmuebles(route.params.slug)
})

watch(() => route.params.slug, (newSlug) => {
  if (newSlug) {
    inmueblesStore.getDetailInmuebles(newSlug)
  }
})
</script>