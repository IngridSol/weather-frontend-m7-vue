<template>
  <main class="page">
    <section class="card">
      <h1>Mis preferencias</h1>

      <p><strong>Unidad:</strong> {{ preferencias.unidad }}</p>

      <p><strong>Tema:</strong> {{ preferencias.tema }}</p>

      <router-link to="/">
        Volver al inicio
      </router-link>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const preferencias = computed(() => {
  return (
    store.state.usuarioActual?.preferencias || {
      unidad: '',
      tema: ''
    }
  )
})
</script>
