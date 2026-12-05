<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/anuncios" text="Volver" />
        </ion-buttons>
        <ion-title>Detalle</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <StatePanel :estado="estado" :mensaje="mensajeError" :reintentar="cargar">
        <div v-if="anuncio" class="detalle">
          <ion-img v-if="imagen" :src="imagen" :alt="`Imagen de ${anuncio.titulo}`" class="detalle-imagen" />
          <div v-else class="detalle-sin-imagen">Sin imagen</div>

          <div class="ion-padding">
            <div class="fila-titulo">
              <h1>{{ anuncio.titulo }}</h1>
              <ion-badge :color="anuncio.estado === 'vendido' ? 'medium' : 'success'">
                {{ anuncio.estado === 'vendido' ? 'Vendido' : 'Disponible' }}
              </ion-badge>
            </div>
            <p class="precio">{{ precio }}</p>
            <p class="descripcion">{{ anuncio.descripcion }}</p>

            <ion-list lines="none">
              <ion-item>
                <ion-label>
                  <h3>Categoría</h3>
                  <p>{{ anuncio.categoria?.nombre ?? 'Sin categoría' }}</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <h3>Publicado</h3>
                  <p>{{ fecha }}</p>
                </ion-label>
              </ion-item>
              <ion-item button @click="abrirAutor">
                <ion-label>
                  <h3>Autor</h3>
                  <p>{{ anuncio.autor?.nombre ?? 'Usuario' }}</p>
                </ion-label>
                <ion-icon slot="end" :icon="chevronForwardOutline" />
              </ion-item>
              <ion-item>
                <ion-label>
                  <h3>Favoritos</h3>
                  <p>{{ anuncio.num_favoritos ?? 0 }}</p>
                </ion-label>
              </ion-item>
            </ion-list>

            <div v-if="esAutor" class="acciones">
              <ion-button expand="block" @click="editar">Editar anuncio</ion-button>
              <ion-button expand="block" fill="outline" @click="confirmarEstado">
                {{ anuncio.estado === 'vendido' ? 'Marcar como disponible' : 'Marcar como vendido' }}
              </ion-button>
              <ion-button expand="block" color="danger" fill="outline" @click="confirmarEliminar">
                Eliminar anuncio
              </ion-button>
            </div>

            <div v-else class="acciones">
              <ion-button expand="block" fill="outline" @click="alternarFavorito">
                {{ anuncio.es_favorito ? 'Quitar de favoritos' : 'Guardar en favoritos' }}
              </ion-button>
              <ion-button expand="block" @click="contactar">Contactar</ion-button>
            </div>

            <ion-button expand="block" fill="clear" @click="compartir">Compartir anuncio</ion-button>

            <div v-if="anuncio.ultimos_mensajes?.length" class="relacionados">
              <h2>Últimos mensajes</h2>
              <ion-list>
                <ion-item v-for="mensaje in anuncio.ultimos_mensajes" :key="mensaje.id">
                  <ion-label>
                    <p>{{ mensaje.texto }}</p>
                    <p>{{ formatearFecha(mensaje.fecha) }}</p>
                  </ion-label>
                </ion-item>
              </ion-list>
              <ion-button v-if="anuncio.conversacion" fill="clear" @click="abrirConversacion">
                Ver conversación
              </ion-button>
            </div>

            <div v-if="otrosDelVendedor.length > 0" class="relacionados">
              <h2>Más de este vendedor</h2>
              <AnuncioCard
                v-for="otro in otrosDelVendedor"
                :key="otro.id"
                :anuncio="otro"
                :categoria-nombre="categorias.nombreDe(otro.id_categoria)"
                @abrir="abrirOtro"
              />
            </div>

            <div v-if="similares.length > 0" class="relacionados">
              <h2>Anuncios similares</h2>
              <AnuncioCard
                v-for="similar in similares"
                :key="similar.id"
                :anuncio="similar"
                :categoria-nombre="categorias.nombreDe(similar.id_categoria)"
                @abrir="abrirOtro"
              />
            </div>
          </div>
        </div>
      </StatePanel>
    </ion-content>

    <ion-alert
      :is-open="alerta.abierta"
      :header="alerta.titulo"
      :message="alerta.mensaje"
      :buttons="alerta.botones"
      @did-dismiss="alerta.abierta = false"
    />

    <ion-alert
      :is-open="alertaContacto.abierta"
      header="Contactar con el vendedor"
      message="Escribe un mensaje para iniciar la conversación."
      :inputs="[{ name: 'texto', type: 'textarea', placeholder: 'Hola, me interesa tu anuncio.' }]"
      :buttons="[
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Enviar', handler: (datos) => enviarContacto(datos.texto) }
      ]"
      @did-dismiss="alertaContacto.abierta = false"
    />

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2500" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  IonAlert,
  IonBackButton,
  IonBadge,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import { chevronForwardOutline } from 'ionicons/icons'
import AnuncioCard from '../components/AnuncioCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { anunciosService } from '../services/anunciosService'
import { favoritosService } from '../services/favoritosService'
import { mensajesService } from '../services/mensajesService'
import { urlImagen } from '../services/media'
import { useCategoriasStore } from '../stores/categorias'
import { useSessionStore } from '../stores/session'

const route = useRoute()
const router = useRouter()
const categorias = useCategoriasStore()
const session = useSessionStore()

const anuncio = ref(null)
const estado = ref('loading')
const mensajeError = ref('')
const otrosDelVendedor = ref([])
const similares = ref([])
const alerta = reactive({ abierta: false, titulo: '', mensaje: '', botones: [], accion: null })
const alertaContacto = reactive({ abierta: false })
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

const esAutor = computed(() => Boolean(anuncio.value && session.usuario?.id === anuncio.value.id_autor))
const imagen = computed(() => urlImagen(anuncio.value?.imagen))
const precio = computed(() => {
  const valor = Number(anuncio.value?.precio)
  return Number.isNaN(valor)
    ? anuncio.value?.precio
    : new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(valor)
})
const fecha = computed(() => {
  if (!anuncio.value?.fecha_creacion) return ''
  const valor = new Date(anuncio.value.fecha_creacion)
  return Number.isNaN(valor.getTime()) ? '' : new Intl.DateTimeFormat('es-ES').format(valor)
})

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
    await cargarOtros()
    await cargarSimilares()
  } catch (error) {
    estado.value = error?.estado === 404 ? 'empty' : 'error'
    mensajeError.value = error?.mensaje ?? 'No se ha podido cargar el anuncio.'
  }
}

async function cargarOtros() {
  if (!anuncio.value?.autor?.id) {
    otrosDelVendedor.value = []
    return
  }
  try {
    const respuesta = await anunciosService.listarDeUsuario(anuncio.value.autor.id, { limite: 6 })
    otrosDelVendedor.value = (respuesta.datos ?? []).filter((item) => item.id !== anuncio.value.id).slice(0, 4)
  } catch {
    otrosDelVendedor.value = []
  }
}

async function cargarSimilares() {
  if (!anuncio.value?.id_categoria) {
    similares.value = []
    return
  }
  try {
    const respuesta = await anunciosService.listar({
      categoria: anuncio.value.id_categoria,
      estado: 'disponible',
      orden: 'fecha_desc',
      pagina: 1,
      limite: 8
    })
    const idsDelVendedor = new Set(otrosDelVendedor.value.map((item) => item.id))
    similares.value = (respuesta.datos ?? [])
      .filter((item) => item.id !== anuncio.value.id && !idsDelVendedor.has(item.id))
      .slice(0, 4)
  } catch {
    similares.value = []
  }
}

function abrirConversacion() {
  if (anuncio.value?.conversacion?.id) {
    router.push(`/tabs/mensajes/${anuncio.value.conversacion.id}`)
  }
}

function formatearFecha(valor) {
  if (!valor) return ''
  const fecha = new Date(valor)
  return Number.isNaN(fecha.getTime())
    ? ''
    : new Intl.DateTimeFormat('es-ES', { dateStyle: 'short', timeStyle: 'short' }).format(fecha)
}

function abrirAutor() {
  if (anuncio.value?.autor?.id) {
    router.push(`/tabs/usuarios/${anuncio.value.autor.id}`)
  }
}

function abrirOtro(id) {
  router.push(`/tabs/anuncios/${id}`)
}

function editar() {
  router.push(`/tabs/anuncios/${anuncio.value.id}/editar`)
}

function confirmarEliminar() {
  alerta.titulo = 'Eliminar anuncio'
  alerta.mensaje = `¿Seguro que quieres eliminar «${anuncio.value.titulo}»? Esta acción no se puede deshacer.`
  alerta.botones = [
    { text: 'Cancelar', role: 'cancel' },
    { text: 'Eliminar', role: 'destructive', handler: eliminar }
  ]
  alerta.abierta = true
}

async function eliminar() {
  try {
    await anunciosService.eliminar(anuncio.value.id)
    router.replace('/tabs/anuncios')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido eliminar el anuncio.', 'danger')
  }
}

function confirmarEstado() {
  const nuevo = anuncio.value.estado === 'vendido' ? 'disponible' : 'vendido'
  alerta.titulo = nuevo === 'vendido' ? 'Marcar como vendido' : 'Marcar como disponible'
  alerta.mensaje = nuevo === 'vendido'
    ? 'El anuncio dejará de aparecer en el listado público por defecto.'
    : 'El anuncio volverá a aparecer en el listado público por defecto.'
  alerta.botones = [
    { text: 'Cancelar', role: 'cancel' },
    { text: 'Confirmar', handler: () => cambiarEstado(nuevo) }
  ]
  alerta.abierta = true
}

async function cambiarEstado(nuevo) {
  try {
    anuncio.value = await anunciosService.cambiarEstado(anuncio.value.id, nuevo)
    mostrarToast('Estado actualizado.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido cambiar el estado.', 'danger')
  }
}

async function alternarFavorito() {
  try {
    if (anuncio.value.es_favorito) {
      await favoritosService.quitar(anuncio.value.id)
      anuncio.value.es_favorito = false
      anuncio.value.num_favoritos = Math.max(0, (anuncio.value.num_favoritos ?? 1) - 1)
      mostrarToast('Eliminado de favoritos.')
    } else {
      await favoritosService.anadir(anuncio.value.id)
      anuncio.value.es_favorito = true
      anuncio.value.num_favoritos = (anuncio.value.num_favoritos ?? 0) + 1
      mostrarToast('Guardado en favoritos.')
    }
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido actualizar el favorito.', 'danger')
  }
}

function contactar() {
  alertaContacto.abierta = true
}

async function enviarContacto(texto) {
  if (!texto?.trim()) return
  try {
    const respuesta = await mensajesService.iniciar(anuncio.value.id, texto.trim())
    router.push(`/tabs/mensajes/${respuesta.conversacion?.id ?? respuesta.id}`)
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido iniciar la conversación.', 'danger')
  }
}

async function compartir() {
  const datos = { title: anuncio.value.titulo, text: anuncio.value.descripcion, url: window.location.href }
  try {
    if (navigator.share) {
      await navigator.share(datos)
    } else {
      await navigator.clipboard.writeText(window.location.href)
      mostrarToast('Enlace copiado.')
    }
  } catch {
    mostrarToast('No se ha podido compartir el anuncio.', 'danger')
  }
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
