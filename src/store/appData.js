import { defineStore } from 'pinia'
import { axiosIns, hostname } from '@/libs/axios'

export const useAppDataStore = defineStore('appData', {
  state: () => ({
    userdata: {},
    configuracion: {},
  }),
  
  actions: {
    async getData() {
      try {
        const res = await axiosIns.get(`api/inmueble/${hostname}`)
        const { data } = res.data
        
        if (data.userdata) this.userdata = data.userdata
        if (data.configuracion) this.configuracion = data.configuracion
        
        return data
      } catch (err) {
        console.error(err)
        throw err
      }
    }
  }
})
