<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button aria-label="Volver" @click="cancelar">
            <ion-icon :icon="arrowBackOutline" />
          </ion-button>
        </ion-buttons>
        <ion-title>Publicar anuncio</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <AnuncioForm
        :categorias="categorias.items"
        modo="crear"
        :enviando="enviando"
        :errores="errores"
        @guardar="guardar"
        @cancelar="cancelar"
      />
    </ion-content>

    <ion-alert
      :is-open="alerta.abierta"
      header="Descartar anuncio"
      message="Si sales ahora perderás los datos introducidos."
      :buttons="[
        { text: 'Seguir editando', role: 'cancel' },
        { text: 'Descartar', role: 'destructive', handler: salir }
      ]"
      @did-dismiss="alerta.abierta = false"
    />

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2500" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonAlert,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import { arrowBackOutline } from 'ionicons/icons'
import AnuncioForm from '../components/AnuncioForm.vue'
import { anunciosService } from '../services/anunciosService'
import { useCategoriasStore } from '../stores/categorias'

const router = useRouter()
const categorias = useCategoriasStore()
const enviando = ref(false)
const errores = ref({})
const alerta = reactive({ abierta: false })
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

onIonViewWillEnter(() => {
  categorias.cargar()
})

async function guardar(evento) {
  if (evento.errores) {
    errores.value = evento.errores
    return
  }
  errores.value = {}
  enviando.value = true
  try {
    const anuncio = await anunciosService.crear(evento.valores, evento.imagen)
    mostrarToast('Anuncio publicado.')
    router.replace(`/tabs/anuncios/${anuncio.id}`)
  } catch (error) {
    errores.value = error?.campo ? { [error.campo]: error.mensaje } : { general: error?.mensaje ?? 'No se ha podido publicar el anuncio.' }
  } finally {
    enviando.value = false
  }
}

function cancelar() {
  alerta.abierta = true
}

function salir() {
  router.replace('/tabs/anuncios')
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
