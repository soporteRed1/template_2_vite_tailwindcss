import { defineStore } from 'pinia'
import { axiosIns, hostname } from '@/libs/axios'

export const useInmueblesStore = defineStore('inmuebles', {
  state: () => ({
    detail: {},
    list: [],
    grid: {
      overlay: false,
      data: [],
      total: 1,
      per_page: 1,
    },
    filtros: {
      data: null,
      filtro: {
        titulo_inmueble: {
          label: 'Titulo',
          value: null,
          component: 'input',
          props: {
            type: 'text',
          }
        },
        id: {
          label: 'Codigo',
          value: null,
          component: 'input',
          props: {
            type: 'number',
            min: 0
          }
        },
        tipo_inmueble:{
          label: 'Tipo de Propiedad',
          value: null,
          component: 'vSelect',
          props: {
            options: [],
            label: 'tipo',
            reduce: (i) => {return i.id}
          },
        },
        tipo_negocio:{
          label: 'Tipo de Negocio',
          value: null,
          component: 'vSelect',
          props: {
            options: [],
            label: 'tipo',
            reduce: (i) => {return i.id}
          },
        },
        habitaciones: {
          label: 'Habitaciones',
          value: null,
          component: 'input',
          props: {
            type: 'number',
            min: 0
          }
        },
        banos: {
          label: 'Baños',
          value: null,
          component: 'input',
          props: {
            type: 'number',
            min: 0
          }
        },
        pais_id:{
          label: 'Paises',
          value: 48,
          api: 'states',
          component: 'vSelect',
          props: {
            options: [],
            label: 'name',
            reduce: (i) => {return i.id}
          },
        },
        estado_id:{
          label: 'Departamentos',
          value: null,
          api: 'cities',
          component: 'vSelect',
          props: {
            options: [],
            label: 'name',
            reduce: (i) => {return i.id}
          },
        },
        ciudad_id:{
          label: 'Ciudades',
          value: null,
          api: 'zonas',
          component: 'vSelect',
          props: {
            options: [],
            label: 'name',
            reduce: (i) => {return i.id}
          },
        },
        zona_id:{
          label: 'Zonas',
          value: null,
          api: 'barrio',
          component: 'vSelect',
          props: {
            options: [],
            label: 'name',
            reduce: (i) => {return i.id}
          },
        },
        barrio_id:{
          label: 'Barrios',
          value: null,
          component: 'vSelect',
          props: {
            options: [],
            label: 'name',
            reduce: (i) => {return i.id}
          },
        },
      },
    }
  }),
  
  actions: {
    async getUbicacion({id, location, prop}) {
      try {
        const res = await axiosIns.get(`api/location/${location}/${id}`)
        const { data } = res.data
        const key = Object.keys(data)
        
        this.filtros.filtro[prop].props.options = data[key[0]]
        return true
      } catch (err) {
        console.error(err)
        return false
      }
    },
    
    async getFilters() {
      try {
        const res = await axiosIns.get(`api/pagina_web/helpers-page-web`)
        const { data } = res.data
        
        this.filtros.filtro.tipo_inmueble.props.options = data.property_type
        this.filtros.filtro.tipo_negocio.props.options = data.business_type
        this.filtros.filtro.pais_id.props.options = data.countries
        
        return data
      } catch (err) {
        console.error(err)
      }
    },
    
    async getListInmuebles() {
      try {
        const res = await axiosIns({
          url: `api/pagina_web/filter/${hostname}`,
          method: 'post',
        })
        const { data } = res.data.data
        this.list = data.slice(0, 4)
        return true
      } catch (err) {
        console.error(err)
        return false
      }
    },
    
    async getInmuebles(params = {}) {
      try {
        const res = await axiosIns({
          url: `api/pagina_web/filter/${hostname}`,
          method: 'post',
          params,
          data: this.filtros.data
        })
        const inmuebles = res.data.data
        Object.assign(this.grid, inmuebles)
        return true
      } catch (err) {
        console.error(err)
        return false
      }
    },
    
    async getDetailInmuebles(slug) {
      try {
        const res = await axiosIns({
          url: `api/pagina_web/property_detail/${slug}`,
          method: 'get'
        })
        this.detail = res.data.data.inmueble
        return true
      } catch (err) {
        console.error(err)
        return false
      }
    },
  }
})
