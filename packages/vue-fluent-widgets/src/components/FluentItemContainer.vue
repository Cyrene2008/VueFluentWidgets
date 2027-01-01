<template>
  <div class="fluent-item-container" :class="{ selected, disabled }" role="button"
    :aria-pressed="selectable ? selected : undefined" :aria-disabled="disabled" :tabindex="disabled ? -1 : 0"
    @click="activate" @keydown.enter.self.prevent="activate" @keydown.space.self.prevent="activate">
    <slot :selected="selected" />
    <span v-if="showCheck && selectable" class="check" aria-hidden="true">{{ selected ? '✓' : '' }}</span>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  selectable: { type: Boolean, default: true },
  showCheck: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'invoke'])
const selected = ref(props.modelValue)
watch(() => props.modelValue, value => { selected.value = value })
function activate(event) {
  if (props.disabled || event.repeat) return
  if (props.selectable) {
    selected.value = !selected.value
    emit('update:modelValue', selected.value)
  }
  emit('invoke', event)
}
</script>

<style scoped>
.fluent-item-container { position: relative; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: var(--radius-sm); cursor: pointer; color: var(--text-primary); }
.fluent-item-container:hover { background: var(--bg-hover); }
.selected { background: color-mix(in srgb, var(--accent) 10%, transparent); }
.selected::before { content: ''; position: absolute; inset-inline-start: 0; width: 3px; height: 54%; border-radius: 2px; background: var(--accent); }
.check { flex: none; margin-inline-start: auto; width: 18px; height: 18px; font: 14px/16px var(--font-ui); text-align: center; border-radius: 4px; border: 1px solid var(--text-muted); }
.selected .check { color: var(--text-on-accent); background: var(--accent); border-color: transparent; }
.disabled { opacity: .5; cursor: default; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
</style>
