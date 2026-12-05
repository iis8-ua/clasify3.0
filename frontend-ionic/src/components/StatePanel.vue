<template>
  <div v-if="estado === 'loading'" class="state-panel" role="status">
    <ion-spinner name="crescent" />
    <p>{{ mensaje || 'Cargando…' }}</p>
  </div>

  <div v-else-if="estado === 'error'" class="state-panel state-panel--error" role="alert">
    <ion-text color="danger">
      <h3>{{ titulo || 'No se ha podido cargar la información' }}</h3>
    </ion-text>
    <p>{{ mensaje }}</p>
    <ion-button v-if="reintentar" fill="outline" @click="$emit('reintentar')">Reintentar</ion-button>
  </div>

  <div v-else-if="estado === 'empty'" class="state-panel" role="status">
    <ion-text color="medium">
      <h3>{{ titulo || 'No hay resultados' }}</h3>
    </ion-text>
    <p>{{ mensaje }}</p>
  </div>

  <slot v-else />
</template>

<script setup>
import { IonButton, IonSpinner, IonText } from '@ionic/vue'

defineProps({
  estado: { type: String, default: 'success' },
  mensaje: { type: String, default: '' },
  titulo: { type: String, default: '' },
  reintentar: { type: Function, default: null }
})

defineEmits(['reintentar'])
</script>
