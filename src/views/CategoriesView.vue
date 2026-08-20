<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDrawingsStore } from '../stores/drawings'
import AppHeader from '../components/AppHeader.vue'
import CategoryCard from '../components/CategoryCard.vue'
import DrawingCard from '../components/DrawingCard.vue'

const drawingsStore = useDrawingsStore()
const router = useRouter()
const query = ref('')

const results = computed(() => (query.value.trim() ? drawingsStore.search(query.value) : []))
</script>

<template>
  <div class="screen">
    <AppHeader title="🎨 Draw & Learn" gradient />
    <div class="container">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input v-model="query" type="text" placeholder="Search drawings… (e.g. Lion, Apple, Car)" />
      </div>

      <template v-if="query.trim()">
        <p class="section-title">Results for "{{ query }}"</p>
        <div v-if="results.length" class="grid-cards">
          <DrawingCard v-for="d in results" :key="d.id" :drawing="d" />
        </div>
        <div v-else class="empty-state">
          <p>😅 No drawings found. Try another word!</p>
        </div>
      </template>

      <template v-else>
        <p class="section-title">Choose a Category</p>
        <div class="grid-cards">
          <CategoryCard v-for="c in drawingsStore.categories" :key="c.slug" :category="c" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  border-radius: 999px;
  padding: 12px 18px;
  box-shadow: var(--shadow-card);
  margin: 6px 0 20px;
}
.search-icon { font-size: 1.1rem; }
.search-bar input {
  border: none;
  outline: none;
  flex: 1;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.95rem;
  background: transparent;
}
</style>
