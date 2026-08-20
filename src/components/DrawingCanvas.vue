<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'

const props = defineProps({
  svg: { type: String, required: true },
  color: { type: String, required: true },
  brushSize: { type: Number, required: true },
  tool: { type: String, required: true }, // 'pencil' | 'brush' | 'eraser'
  savedImage: { type: String, default: null }
})

const emit = defineEmits(['ready', 'stroke-end'])

const wrapperEl = ref(null)
const outlineCanvas = ref(null)
const paintCanvas = ref(null)
let outlineCtx, paintCtx
let drawing = false
let lastPoint = null
const history = ref([])
const historyIndex = ref(-1)

function sizeCanvases() {
  const wrap = wrapperEl.value
  if (!wrap) return
  const size = Math.min(wrap.clientWidth, wrap.clientHeight)
  ;[outlineCanvas.value, paintCanvas.value].forEach((c) => {
    c.width = size * 2
    c.height = size * 2
    c.style.width = size + 'px'
    c.style.height = size + 'px'
  })
  outlineCtx = outlineCanvas.value.getContext('2d')
  paintCtx = paintCanvas.value.getContext('2d')
  outlineCtx.scale(2, 2)
  paintCtx.scale(2, 2)
  drawOutline()
  if (props.savedImage) {
    loadSavedIntoPaint(props.savedImage)
  } else {
    pushHistory()
  }
}

function drawOutline() {
  const img = new Image()
  const blob = new Blob([props.svg], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  img.onload = () => {
    const size = outlineCanvas.value.width / 2
    outlineCtx.clearRect(0, 0, size, size)
    outlineCtx.drawImage(img, 0, 0, size, size)
    URL.revokeObjectURL(url)
    emit('ready')
  }
  img.src = url
}

function loadSavedIntoPaint(dataUrl) {
  const img = new Image()
  img.onload = () => {
    const size = paintCanvas.value.width / 2
    paintCtx.clearRect(0, 0, size, size)
    paintCtx.drawImage(img, 0, 0, size, size)
    pushHistory()
  }
  img.src = dataUrl
}

function pushHistory() {
  const size = paintCanvas.value.width
  const snapshot = paintCtx.getImageData(0, 0, size, size)
  history.value = history.value.slice(0, historyIndex.value + 1)
  history.value.push(snapshot)
  if (history.value.length > 30) history.value.shift()
  historyIndex.value = history.value.length - 1
}

function restoreHistory(idx) {
  if (idx < 0 || idx >= history.value.length) return
  paintCtx.putImageData(history.value[idx], 0, 0)
  historyIndex.value = idx
}

function undo() { restoreHistory(historyIndex.value - 1) }
function redo() { restoreHistory(historyIndex.value + 1) }
function clearAll() {
  const size = paintCanvas.value.width / 2
  paintCtx.clearRect(0, 0, size, size)
  pushHistory()
}

function pointFromEvent(e) {
  const rect = paintCanvas.value.getBoundingClientRect()
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  }
}

function startStroke(e) {
  drawing = true
  lastPoint = pointFromEvent(e)
  paintCtx.beginPath()
  paintCtx.moveTo(lastPoint.x, lastPoint.y)
  drawDot(lastPoint)
}

function drawDot(p) {
  setupStroke()
  paintCtx.beginPath()
  paintCtx.arc(p.x, p.y, props.brushSize / 2, 0, Math.PI * 2)
  paintCtx.fill()
}

function setupStroke() {
  paintCtx.lineWidth = props.brushSize
  paintCtx.lineCap = 'round'
  paintCtx.lineJoin = 'round'
  if (props.tool === 'eraser') {
    paintCtx.globalCompositeOperation = 'destination-out'
    paintCtx.strokeStyle = 'rgba(0,0,0,1)'
    paintCtx.fillStyle = 'rgba(0,0,0,1)'
  } else {
    paintCtx.globalCompositeOperation = 'source-over'
    paintCtx.strokeStyle = props.color
    paintCtx.fillStyle = props.color
    paintCtx.globalAlpha = props.tool === 'pencil' ? 0.85 : 1
  }
}

function moveStroke(e) {
  if (!drawing) return
  const p = pointFromEvent(e)
  setupStroke()
  paintCtx.beginPath()
  paintCtx.moveTo(lastPoint.x, lastPoint.y)
  paintCtx.lineTo(p.x, p.y)
  paintCtx.stroke()
  lastPoint = p
}

function endStroke() {
  if (!drawing) return
  drawing = false
  paintCtx.globalAlpha = 1
  pushHistory()
  emit('stroke-end')
}

function exportMerged() {
  const size = outlineCanvas.value.width
  const merged = document.createElement('canvas')
  merged.width = size
  merged.height = size
  const ctx = merged.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, size, size)
  ctx.drawImage(paintCanvas.value, 0, 0)
  ctx.drawImage(outlineCanvas.value, 0, 0)
  return merged.toDataURL('image/png')
}

defineExpose({ undo, redo, clearAll, exportMerged })

onMounted(() => {
  sizeCanvases()
  window.addEventListener('resize', sizeCanvases)
})
watch(() => props.svg, () => nextTick(sizeCanvases))
</script>

<template>
  <div ref="wrapperEl" class="canvas-wrap">
    <canvas ref="outlineCanvas" class="layer outline"></canvas>
    <canvas
      ref="paintCanvas"
      class="layer paint"
      @pointerdown.prevent="startStroke"
      @pointermove.prevent="moveStroke"
      @pointerup.prevent="endStroke"
      @pointerleave="endStroke"
      @pointercancel="endStroke"
    ></canvas>
  </div>
</template>

<style scoped>
.canvas-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  max-width: 520px;
  margin: 0 auto;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: white;
  box-shadow: var(--shadow-card);
}
.layer {
  position: absolute;
  inset: 0;
  touch-action: none;
}
.paint { cursor: crosshair; }
</style>
