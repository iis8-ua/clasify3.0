<template>
  <ion-app>
    <ion-router-outlet />
    <div v-if="sinConexion" class="sin-conexion" role="status">
      Sin conexión. Comprueba tu red para seguir usando Clasify.
    </div>
  </ion-app>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { IonApp, IonRouterOutlet } from '@ionic/vue'

const sinConexion = ref(!navigator.onLine)

function actualizarConexion() {
  sinConexion.value = !navigator.onLine
}

onMounted(() => {
  window.addEventListener('online', actualizarConexion)
  window.addEventListener('offline', actualizarConexion)
})

onUnmounted(() => {
  window.removeEventListener('online', actualizarConexion)
  window.removeEventListener('offline', actualizarConexion)
})
</script>
