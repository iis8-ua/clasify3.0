<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Favoritos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-refresher slot="fixed" @ion-refresh="refrescar">
        <ion-refresher-content />
      </ion-refresher>

      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargarPrimera">
        <ion-list>
          <AnuncioCard
            v-for="anuncio in favoritos"
            :key="anuncio.id"
            :anuncio="anuncio"
            :categoria-nombre="categorias.nombreDe(anuncio.id_categoria)"
            quitar
            @abrir="abrirDetalle"
            @quitar="confirmarQuitar"
          />
        </ion-list>
        <ion-infinite-scroll :disabled="!hayMas" @ion-infinite="cargarMas">
          <ion-infinite-scroll-content loading-text="Cargando más favoritos…" />
        </ion-infinite-scroll>
      </StatePanel>
    </ion-content>

    <ion-alert
      :is-open="alerta.abierta"
      header="Quitar de favoritos"
      :message="alerta.mensaje"
      :buttons="[
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Quitar', role: 'destructive', handler: quitar }
      ]"
      @did-dismiss="alerta.abierta = false"
    />

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2200" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonAlert,
  IonContent,
  IonHeader,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import AnuncioCard from '../components/AnuncioCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { favoritosService } from '../services/favoritosService'
import { useCategoriasStore } from '../stores/categorias'

const router = useRouter()
const categorias = useCategoriasStore()
const favoritos = ref([])
const estado = ref('loading')
const mensajeError = ref('')
const pagina = ref(1)
const paginas = ref(0)
const cargando = ref(false)
const alerta = reactive({ abierta: false, mensaje: '', id: null })
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

const hayMas = computed(() => pagina.value < paginas.value)

onIonViewWillEnter(() => {
  categorias.cargar()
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
    const respuesta = await favoritosService.listar({ pagina: numero, limite: 20 })
    favoritos.value = reemplazar ? respuesta.datos : [...favoritos.value, ...respuesta.datos]
    pagina.value = respuesta.paginacion.pagina
    paginas.value = respuesta.paginacion.paginas
    estado.value = favoritos.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    if (reemplazar) {
      estado.value = 'error'
      mensajeError.value = error?.mensaje ?? 'No se han podido cargar los favoritos.'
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

function abrirDetalle(id) {
  router.push(`/tabs/anuncios/${id}`)
}

function confirmarQuitar(anuncio) {
  alerta.id = anuncio.id
  alerta.mensaje = `¿Quieres quitar «${anuncio.titulo}» de tus favoritos?`
  alerta.abierta = true
}

async function quitar() {
  try {
    await favoritosService.quitar(alerta.id)
    favoritos.value = favoritos.value.filter((item) => item.id !== alerta.id)
    estado.value = favoritos.value.length > 0 ? 'success' : 'empty'
    mostrarToast('Eliminado de favoritos.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido quitar el favorito.', 'danger')
  }
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
