<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Anuncios</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Abrir filtros" @click="mostrarFiltros = true">
            <ion-icon :icon="optionsOutline" />
          </ion-button>
          <ion-button aria-label="Crear anuncio" @click="irACrear">
            <ion-icon :icon="addOutline" />
          </ion-button>
          <ion-button aria-label="Cerrar sesión" @click="cerrarSesion">
            <ion-icon :icon="logOutOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-refresher slot="fixed" @ion-refresh="refrescar">
        <ion-refresher-content />
      </ion-refresher>

      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargarPrimera">
        <ion-list>
          <AnuncioCard
            v-for="anuncio in anuncios"
            :key="anuncio.id"
            :anuncio="anuncio"
            :categoria-nombre="categorias.nombreDe(anuncio.id_categoria)"
            @abrir="abrirDetalle"
          />
        </ion-list>

        <ion-infinite-scroll :disabled="!hayMas" @ion-infinite="cargarMas">
          <ion-infinite-scroll-content loading-text="Cargando más anuncios…" />
        </ion-infinite-scroll>
      </StatePanel>
    </ion-content>

    <ion-toast
      :is-open="toast.abierto"
      :message="toast.mensaje"
      :color="toast.color"
      :duration="2500"
      @did-dismiss="toast.abierto = false"
    />

    <ion-modal :is-open="mostrarFiltros" @did-dismiss="mostrarFiltros = false">
      <ion-header>
        <ion-toolbar>
          <ion-title>Buscar y filtrar</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="mostrarFiltros = false">Cerrar</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <ion-searchbar v-model="filtros.texto" placeholder="Buscar por título o descripción" />
        <ion-list>
          <ion-item>
            <ion-select v-model="filtros.categoria" label="Categoría" placeholder="Todas" interface="popover">
              <ion-select-option value="">Todas</ion-select-option>
              <ion-select-option v-for="categoria in categorias.items" :key="categoria.id" :value="categoria.id">
                {{ categoria.nombre }}
              </ion-select-option>
            </ion-select>
          </ion-item>
          <ion-item>
            <ion-select v-model="filtros.estado" label="Estado" interface="popover">
              <ion-select-option value="disponible">Disponible</ion-select-option>
              <ion-select-option value="vendido">Vendido</ion-select-option>
              <ion-select-option value="todos">Todos</ion-select-option>
            </ion-select>
          </ion-item>
          <ion-item>
            <ion-select v-model="filtros.orden" label="Orden" interface="popover">
              <ion-select-option value="fecha_desc">Más recientes</ion-select-option>
              <ion-select-option value="fecha_asc">Más antiguos</ion-select-option>
              <ion-select-option value="precio_desc">Mayor precio</ion-select-option>
              <ion-select-option value="precio_asc">Menor precio</ion-select-option>
            </ion-select>
          </ion-item>
        </ion-list>
        <div class="acciones">
          <ion-button fill="clear" @click="limpiarFiltros">Limpiar</ion-button>
          <ion-button @click="aplicarFiltros">Aplicar</ion-button>
        </div>
      </ion-content>
    </ion-modal>
  </ion-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonList,
  IonModal,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import { addOutline, logOutOutline, optionsOutline } from 'ionicons/icons'
import AnuncioCard from '../components/AnuncioCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { anunciosService } from '../services/anunciosService'
import { useCategoriasStore } from '../stores/categorias'
import { useLogout } from '../composables/useLogout'

const router = useRouter()
const categorias = useCategoriasStore()
const cerrarSesion = useLogout()

const anuncios = ref([])
const estado = ref('loading')
const mensajeError = ref('')
const pagina = ref(1)
const paginas = ref(0)
const cargando = ref(false)
const mostrarFiltros = ref(false)
const toast = reactive({ abierto: false, mensaje: '', color: 'danger' })
const filtros = reactive({
  texto: '',
  categoria: '',
  estado: 'disponible',
  orden: 'fecha_desc'
})
const filtrosAplicados = reactive({ ...filtros })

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
    const respuesta = await anunciosService.listar({ ...filtrosAplicados, pagina: numero, limite: 20 })
    anuncios.value = reemplazar ? respuesta.datos : [...anuncios.value, ...respuesta.datos]
    pagina.value = respuesta.paginacion.pagina
    paginas.value = respuesta.paginacion.paginas
    estado.value = anuncios.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    if (reemplazar) {
      estado.value = 'error'
      mensajeError.value = error?.mensaje ?? 'No se ha podido cargar el listado.'
    } else {
      toast.mensaje = error?.mensaje ?? 'No se ha podido cargar la página siguiente.'
      toast.abierto = true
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

function aplicarFiltros() {
  Object.assign(filtrosAplicados, filtros)
  mostrarFiltros.value = false
  cargarPrimera()
}

function limpiarFiltros() {
  filtros.texto = ''
  filtros.categoria = ''
  filtros.estado = 'disponible'
  filtros.orden = 'fecha_desc'
  aplicarFiltros()
}

function abrirDetalle(id) {
  router.push(`/tabs/anuncios/${id}`)
}

function irACrear() {
  router.push('/tabs/anuncios/nuevo')
}
</script>
