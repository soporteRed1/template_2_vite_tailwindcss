<template>
  <section id="Banner" class="sectionTemplate py-0 relative">
    <div class="slider relative flex m-0 overflow-hidden" ref="slider">
      <div v-if="banners.length > 0" class="wrapperSlick block w-full p-0 shrink-0">
        <div 
          class="banner-container relative flex-col justify-center w-full hidden" 
          v-for="(item, index) in banners" 
          :key="item.id"
          :class="{ 'active': index === posBanner }"
        >
          <picture>
            <source media="(min-width:992px)" :srcset="(item.imagen) ? item.imagen : 'https://res.cloudinary.com/dppmjy7uj/image/upload/v1676564836/banners-template/laptop.jpg'">
            <source media="(min-width:700px)" :srcset="(item.imagen) ? item.imagen : 'https://res.cloudinary.com/dppmjy7uj/image/upload/v1676565646/banners-template/tablet.jpg'">
            <img class="img-banner block w-full h-[110%] object-fill min-h-[160px]" :srcset="(item.imagen) ? item.imagen : 'https://res.cloudinary.com/dppmjy7uj/image/upload/v1676565923/banners-template/movil.jpg'" alt="Banner">
          </picture>
          <div class="overlay absolute inset-0 bg-gradient-to-tr from-black to-transparent mix-blend-multiply md:bg-gradient-to-t"></div>
          <div class="content-banner absolute ml-[70px] z-10 text-white text-xl w-1/2 max-w-[800px] flex flex-col bottom-16 hidden md:flex">
            <h2 class="title-banner text-5xl leading-tight mb-4 w-full after:content-[''] after:block after:border-b-4 after:border-[var(--tm-color)] after:w-8 after:mt-1.5 lg:text-[2.2em]">{{ item.titulo }}</h2>
            <div class="text-banner text-lg leading-relaxed lg:text-base lg:leading-relaxed" v-html="recortar(item.descripcion)"></div>
            <div class="link-banner mt-8 lg:mt-4">
              <a class="btn bg-[var(--tm-color)] text-white py-2 px-5 leading-none border-none font-semibold uppercase text-lg lg:text-[0.9em]" :href="item.enlace">Ver más</a>
            </div>
          </div>
        </div>
        
        <!-- Controls -->
        <a class="carousel-control-prev button-carrousel absolute top-0 bottom-0 left-0 flex items-center justify-center p-0 text-center border-0 hover:outline-none hover:no-underline focus:outline-none focus:no-underline w-[5%] cursor-pointer z-20" role="button" @click="prevImage()">
          <span class="carousel-control-prev-icon inline-block bg-no-repeat w-5 h-5" aria-hidden="true" style="background-image: url('data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'%23fff\' viewBox=\'0 0 8 8\'%3e%3cpath d=\'M5.25 0l-4 4 4 4 1.5-1.5-2.5-2.5 2.5-2.5-1.5-1.5z\'/%3e%3c/svg%3e');"></span>
          <span class="sr-only">Previous</span>
        </a>
        <a class="carousel-control-next button-carrousel absolute top-0 bottom-0 right-0 flex items-center justify-center p-0 text-center border-0 hover:outline-none hover:no-underline focus:outline-none focus:no-underline w-[5%] cursor-pointer z-20" role="button" @click="nextImage()">
          <span class="carousel-control-next-icon inline-block bg-no-repeat w-5 h-5" aria-hidden="true" style="background-image: url('data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'%23fff\' viewBox=\'0 0 8 8\'%3e%3cpath d=\'M2.75 0l-1.5 1.5 2.5 2.5-2.5 2.5 1.5 1.5 4-4-4-4z\'/%3e%3c/svg%3e');"></span>
          <span class="sr-only">Next</span>
        </a>
        
        <!-- Dots -->
        <div class="carousel__dots absolute bottom-[15px] z-10 w-full flex justify-center list-none p-0 m-0">
          <button 
            v-for="(item, index) in banners" 
            :key="'dot-'+index"
            class="carousel__dot h-[6px] w-[15px] m-1 rounded-[2px] shadow-sm transition-all duration-400 bg-white border-0 p-0 cursor-pointer"
            :class="{ 'w-[22px] bg-[var(--tm-color)]': index === posBanner }"
            @click="posBanner = index"
          ></button>
        </div>
      </div>
      
      <div v-else class="w-full">
        <div class="wrapperSlick block w-full p-0 shrink-0">
          <div class="banner-container relative flex flex-col justify-center w-full">
            <picture class="image-banner">
              <source media="(min-width:992px)" srcset="https://res.cloudinary.com/dppmjy7uj/image/upload/v1676564836/banners-template/laptop.jpg">
              <source media="(min-width:700px)" srcset="https://res.cloudinary.com/dppmjy7uj/image/upload/v1676565646/banners-template/tablet.jpg">
              <img class="img-banner block w-full h-[110%] object-fill" srcset="https://res.cloudinary.com/dppmjy7uj/image/upload/v1676565923/banners-template/movil.jpg" alt="Banner">
            </picture>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBannerStore } from '@/store/appBanner'

const bannerStore = useBannerStore()
const posBanner = ref(0)

const banners = computed(() => bannerStore.banners)

const recortar = (value) => {
  const length = 50
  if (!value) return ''
  value = value.toString()
  if (value.length > length) {
    return value.substring(0, length) + '...'
  } else {
    return value
  }
}

const nextImage = () => {
  if (posBanner.value < banners.value.length - 1) {
    posBanner.value++
  } else {
    posBanner.value = 0
  }
}

const prevImage = () => {
  if (posBanner.value > 0) {
    posBanner.value--
  } else {
    posBanner.value = banners.value.length - 1
  }
}

const autoImage = () => {
  setInterval(() => {
    nextImage()
  }, 5000) // Increased to 5s for better UX
}

onMounted(() => {
  bannerStore.getBanners().then(() => {
    if (banners.value.length > 1) {
      autoImage()
    }
  })
})
</script>

<style scoped>
.active {
  display: flex !important;
}
</style>
