<template>
  <ion-app>
    <ion-router-outlet />
    <div v-if="actualizacionDisponible" class="actualizacion" role="status">
      <span>Hay una nueva versión de Clasify.</span>
      <ion-button size="small" @click="actualizar">Actualizar</ion-button>
    </div>
    <div v-if="sinConexion" class="sin-conexion" role="status">
      Sin conexión. Comprueba tu red para seguir usando Clasify.
    </div>
  </ion-app>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { IonApp, IonButton, IonRouterOutlet } from '@ionic/vue'
import { registrarActualizacion } from './services/pwa'

const sinConexion = ref(!navigator.onLine)
const actualizacionDisponible = ref(false)
let actualizarSW = null

function actualizarConexion() {
  sinConexion.value = !navigator.onLine
}

function actualizar() {
  actualizarSW?.(true)
}

onMounted(() => {
  window.addEventListener('online', actualizarConexion)
  window.addEventListener('offline', actualizarConexion)
  actualizarSW = registrarActualizacion(() => {
    actualizacionDisponible.value = true
  })
})

onUnmounted(() => {
  window.removeEventListener('online', actualizarConexion)
  window.removeEventListener('offline', actualizarConexion)
})
</script>
