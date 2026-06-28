# App de Clima Región de Aysén - Módulo 6

Aplicación desarrollada como portafolio del Módulo 6 del programa Front-End Trainee.

Este proyecto corresponde a la evolución de la App de Clima hacia una aplicación de una sola página (SPA), desarrollada con Vue.js. Durante el módulo se incorporaron conceptos fundamentales como componentes, templates, directivas, enlace de datos, manejo de eventos y navegación entre vistas.

---

## Descripción de la aplicación

La aplicación permite consultar el clima de distintas localidades de la Región de Aysén.

El usuario puede:

- Visualizar el listado de localidades.
- Buscar una localidad mediante un filtro.
- Cambiar la unidad de temperatura entre °C y °F.
- Consultar el detalle de una localidad.
- Revisar el pronóstico semanal.
- Visualizar estadísticas del clima.
- Consultar alertas climáticas.

---

## Vistas principales

### Inicio

Muestra el listado de localidades disponibles junto con su temperatura actual y estado del clima.

### Detalle

Presenta la información ampliada de la localidad seleccionada, incluyendo:

- Clima actual.
- Pronóstico semanal.
- Estadísticas.
- Alertas.
- Botón para volver al inicio.

---

## Rutas utilizadas

La aplicación utiliza Vue Router para gestionar la navegación entre las distintas vistas.

Rutas principales:

- `/` → Inicio
- `/detalle/:id` → Detalle de la localidad

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES6+
- Vue.js
- Vue Router

---

## Funcionalidades implementadas

- Componentes Vue.
- Templates.
- Interpolación de datos (`{{ }}`).
- Directiva `v-for`.
- Directiva `v-if`.
- Enlace bidireccional mediante `v-model`.
- Eventos con `@click`.
- Navegación entre vistas.
- Búsqueda dinámica.
- Conversión de temperatura entre °C y °F.

---

## Cómo ejecutar el proyecto

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto.
3. Instalar las dependencias:

```bash
npm install
```

4. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir la dirección indicada por Vite en el navegador.

---

## Repositorio

https://github.com/IngridSol/weather-frontend-m6

---

## Autora

**Ingrid Pustela**

Programa Front-End Trainee

2026