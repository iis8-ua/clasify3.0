<template>
  <form class="formulario" @submit.prevent="enviar">
    <ion-list>
      <ion-item>
        <ion-input
          v-model="form.titulo"
          label="Título"
          label-placement="stacked"
          maxlength="150"
          required
          :disabled="enviando"
        />
      </ion-item>
      <ion-note v-if="errores.titulo" color="danger">{{ errores.titulo }}</ion-note>

      <ion-item>
        <ion-textarea
          v-model="form.descripcion"
          label="Descripción"
          label-placement="stacked"
          :rows="5"
          maxlength="5000"
          required
          :disabled="enviando"
        />
      </ion-item>
      <ion-note v-if="errores.descripcion" color="danger">{{ errores.descripcion }}</ion-note>

      <ion-item>
        <ion-input
          v-model="form.precio"
          label="Precio"
          label-placement="stacked"
          inputmode="decimal"
          placeholder="0,00"
          required
          :disabled="enviando"
        />
      </ion-item>
      <ion-note v-if="errores.precio" color="danger">{{ errores.precio }}</ion-note>

      <ion-item>
        <ion-select
          v-model="form.categoria"
          label="Categoría"
          label-placement="stacked"
          placeholder="Selecciona una categoría"
          :disabled="enviando"
        >
          <ion-select-option v-for="categoria in categorias" :key="categoria.id" :value="categoria.id">
            {{ categoria.nombre }}
          </ion-select-option>
        </ion-select>
      </ion-item>
      <ion-note v-if="errores.categoria" color="danger">{{ errores.categoria }}</ion-note>
    </ion-list>

    <CampoImagen
      v-model="imagen"
      :imagen-actual="valoresIniciales?.imagen"
      :error="errores.imagen"
      :deshabilitado="enviando"
    />

    <ion-note v-if="errores.general" color="danger">{{ errores.general }}</ion-note>

    <div class="acciones">
      <ion-button type="button" fill="clear" :disabled="enviando" @click="$emit('cancelar')">
        Cancelar
      </ion-button>
      <ion-button type="submit" :disabled="enviando">
        {{ enviando ? 'Guardando…' : modo === 'crear' ? 'Publicar' : 'Guardar cambios' }}
      </ion-button>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { IonButton, IonInput, IonItem, IonList, IonNote, IonSelect, IonSelectOption, IonTextarea } from '@ionic/vue'
import CampoImagen from './CampoImagen.vue'

const props = defineProps({
  valoresIniciales: { type: Object, default: () => ({}) },
  categorias: { type: Array, default: () => [] },
  modo: { type: String, default: 'crear' },
  enviando: { type: Boolean, default: false },
  errores: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['guardar', 'cancelar'])
const imagen = ref(null)
const form = reactive({
  titulo: '',
  descripcion: '',
  precio: '',
  categoria: ''
})

function cargar(valores = {}) {
  form.titulo = valores.titulo ?? ''
  form.descripcion = valores.descripcion ?? ''
  form.precio = valores.precio ?? ''
  form.categoria = valores.id_categoria ?? valores.categoria?.id ?? ''
}

watch(() => props.valoresIniciales, (valores) => cargar(valores ?? {}), { immediate: true })
watch(() => props.errores, () => {}, { deep: true })

function validar() {
  const errores = {}
  if (!form.titulo.trim()) errores.titulo = 'El título es obligatorio.'
  if (form.titulo.length > 150) errores.titulo = 'El título no puede superar 150 caracteres.'
  if (!form.descripcion.trim()) errores.descripcion = 'La descripción es obligatoria.'
  if (form.descripcion.length > 5000) errores.descripcion = 'La descripción no puede superar 5000 caracteres.'
  const precio = Number(String(form.precio).replace(',', '.'))
  if (!String(form.precio).trim()) errores.precio = 'El precio es obligatorio.'
  else if (Number.isNaN(precio) || precio < 0) errores.precio = 'El precio no es válido.'
  else if (precio > 99999999.99) errores.precio = 'El precio supera el máximo permitido.'
  else if (!/^\d+(\.\d{1,2})?$/.test(String(form.precio).replace(',', '.'))) errores.precio = 'Usa como máximo dos decimales.'
  if (!form.categoria) errores.categoria = 'Selecciona una categoría.'
  return errores
}

function enviar() {
  const errores = validar()
  if (Object.keys(errores).length > 0) {
    emit('guardar', { errores })
    return
  }
  emit('guardar', {
    valores: {
      titulo: form.titulo.trim(),
      descripcion: form.descripcion.trim(),
      precio: String(form.precio).replace(',', '.'),
      categoria: form.categoria
    },
    imagen: imagen.value
  })
}

defineExpose({
  obtenerValores: () => ({ ...form }),
  obtenerImagen: () => imagen.value
})
</script>
