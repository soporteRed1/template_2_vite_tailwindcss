<template>
  <div id="AboutUs">
    <HeaderPage title="Sobre nosotros" />
    <div class="container mx-auto px-4 w-full max-w-[1320px] section-page py-9">
      <div class="flex justify-center">
        <div class="w-full md:w-7/12">
          <div class="flex flex-wrap my-2 -mx-4">
            <div class="w-full p-4">
              <figure v-if="configuracion.logo && configuracion.logo != 'null'" class="aboutUsLogo max-w-[200px] mx-auto mb-8">
                <img class="img-fluid block w-full h-auto" :src="configuracion.logo" alt="">
              </figure>
              <div class="aboutUsDescripcion aboutUsContent text-justify text-center-last" v-html="configuracion.descripcion"></div>
            </div>
            <div class="w-full md:w-1/2 p-4" v-if="configuracion.mision && configuracion.mision != 'null'">
              <h2 class="aboutUsSubtitle text-2xl uppercase font-bold pb-1.5 mb-2.5 border-b-2 border-[var(--tm-color)]">Misión</h2>
              <div class="aboutUsMision aboutUsContent" v-html="configuracion.mision"></div>
            </div>
            <div class="w-full md:w-1/2 p-4" v-if="configuracion.vision && configuracion.vision != 'null'">
              <h2 class="aboutUsSubtitle text-2xl uppercase font-bold pb-1.5 mb-2.5 border-b-2 border-[var(--tm-color)]">Visión</h2>
              <div class="aboutUsVision aboutUsContent" v-html="configuracion.vision"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import HeaderPage from '@/components/layout/HeaderPage.vue'
import { useConfiguracion } from '@/composables/useConfiguracion'

const { configuracion } = useConfiguracion()
</script>

<style scoped>
.text-center-last {
  text-align-last: center;
}
:deep(.aboutUsContent :last-child) {
  margin-bottom: 0;
}
</style>
