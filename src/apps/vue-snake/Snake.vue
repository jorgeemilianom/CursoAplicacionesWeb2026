<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

const COLS = 20
const ROWS = 20

const estado = ref('inicio') // 'inicio' | 'jugando' | 'fin'
const snake = ref([{ x: 10, y: 10 }])
const dir = ref({ x: 1, y: 0 })
const nextDir = ref({ x: 1, y: 0 })
const food = ref({ x: 5, y: 5 })
const puntos = ref(0)
const record = ref(Number(localStorage.getItem('vue-snake-record') || 0))

let loop = null
let touchStart = null

function spawnFood() {
  let pos
  do {
    pos = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) }
  } while (snake.value.some(s => s.x === pos.x && s.y === pos.y))
  return pos
}

const snakeSet = computed(() => new Set(snake.value.map(s => `${s.x},${s.y}`)))

const cells = computed(() =>
  Array.from({ length: ROWS * COLS }, (_, i) => {
    const x = i % COLS
    const y = Math.floor(i / COLS)
    if (x === snake.value[0].x && y === snake.value[0].y) return 'head'
    if (snakeSet.value.has(`${x},${y}`)) return 'body'
    if (x === food.value.x && y === food.value.y) return 'food'
    return 'empty'
  })
)

const velocidad = computed(() => {
  if (puntos.value < 6) return 140
  if (puntos.value < 16) return 110
  return 85
})

// Reinicia el loop cuando sube la velocidad
watch(puntos, () => {
  if (estado.value !== 'jugando') return
  clearInterval(loop)
  loop = setInterval(tick, velocidad.value)
})

function tick() {
  dir.value = { ...nextDir.value }
  const head = snake.value[0]
  const newHead = {
    x: (head.x + dir.value.x + COLS) % COLS,
    y: (head.y + dir.value.y + ROWS) % ROWS,
  }

  if (snakeSet.value.has(`${newHead.x},${newHead.y}`)) {
    terminar()
    return
  }

  const newSnake = [newHead, ...snake.value]
  if (newHead.x === food.value.x && newHead.y === food.value.y) {
    puntos.value++
    food.value = spawnFood()
  } else {
    newSnake.pop()
  }
  snake.value = newSnake
}

function terminar() {
  clearInterval(loop)
  loop = null
  if (puntos.value > record.value) {
    record.value = puntos.value
    localStorage.setItem('vue-snake-record', String(puntos.value))
  }
  estado.value = 'fin'
}

function iniciar() {
  clearInterval(loop)
  snake.value = [{ x: 10, y: 10 }]
  dir.value = { x: 1, y: 0 }
  nextDir.value = { x: 1, y: 0 }
  puntos.value = 0
  food.value = spawnFood()
  estado.value = 'jugando'
  loop = setInterval(tick, velocidad.value)
}

const DIRS = {
  ArrowUp:    { x: 0, y: -1 },
  ArrowDown:  { x: 0, y: 1 },
  ArrowLeft:  { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
}

function cambiarDir(d) {
  if (d.x === -dir.value.x && d.y === -dir.value.y) return
  nextDir.value = d
}

function onKey(e) {
  const d = DIRS[e.key]
  if (!d) return
  if (e.key.startsWith('Arrow')) e.preventDefault()
  if (estado.value === 'jugando') cambiarDir(d)
}

function onTouchStart(e) {
  touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY }
}

function onTouchEnd(e) {
  if (!touchStart) return
  const dx = e.changedTouches[0].clientX - touchStart.x
  const dy = e.changedTouches[0].clientY - touchStart.y
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return
  if (Math.abs(dx) > Math.abs(dy)) {
    cambiarDir(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 })
  } else {
    cambiarDir(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 })
  }
  touchStart = null
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  clearInterval(loop)
})
</script>

<template>
  <section class="snake" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
    <header class="snake__header">
      <div>
        <span class="snake__eyebrow">Mini app Vue en Astro</span>
        <h1>Snake</h1>
      </div>
      <a class="snake__back" href="/apps">Volver a apps</a>
    </header>

    <div class="snake__hud" aria-live="polite">
      <div>
        <span>Puntos</span>
        <strong>{{ puntos }}</strong>
      </div>
      <div>
        <span>Record</span>
        <strong>{{ record }}</strong>
      </div>
      <div>
        <span>Velocidad</span>
        <strong>{{ puntos < 6 ? 'Normal' : puntos < 16 ? 'Rápido' : 'Turbo' }}</strong>
      </div>
    </div>

    <div class="snake__board-wrap">
      <div class="snake__board" role="img" aria-label="Tablero de Snake">
        <div
          v-for="(tipo, i) in cells"
          :key="i"
          class="snake__cell"
          :class="`snake__cell--${tipo}`"
        />
      </div>

      <div v-if="estado !== 'jugando'" class="snake__overlay">
        <h2>{{ estado === 'inicio' ? 'Snake' : 'Game Over' }}</h2>
        <p v-if="estado === 'inicio'">Usá las flechas o WASD para moverte.</p>
        <p v-else>
          Terminaste con <strong>{{ puntos }}</strong> {{ puntos === 1 ? 'punto' : 'puntos' }}.
          <template v-if="puntos === record && puntos > 0"> Nuevo récord!</template>
        </p>
        <button type="button" @click="iniciar">
          {{ estado === 'inicio' ? 'Jugar' : 'Reintentar' }}
        </button>
      </div>
    </div>

    <div class="snake__pad" aria-label="Controles táctiles">
      <div class="snake__pad-row">
        <button type="button" class="snake__pad-btn" @click="cambiarDir({ x: 0, y: -1 })" aria-label="Arriba">↑</button>
      </div>
      <div class="snake__pad-row">
        <button type="button" class="snake__pad-btn" @click="cambiarDir({ x: -1, y: 0 })" aria-label="Izquierda">←</button>
        <button type="button" class="snake__pad-btn" @click="cambiarDir({ x: 0, y: 1 })" aria-label="Abajo">↓</button>
        <button type="button" class="snake__pad-btn" @click="cambiarDir({ x: 1, y: 0 })" aria-label="Derecha">→</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.snake {
  min-height: 100vh;
  padding: 28px 20px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #0f172a;
  color: #f8fafc;
  font-family: Inter, 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Header */
.snake__header {
  width: 100%;
  max-width: 480px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.snake__eyebrow {
  display: block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4ade80;
  margin-bottom: 4px;
}

.snake h1 {
  margin: 0;
  font-size: clamp(1.8rem, 6vw, 2.6rem);
  letter-spacing: -0.02em;
}

.snake__back {
  flex-shrink: 0;
  padding: 9px 14px;
  color: #94a3b8;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #334155;
  border-radius: 8px;
  transition: color 0.15s, border-color 0.15s;
}

.snake__back:hover {
  color: #f8fafc;
  border-color: #64748b;
}

/* HUD */
.snake__hud {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 100%;
  max-width: 480px;
  margin-bottom: 14px;
}

.snake__hud div {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 14px;
}

.snake__hud span {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
  margin-bottom: 2px;
}

.snake__hud strong {
  font-size: 1.55rem;
  font-weight: 800;
}

/* Board */
.snake__board-wrap {
  position: relative;
  width: min(480px, calc(100vw - 40px));
  aspect-ratio: 1;
  border: 2px solid #1e3a5f;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(74, 222, 128, 0.08);
}

.snake__board {
  display: grid;
  grid-template-columns: repeat(20, 1fr);
  grid-template-rows: repeat(20, 1fr);
  width: 100%;
  height: 100%;
  gap: 1px;
  background: #111827;
  padding: 1px;
  box-sizing: border-box;
}

.snake__cell {
  background: #0f172a;
  border-radius: 1px;
}

.snake__cell--head {
  background: #4ade80;
  border-radius: 3px;
  box-shadow: 0 0 6px rgba(74, 222, 128, 0.5);
}

.snake__cell--body {
  background: #16a34a;
  border-radius: 2px;
}

.snake__cell--food {
  background: #fb923c;
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(251, 146, 60, 0.5);
}

/* Overlay */
.snake__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 28px;
  text-align: center;
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(2px);
}

.snake__overlay h2 {
  margin: 0;
  font-size: clamp(1.8rem, 7vw, 2.8rem);
  letter-spacing: -0.02em;
}

.snake__overlay p {
  margin: 0;
  color: #94a3b8;
  font-size: 0.95rem;
  line-height: 1.5;
}

.snake__overlay p strong {
  color: #f8fafc;
}

.snake__overlay button {
  margin-top: 6px;
  padding: 12px 32px;
  background: #4ade80;
  color: #0f172a;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.snake__overlay button:hover {
  background: #22c55e;
}

.snake__overlay button:active {
  transform: scale(0.97);
}

/* Mobile D-pad */
.snake__pad {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin-top: 20px;
}

.snake__pad-row {
  display: flex;
  gap: 6px;
}

.snake__pad-btn {
  width: 54px;
  height: 54px;
  background: #1e293b;
  color: #f8fafc;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 1.4rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.1s;
  user-select: none;
}

.snake__pad-btn:active {
  background: #334155;
}

@media (min-width: 640px) {
  .snake__pad {
    display: none;
  }
}
</style>
