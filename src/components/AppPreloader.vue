<script setup>
import { ref, onMounted } from 'vue'

const progress = ref(0)
onMounted(() => {
  const start = Date.now()
  const duration = 1700
  const tick = () => {
    const elapsed = Date.now() - start
    progress.value = Math.min(100, Math.round((elapsed / duration) * 100))
    if (progress.value < 100) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})
</script>

<template>
  <div class="preloader">
    <div class="blob blob-a"></div>
    <div class="blob blob-b"></div>

    <div class="palette-wrap">
      <svg viewBox="0 0 220 160" class="palette">
        <path d="M110 10 C40 10 10 60 10 100 C10 135 35 150 60 140 C70 136 68 122 78 118 C90 113 100 122 112 122 C170 122 210 90 210 65 C210 30 165 10 110 10 Z"
          fill="#FFF8EE" stroke="#3A3A3A" stroke-width="6"/>
        <circle class="dab" cx="55" cy="60" r="13" fill="#EC4899"/>
        <circle class="dab" cx="90" cy="42" r="13" fill="#3B82F6" style="animation-delay:.15s"/>
        <circle class="dab" cx="130" cy="40" r="13" fill="#FBBF24" style="animation-delay:.3s"/>
        <circle class="dab" cx="165" cy="55" r="13" fill="#22C55E" style="animation-delay:.45s"/>
        <circle class="dab" cx="150" cy="90" r="13" fill="#FB923C" style="animation-delay:.6s"/>
      </svg>
      <div class="crayon crayon-1">🖍️</div>
      <div class="crayon crayon-2">✏️</div>
      <div class="crayon crayon-3">🖌️</div>
    </div>

    <h1 class="title">KidsDraw</h1>
    <p class="subtitle">Loading Your Creative World…</p>

    <div class="bar-track">
      <div class="bar-fill" :style="{ width: progress + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: linear-gradient(160deg, #7C3AED 0%, #A855F7 40%, #EC4899 100%);
  overflow: hidden;
  color: white;
  text-align: center;
  padding: 24px;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
  opacity: 0.25;
  background: white;
}
.blob-a { width: 260px; height: 260px; top: -80px; left: -60px; animation: floaty 5s ease-in-out infinite; }
.blob-b { width: 200px; height: 200px; bottom: -60px; right: -50px; animation: floaty 6s ease-in-out infinite reverse; }

.palette-wrap {
  position: relative;
  width: 220px;
  height: 170px;
}
.palette { width: 100%; height: 100%; filter: drop-shadow(0 12px 20px rgba(0,0,0,0.25)); }
.dab { animation: dabPulse 1.3s ease-in-out infinite; transform-origin: center; }
@keyframes dabPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.25); }
}

.crayon {
  position: absolute;
  font-size: 2rem;
  animation: crayonBounce 1.6s ease-in-out infinite;
}
.crayon-1 { top: -6px; left: 6px; animation-delay: 0s; }
.crayon-2 { top: -14px; right: 16px; animation-delay: 0.3s; }
.crayon-3 { bottom: -6px; left: 40%; animation-delay: 0.6s; }
@keyframes crayonBounce {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50% { transform: translateY(-14px) rotate(8deg); }
}

.title {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
.subtitle {
  font-weight: 700;
  opacity: 0.95;
}

.bar-track {
  width: 220px;
  height: 12px;
  border-radius: 999px;
  background: rgba(255,255,255,0.3);
  overflow: hidden;
  margin-top: 6px;
}
.bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #FBBF24, #FB923C);
  transition: width 0.1s linear;
}
</style>
