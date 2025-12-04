<template>
  <section id="MainHeader" class="sticky top-0 z-50">
    <header class="header flex items-center bg-white shadow-md h-[90px] md:h-[70px]">
      <div class="container mx-auto px-4 w-full max-w-[1320px]">
        <div class="flex items-center justify-between">
          <div class="flex-none">
            <figure class="logo-header mb-0">
              <router-link class="menu-link" :to="{ name: links[0].name }">
                <img :src="configuracion.logo" class="img-fluid h-[70px] md:max-h-[50px] w-auto" alt="">
              </router-link>
            </figure>
          </div>
          <div class="flex-none ml-auto">
            <nav class="nav-menu" :class="{'active': menu}">
              <ul class="menu flex flex-col lg:flex-row m-0 p-0 list-none text-base leading-snug">
                <li class="menu-item" v-for="(item, i) in links" :key="i">
                  <router-link 
                    class="menu-link flex px-5 py-2.5 text-gray-800 font-normal hover:text-[var(--tm-color)] transition-colors" 
                    :to="item.hash ? `${item.path}${item.hash}` : item.path"
                    @click="menu = false"
                  >
                    {{item.text}}
                  </router-link>
                </li>
              </ul>
            </nav>
            <button @click="menuMobile" class="btn-mobile lg:hidden flex items-center justify-center w-8 h-8 text-2xl border border-gray-400/60 rounded bg-transparent hover:text-[var(--tm-cop)] transition-all duration-400">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="w-5 h-5 fill-current"><path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useConfiguracion } from '@/composables/useConfiguracion'

const { configuracion } = useConfiguracion()
const router = useRouter()

const menu = ref(false)
const links = router.options.routes.filter(r => r.text) // Filter routes that have text property

const menuMobile = () => {
  menu.value = !menu.value
}
</script>

<style scoped>
@media(max-width: 1023px){
  .nav-menu {
    position: absolute;
    right: 0;
    top: 100%;
    margin-top: 10px;
    margin-right: 20px;
    transition: all ease 0.4s;
    transform-origin: right top;
    transform: scale(0);
    pointer-events: none;
    z-index: 100;
  }
  .nav-menu.active{
    transform: scale(1);
    pointer-events: auto;
  }

  .menu {
    width: 80vw;
    max-width: 280px;
    background: #fff;
    box-shadow: 3px 3px 10px #00000026;
    border-top: 4px solid var(--tm-cop);
    padding: 15px 25px;
  }

  .menu .menu-item + .menu-item {
    border-top: 1px solid #ebe9f1;
  }
}
</style>
