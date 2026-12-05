<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/perfil" text="Volver" />
        </ion-buttons>
        <ion-title>Notificaciones</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h1>Notificaciones push</h1>
      <p>Recibe avisos cuando alguien guarda tu anuncio, te escribe o te valora.</p>

      <ion-list>
        <ion-item>
          <ion-label>
            <h3>Estado</h3>
            <p>{{ estadoTexto }}</p>
          </ion-label>
        </ion-item>
      </ion-list>

      <ion-note v-if="notificaciones.error" color="danger">{{ notificaciones.error }}</ion-note>

      <ion-button
        v-if="!notificaciones.suscrito"
        expand="block"
        :disabled="!notificaciones.soportado || notificaciones.cargando"
        @click="activar"
      >
        {{ notificaciones.cargando ? 'Activando…' : 'Activar notificaciones' }}
      </ion-button>
      <ion-button
        v-else
        expand="block"
        fill="outline"
        color="danger"
        :disabled="notificaciones.cargando"
        @click="desactivar"
      >
        {{ notificaciones.cargando ? 'Desactivando…' : 'Desactivar notificaciones' }}
      </ion-button>

      <p v-if="notificaciones.permiso === 'denied'" class="aviso">
        Has denegado el permiso. Puedes revisarlo en los ajustes de notificaciones del sistema.
      </p>
      <p v-if="!notificaciones.soportado" class="aviso">
        Este dispositivo o navegador no admite notificaciones push.
      </p>
    </ion-content>

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2500" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { IonBackButton, IonButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonPage, IonTitle, IonToast, IonToolbar, onIonViewWillEnter } from '@ionic/vue'
import { useNotificacionesStore } from '../stores/notificaciones'

const notificaciones = useNotificacionesStore()
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

const estadoTexto = computed(() => {
  if (!notificaciones.soportado) return 'No soportado'
  if (notificaciones.permiso === 'denied') return 'Permiso denegado'
  if (notificaciones.permiso === 'granted') return notificaciones.suscrito ? 'Activadas' : 'Permiso concedido, sin suscripción'
  return 'Pendiente de permiso'
})

onIonViewWillEnter(() => {
  notificaciones.comprobar()
})

async function activar() {
  try {
    await notificaciones.activar()
    mostrarToast('Notificaciones activadas.')
  } catch (error) {
    mostrarToast(error?.message ?? 'No se han podido activar las notificaciones.', 'danger')
  }
}

async function desactivar() {
  try {
    await notificaciones.desactivar()
    mostrarToast('Notificaciones desactivadas.')
  } catch (error) {
    mostrarToast(error?.message ?? 'No se han podido desactivar las notificaciones.', 'danger')
  }
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
