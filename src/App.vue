<script setup>
import { computed, ref } from 'vue'

const busqueda = ref('')
const unidad = ref('C')
const lugarSeleccionado = ref(null)

const lugares = ref([
  {
    id: 1,
    nombre: 'Coyhaique',
    temperatura: 8,
    estado: 'Parcialmente nublado',
    icono: '🌤️',
    pronostico: [
      { dia: 'Lunes', min: 3, max: 8, estado: 'Lluvioso' },
      { dia: 'Martes', min: 4, max: 9, estado: 'Parcialmente nublado' },
      { dia: 'Miércoles', min: 2, max: 7, estado: 'Lluvioso' },
      { dia: 'Jueves', min: 1, max: 6, estado: 'Nublado' },
      { dia: 'Viernes', min: 0, max: 5, estado: 'Lluvioso' }
    ]
  },
  {
    id: 2,
    nombre: 'Puerto Aysén',
    temperatura: 6,
    estado: 'Lluvioso',
    icono: '🌧️',
    pronostico: [
      { dia: 'Lunes', min: 4, max: 7, estado: 'Lluvioso' },
      { dia: 'Martes', min: 5, max: 8, estado: 'Lluvioso' },
      { dia: 'Miércoles', min: 4, max: 9, estado: 'Nublado' },
      { dia: 'Jueves', min: 3, max: 7, estado: 'Lluvioso' },
      { dia: 'Viernes', min: 2, max: 6, estado: 'Lluvioso' }
    ]
  },
  {
    id: 3,
    nombre: 'Chile Chico',
    temperatura: 10,
    estado: 'Soleado',
    icono: '☀️',
    pronostico: [
      { dia: 'Lunes', min: 6, max: 12, estado: 'Soleado' },
      { dia: 'Martes', min: 5, max: 11, estado: 'Soleado' },
      { dia: 'Miércoles', min: 4, max: 10, estado: 'Parcialmente nublado' },
      { dia: 'Jueves', min: 3, max: 9, estado: 'Nublado' },
      { dia: 'Viernes', min: 5, max: 12, estado: 'Soleado' }
    ]
  },
  {
    id: 4,
    nombre: 'Cochrane',
    temperatura: 5,
    estado: 'Nublado',
    icono: '🌥️',
    pronostico: [
      { dia: 'Lunes', min: 1, max: 6, estado: 'Nublado' },
      { dia: 'Martes', min: 2, max: 7, estado: 'Lluvioso' },
      { dia: 'Miércoles', min: 0, max: 5, estado: 'Nublado' },
      { dia: 'Jueves', min: -1, max: 4, estado: 'Frío' },
      { dia: 'Viernes', min: 1, max: 6, estado: 'Parcialmente nublado' }
    ]
  },
  {
    id: 5,
    nombre: 'Puerto Cisnes',
    temperatura: 7,
    estado: 'Lluvia ligera',
    icono: '🌧️',
    pronostico: [
      { dia: 'Lunes', min: 4, max: 8, estado: 'Lluvioso' },
      { dia: 'Martes', min: 5, max: 9, estado: 'Lluvia ligera' },
      { dia: 'Miércoles', min: 5, max: 9, estado: 'Nublado' },
      { dia: 'Jueves', min: 3, max: 7, estado: 'Lluvioso' },
      { dia: 'Viernes', min: 4, max: 8, estado: 'Lluvioso' }
    ]
  }
])

const lugaresFiltrados = computed(() => {
  return lugares.value.filter((lugar) =>
    lugar.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
})

const estadisticas = computed(() => {
  if (!lugarSeleccionado.value) {
    return null
  }

  const pronostico = lugarSeleccionado.value.pronostico
  const minimas = pronostico.map((dia) => dia.min)
  const maximas = pronostico.map((dia) => dia.max)
  const promedio =
    pronostico.reduce((suma, dia) => suma + (dia.min + dia.max) / 2, 0) /
    pronostico.length

  return {
    minima: Math.min(...minimas),
    maxima: Math.max(...maximas),
    promedio: promedio.toFixed(1),
    diasLluviosos: pronostico.filter((dia) => dia.estado.includes('Lluv')).length,
    diasSoleados: pronostico.filter((dia) => dia.estado === 'Soleado').length
  }
})

const alerta = computed(() => {
  if (!estadisticas.value) {
    return ''
  }

  if (estadisticas.value.minima <= 1) {
    return '❄️ Alerta de frío: se esperan temperaturas muy bajas.'
  }

  if (estadisticas.value.diasLluviosos >= 3) {
    return '🌧️ Semana lluviosa: se esperan varios días de lluvia.'
  }

  if (estadisticas.value.promedio > 10) {
    return '☀️ Alerta de calor: el promedio semanal supera los 10°C.'
  }

  return '✅ No hay alertas importantes para esta semana.'
})

function seleccionarLugar(lugar) {
  lugarSeleccionado.value = lugar
}

function volverInicio() {
  lugarSeleccionado.value = null
}

function temperaturaConvertida(valor) {
  if (unidad.value === 'F') {
    return Math.round((valor * 9) / 5 + 32)
  }

  return valor
}
</script>

<template>
  <div class="contenedor">
    <header class="hero">
      <h1>App de Clima Región de Aysén</h1>
      
    </header>

    <main>
      <section v-if="!lugarSeleccionado" class="bloque">
        <h2>Inicio</h2>

        <p>
          Consulta el clima actual de distintas localidades de la Región de Aysén.
        </p>

        <div class="formulario">
          <label>Buscar localidad</label>
          <input
            type="text"
            v-model="busqueda"
            placeholder="Ejemplo: Coyhaique"
          >

          <label>Unidad de temperatura</label>
          <select v-model="unidad">
            <option value="C">Celsius °C</option>
            <option value="F">Fahrenheit °F</option>
          </select>
        </div>

        <p v-if="lugaresFiltrados.length === 0">
          No se encontró la localidad buscada.
        </p>

        <div class="grid">
          <article
            v-for="lugar in lugaresFiltrados"
            :key="lugar.id"
            class="card"
          >
            <h3>{{ lugar.icono }} {{ lugar.nombre }}</h3>
            <p>
              Temperatura:
              {{ temperaturaConvertida(lugar.temperatura) }}°{{ unidad }}
            </p>
            <p>Estado: {{ lugar.estado }}</p>

            <button @click="seleccionarLugar(lugar)">
              Ver detalle
            </button>
          </article>
        </div>
      </section>

      <section v-else class="bloque">
        <button class="volver" @click="volverInicio">
          ← Volver al Inicio
        </button>

        <h2>Detalle de {{ lugarSeleccionado.nombre }}</h2>

        <div class="detalle">
          <h3>
            {{ lugarSeleccionado.icono }}
            Clima actual
          </h3>

          <p>
            Temperatura actual:
            {{ temperaturaConvertida(lugarSeleccionado.temperatura) }}°{{ unidad }}
          </p>

          <p>Estado: {{ lugarSeleccionado.estado }}</p>
        </div>

        <h3>Pronóstico semanal</h3>

        <div class="grid">
          <article
            v-for="dia in lugarSeleccionado.pronostico"
            :key="dia.dia"
            class="card"
          >
            <h4>{{ dia.dia }}</h4>
            <p>{{ dia.estado }}</p>
            <p>
              Mín:
              {{ temperaturaConvertida(dia.min) }}°{{ unidad }}
            </p>
            <p>
              Máx:
              {{ temperaturaConvertida(dia.max) }}°{{ unidad }}
            </p>
          </article>
        </div>

        <div class="detalle">
          <h3>Estadísticas de la semana</h3>

          <p>
            Temperatura mínima:
            {{ temperaturaConvertida(estadisticas.minima) }}°{{ unidad }}
          </p>

          <p>
            Temperatura máxima:
            {{ temperaturaConvertida(estadisticas.maxima) }}°{{ unidad }}
          </p>

          <p>
            Temperatura promedio:
            {{ temperaturaConvertida(Number(estadisticas.promedio)) }}°{{ unidad }}
          </p>

          <p>Días lluviosos: {{ estadisticas.diasLluviosos }}</p>
          <p>Días soleados: {{ estadisticas.diasSoleados }}</p>
        </div>

        <div class="alerta">
          <h3>Alertas de clima</h3>
          <p>{{ alerta }}</p>
        </div>
      </section>
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #eef5fb;
  color: #333;
}

.contenedor {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}

.hero {
  text-align: center;
  padding: 28px;
  background-color: #2e8b57;
  color: white;
  border-radius: 14px;
  margin-bottom: 24px;
}

.hero h1 {
  margin-bottom: 8px;
}

.subtitulo {
  font-size: 1rem;
  opacity: 0.9;
  margin-top: 5px;
}

.bloque {
  background-color: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.formulario {
  display: grid;
  gap: 10px;
  margin: 20px 0;
}

input,
select {
  padding: 10px;
  border: 1px solid #bbb;
  border-radius: 8px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 18px;
  background-color: #f9fbfc;
  text-align: center;
}

.card h3 {
  color: #2e8b57;
}

button {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background-color: #2e8b57;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #256f46;
}

.volver {
  margin-bottom: 20px;
}

.detalle,
.alerta {
  margin-top: 22px;
  padding: 18px;
  border-radius: 12px;
  background-color: #f4f8fb;
}
</style>