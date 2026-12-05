<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/anuncios" text="Volver" />
        </ion-buttons>
        <ion-title>Perfil público</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <StatePanel :estado="estadoPerfil" :mensaje="errorPerfil" :reintentar="cargar">
        <div v-if="perfil" class="perfil-publico">
          <div class="cabecera-perfil">
            <ion-avatar>
              <div class="avatar-texto">{{ inicial }}</div>
            </ion-avatar>
            <div>
              <h1>{{ perfil.nombre }}</h1>
              <p class="detalle">{{ perfil.biografia || 'Sin biografía' }}</p>
              <p class="detalle">Alta: {{ fechaAlta }}</p>
              <p class="detalle">Valoración: {{ perfil.valoracion_media ?? 'Sin valoraciones' }} ({{ perfil.num_valoraciones ?? 0 }})</p>
            </div>
          </div>

          <div class="acciones">
            <ion-button expand="block" :disabled="!anuncios.length" @click="contactar">Contactar</ion-button>
            <ion-button expand="block" fill="outline" @click="mostrarValoracion = !mostrarValoracion">
              {{ mostrarValoracion ? 'Cancelar valoración' : 'Valorar' }}
            </ion-button>
          </div>

          <div v-if="mostrarValoracion" class="valoracion-form">
            <ion-list>
              <ion-item>
                <ion-select v-model="puntuacion" label="Puntuación" interface="popover">
                  <ion-select-option v-for="n in 5" :key="n" :value="n">{{ n }}</ion-select-option>
                </ion-select>
              </ion-item>
              <ion-item>
                <ion-textarea v-model="comentario" label="Comentario opcional" label-placement="stacked" :rows="3" :maxlength="500" />
              </ion-item>
            </ion-list>
            <ion-button expand="block" :disabled="guardandoValoracion" @click="guardarValoracion">Guardar valoración</ion-button>
          </div>

          <h2>Anuncios</h2>
          <StatePanel :estado="estadoAnuncios" :mensaje="errorAnuncios" :reintentar="cargarAnuncios">
            <ion-list>
              <AnuncioCard
                v-for="anuncio in anuncios"
                :key="anuncio.id"
                :anuncio="anuncio"
                :categoria-nombre="categorias.nombreDe(anuncio.id_categoria)"
                @abrir="abrirAnuncio"
              />
            </ion-list>
            <ion-infinite-scroll :disabled="!hayMasAnuncios" @ion-infinite="cargarMasAnuncios">
              <ion-infinite-scroll-content loading-text="Cargando más anuncios…" />
            </ion-infinite-scroll>
          </StatePanel>

          <h2>Valoraciones recibidas</h2>
          <StatePanel :estado="estadoValoraciones" :mensaje="errorValoraciones" :reintentar="cargarValoraciones">
            <ion-list>
              <ion-item v-for="valoracion in valoraciones" :key="valoracion.id">
                <ion-label>
                  <h3>{{ valoracion.autor?.nombre ?? 'Usuario' }} · {{ valoracion.puntuacion }}/5</h3>
                  <p>{{ valoracion.comentario || 'Sin comentario' }}</p>
                  <p>{{ formatearFecha(valoracion.fecha) }}</p>
                </ion-label>
                <ion-button
                  v-if="valoracion.autor?.id === session.usuario?.id"
                  fill="clear"
                  color="danger"
                  size="small"
                  @click="confirmarEliminarValoracion(valoracion)"
                >
                  Eliminar
                </ion-button>
              </ion-item>
            </ion-list>
            <ion-infinite-scroll :disabled="!hayMasValoraciones" @ion-infinite="cargarMasValoraciones">
              <ion-infinite-scroll-content loading-text="Cargando más valoraciones…" />
            </ion-infinite-scroll>
          </StatePanel>
        </div>
      </StatePanel>
    </ion-content>

    <ion-alert
      :is-open="alertaContacto.abierta"
      header="Contactar"
      message="Escribe un mensaje para iniciar la conversación."
      :inputs="[{ name: 'texto', type: 'textarea', placeholder: 'Hola, me interesa tu anuncio.' }]"
      :buttons="[
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Enviar', handler: (datos) => enviarContacto(datos.texto) }
      ]"
      @did-dismiss="alertaContacto.abierta = false"
    />

    <ion-alert
      :is-open="alertaEliminar.abierta"
      header="Eliminar valoración"
      message="¿Quieres eliminar tu valoración?"
      :buttons="[
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: eliminarValoracion }
      ]"
      @did-dismiss="alertaEliminar.abierta = false"
    />

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2500" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  IonAlert,
  IonAvatar,
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import AnuncioCard from '../components/AnuncioCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { mensajesService } from '../services/mensajesService'
import { perfilPublicoService } from '../services/perfilPublicoService'
import { valoracionesService } from '../services/valoracionesService'
import { useCategoriasStore } from '../stores/categorias'
import { useSessionStore } from '../stores/session'

const route = useRoute()
const router = useRouter()
const categorias = useCategoriasStore()
const session = useSessionStore()

const perfil = ref(null)
const estadoPerfil = ref('loading')
const errorPerfil = ref('')
const anuncios = ref([])
const estadoAnuncios = ref('loading')
const errorAnuncios = ref('')
const paginaAnuncios = ref(1)
const paginasAnuncios = ref(0)
const valoraciones = ref([])
const estadoValoraciones = ref('loading')
const errorValoraciones = ref('')
const paginaValoraciones = ref(1)
const paginasValoraciones = ref(0)
const cargandoValoraciones = ref(false)
const mostrarValoracion = ref(false)
const puntuacion = ref(5)
const comentario = ref('')
const guardandoValoracion = ref(false)
const alertaContacto = reactive({ abierta: false })
const alertaEliminar = reactive({ abierta: false, id: null })
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

const inicial = computed(() => (perfil.value?.nombre ?? '?').trim().charAt(0).toUpperCase())
const fechaAlta = computed(() => {
  if (!perfil.value?.fecha_alta) return '—'
  const fecha = new Date(perfil.value.fecha_alta)
  return Number.isNaN(fecha.getTime()) ? '—' : new Intl.DateTimeFormat('es-ES').format(fecha)
})
const hayMasAnuncios = computed(() => paginaAnuncios.value < paginasAnuncios.value)
const hayMasValoraciones = computed(() => paginaValoraciones.value < paginasValoraciones.value)

onIonViewWillEnter(() => {
  categorias.cargar()
  cargar()
})

async function cargar() {
  estadoPerfil.value = 'loading'
  errorPerfil.value = ''
  try {
    perfil.value = await perfilPublicoService.perfil(route.params.id)
    estadoPerfil.value = 'success'
    await Promise.all([cargarAnuncios(1, true), cargarValoraciones(1, true)])
  } catch (error) {
    estadoPerfil.value = error?.estado === 404 ? 'empty' : 'error'
    errorPerfil.value = error?.mensaje ?? 'No se ha podido cargar el perfil.'
  }
}

async function cargarAnuncios(numero = 1, reemplazar = true) {
  try {
    const respuesta = await perfilPublicoService.anuncios(route.params.id, { pagina: numero, limite: 20 })
    anuncios.value = reemplazar ? respuesta.datos : [...anuncios.value, ...respuesta.datos]
    paginaAnuncios.value = respuesta.paginacion.pagina
    paginasAnuncios.value = respuesta.paginacion.paginas
    estadoAnuncios.value = anuncios.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    estadoAnuncios.value = 'error'
    errorAnuncios.value = error?.mensaje ?? 'No se han podido cargar los anuncios.'
  }
}

async function cargarMasAnuncios(evento) {
  if (!hayMasAnuncios.value) {
    evento.target.complete()
    return
  }
  await cargarAnuncios(paginaAnuncios.value + 1, false)
  evento.target.complete()
}

async function cargarValoraciones(numero = 1, reemplazar = true) {
  if (cargandoValoraciones.value) return
  cargandoValoraciones.value = true
  if (reemplazar) {
    estadoValoraciones.value = 'loading'
    errorValoraciones.value = ''
  }
  try {
    const respuesta = await perfilPublicoService.valoraciones(route.params.id, {
      pagina: numero,
      limite: 20
    })
    valoraciones.value = reemplazar ? respuesta.datos : [...valoraciones.value, ...respuesta.datos]
    paginaValoraciones.value = respuesta.paginacion.pagina
    paginasValoraciones.value = respuesta.paginacion.paginas
    estadoValoraciones.value = valoraciones.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    if (reemplazar) {
      estadoValoraciones.value = 'error'
      errorValoraciones.value = error?.mensaje ?? 'No se han podido cargar las valoraciones.'
    }
  } finally {
    cargandoValoraciones.value = false
  }
}

async function cargarMasValoraciones(evento) {
  if (!hayMasValoraciones.value) {
    evento.target.complete()
    return
  }
  await cargarValoraciones(paginaValoraciones.value + 1, false)
  evento.target.complete()
}

function abrirAnuncio(id) {
  router.push(`/tabs/anuncios/${id}`)
}

function contactar() {
  if (!anuncios.value.length) return
  alertaContacto.abierta = true
}

async function enviarContacto(texto) {
  if (!texto?.trim() || !anuncios.value.length) return
  try {
    const respuesta = await mensajesService.iniciar(anuncios.value[0].id, texto.trim())
    router.push(`/tabs/mensajes/${respuesta.conversacion?.id ?? respuesta.id}`)
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido iniciar la conversación.', 'danger')
  }
}

async function guardarValoracion() {
  guardandoValoracion.value = true
  try {
    await valoracionesService.guardar(route.params.id, {
      puntuacion: Number(puntuacion.value),
      comentario: comentario.value.trim()
    })
    comentario.value = ''
    mostrarValoracion.value = false
    await cargarValoraciones()
    mostrarToast('Valoración guardada.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido guardar la valoración.', 'danger')
  } finally {
    guardandoValoracion.value = false
  }
}

function confirmarEliminarValoracion(valoracion) {
  alertaEliminar.id = valoracion.id
  alertaEliminar.abierta = true
}

async function eliminarValoracion() {
  try {
    await valoracionesService.eliminar(route.params.id)
    await cargarValoraciones()
    mostrarToast('Valoración eliminada.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido eliminar la valoración.', 'danger')
  }
}

function formatearFecha(valor) {
  if (!valor) return ''
  const fecha = new Date(valor)
  return Number.isNaN(fecha.getTime()) ? '' : new Intl.DateTimeFormat('es-ES').format(fecha)
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
