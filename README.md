# Weather App - Módulo 7

## Descripción

Aplicación de clima desarrollada con Vue.js como continuación del proyecto del Módulo 6.

En esta versión se incorporó un sistema de autenticación, manejo de estado global mediante Vuex y navegación con Vue Router.

---

## Funcionalidades

- Consulta del clima.
- Inicio de sesión.
- Cierre de sesión.
- Gestión del usuario autenticado mediante Vuex.
- Visualización de lugares favoritos.
- Visualización de preferencias del usuario.
- Protección de rutas mediante Vue Router.

---

## Usuario de prueba

Correo:

ingrid@clima.com

Contraseña:

1234

---

## Rutas del proyecto

- `/` Página principal.
- `/login` Inicio de sesión.
- `/favoritos` Lugares favoritos.
- `/preferencias` Preferencias del usuario.

---

## Tecnologías utilizadas

- Vue 3
- Vue Router
- Vuex
- Vite
- JavaScript
- HTML
- CSS

---

## Instalación

Instalar dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Abrir en el navegador:

```
http://localhost:5173/
```

---

## Repositorio

Enlace al repositorio de GitHub:

*(Se agregará una vez publicado el proyecto.)*

---

## Flujo de autenticación

1. El usuario ingresa su correo y contraseña.
2. Vuex valida las credenciales.
3. Si son correctas, se almacena el usuario autenticado.
4. Se muestra la página principal con el nombre del usuario.
5. Se habilita el acceso a Favoritos y Preferencias.
6. Al cerrar sesión, el usuario se elimina del estado global y las rutas protegidas vuelven a requerir autenticación.