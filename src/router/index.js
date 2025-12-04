import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/view/Home.vue'
import AboutUs from '@/components/view/AboutUs.vue'
import InmueblesView from '@/components/view/inmueble/InmueblesView.vue'
import InmueblesStore from '@/components/view/inmueble/InmueblesStore.vue'
import InmuebleDetail from '@/components/view/inmueble/InmuebleDetail/index.vue'
import BlogsView from '@/components/view/blog/BlogsView.vue'
import BlogArchive from '@/components/view/blog/BlogArchive.vue'
import BlogDetail from '@/components/view/blog/BlogDetail.vue'

const routes = [
  {
    path: '/',
    name: 'inicio',
    text: 'Inicio',
    component: Home
  },
  {
    path: '/inmuebles/',
    text: 'Inmuebles',
    name: 'inmuebles',
    redirect: { name: 'catalogo-inmuebles' },
    component: InmueblesView,
    children:[
      {
        path: 'catalogo/',
        name: 'catalogo-inmuebles',
        component: InmueblesStore,

      },
      {
        path: 'detalle/:slug',
        name: 'inmuebles-detalle',
        component: InmuebleDetail
      }
    ]
  },
  {
    path: '/blog/',
    name: 'blog',
    text: 'Blog',
    redirect: { name: 'blog-articulos' },
    component: BlogsView,
    children:[
      {
        path: 'articulos/',
        name: 'blog-articulos',
        component: BlogArchive
      },
      {
        path: 'detalle/:slug',
        name: 'blog-detalle',
        component: BlogDetail
      }
    ]
  },
  {
    path: '/sobre-nosotros/',
    name: 'sobre-nosotros',
    text: 'Sobre nosotros',
    component: AboutUs
  },
  {
    path: '/',
    hash: '#contacto',
    name: 'contacto',
    text: 'Contacto',
    component: Home
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if(to.hash){
      return{
        el: to.hash,
        behavior: 'smooth'
      }
    }else{
      return{
        top: 0
      }
    }
  },
  routes
})

export default router
