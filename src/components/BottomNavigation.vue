<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const items = [
  { name: 'home', label: 'Home', icon: '🏠' },
  { name: 'categories', label: 'Draw', icon: '🎨' },
  { name: 'category-detail', hiddenMatch: true },
  { name: 'awards', label: 'Awards', icon: '🏆' },
  { name: 'profile', label: 'Profile', icon: '👤' }
]

const visibleItems = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'categories', label: 'Draw', icon: '🎨', match: ['categories', 'category-detail', 'draw'] },
  { key: 'awards', label: 'Awards', icon: '🏆' },
  { key: 'profile', label: 'Profile', icon: '👤' }
]

function isActive(item) {
  if (item.match) return item.match.includes(route.name)
  return route.name === item.key
}
function go(item) {
  router.push({ name: item.key })
}
</script>

<template>
  <nav class="bottom-nav glass">
    <button
      v-for="item in visibleItems"
      :key="item.key"
      class="nav-item"
      :class="{ active: isActive(item) }"
      @click="go(item)"
    >
      <span class="icon">{{ item.icon }}</span>
      <span class="label">{{ item.label }}</span>
      <span v-if="isActive(item)" class="dot"></span>
    </button>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--nav-height);
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid rgba(124,58,237,0.08);
  z-index: 40;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  position: relative;
  padding: 6px 14px;
  border-radius: 16px;
  color: var(--ink-soft);
  transition: transform 0.15s ease, color 0.15s ease;
}
.nav-item:active { transform: scale(0.9); }
.nav-item.active {
  color: var(--purple);
  transform: translateY(-4px);
}
.icon { font-size: 1.5rem; transition: transform 0.2s ease; }
.nav-item.active .icon { transform: scale(1.15); }
.label { font-size: 0.68rem; font-weight: 800; font-family: var(--font-display); }
.dot {
  position: absolute;
  bottom: -6px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--pink);
}
</style>
