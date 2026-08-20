<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasEl = ref(null)
let raf, particles

const COLORS = ['#EC4899', '#7C3AED', '#3B82F6', '#FBBF24', '#FB923C', '#22C55E']

function resize() {
  canvasEl.value.width = window.innerWidth
  canvasEl.value.height = window.innerHeight
}

function makeParticles() {
  const w = canvasEl.value.width
  return Array.from({ length: 140 }).map(() => ({
    x: w / 2 + (Math.random() - 0.5) * 120,
    y: window.innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 12,
    vy: Math.random() * -12 - 4,
    size: Math.random() * 8 + 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 12,
    shape: Math.random() > 0.5 ? 'rect' : 'circle'
  }))
}

function tick() {
  const ctx = canvasEl.value.getContext('2d')
  ctx.clearRect(0, 0, canvasEl.value.width, canvasEl.value.height)
  let alive = false
  particles.forEach((p) => {
    p.vy += 0.35
    p.x += p.vx
    p.y += p.vy
    p.rotation += p.rotSpeed
    if (p.y < window.innerHeight + 40) alive = true
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate((p.rotation * Math.PI) / 180)
    ctx.fillStyle = p.color
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
    } else {
      ctx.beginPath()
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  })
  if (alive) {
    raf = requestAnimationFrame(tick)
  }
}

onMounted(() => {
  resize()
  particles = makeParticles()
  tick()
  window.addEventListener('resize', resize)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvasEl" class="confetti-canvas"></canvas>
</template>

<style scoped>
.confetti-canvas {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 200;
}
</style>
