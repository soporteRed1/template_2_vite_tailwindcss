<template>
  <div class="widget-container">
    <div v-if="false" class="widget mb-4 bg-white p-6 rounded shadow-sm">
      <h3 class="title-widget text-lg font-bold mb-4 uppercase border-b border-gray-200 pb-2">
        Fecha
      </h3>
      <div class="content-widget">
        <!-- Calendar placeholder or implementation if needed -->
        <div class="p-4 text-center bg-gray-100 rounded">Calendar Widget</div>
      </div>
    </div>
    <div class="widget newsletter bg-[var(--tm-cop)] text-white p-6 rounded-md">
      <h3 class="title-widget text-lg font-bold mb-4 uppercase border-b border-white/20 pb-2">
        Suscribete
      </h3>
      <div class="content-widget">
        <Form v-bind="form" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Form from '@/components/view/form/Form.vue'

const form = ref({
  api: 'api/clientes_subscripto',
  btn: { text: 'Suscribirse', class: 'block w-full bg-white text-[var(--tm-color)] font-medium border-0 hover:bg-gray-100' },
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
          class: "col-12",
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
          class: "col-12",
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
  },
  modal: {
    icon: 'success',
    title: '¡Felicidades!',
    text: 'Te has suscrito a nuestro boletín exitosamente',
    showCloseButton: true,
    confirmButtonText: 'Cerrar',
  }
})
</script>

<style scoped>
:deep(.widget.newsletter label) {
  color: white;
}
:deep(.widget.newsletter input) {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
  color: white;
}
:deep(.widget.newsletter input::placeholder) {
  color: rgba(255, 255, 255, 0.7);
}
:deep(.widget.newsletter input:focus) {
  background: rgba(255, 255, 255, 0.2);
  border-color: white;
  box-shadow: none;
}
</style>
