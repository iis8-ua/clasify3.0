<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button aria-label="Volver" @click="cancelar">
            <ion-icon :icon="arrowBackOutline" />
          </ion-button>
        </ion-buttons>
        <ion-title>Editar anuncio</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargar">
        <AnuncioForm
          v-if="anuncio"
          ref="formulario"
          :valores-iniciales="anuncio"
          :categorias="categorias.items"
          modo="editar"
          :enviando="enviando"
          :errores="errores"
          @guardar="guardar"
          @cancelar="cancelar"
        />
      </StatePanel>
    </ion-content>

    <ion-alert
      :is-open="alerta.abierta"
      header="Descartar cambios"
      message="Si sales ahora perderás los cambios sin guardar."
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
import { useRoute, useRouter } from 'vue-router'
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
import StatePanel from '../components/StatePanel.vue'
import { anunciosService } from '../services/anunciosService'
import { useCategoriasStore } from '../stores/categorias'

const route = useRoute()
const router = useRouter()
const categorias = useCategoriasStore()
const anuncio = ref(null)
const estado = ref('loading')
const mensajeError = ref('')
const enviando = ref(false)
const errores = ref({})
const formulario = ref(null)
const alerta = reactive({ abierta: false })
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

onIonViewWillEnter(() => {
  categorias.cargar()
  cargar()
})

async function cargar() {
  estado.value = 'loading'
  mensajeError.value = ''
  try {
    anuncio.value = await anunciosService.detalle(route.params.id)
    estado.value = 'success'
  } catch (error) {
    estado.value = error?.estado === 404 ? 'empty' : 'error'
    mensajeError.value = error?.mensaje ?? 'No se ha podido cargar el anuncio.'
  }
}

async function guardar(evento) {
  if (evento.errores) {
    errores.value = evento.errores
    return
  }
  errores.value = {}
  const valores = formulario.value?.obtenerValores() ?? evento.valores
  const imagen = evento.imagen ?? formulario.value?.obtenerImagen()
  const cambios = {}
  if (valores.titulo !== anuncio.value.titulo) cambios.titulo = valores.titulo
  if (valores.descripcion !== anuncio.value.descripcion) cambios.descripcion = valores.descripcion
  if (String(valores.precio).replace(',', '.') !== String(anuncio.value.precio)) {
    cambios.precio = String(valores.precio).replace(',', '.')
  }
  if (String(valores.categoria) !== String(anuncio.value.id_categoria)) cambios.categoria = valores.categoria

  if (Object.keys(cambios).length === 0 && !imagen) {
    mostrarToast('No hay cambios que guardar.', 'medium')
    return
  }

  enviando.value = true
  try {
    await anunciosService.actualizar(anuncio.value.id, cambios, imagen)
    mostrarToast('Anuncio actualizado.')
    router.replace(`/tabs/anuncios/${anuncio.value.id}`)
  } catch (error) {
    errores.value = error?.campo ? { [error.campo]: error.mensaje } : { general: error?.mensaje ?? 'No se ha podido guardar el anuncio.' }
  } finally {
    enviando.value = false
  }
}

function cancelar() {
  alerta.abierta = true
}

function salir() {
  router.replace(`/tabs/anuncios/${route.params.id}`)
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
