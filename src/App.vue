<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppPreloader from './components/AppPreloader.vue'
import BottomNavigation from './components/BottomNavigation.vue'

const loading = ref(true)
const route = useRoute()

onMounted(() => {
  const minDelay = new Promise((r) => setTimeout(r, 1800))
  minDelay.then(() => { loading.value = false })
})
</script>

<template>
  <AppPreloader v-if="loading" />
  <template v-else>
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <BottomNavigation v-if="route.name !== 'onboarding'" />
  </template>
</template>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity 0.22s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
