import { defineStore } from 'pinia'
import { axiosIns } from '@/libs/axios'

export const useFormStore = defineStore('form', {
  actions: {
    async sendForm({api, data}) {
      try {
        await axiosIns.post(api, data)
      } catch (err) {
        throw err
      }
    },
  }
})
