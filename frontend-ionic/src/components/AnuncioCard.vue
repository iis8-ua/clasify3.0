<template>
  <ion-card button @click="$emit('abrir', anuncio.id)">
    <ion-img v-if="imagen" :src="imagen" :alt="`Imagen de ${anuncio.titulo}`" />
    <div v-else class="sin-imagen" aria-hidden="true">Sin imagen</div>
    <ion-card-header>
      <ion-card-subtitle>
        <ion-badge :color="anuncio.estado === 'vendido' ? 'medium' : 'success'">
          {{ anuncio.estado === 'vendido' ? 'Vendido' : 'Disponible' }}
        </ion-badge>
      </ion-card-subtitle>
      <ion-card-title>{{ anuncio.titulo }}</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <p class="precio">{{ precio }}</p>
      <p class="meta">
        <span>{{ categoriaNombre }}</span>
        <span>{{ fecha }}</span>
      </p>
      <ion-button
        v-if="quitar"
        fill="clear"
        color="danger"
        size="small"
        @click.stop="$emit('quitar', anuncio)"
      >
        Quitar de favoritos
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script setup>
import { computed } from 'vue'
import { IonBadge, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg } from '@ionic/vue'
import { urlImagen } from '../services/media'

const props = defineProps({
  anuncio: { type: Object, required: true },
  categoriaNombre: { type: String, default: '' },
  quitar: { type: Boolean, default: false }
})

defineEmits(['abrir', 'quitar'])

const imagen = computed(() => urlImagen(props.anuncio.imagen))
const precio = computed(() => {
  const valor = Number(props.anuncio.precio)
  if (Number.isNaN(valor)) return props.anuncio.precio
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(valor)
})
const fecha = computed(() => {
  if (!props.anuncio.fecha_creacion) return ''
  const fecha = new Date(props.anuncio.fecha_creacion)
  return Number.isNaN(fecha.getTime()) ? '' : new Intl.DateTimeFormat('es-ES').format(fecha)
})
</script>
