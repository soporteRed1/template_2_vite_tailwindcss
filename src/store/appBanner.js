import { defineStore } from 'pinia'
import { axiosIns, hostname } from '@/libs/axios'

export const useBannerStore = defineStore('banner', {
  state: () => ({
    banners: [],
  }),
  
  actions: {
    async getBanners() {
      try {
        const res = await axiosIns.get(`api/banners/listado?code=${hostname}`)
        const { banners } = res.data.data
        this.banners = banners
        return banners
      } catch (err) {
        console.error(err)
      }
    }
  }
})
