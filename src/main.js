import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VueSweetalert2 from 'vue-sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)

// Global Filters (Vue 3 doesn't support filters, using globalProperties)
app.config.globalProperties.$filters = {
  precio(value) {
    let precio = parseInt(value)
    let divisa = Intl.NumberFormat("es-CO")
    precio = divisa.format(precio)
    return `$ ${precio} COP`
  },
  clearTag(value) {
    if (!value) return ''
    let str = value.replace( /(<([^>]+)>)/ig, '')
    str = str.replace(/&nbsp;/ig,' ')
    return str
  },
  lowerCase(value) {
    if (!value) return ''
    return value.toLowerCase()
  },
  urlImages(value, cloud, transform) {
    if(['', null, undefined].indexOf(value) === -1){
      let url = value.split('/')
      url = url.pop()
      url = url.split('.')
      url.pop()
      url = url.join('.')
  
      let urlFolder = ['default/', 'inmuebles/', 'users/', 'portales/', 'blogs/', 'empresas/', 'mercadeo/'],
          folder = ''
      for(let item of urlFolder){
        if(value.indexOf(item) != -1){
          folder = item
        }
      }
      return `https://res.cloudinary.com/${cloud}/image/upload/${transform + folder + url}`
    }
    return ''
  }
}

app.use(createPinia())
app.use(router)
app.use(VueSweetalert2)

// Initialize Vue Google Maps
// app.use(VueGoogleMaps, {
//   load: {
//     key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
//     libraries: 'places'
//   }
// })

app.mount('#app')
