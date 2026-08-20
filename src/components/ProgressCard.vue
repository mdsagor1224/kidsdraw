<script setup>
defineProps({
  done: Number,
  total: Number,
  percent: Number
})
</script>

<template>
  <div class="progress-card">
    <div class="row">
      <div>
        <p class="label">Your Drawing Journey</p>
        <p class="value">{{ done }} <span>/ {{ total }} Drawings</span></p>
      </div>
      <div class="ring">
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="34" class="ring-bg" />
          <circle
            cx="40" cy="40" r="34" class="ring-fg"
            :style="{ strokeDashoffset: 214 - (214 * percent) / 100 }"
          />
        </svg>
        <span class="ring-text">{{ percent }}%</span>
      </div>
    </div>
    <div class="bar-track">
      <div class="bar-fill" :style="{ width: percent + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.progress-card {
  background: var(--gradient-hero);
  border-radius: var(--radius-xl);
  padding: 20px;
  color: white;
  box-shadow: var(--shadow-pop);
}
.row { display: flex; justify-content: space-between; align-items: center; }
.label { font-weight: 700; opacity: 0.9; font-size: 0.85rem; }
.value { font-family: var(--font-display); font-size: 1.7rem; font-weight: 800; margin-top: 4px; }
.value span { font-size: 1rem; opacity: 0.85; }

.ring { position: relative; width: 68px; height: 68px; }
.ring svg { transform: rotate(-90deg); width: 100%; height: 100%; }
.ring-bg { fill: none; stroke: rgba(255,255,255,0.25); stroke-width: 8; }
.ring-fg {
  fill: none;
  stroke: #FBBF24;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 214;
  transition: stroke-dashoffset 0.6s ease;
}
.ring-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.85rem;
}

.bar-track {
  margin-top: 16px;
  height: 10px;
  border-radius: 999px;
  background: rgba(255,255,255,0.25);
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #FBBF24, #FB923C);
  transition: width 0.6s ease;
}
</style>
