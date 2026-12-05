<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/login" text="Volver" />
        </ion-buttons>
        <ion-title>Crear cuenta</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="auth-content">
      <div class="auth-card">
        <h1>Crear cuenta</h1>
        <p>Regístrate para publicar y gestionar anuncios.</p>

        <ion-list>
          <ion-item>
            <ion-input v-model="nombre" label="Nombre" label-placement="stacked" :disabled="cargando" />
          </ion-item>
          <ion-item>
            <ion-input
              v-model="email"
              label="Email"
              label-placement="stacked"
              type="email"
              inputmode="email"
              autocomplete="email"
              :disabled="cargando"
            />
          </ion-item>
          <ion-item>
            <ion-input
              v-model="password"
              label="Contraseña"
              label-placement="stacked"
              type="password"
              autocomplete="new-password"
              :disabled="cargando"
            />
          </ion-item>
        </ion-list>

        <ion-text v-if="error" color="danger"><p>{{ error }}</p></ion-text>

        <ion-button expand="block" :disabled="cargando" @click="registrar">
          {{ cargando ? 'Creando cuenta…' : 'Crear cuenta' }}
        </ion-button>
        <ion-button expand="block" fill="clear" :disabled="cargando" @click="irALogin">
          Ya tengo cuenta
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonBackButton,
  IonButton,
  IonButtons,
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
const router = useRouter()
const ionRouter = useIonRouter()
const nombre = ref('')
const email = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

async function registrar() {
  error.value = ''
  if (!nombre.value.trim() || !email.value.trim() || !password.value) {
    error.value = 'Completa todos los campos.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    error.value = 'El email no tiene un formato válido.'
    return
  }
  if (password.value.length < 8) {
    error.value = 'La contraseña debe tener al menos 8 caracteres.'
    return
  }
  cargando.value = true
  try {
    await session.registrar({ nombre: nombre.value.trim(), email: email.value.trim(), password: password.value })
    ionRouter.push('/tabs/anuncios', 'root', 'replace')
  } catch (excepcion) {
    error.value = excepcion?.mensaje ?? 'No se ha podido crear la cuenta.'
  } finally {
    cargando.value = false
  }
}

function irALogin() {
  router.push('/login')
}
</script>
