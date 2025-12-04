import { computed } from 'vue'
import { useAppDataStore } from '@/store/appData'

export function useUserdata() {
  const appDataStore = useAppDataStore()
  
  const userdata = computed(() => appDataStore.userdata)
  
  return {
    userdata
  }
}
