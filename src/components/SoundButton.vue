<script setup>
import { ref } from 'vue'
import { speakName } from '../utils/speech'
import { playTapSound } from '../utils/audio'
import { useSettingsStore } from '../stores/settings'

const props = defineProps({
  text: { type: String, required: true },
  icon: { type: String, default: '🔊' }
})
const settings = useSettingsStore()
const bouncing = ref(false)

function tap() {
  if (settings.soundEffectsOn) playTapSound(settings.volume)
  speakName(props.text)
  bouncing.value = true
  setTimeout(() => (bouncing.value = false), 400)
}
</script>

<template>
  <button class="sound-btn" :class="{ bounce: bouncing }" @click="tap">
    <span class="icon">{{ icon }}</span>
    <span class="text">Tap to Hear</span>
  </button>
</template>

<style scoped>
.sound-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 999px;
  background: var(--gradient-sky);
  color: white;
  font-weight: 800;
  box-shadow: var(--shadow-card);
}
.sound-btn.bounce { animation: bounceIn 0.4s ease; }
.icon { font-size: 1.2rem; }
</style>
