<script setup>
import { useRouter } from 'vue-router'
import { useDrawingsStore } from '../stores/drawings'

const props = defineProps({
  drawing: { type: Object, required: true }
})

const router = useRouter()
const drawingsStore = useDrawingsStore()

function open() {
  if (!drawingsStore.isUnlocked(props.drawing)) return
  router.push({ name: 'draw', params: { id: props.drawing.id } })
}
</script>

<template>
  <button
    class="drawing-card"
    :class="{ locked: !drawingsStore.isUnlocked(drawing) }"
    :style="{ '--accent': drawing.categoryColor }"
    @click="open"
  >
    <div class="thumb" v-html="drawing.svg"></div>
    <div v-if="drawingsStore.isCompleted(drawing.id)" class="badge done">✓</div>
    <div v-else-if="!drawingsStore.isUnlocked(drawing)" class="badge lock">🔒</div>
    <div class="info">
      <p class="name">{{ drawing.name }}</p>
      <span class="difficulty" :class="drawing.difficulty">{{ drawing.difficulty }}</span>
    </div>
  </button>
</template>

<style scoped>
.drawing-card {
  position: relative;
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 10px;
  box-shadow: var(--shadow-card);
  text-align: left;
  transition: transform 0.15s ease;
  border: 2px solid transparent;
}
.drawing-card:active { transform: scale(0.95); }
.drawing-card:not(.locked):hover { border-color: var(--accent); }
.drawing-card.locked { opacity: 0.55; }

.thumb {
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--accent) 12%, white);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.thumb :deep(svg) { width: 78%; height: 78%; }

.badge {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  box-shadow: var(--shadow-card);
}
.badge.done { background: var(--green); color: white; }
.badge.lock { background: white; }

.info { margin-top: 8px; }
.name {
  font-weight: 800;
  font-size: 0.85rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.difficulty {
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: capitalize;
  padding: 2px 8px;
  border-radius: 999px;
  display: inline-block;
  margin-top: 4px;
}
.difficulty.easy { background: #DCFCE7; color: #16A34A; }
.difficulty.medium { background: #FEF3C7; color: #D97706; }
.difficulty.hard { background: #FEE2E2; color: #DC2626; }
</style>
