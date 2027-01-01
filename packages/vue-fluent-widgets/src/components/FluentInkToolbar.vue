<template>
  <div class="fluent-ink-toolbar" role="toolbar" :aria-label="labels.group" @keydown="navigate">
    <div class="ink-group">
      <button v-for="name in tools" :key="name" type="button" :disabled="disabled"
        :aria-pressed="tool === name" :title="labels[name]" :aria-label="labels[name]"
        :tabindex="tool === name ? 0 : -1" @click="emit('update:tool', name)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[name]" /></svg>
      </button>
    </div>
    <div class="ink-group">
      <input type="color" :aria-label="labels.color" :title="labels.color" :value="color"
        :disabled="disabled || tool === 'eraser'" @input="emit('update:color', $event.target.value)" />
      <input type="range" :aria-label="labels.size" :min="1" :max="40" :value="size"
        :aria-valuetext="size + ' px'" :disabled="disabled" @input="emit('update:size', $event.target.valueAsNumber)" />
      <span>{{ size }} px</span>
    </div>
    <div class="ink-group">
      <button v-for="name in actions" :key="name" type="button" :disabled="disabled || !available[name]"
        :title="labels[name]" :aria-label="labels[name]" @click="emit(name)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[name]" /></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, unref } from 'vue'

const props = defineProps({
  tool: { type: String, default: 'pen', validator: v => ['pen', 'highlighter', 'eraser'].includes(v) },
  color: { type: String, default: '#0067c0' },
  size: { type: Number, default: 4 },
  canUndo: { type: Boolean, default: false },
  canRedo: { type: Boolean, default: false },
  canClear: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  locale: { type: String, default: '' }
})
const emit = defineEmits(['update:tool', 'update:color', 'update:size', 'undo', 'redo', 'clear'])
const inheritedLocale = inject('locale', 'zh-CN')
const labels = computed(() => (props.locale || unref(inheritedLocale)).startsWith('zh')
  ? { group: '手写工具栏', pen: '画笔', highlighter: '荧光笔', eraser: '橡皮擦', color: '笔迹颜色', size: '笔尖粗细', undo: '撤销', redo: '重做', clear: '清空画布' }
  : { group: 'Ink toolbar', pen: 'Pen', highlighter: 'Highlighter', eraser: 'Eraser', color: 'Ink color', size: 'Tip size', undo: 'Undo', redo: 'Redo', clear: 'Clear canvas' })
const tools = ['pen', 'highlighter', 'eraser']
const actions = ['undo', 'redo', 'clear']
const available = computed(() => ({ undo: props.canUndo, redo: props.canRedo, clear: props.canClear }))
const icons = {
  pen: 'M4 15 15.5 3.5a3.5 3.5 0 0 1 5 5L9 20l-7 2 2-7Zm10-10 5 5M4 15l5 5',
  highlighter: 'm15 3 6 6-10 10-6-6L15 3Zm-8 12-4 4 1 2h2l4-4M3 21h13',
  eraser: 'M9 21 3 15a2 2 0 0 1 0-3l9-9a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-9 9H9Zm-2-13 9 9m-4 4h9',
  undo: 'M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v2',
  redo: 'm15 4 6 6-6 6m6-6H10a7 7 0 0 0-7 7v2',
  clear: 'M3 6h18M9 6V3h6v3m3.5 0-1 13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2l-1-13m5 4v7m4-7v7'
}

function navigate(event) {
  if (event.target.type === 'range' || event.altKey || event.ctrlKey || event.metaKey) return
  const controls = [...event.currentTarget.querySelectorAll('button:enabled, input:enabled')]
  const current = controls.indexOf(event.target)
  if (current < 0) return
  const count = controls.length
  const targets = { ArrowLeft: (current + count - 1) % count, ArrowRight: (current + 1) % count, Home: 0, End: count - 1 }
  const target = controls[targets[event.key]]
  if (target) {
    event.preventDefault()
    target.focus()
  }
}
</script>

<style scoped>
.fluent-ink-toolbar, .ink-group {
  display: flex;
  max-width: 100%;
  align-items: center;
  gap: 4px;
}
.fluent-ink-toolbar {
  flex-wrap: wrap;
  width: fit-content;
  padding: 5px;
  gap: 6px 12px;
  border-radius: var(--radius-md);
  background: var(--bg-card-solid);
  border: 1px solid var(--border-default);
  box-shadow: var(--shadow-2);
}
.ink-group { flex-wrap: wrap; }
button, input[type=color] {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 0;
  background: transparent;
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
}
button:hover:enabled, input[type=color]:hover:enabled { background: var(--bg-hover); }
button[aria-pressed=true], button[aria-pressed=true]:hover:enabled {
  background: var(--accent);
  color: var(--text-on-accent);
}
svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
input[type=color] { padding: 6px; display: block; }
input[type=color]::-webkit-color-swatch-wrapper { padding: 0; }
input[type=color]::-webkit-color-swatch { border: 1px solid var(--border-strong); border-radius: 50%; }
input[type=range] { min-width: 48px; width: 88px; cursor: pointer; accent-color: var(--accent); }
span { width: 39px; font-size: 12px; text-align: center; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
:disabled { opacity: 0.45; cursor: default; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
</style>
