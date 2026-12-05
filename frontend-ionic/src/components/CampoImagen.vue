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
    <ion-button v-if="esNativo" fill="outline" :disabled="deshabilitado" @click="tomarFoto">
      Hacer foto
    </ion-button>
    <ion-button fill="outline" :disabled="deshabilitado" @click="abrirSelector">
      {{ modelValue || imagenActual ? 'Cambiar imagen' : 'Seleccionar imagen' }}
    </ion-button>
    <ion-note v-if="error || errorCamara" color="danger">{{ error || errorCamara }}</ion-note>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Capacitor } from '@capacitor/core'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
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
const errorCamara = ref('')
const esNativo = Capacitor.isNativePlatform()

const previsualizacion = computed(() => urlLocal.value || urlImagen(props.imagenActual))

function abrirSelector() {
  input.value?.click()
}

function seleccionar(evento) {
  const archivo = evento.target.files?.[0] ?? null
  if (urlLocal.value?.startsWith('blob:')) {
    URL.revokeObjectURL(urlLocal.value)
  }
  urlLocal.value = archivo ? URL.createObjectURL(archivo) : null
  errorCamara.value = ''
  emit('update:modelValue', archivo)
}

async function tomarFoto() {
  errorCamara.value = ''
  try {
    const foto = await Camera.getPhoto({
      quality: 80,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
      promptLabelPhoto: 'Elegir de la galería',
      promptLabelPicture: 'Hacer foto',
      promptLabelCancel: 'Cancelar'
    })
    if (!foto.webPath) {
      return
    }
    const respuesta = await fetch(foto.webPath)
    const blob = await respuesta.blob()
    const extension = foto.format === 'jpeg' ? 'jpg' : foto.format
    const archivo = new File([blob], `foto.${extension}`, { type: blob.type || `image/${foto.format}` })
    urlLocal.value = foto.webPath
    emit('update:modelValue', archivo)
  } catch (error) {
    const mensaje = String(error?.message ?? '')
    if (mensaje.toLowerCase().includes('cancel')) {
      return
    }
    errorCamara.value = 'No se ha podido usar la cámara. Puedes elegir una imagen de la galería o del dispositivo.'
  }
}

watch(() => props.imagenActual, () => {
  if (!props.modelValue) {
    urlLocal.value = null
  }
})

onBeforeUnmount(() => {
  if (urlLocal.value?.startsWith('blob:')) {
    URL.revokeObjectURL(urlLocal.value)
  }
})
</script>
