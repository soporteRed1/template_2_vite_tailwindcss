<template>
  <form @submit.prevent="onSubmit" class="contactForm flex flex-col">
    <div class="flex flex-wrap -mx-3 mb-4">
      <div 
        v-for="(item, prop) in inputs" 
        :key="prop" 
        class="w-full px-3 mb-4"
        :class="item.attr.label.class === 'col-12' ? 'w-full' : (item.attr.label.class === 'col-12 col-md-6' ? 'md:w-1/2' : '')"
      >
        <label :for="item.attr.input.id" class="block text-gray-700 text-sm font-bold mb-2">
          {{ item.attr.label.label }}
        </label>
        
        <input 
          v-if="item.component === 'b-form-input'"
          v-model="item.value"
          :type="item.attr.input.type"
          :id="item.attr.input.id"
          :required="item.attr.input.required"
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-[var(--tm-color)]"
        >
        
        <textarea
          v-else-if="item.component === 'b-form-textarea'"
          v-model="item.value"
          :id="item.attr.input.id"
          :required="item.attr.input.required"
          :rows="item.attr.input.rows"
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-[var(--tm-color)]"
        ></textarea>
      </div>
    </div>
    
    <div class="mb-6">
      <label class="inline-flex items-center">
        <input type="checkbox" class="form-checkbox h-5 w-5 text-[var(--tm-color)]" required name="TyC" id="TyC" value="true">
        <span class="ml-2 text-sm text-gray-700">Acepto la política de tratamiento de datos personales</span>
      </label>
    </div>
    
    <button 
      type="submit" 
      class="bg-[var(--tm-color)] hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300"
      :class="btn && btn.class ? btn.class : 'mr-auto'"
    >
      {{ btn ? btn.text : 'Enviar' }}
    </button>
  </form>
</template>

<script setup>
import { inject } from 'vue'
import { useUserdata } from '@/composables/useUserdata'
import { useFormStore } from '@/store/appForm'
import Swal from 'sweetalert2'

const props = defineProps(['btn', 'inputs', 'api', 'modal', 'id_property'])

const { userdata } = useUserdata()
const formStore = useFormStore()

const onSubmit = async () => {
  const { api, inputs, id_property, modal } = props
  let data = { id_user: userdata.value.id }
  
  if (id_property) {
    Object.assign(data, { id_property })
  }

  for (let prop in inputs) {
    Object.assign(data, { [prop]: inputs[prop].value })
  }

  try {
    await formStore.sendForm({ api, data })
    
    for (let prop in inputs) {
      inputs[prop].value = null
    }

    Swal.fire(modal)
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Lo sentimos algo ocurrio intentalo mas tarde',
      showCloseButton: true,
      confirmButtonText: 'Cerrar',
    })
  }
}
</script>

<style scoped>
[for="TyC"] {
  font-size: 13px;
}
</style>
