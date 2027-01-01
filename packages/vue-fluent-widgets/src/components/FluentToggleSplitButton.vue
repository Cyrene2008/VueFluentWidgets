<template>
  <div class="fluent-toggle-split-button" :class="{ 'is-checked': isChecked, 'is-disabled': disabled }">
    <button type="button" :aria-pressed="isChecked"
      class="split-button-main"
      :disabled="disabled"
      @click="toggle"
    >
      <FluentIcon v-if="icon" :icon="icon" :width="16" />
      <span v-if="label">{{ label }}</span>
    </button>
    <div class="split-button-separator"></div>
    <MenuPresenter class="split-menu" :items="items" :disabled="disabled" placement="bottom-end"
      @select="emit('select', $event)">
      <template #default="{ expanded, controls }">
        <button
          type="button" class="split-button-chevron" :disabled="disabled"
          :aria-label="moreLabel" aria-haspopup="menu" :aria-expanded="expanded" :aria-controls="controls"
        >
          <FluentIcon icon="chevron-down-20-regular" :width="12" />
        </button>
      </template>
    </MenuPresenter>
  </div>
</template>

<script setup>
import { computed, inject, unref } from 'vue'
import MenuPresenter from './MenuPresenter.vue'
import FluentIcon from './FluentIcon.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  icon: { type: String, default: '' },
  items: { type: Array, default: () => [] },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'change', 'select'])

const locale = inject('locale', 'en-US')
const moreLabel = computed(() => String(unref(locale)).startsWith('zh') ? '更多选项' : 'More options')

const isChecked = computed(() => props.modelValue)

const toggle = () => {
  if (props.disabled) return
  const newValue = !isChecked.value
  emit('update:modelValue', newValue)
  emit('change', newValue)
}
</script>

<style scoped>
.fluent-toggle-split-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 32px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  overflow: visible;
}

.fluent-toggle-split-button.is-disabled {
  opacity: 0.5;
  pointer-events: none;
}

.split-button-main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 100%;
  padding: 0 16px;
  background: var(--bg-card-solid);
  border: none;
  border-radius: var(--radius-md) 0 0 var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: background 0.2s ease;
}

.split-button-main:hover {
  background: var(--bg-hover);
}

.fluent-toggle-split-button.is-checked .split-button-main {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
}

.split-button-separator {
  width: 1px;
  height: 16px;
  background: var(--border-strong);
}

.split-menu { height: 100%; }

.split-button-chevron {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 100%;
  background: var(--bg-card-solid);
  border: none;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  color: var(--text-primary);
  cursor: pointer;
  transition: background 0.2s ease;
}

.split-button-chevron:hover {
  background: var(--bg-hover);
}

.split-button-chevron[aria-expanded=true] {
  background: var(--bg-hover);
}
</style>
