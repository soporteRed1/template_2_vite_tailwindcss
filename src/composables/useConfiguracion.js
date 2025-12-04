import { computed } from 'vue'
import { useAppDataStore } from '@/store/appData'

export function useConfiguracion() {
  const appDataStore = useAppDataStore()
  
  const configuracion = computed(() => appDataStore.configuracion)
  
  return {
    configuracion
  }
}
