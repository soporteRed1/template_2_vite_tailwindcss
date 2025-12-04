<template>
  <GoogleMap
    :api-key="apiKey"
    style="width: 100%; height: 350px"
    :center="center"
    :zoom="16.75"
    map-type-id="terrain"
    class="rounded-lg"
  >
    <Marker :options="{ position: center, title: nombre }" />
    <InfoWindow :options="infoOptions" :opened="infoWindowOpen" @closeclick="closeInfoWindow">
      <div class="p-2">
        <h5 class="text-sm font-semibold uppercase mb-2">{{ nombre || '' }}</h5>
        <ul class="p-0 list-none m-0 text-xs" v-if="estado">
          <li class="city">{{ ciudad || '' }}, {{ estado }}</li>
        </ul>
      </div>
    </InfoWindow>
  </GoogleMap>
</template>

<script setup>
import { ref, computed } from 'vue'
import { GoogleMap, Marker, InfoWindow } from 'vue3-google-map'

const props = defineProps(['nombre', 'direccion', 'ciudad', 'estado', 'lat', 'lng'])

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyAyDq8JVgnnRbVOJWNMbagrliV6wImwyrI'
const infoWindowOpen = ref(true)

const center = computed(() => ({
  lat: props.lat ? Number(props.lat) : 4.6097,
  lng: props.lng ? Number(props.lng) : -74.0817,
}))

const infoOptions = computed(() => ({
  position: center.value,
  pixelOffset: { width: 0, height: -35 }
}))

const closeInfoWindow = () => {
  infoWindowOpen.value = false
}
</script>
