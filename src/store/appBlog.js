import { defineStore } from 'pinia'
import { axiosIns, hostname } from '@/libs/axios'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    grid: {
      data: [],
      overlay: false,
      total: 1,
      per_page: 1,
    },
    list: [],
  }),
  
  actions: {
    async getBlogs() {
      if (this.grid.data.length === 0) {
        try {
          const res = await axiosIns.get(`api/blogs/listado?code=${hostname}`)
          const { blogs } = res.data.data
          Object.assign(this.grid, blogs)
          this.list = blogs.data.slice(0, 3)
          return blogs
        } catch (err) {
          console.error(err)
          return err
        }
      }
    }
  }
})
