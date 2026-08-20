<script setup>
import { useRouter } from 'vue-router'
import { useDrawingsStore } from '../stores/drawings'

const props = defineProps({
  category: { type: Object, required: true }
})
const router = useRouter()
const drawingsStore = useDrawingsStore()

function open() {
  router.push({ name: 'category-detail', params: { slug: props.category.slug } })
}
</script>

<template>
  <button class="category-card" :style="{ '--accent': category.color }" @click="open">
    <span class="icon">{{ category.icon }}</span>
    <p class="name">{{ category.name }}</p>
    <p class="count">{{ drawingsStore.categoryProgress(category.slug).done }} / {{ drawingsStore.categoryProgress(category.slug).total }}</p>
  </button>
</template>

<style scoped>
.category-card {
  background: color-mix(in srgb, var(--accent) 14%, white);
  border-radius: var(--radius-lg);
  padding: 18px 12px;
  text-align: center;
  transition: transform 0.15s ease;
  box-shadow: var(--shadow-card);
}
.category-card:active { transform: scale(0.94); }
.icon { font-size: 2.1rem; display: block; }
.name { font-weight: 800; font-family: var(--font-display); margin-top: 8px; color: var(--ink); font-size: 0.95rem; }
.count { font-size: 0.72rem; font-weight: 700; color: var(--ink-soft); margin-top: 2px; }
</style>
