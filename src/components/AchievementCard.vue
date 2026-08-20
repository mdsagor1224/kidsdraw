<script setup>
defineProps({
  milestone: { type: Object, required: true },
  unlocked: { type: Boolean, default: false },
  progress: { type: Number, default: 0 }
})
</script>

<template>
  <div class="achievement" :class="{ unlocked }">
    <div class="icon-wrap">{{ milestone.icon }}</div>
    <p class="title">{{ milestone.title }}</p>
    <p class="desc">{{ milestone.description }}</p>
    <span v-if="!unlocked" class="progress-tag">{{ progress }} / {{ milestone.threshold }}</span>
    <span v-else class="unlocked-tag">Unlocked ✓</span>
  </div>
</template>

<style scoped>
.achievement {
  background: var(--surface);
  border-radius: var(--radius-lg);
  padding: 16px;
  text-align: center;
  box-shadow: var(--shadow-card);
  opacity: 0.55;
  filter: grayscale(0.6);
}
.achievement.unlocked {
  opacity: 1;
  filter: none;
  background: var(--gradient-sun);
}
.icon-wrap { font-size: 2.2rem; }
.title { font-family: var(--font-display); font-weight: 800; margin-top: 6px; font-size: 0.9rem; }
.achievement.unlocked .title { color: white; }
.desc { font-size: 0.72rem; color: var(--ink-soft); margin-top: 4px; }
.achievement.unlocked .desc { color: rgba(255,255,255,0.9); }
.progress-tag, .unlocked-tag {
  display: inline-block;
  margin-top: 8px;
  font-size: 0.7rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-soft);
  color: var(--purple);
}
.unlocked-tag { background: rgba(255,255,255,0.35); color: white; }
</style>
