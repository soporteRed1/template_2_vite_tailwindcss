<template>
  <article class="BlogItem flex flex-col flex-grow overflow-hidden bg-white rounded shadow-md h-full">
    <div class="wrapperBlog flex flex-col flex-grow h-full">
      <router-link
        :to="{
          name: 'blog-detalle',
          params: { slug: item.slug },
        }"
        class="linkBlog flex flex-col flex-grow text-inherit no-underline relative h-full group"
      >
        <div class="imageBlog relative pt-[60%] md:pt-[45%]">
          <picture class="thumbnailBlog absolute inset-0 w-full h-full">
            <template v-if="item.image">
              <source
                v-if="index === 0"
                media="(min-width:768px)"
                :srcset="item.image"
              />
              <source v-else media="(min-width:768px)" :srcset="item.image" />
              <img :src="item.image" :alt="item.titulo" class="w-full h-full object-cover object-center" />
            </template>
            <template v-else>
              <source media="(min-width:768px)" :srcset="configuracion.logo" />
              <img :src="configuracion.logo" :alt="item.titulo" class="w-full h-full object-contain p-[15%]" />
            </template>
          </picture>
          
          <!-- Gradient overlay for first item on desktop -->
          <div v-if="index === 0 && item.image" class="hidden md:block absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
        </div>
        
        <div class="dateBlog absolute top-0 right-5 flex flex-col text-white bg-[var(--tm-color)] backdrop-hue-rotate-30 leading-none text-center uppercase font-bold p-1.5 rounded-b shadow-sm z-10">
          <span class="mounth text-xs">{{ formtDate(item.created_at).mes.slice(0, 3) }}</span>
          <span class="day text-2xl">{{ formtDate(item.created_at).dia }}</span>
        </div>
        
        <div 
          class="contentBlog flex flex-col flex-grow p-5 md:p-9 transition-colors"
          :class="{'md:absolute md:bottom-0 md:w-full md:text-white md:bg-black/55 md:pt-20 md:bg-gradient-to-t md:from-black/80 md:to-transparent': index === 0 && item.image}"
        >
          <h3 class="titleBlog text-xl leading-tight mb-3 font-semibold line-clamp-1">{{ item.titulo }}</h3>
          <div class="textBlog leading-relaxed line-clamp-2 text-sm opacity-90">
            {{ clearTag(item.contenido) }}
          </div>
          <span class="viewMore block pt-5 mt-auto underline opacity-85 group-hover:text-[var(--tm-color)] transition-colors" :class="{'md:group-hover:text-white': index === 0 && item.image}">Leer mas →</span>
        </div>
      </router-link>
    </div>
  </article>
</template>

<script setup>
import { imgStorageURL, formtDate } from "@/core/helpers"
import { useConfiguracion } from '@/composables/useConfiguracion'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  index: Number,
})

const { configuracion } = useConfiguracion()

const clearTag = (value) => {
  if (!value) return ''
  let str = value.replace( /(<([^>]+)>)/ig, '')
  str = str.replace(/&nbsp;/ig,' ')
  return str
}
</script>

<style scoped>
.backdrop-hue-rotate-30 {
  filter: hue-rotate(30deg);
}
</style>
