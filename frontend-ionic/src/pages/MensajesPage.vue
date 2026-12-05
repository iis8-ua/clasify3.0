<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Mensajes</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-refresher slot="fixed" @ion-refresh="refrescar">
        <ion-refresher-content />
      </ion-refresher>

      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargarPrimera">
        <ion-list>
          <ion-item v-for="conversacion in conversaciones" :key="conversacion.id" button @click="abrir(conversacion.id)">
            <ion-label>
              <h2>{{ conversacion.anuncio?.titulo ?? 'Anuncio' }}</h2>
              <p>{{ conversacion.contraparte?.nombre ?? 'Usuario' }}</p>
              <p>{{ conversacion.ultimo_mensaje?.texto ?? 'Sin mensajes todavía' }}</p>
            </ion-label>
            <ion-badge v-if="conversacion.no_leidos" color="danger">{{ conversacion.no_leidos }}</ion-badge>
          </ion-item>
        </ion-list>
        <ion-infinite-scroll :disabled="!hayMas" @ion-infinite="cargarMas">
          <ion-infinite-scroll-content loading-text="Cargando más conversaciones…" />
        </ion-infinite-scroll>
      </StatePanel>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonBadge,
  IonContent,
  IonHeader,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonTitle,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import StatePanel from '../components/StatePanel.vue'
import { mensajesService } from '../services/mensajesService'

const router = useRouter()
const conversaciones = ref([])
const estado = ref('loading')
const mensajeError = ref('')
const pagina = ref(1)
const paginas = ref(0)
const cargando = ref(false)

const hayMas = computed(() => pagina.value < paginas.value)

onIonViewWillEnter(() => {
  cargarPrimera()
})

async function cargarPagina(numero, reemplazar) {
  if (cargando.value) return
  cargando.value = true
  if (reemplazar) {
    estado.value = 'loading'
    mensajeError.value = ''
  }
  try {
    const respuesta = await mensajesService.listarConversaciones({ pagina: numero, limite: 20 })
    conversaciones.value = reemplazar ? respuesta.datos : [...conversaciones.value, ...respuesta.datos]
    pagina.value = respuesta.paginacion.pagina
    paginas.value = respuesta.paginacion.paginas
    estado.value = conversaciones.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    if (reemplazar) {
      estado.value = 'error'
      mensajeError.value = error?.mensaje ?? 'No se han podido cargar los mensajes.'
    }
  } finally {
    cargando.value = false
  }
}

function cargarPrimera() {
  pagina.value = 0
  return cargarPagina(1, true)
}

async function refrescar(evento) {
  await cargarPrimera()
  evento.target.complete()
}

async function cargarMas(evento) {
  if (!hayMas.value) {
    evento.target.complete()
    return
  }
  await cargarPagina(pagina.value + 1, false)
  evento.target.complete()
}

function abrir(id) {
  router.push(`/tabs/mensajes/${id}`)
}
</script>
