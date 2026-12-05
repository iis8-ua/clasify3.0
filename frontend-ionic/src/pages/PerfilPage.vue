<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Perfil</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Cerrar sesión" @click="cerrarSesion">
            <ion-icon :icon="logOutOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <StatePanel :estado="estadoPerfil" :mensaje="errorPerfil" :reintentar="cargarPerfil">
        <div v-if="perfil" class="perfil">
          <div class="cabecera-perfil">
            <ion-avatar>
              <div class="avatar-texto">{{ inicial }}</div>
            </ion-avatar>
            <div>
              <h1>{{ perfil.nombre }}</h1>
              <p>{{ perfil.email }}</p>
              <p class="detalle">{{ perfil.biografia || 'Sin biografía' }}</p>
              <p class="detalle">Alta: {{ fechaAlta }}</p>
              <p class="detalle">Valoración: {{ perfil.valoracion_media ?? 'Sin valoraciones' }} ({{ perfil.num_valoraciones ?? 0 }})</p>
            </div>
          </div>

          <ion-list>
            <ion-item button @click="abrirPerfilPublico">
              <ion-label>Ver mi perfil público</ion-label>
              <ion-icon slot="end" :icon="chevronForwardOutline" />
            </ion-item>
            <ion-item button @click="abrirNotificaciones">
              <ion-label>Notificaciones</ion-label>
              <ion-icon slot="end" :icon="chevronForwardOutline" />
            </ion-item>
            <ion-item button @click="alternarTema">
              <ion-label>{{ tema.esOscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro' }}</ion-label>
            </ion-item>
          </ion-list>

          <h2>Editar perfil</h2>
          <ion-list>
            <ion-item>
              <ion-input v-model="nombre" label="Nombre" label-placement="stacked" :disabled="guardando" />
            </ion-item>
            <ion-item>
              <ion-textarea v-model="biografia" label="Biografía" label-placement="stacked" :rows="3" :disabled="guardando" />
            </ion-item>
          </ion-list>
          <ion-button expand="block" :disabled="guardando" @click="guardarPerfil">
            {{ guardando ? 'Guardando…' : 'Guardar datos' }}
          </ion-button>

          <h2>Cambiar contraseña</h2>
          <ion-list>
            <ion-item>
              <ion-input v-model="passwordActual" label="Contraseña actual" label-placement="stacked" type="password" :disabled="cambiandoPassword" />
            </ion-item>
            <ion-item>
              <ion-input v-model="passwordNueva" label="Nueva contraseña" label-placement="stacked" type="password" :disabled="cambiandoPassword" />
            </ion-item>
          </ion-list>
          <ion-button expand="block" fill="outline" :disabled="cambiandoPassword" @click="cambiarPassword">
            {{ cambiandoPassword ? 'Cambiando…' : 'Cambiar contraseña' }}
          </ion-button>

          <h2>Mis anuncios</h2>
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
            <ion-button v-if="estadoAnuncios === 'empty'" expand="block" @click="crearAnuncio">Publicar un anuncio</ion-button>
          </StatePanel>
        </div>
      </StatePanel>
    </ion-content>

    <ion-toast :is-open="toast.abierto" :message="toast.mensaje" :color="toast.color" :duration="2500" @did-dismiss="toast.abierto = false" />
  </ion-page>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonAvatar,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
  onIonViewWillEnter
} from '@ionic/vue'
import { chevronForwardOutline, logOutOutline } from 'ionicons/icons'
import AnuncioCard from '../components/AnuncioCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { usuariosService } from '../services/usuariosService'
import { useCategoriasStore } from '../stores/categorias'
import { useSessionStore } from '../stores/session'
import { useTemaStore } from '../stores/tema'
import { useLogout } from '../composables/useLogout'

const router = useRouter()
const session = useSessionStore()
const tema = useTemaStore()
const categorias = useCategoriasStore()
const cerrarSesion = useLogout()

const perfil = ref(null)
const estadoPerfil = ref('loading')
const errorPerfil = ref('')
const nombre = ref('')
const biografia = ref('')
const guardando = ref(false)
const passwordActual = ref('')
const passwordNueva = ref('')
const cambiandoPassword = ref(false)

const anuncios = ref([])
const estadoAnuncios = ref('loading')
const errorAnuncios = ref('')
const paginaAnuncios = ref(1)
const paginasAnuncios = ref(0)
const cargandoAnuncios = ref(false)
const toast = reactive({ abierto: false, mensaje: '', color: 'success' })

const inicial = computed(() => (perfil.value?.nombre ?? '?').trim().charAt(0).toUpperCase())
const fechaAlta = computed(() => {
  if (!perfil.value?.fecha_alta) return '—'
  const fecha = new Date(perfil.value.fecha_alta)
  return Number.isNaN(fecha.getTime()) ? '—' : new Intl.DateTimeFormat('es-ES').format(fecha)
})
const hayMasAnuncios = computed(() => paginaAnuncios.value < paginasAnuncios.value)

onIonViewWillEnter(() => {
  categorias.cargar()
  cargarPerfil()
  cargarAnuncios()
})

async function cargarPerfil() {
  estadoPerfil.value = 'loading'
  errorPerfil.value = ''
  try {
    perfil.value = await usuariosService.perfil()
    nombre.value = perfil.value.nombre ?? ''
    biografia.value = perfil.value.biografia ?? ''
    estadoPerfil.value = 'success'
  } catch (error) {
    estadoPerfil.value = 'error'
    errorPerfil.value = error?.mensaje ?? 'No se ha podido cargar el perfil.'
  }
}

async function guardarPerfil() {
  guardando.value = true
  try {
    const actualizado = await usuariosService.actualizarPerfil({
      nombre: nombre.value.trim(),
      biografia: biografia.value
    })
    perfil.value = actualizado
    session.actualizarUsuario(actualizado)
    mostrarToast('Perfil actualizado.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido guardar el perfil.', 'danger')
  } finally {
    guardando.value = false
  }
}

async function cambiarPassword() {
  if (!passwordActual.value || passwordNueva.value.length < 8) {
    mostrarToast('La nueva contraseña debe tener al menos 8 caracteres.', 'danger')
    return
  }
  cambiandoPassword.value = true
  try {
    await usuariosService.cambiarContrasena({
      passwordActual: passwordActual.value,
      passwordNueva: passwordNueva.value
    })
    passwordActual.value = ''
    passwordNueva.value = ''
    mostrarToast('Contraseña actualizada.')
  } catch (error) {
    mostrarToast(error?.mensaje ?? 'No se ha podido cambiar la contraseña.', 'danger')
  } finally {
    cambiandoPassword.value = false
  }
}

async function cargarAnuncios(numero = 1, reemplazar = true) {
  if (cargandoAnuncios.value) return
  cargandoAnuncios.value = true
  if (reemplazar) {
    estadoAnuncios.value = 'loading'
    errorAnuncios.value = ''
  }
  try {
    const respuesta = await usuariosService.listarAnuncios({ pagina: numero, limite: 20 })
    anuncios.value = reemplazar ? respuesta.datos : [...anuncios.value, ...respuesta.datos]
    paginaAnuncios.value = respuesta.paginacion.pagina
    paginasAnuncios.value = respuesta.paginacion.paginas
    estadoAnuncios.value = anuncios.value.length > 0 ? 'success' : 'empty'
  } catch (error) {
    if (reemplazar) {
      estadoAnuncios.value = 'error'
      errorAnuncios.value = error?.mensaje ?? 'No se han podido cargar tus anuncios.'
    }
  } finally {
    cargandoAnuncios.value = false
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

function abrirPerfilPublico() {
  router.push(`/tabs/usuarios/${perfil.value.id}`)
}

function abrirNotificaciones() {
  router.push('/tabs/perfil/notificaciones')
}

function alternarTema() {
  tema.alternar()
}

function abrirAnuncio(id) {
  router.push(`/tabs/anuncios/${id}`)
}

function crearAnuncio() {
  router.push('/tabs/anuncios/nuevo')
}

function mostrarToast(mensaje, color = 'success') {
  toast.mensaje = mensaje
  toast.color = color
  toast.abierto = true
}
</script>
