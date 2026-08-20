<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useDrawingsStore } from '../stores/drawings'
import { useProfileStore } from '../stores/profile'
import { useSettingsStore } from '../stores/settings'
import { getDrawingById } from '../data/generateDrawings'
import { speakEncouragement } from '../utils/speech'
import { playSuccessChime } from '../utils/audio'
import AppHeader from '../components/AppHeader.vue'
import DrawingCanvas from '../components/DrawingCanvas.vue'
import DrawingToolbar from '../components/DrawingToolbar.vue'
import ColorPalette from '../components/ColorPalette.vue'
import SoundButton from '../components/SoundButton.vue'
import CompletionModal from '../components/CompletionModal.vue'
import ConfettiAnimation from '../components/ConfettiAnimation.vue'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()
const drawingsStore = useDrawingsStore()
const profile = useProfileStore()
const settings = useSettingsStore()

const drawing = computed(() => getDrawingById(props.id))
const canvasRef = ref(null)
const color = ref('#EC4899')
const brushSize = ref(16)
const tool = ref('brush')
const fullscreen = ref(false)
const showConfetti = ref(false)
const showCompletion = ref(false)
const completionData = ref(null)

onMounted(() => {
  if (!drawing.value) router.replace({ name: 'categories' })
})

function saveProgressOnly() {
  if (!canvasRef.value) return
  const dataUrl = canvasRef.value.exportMerged()
  drawingsStore.saveCanvas(drawing.value.id, dataUrl)
}

function finishDrawing() {
  saveProgressOnly()
  const result = profile.completeDrawing(drawing.value)
  if (settings.soundEffectsOn) playSuccessChime(settings.volume)
  speakEncouragement(profile.name, drawing.value.name)
  showConfetti.value = true
  completionData.value = {
    ...result,
    childName: profile.name,
    drawingName: drawing.value.name,
    hasNext: !!drawingsStore.nextRecommended(drawing.value.id)
  }
  showCompletion.value = true
  setTimeout(() => { showConfetti.value = false }, 2600)
}

function resetDrawing() {
  canvasRef.value?.clearAll()
}

function goNext() {
  const next = drawingsStore.nextRecommended(drawing.value.id)
  showCompletion.value = false
  if (next) router.replace({ name: 'draw', params: { id: next.id } })
  else router.replace({ name: 'categories' })
}

function drawAgain() {
  showCompletion.value = false
  resetDrawing()
}

function goHome() {
  showCompletion.value = false
  router.replace({ name: 'home' })
}
</script>

<template>
  <div v-if="drawing" class="screen draw-screen" :class="{ fullscreen }">
    <AppHeader v-if="!fullscreen" :title="drawing.name" show-back>
      <template #right>
        <SoundButton :text="drawing.soundText" />
      </template>
    </AppHeader>

    <div class="container canvas-area">
      <DrawingCanvas
        ref="canvasRef"
        :svg="drawing.svg"
        :color="color"
        :brush-size="brushSize"
        :tool="tool"
        :saved-image="drawingsStore.getSavedCanvas(drawing.id)"
      />

      <button class="fullscreen-toggle" @click="fullscreen = !fullscreen">
        {{ fullscreen ? '🔲 Exit Full Screen' : '⛶ Full Screen' }}
      </button>

      <ColorPalette v-model="color" />

      <DrawingToolbar
        :tool="tool"
        :brush-size="brushSize"
        @update:tool="tool = $event"
        @update:brush-size="brushSize = $event"
        @undo="canvasRef.undo()"
        @redo="canvasRef.redo()"
        @clear="resetDrawing"
      />

      <div class="bottom-actions">
        <button class="btn btn-secondary" @click="saveProgressOnly">💾 Save</button>
        <button class="btn btn-primary btn-block" @click="finishDrawing">✅ I'm Done!</button>
      </div>
    </div>

    <ConfettiAnimation v-if="showConfetti" />

    <CompletionModal
      v-if="showCompletion && completionData"
      v-bind="completionData"
      @next="goNext"
      @again="drawAgain"
      @home="goHome"
    />
  </div>
</template>

<style scoped>
.canvas-area {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 8px;
}
.fullscreen-toggle {
  align-self: center;
  font-weight: 800;
  font-size: 0.78rem;
  color: var(--purple);
  background: var(--surface-soft);
  padding: 8px 16px;
  border-radius: 999px;
}
.bottom-actions {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}
.bottom-actions .btn-secondary { flex: 0 0 auto; }
.bottom-actions .btn-primary { flex: 1; }

.draw-screen.fullscreen {
  position: fixed;
  inset: 0;
  background: var(--bg);
  z-index: 60;
  overflow-y: auto;
  padding-bottom: 24px;
}
.draw-screen.fullscreen .canvas-area { padding-top: 16px; }
</style>
