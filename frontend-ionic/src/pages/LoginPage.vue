<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Clasify</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="auth-content">
      <div class="auth-card">
        <h1>Iniciar sesión</h1>
        <p>Accede para consultar y publicar anuncios.</p>

        <ion-list>
          <ion-item>
            <ion-input
              v-model="email"
              label="Email"
              label-placement="stacked"
              type="email"
              inputmode="email"
              autocomplete="email"
              placeholder="ana@example.com"
              :disabled="cargando"
            />
          </ion-item>
          <ion-item>
            <ion-input
              v-model="password"
              label="Contraseña"
              label-placement="stacked"
              type="password"
              autocomplete="current-password"
              :disabled="cargando"
            />
          </ion-item>
        </ion-list>

        <ion-text v-if="error" color="danger"><p>{{ error }}</p></ion-text>

        <ion-button expand="block" :disabled="cargando" @click="entrar">
          {{ cargando ? 'Entrando…' : 'Entrar' }}
        </ion-button>
        <ion-button expand="block" fill="clear" :disabled="cargando" @click="irARegistro">
          Crear una cuenta
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
  useIonRouter
} from '@ionic/vue'
import { useSessionStore } from '../stores/session'

const session = useSessionStore()
const route = useRoute()
const router = useRouter()
const ionRouter = useIonRouter()

const email = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

async function entrar() {
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Introduce el email y la contraseña.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    error.value = 'El email no tiene un formato válido.'
    return
  }
  cargando.value = true
  try {
    await session.iniciarSesion({ email: email.value.trim(), password: password.value })
    const destino = typeof route.query.redirect === 'string' ? route.query.redirect : '/tabs/anuncios'
    ionRouter.push(destino, 'root', 'replace')
  } catch (excepcion) {
    error.value = excepcion?.mensaje ?? 'No se ha podido iniciar sesión.'
  } finally {
    cargando.value = false
  }
}

function irARegistro() {
  router.push('/registro')
}
</script>
