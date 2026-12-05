<template>
  <ion-tabs>
    <ion-router-outlet />
    <ion-tab-bar v-if="mostrarTabs" slot="bottom">
      <ion-tab-button tab="anuncios" href="/tabs/anuncios">
        <ion-icon :icon="listOutline" />
        <ion-label>Anuncios</ion-label>
      </ion-tab-button>
      <ion-tab-button tab="favoritos" href="/tabs/favoritos">
        <ion-icon :icon="heartOutline" />
        <ion-label>Favoritos</ion-label>
      </ion-tab-button>
      <ion-tab-button tab="mensajes" href="/tabs/mensajes">
        <ion-icon :icon="chatbubbleOutline" />
        <ion-label>Mensajes</ion-label>
      </ion-tab-button>
      <ion-tab-button tab="perfil" href="/tabs/perfil">
        <ion-icon :icon="personOutline" />
        <ion-label>Perfil</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  </ion-tabs>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs
} from '@ionic/vue'
import {
  chatbubbleOutline,
  heartOutline,
  listOutline,
  personOutline
} from 'ionicons/icons'

const route = useRoute()
const mostrarTabs = computed(() => route.meta.tabs !== false)
</script>
