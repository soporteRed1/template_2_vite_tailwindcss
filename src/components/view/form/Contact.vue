<template>
  <section id="contacto" class="sectionTemplate beforeFooter py-10 bg-white relative z-10">
    <div class="container mx-auto px-4 w-full max-w-[340px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] xxl:max-w-[1320px]">
      <div class="flex flex-wrap -mx-3">
        <div class="w-full lg:w-1/2 px-3 order-0 lg:order-1 mb-8 lg:mb-0">
          <h2 class="titleDefault flex flex-col mb-9 text-4xl uppercase font-bold items-center lg:items-start after:content-[''] after:block after:w-20 after:border-b-4 after:border-[var(--tm-color)] after:mt-1.5">Contáctanos</h2>
          <Form v-bind="form" />
        </div>
        <div class="w-full lg:w-1/2 px-3 flex flex-col">
          <Map class="flex-grow h-[350px] w-full" v-bind="map" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import Form from '@/components/view/form/Form.vue'
import Map from '@/components/layout/Map.vue'
import { useConfiguracion } from '@/composables/useConfiguracion'

const { configuracion } = useConfiguracion()

const form = ref({
  api: 'api/clientes-contactos',
  modal: {
    icon: 'success',
    title: 'Envío exitoso',
    text: 'Tu mensaje fue enviado exitosamente',
    showCloseButton: true,
    confirmButtonText: 'Cerrar',
  },
  inputs: {
    name: {
      value: null,
      component: 'b-form-input',
      attr: {
        label: {
          class: 'col-12',
          label: 'Nombre completo:',
          labelFor: 'name',
        },
        input: {
          type: 'text',
          id: 'name',
          required: true,
        }
      }
    },
    email: {
      value: null,
      component: 'b-form-input',
      attr: {
        label: {
          class: "col-12 col-md-6",
          label: "Correo electrónico:",
          labelFor: "email",
        },
        input: {
          type: 'email',
          id: 'email',
          required: true,
        }
      }
    },
    cell_phone: {
      value: null,
      component: 'b-form-input',
      attr: {
        label: {
          class: "col-12 col-md-6",
          label: "Celular:",
          labelFor: "cell_phone",
        },
        input: {
          type: 'text',
          id: 'cell_phone',
          required: true,
        }
      }
    },
    description: {
      value: null,
      component: 'b-form-textarea',
      attr: {
        label: {
          class: "col-12",
          label: "Mensaje:",
          labelFor: "description",
        },
        input: {
          type: 'text',
          id: 'description',
          required: true,
          rows: 4,
          maxRows: 8
        }
      }
    }
  },
})

const map = computed(() => {
  const { nombre, direccion, id_ciudad, id_estado, latitud, longitud } = configuracion.value || {}
  return {
    nombre,
    direccion,
    ciudad: id_ciudad ? id_ciudad.name : null,
    estado: id_estado ? id_estado.name : null,
    lat: latitud,
    lng: longitud,
  }
})
</script>
