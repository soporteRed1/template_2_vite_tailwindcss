<template>
  <div id="App" v-if="state" class="min-h-screen flex flex-col font-sans text-gray-900 bg-gradient-to-br from-gray-50 to-white shadow-lg">
    <MainHeader />
    <main id="MainBody" class="flex-grow">
      <router-view></router-view>
    </main>
    <MainFooter />
    <a :href="whatsappLink" class="whatsapp-button" target="_blank" rel="noopener noreferrer">
      &#128172;
    </a>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import MainHeader from "@/components/layout/header/MainHeader.vue"
import MainFooter from "@/components/layout/footer/MainFooter.vue"
import { useConfiguracion } from '@/composables/useConfiguracion'
import { useUserdata } from '@/composables/useUserdata'
import { useAppDataStore } from '@/store/appData'

const appDataStore = useAppDataStore()
const { configuracion } = useConfiguracion()
const { userdata } = useUserdata()

const state = ref(false)
const telefono = ref("521234567890")
const mensaje = ref("Hola!! Deseo mas información: 📲✨")

const whatsappLink = computed(() => {
  const encodedMessage = encodeURIComponent(mensaje.value)
  return `https://api.whatsapp.com/send?phone=${telefono.value}&text=${encodedMessage}`
})

// Meta tags management would go here using @vueuse/head or similar
// For now, we'll just update the document title manually in the watcher or onMounted if needed
// But typically this is done per-page or via a meta manager

onMounted(async () => {
  await appDataStore.getData()
  state.value = true
})

watch(configuracion, (config) => {
  if (config) {
    telefono.value = config.celular || telefono.value
    document.documentElement.style.setProperty('--tm-color', config.color_primario || '#000000')
    document.documentElement.style.setProperty('--tm-cop', config.color_secundario || '#000000')
    document.documentElement.style.setProperty('--tm-font', config.font_color || '#000000')
    
    // Update title and other meta if needed
    document.title = config.nombre || 'Crmred'
  }
}, { deep: true })
</script>

<style>
/* Global styles are now in style.css, but component specific ones can stay here */
</style>
