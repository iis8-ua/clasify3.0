<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/mensajes" text="Volver" />
        </ion-buttons>
        <ion-title>Conversación</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content ref="contenido">
      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargar">
        <div class="hilo">
          <ion-button v-if="hayAnteriores" fill="clear" size="small" @click="cargarAnteriores">
            Cargar mensajes anteriores
          </ion-button>
          <div
            v-for="mensaje in mensajes"
            :key="mensaje.id"
            class="mensaje"
            :class="{ propio: mensaje.id_emisor === session.usuario?.id }"
          >
            <p>{{ mensaje.texto }}</p>
            <small>{{ formatearFecha(mensaje.fecha) }}</small>
          </div>
        </div>
      </StatePanel>
    </ion-content>
    <ion-footer>
      <ion-toolbar>
        <div class="envio">
          <ion-textarea
            v-model="texto"
            auto-grow
            :maxlength="1000"
            placeholder="Escribe un mensaje…"
            :disabled="enviando"
          />
          <ion-button :disabled="enviando || !texto.trim()" @click="enviar">Enviar</ion-button>
        </div>
      </ion-toolbar>
    </ion-footer>
    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :duration="2200" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonFooter,
  IonHeader,
  IonPage,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import StatePanel from '../components/StatePanel.vue'
import { mensajesService } from '../services/mensajesService'
import { useSessionStore } from '../stores/session'

const route = useRoute()
const session = useSessionStore()
const contenido = ref(null)
const mensajes = ref([])
const estado = ref('loading')
const mensajeError = ref('')
const texto = ref('')
const enviando = ref(false)
const pagina = ref(1)
const paginas = ref(0)
const toast = ref({ abierto: false, mensaje: '' })

const hayAnteriores = computed(() => pagina.value < paginas.value)

onIonViewWillEnter(() => {
  cargar()
})

async function cargar() {
  estado.value = 'loading'
  mensajeError.value = ''
  try {
    const respuesta = await mensajesService.listarMensajes(route.params.id, { pagina: 1, limite: 20, desde: 'final' })
    mensajes.value = respuesta.datos
    pagina.value = respuesta.paginacion.pagina
    paginas.value = respuesta.paginacion.paginas
    estado.value = mensajes.value.length > 0 ? 'success' : 'empty'
    await desplazarAlFinal()
  } catch (error) {
    estado.value = 'error'
    mensajeError.value = error?.mensaje ?? 'No se ha podido cargar la conversación.'
  }
}

async function cargarAnteriores() {
  if (!hayAnteriores.value) return
  try {
    const respuesta = await mensajesService.listarMensajes(route.params.id, {
      pagina: pagina.value + 1,
      limite: 20,
      desde: 'final'
    })
    mensajes.value = [...respuesta.datos, ...mensajes.value]
    pagina.value = respuesta.paginacion.pagina
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se han podido cargar los mensajes anteriores.')
  }
}

async function enviar() {
  const valor = texto.value.trim()
  if (!valor || enviando.value) return
  enviando.value = true
  try {
    const respuesta = await mensajesService.enviar(route.params.id, valor)
    mensajes.value = [...mensajes.value, respuesta.datos.mensaje]
    texto.value = ''
    estado.value = 'success'
    await desplazarAlFinal()
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido enviar el mensaje.')
  } finally {
    enviando.value = false
  }
}

async function desplazarAlFinal() {
  await nextTick()
  contenido.value?.scrollToBottom?.(300)
}

function formatearFecha(valor) {
  if (!valor) return ''
  const fecha = new Date(valor)
  return Number.isNaN(fecha.getTime()) ? '' : new Intl.DateTimeFormat('es-ES', { dateStyle: 'short', timeStyle: 'short' }).format(fecha)
}

function mostrarToast(mensaje) {
  toast.value = { abierto: true, mensaje }
}
</script>
