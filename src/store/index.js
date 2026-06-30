import { createStore } from 'vuex'

const usuarios = [
  {
    email: 'ingrid@clima.com',
    password: '1234',
    nombre: 'Ingrid',
    favoritos: ['Coyhaique', 'Puerto Aysén', 'Santiago'],
    preferencias: {
      unidad: 'Celsius',
      tema: 'Claro',
    },
  },
  {
    email: 'demo@clima.com',
    password: '1234',
    nombre: 'Usuario Demo',
    favoritos: ['Valdivia', 'Punta Arenas'],
    preferencias: {
      unidad: 'Celsius',
      tema: 'Oscuro',
    },
  },
]

export default createStore({
  state: {
    usuarioActual: null,
  },

  getters: {
    isAuthenticated(state) {
      return state.usuarioActual !== null
    },
  },

  mutations: {
    login(state, usuario) {
      state.usuarioActual = usuario
    },

    logout(state) {
      state.usuarioActual = null
    },
  },

  actions: {
    login({ commit }, { email, password }) {
      const usuario = usuarios.find(
        (u) => u.email === email && u.password === password
      )

      if (!usuario) {
        throw new Error('Usuario o contraseña incorrectos')
      }

      commit('login', usuario)
    },

    logout({ commit }) {
      commit('logout')
    },
  },
})
