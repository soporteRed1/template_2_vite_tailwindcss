<template>
  <div id="SliderInmuebleDetail" class="w-full">
    <div class="slider relative mb-1" ref="slider">
      <div 
        v-for="(item, i) in items" 
        :key="i" 
        class="f-carousel__slide w-full p-0"
        :data-src="imgStorageURL(item.url)"
        data-fancybox="gallery"
      >
        <figure class="imageSlider relative pt-[50%] overflow-hidden m-0">
          <img :src="imgStorageURL(item.url)" alt="" class="absolute inset-0 w-full h-full object-cover">
        </figure>
      </div>
    </div>
    
    <div class="sliderThumbnails" ref="sliderThumbnails">
      <div 
        v-for="(item, i) in items" 
        :key="i" 
        class="f-carousel__slide w-24 p-1 opacity-50 transition-opacity duration-300 [&.is-nav-selected]:opacity-100"
      >
        <figure class="imageSlider relative pt-[60%] overflow-hidden m-0">
          <img :src="imgStorageURL(item.url)" alt="" class="absolute inset-0 w-full h-full object-cover rounded">
        </figure>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Carousel } from "@fancyapps/ui"
import "@fancyapps/ui/dist/fancybox/fancybox.css"
import "@fancyapps/ui/dist/carousel/carousel.css"
import "@fancyapps/ui/dist/carousel/carousel.thumbs.css"
import { Thumbs } from "@fancyapps/ui/dist/carousel/carousel.thumbs.esm.js"
import { imgStorageURL } from "@/core/helpers"

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const slider = ref(null)
const sliderThumbnails = ref(null)

onMounted(() => {
  const mainCarousel = new Carousel(slider.value, {
    Dots: false,
  })

  new Carousel(sliderThumbnails.value, {
    Sync: {
      target: mainCarousel,
    },
    Dots: false,
    Navigation: false,
    center: true,
    slidesPerPage: 1,
    infinite: false,
  }, { Thumbs })
})
</script>

<style scoped>
/* Fancybox overrides if needed */
</style>
