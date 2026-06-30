<template>
  <div class="login">
    <h2>Iniciar Sesión</h2>

    <form @submit.prevent="iniciarSesion">
      <input
        v-model="email"
        type="email"
        placeholder="Correo electrónico"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
      />

      <button type="submit">
        Ingresar
      </button>
    </form>

    <p v-if="error" style="color:red">
      {{ error }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

async function iniciarSesion() {
  error.value = ''

  try {
    await store.dispatch('login', {
      email: email.value,
      password: password.value
    })

    router.push('/')
  } catch (e) {
    error.value = e.message
  }
}
</script>