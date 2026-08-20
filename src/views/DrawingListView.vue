<script setup>
import { ref, computed } from 'vue'
import { useDrawingsStore } from '../stores/drawings'
import AppHeader from '../components/AppHeader.vue'
import DrawingCard from '../components/DrawingCard.vue'

const props = defineProps({ slug: { type: String, required: true } })
const drawingsStore = useDrawingsStore()

const category = computed(() => drawingsStore.categories.find((c) => c.slug === props.slug))
const difficulty = ref(null)
const status = ref('all')

const items = computed(() =>
  drawingsStore.search('', { category: props.slug, difficulty: difficulty.value, status: status.value })
)

const difficulties = [
  { key: null, label: 'All' },
  { key: 'easy', label: 'Easy' },
  { key: 'medium', label: 'Medium' },
  { key: 'hard', label: 'Hard' }
]
const statuses = [
  { key: 'all', label: 'All' },
  { key: 'incomplete', label: 'To Do' },
  { key: 'completed', label: 'Done' },
  { key: 'locked', label: 'Locked' }
]
</script>

<template>
  <div class="screen" v-if="category">
    <AppHeader :title="`${category.icon} ${category.name}`" show-back gradient />
    <div class="container">
      <div class="filter-row">
        <button
          v-for="d in difficulties" :key="d.label"
          class="filter-chip" :class="{ active: difficulty === d.key }"
          @click="difficulty = d.key"
        >{{ d.label }}</button>
      </div>
      <div class="filter-row">
        <button
          v-for="s in statuses" :key="s.key"
          class="filter-chip alt" :class="{ active: status === s.key }"
          @click="status = s.key"
        >{{ s.label }}</button>
      </div>

      <div v-if="items.length" class="grid-cards">
        <DrawingCard v-for="d in items" :key="d.id" :drawing="d" />
      </div>
      <div v-else class="empty-state">
        <p>Nothing here yet — try a different filter!</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-row {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 2px;
  margin-bottom: 10px;
}
.filter-chip {
  padding: 8px 16px;
  border-radius: 999px;
  background: white;
  font-weight: 800;
  font-size: 0.8rem;
  white-space: nowrap;
  box-shadow: var(--shadow-card);
  color: var(--ink-soft);
}
.filter-chip.active { background: var(--gradient-hero); color: white; }
.filter-chip.alt.active { background: var(--gradient-sun); color: white; }
</style>
