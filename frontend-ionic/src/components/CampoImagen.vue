<template>
  <div class="campo-imagen">
    <ion-label>Imagen opcional</ion-label>
    <div v-if="previsualizacion" class="previsualizacion">
      <ion-img :src="previsualizacion" alt="Previsualización de la imagen del anuncio" />
    </div>
    <input
      ref="input"
      class="input-oculto"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      :disabled="deshabilitado"
      @change="seleccionar"
    />
    <ion-button fill="outline" :disabled="deshabilitado" @click="abrirSelector">
      {{ modelValue || imagenActual ? 'Cambiar imagen' : 'Seleccionar imagen' }}
    </ion-button>
    <ion-note v-if="error" color="danger">{{ error }}</ion-note>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { IonButton, IonImg, IonLabel, IonNote } from '@ionic/vue'
import { urlImagen } from '../services/media'

const props = defineProps({
  modelValue: { type: Object, default: null },
  imagenActual: { type: String, default: null },
  error: { type: String, default: '' },
  deshabilitado: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])
const input = ref(null)
const urlLocal = ref(null)

const previsualizacion = computed(() => urlLocal.value || urlImagen(props.imagenActual))

function abrirSelector() {
  input.value?.click()
}

function seleccionar(evento) {
  const archivo = evento.target.files?.[0] ?? null
  if (urlLocal.value) {
    URL.revokeObjectURL(urlLocal.value)
  }
  urlLocal.value = archivo ? URL.createObjectURL(archivo) : null
  emit('update:modelValue', archivo)
}

watch(() => props.imagenActual, () => {
  if (!props.modelValue) {
    urlLocal.value = null
  }
})

onBeforeUnmount(() => {
  if (urlLocal.value) {
    URL.revokeObjectURL(urlLocal.value)
  }
})
</script>
