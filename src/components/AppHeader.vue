<script setup>
import { useRouter } from 'vue-router'

defineProps({
  title: { type: String, default: '' },
  showBack: { type: Boolean, default: false },
  gradient: { type: Boolean, default: false }
})
const router = useRouter()
</script>

<template>
  <header class="app-header" :class="{ gradient }">
    <button v-if="showBack" class="back-btn" @click="router.back()" aria-label="Go back">←</button>
    <h1 class="title">{{ title }}</h1>
    <div class="slot-right"><slot name="right" /></div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px;
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg);
}
.app-header.gradient {
  background: var(--gradient-hero);
  color: white;
  border-radius: 0 0 28px 28px;
}
.title {
  flex: 1;
  font-size: 1.3rem;
}
.back-btn {
  font-size: 1.4rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.4);
}
.slot-right { display: flex; align-items: center; gap: 8px; }
</style>
