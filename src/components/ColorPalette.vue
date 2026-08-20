<script setup>
defineProps({ modelValue: String })
const emit = defineEmits(['update:modelValue'])

const colors = [
  '#EF4444', '#F97316', '#FBBF24', '#22C55E', '#10B981',
  '#3B82F6', '#6366F1', '#7C3AED', '#EC4899', '#F472B6',
  '#78350F', '#000000', '#6B7280', '#FFFFFF'
]
</script>

<template>
  <div class="palette">
    <button
      v-for="c in colors" :key="c"
      class="swatch" :class="{ selected: modelValue === c, light: c === '#FFFFFF' }"
      :style="{ background: c }"
      :aria-label="c"
      @click="emit('update:modelValue', c)"
    ></button>
  </div>
</template>

<style scoped>
.palette {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 6px 2px;
}
.swatch {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 0 0 2px var(--surface-soft);
  transition: transform 0.15s ease;
}
.swatch.light { box-shadow: 0 0 0 2px #D1D5DB; }
.swatch.selected { transform: scale(1.18); box-shadow: 0 0 0 3px var(--purple); }
</style>
