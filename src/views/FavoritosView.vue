<template>
  <main class="page">
    <section class="card">
      <h1>Mis lugares favoritos</h1>

      <p>
        Estos lugares se muestran según el usuario autenticado.
      </p>

      <ul>
        <li v-for="lugar in favoritos" :key="lugar">
          {{ lugar }}
        </li>
      </ul>

      <router-link to="/">Volver al inicio</router-link>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const favoritos = computed(() => {
  return store.state.usuarioActual?.favoritos || []
})
</script>