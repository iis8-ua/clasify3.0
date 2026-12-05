<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Página no encontrada</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h2>No hemos encontrado esa página</h2>
      <p>La dirección no existe o el recurso ya no está disponible.</p>
      <ion-button @click="volver">Volver al inicio</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function volver() {
  router.replace('/')
}
</script>
