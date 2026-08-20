<script setup>
defineProps({
  tool: String,
  brushSize: Number
})
const emit = defineEmits(['update:tool', 'update:brushSize', 'undo', 'redo', 'clear'])

const tools = [
  { key: 'pencil', icon: '✏️', label: 'Pencil' },
  { key: 'brush', icon: '🖌️', label: 'Brush' },
  { key: 'eraser', icon: '🧽', label: 'Eraser' }
]
</script>

<template>
  <div class="toolbar">
    <div class="tool-group">
      <button
        v-for="t in tools" :key="t.key"
        class="tool-btn" :class="{ active: tool === t.key }"
        @click="emit('update:tool', t.key)"
      >
        <span class="t-icon">{{ t.icon }}</span>
        <span class="t-label">{{ t.label }}</span>
      </button>
    </div>

    <div class="size-row">
      <span class="size-label">Size</span>
      <input
        type="range" min="4" max="48" :value="brushSize"
        @input="emit('update:brushSize', Number($event.target.value))"
      />
      <span class="size-dot" :style="{ width: Math.min(brushSize, 28) + 'px', height: Math.min(brushSize, 28) + 'px' }"></span>
    </div>

    <div class="actions-row">
      <button class="action-btn" @click="emit('undo')">↩️ Undo</button>
      <button class="action-btn" @click="emit('redo')">↪️ Redo</button>
      <button class="action-btn danger" @click="emit('clear')">🗑️ Clear</button>
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  background: white;
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tool-group { display: flex; gap: 8px; }
.tool-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 10px 4px;
  border-radius: 14px;
  background: var(--surface-soft);
  font-weight: 800;
  color: var(--ink-soft);
}
.tool-btn.active { background: var(--gradient-hero); color: white; }
.t-icon { font-size: 1.3rem; }
.t-label { font-size: 0.68rem; }

.size-row { display: flex; align-items: center; gap: 10px; }
.size-label { font-weight: 800; font-size: 0.78rem; color: var(--ink-soft); width: 36px; }
.size-row input[type="range"] { flex: 1; accent-color: var(--purple); }
.size-dot { border-radius: 50%; background: var(--purple); flex-shrink: 0; }

.actions-row { display: flex; gap: 8px; }
.action-btn {
  flex: 1;
  padding: 10px;
  border-radius: 12px;
  background: var(--surface-soft);
  font-weight: 800;
  font-size: 0.78rem;
  color: var(--purple);
}
.action-btn.danger { color: #DC2626; }
</style>
