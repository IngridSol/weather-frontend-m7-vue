import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import FavoritosView from '../views/FavoritosView.vue'
import PreferenciasView from '../views/PreferenciasView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },
  {
    path: '/favoritos',
    name: 'Favoritos',
    component: FavoritosView,
    meta: { requiresAuth: true },
  },
  {
    path: '/preferencias',
    name: 'Preferencias',
    component: PreferenciasView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const requiereAuth = to.matched.some((record) => record.meta.requiresAuth)

  if (requiereAuth && !store.getters.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router