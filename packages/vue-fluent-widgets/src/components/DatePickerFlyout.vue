<template>
  <div class="date-field" :class="{ 'is-disabled': disabled }">
    <label v-if="label" :for="id">{{ label }}</label>
    <button
      :id="id" ref="trigger" type="button" class="date-trigger"
      :class="{ 'calendar-date-picker-input': !centered }"
      :disabled="disabled" aria-haspopup="dialog" :aria-expanded="open"
      :aria-controls="open ? id + '-panel' : undefined"
      :aria-describedby="error || description ? id + '-hint' : undefined"
      :aria-invalid="!!error" @click="toggle" @keydown.down.prevent="show"
    >
      <slot name="trigger" />
    </button>
    <div v-if="error || description" :id="id + '-hint'" class="date-hint">
      <div v-if="error" role="alert">{{ error }}</div>
      {{ description }}
    </div>
    <Teleport to="body">
      <Transition name="fluent-picker" @before-leave="el => el.inert = true">
        <div
          v-if="open" :id="id + '-panel'" ref="panel" role="dialog" :aria-label="label || title"
          class="date-flyout" :class="[centered ? 'date-wheel-dropdown' : 'calendar-dropdown', theme && 'theme-' + theme]"
          :style="[position, accentStyle]" @keydown.esc.stop.prevent="close()" @keydown.tab="onTab"
        >
          <FluentMaterialBackdrop material="acrylic" class="date-surface">
            <slot :close="close" />
          </FluentMaterialBackdrop>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { inject, nextTick, ref, useId, watch } from 'vue'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'

const props = defineProps({
  label: String, title: String, error: String, description: String,
  disabled: Boolean, centered: Boolean
})
const emit = defineEmits(['open'])
const theme = inject('theme', null)
const accentStyle = inject('fluentAccentStyle', null)
const id = useId()
const trigger = ref(null)
const panel = ref(null)
const open = ref(false)
const position = ref({})

function show(event) {
  if (props.disabled || open.value) return
  emit('open', event.target.dataset.field)
  open.value = true
}

function toggle(event) {
  if (open.value) close()
  else show(event)
}

function close(restore = true) {
  open.value = false
  if (restore) trigger.value?.focus({ preventScroll: true })
}

function onTab(event) {
  const stops = panel.value.querySelectorAll('button:enabled:not([tabindex="-1"]), [tabindex="0"]:not(:disabled)')
  // The panel is teleported to the end of body. Let native Tab continue from
  // the trigger in the original form when leaving either end of the panel.
  if (event.target === stops[event.shiftKey ? 0 : stops.length - 1]) close()
}

function reposition() {
  if (!trigger.value || !panel.value) return
  const rect = trigger.value.getBoundingClientRect()
  const el = panel.value
  const above = window.innerHeight - rect.bottom < el.offsetHeight + 12 && rect.top > window.innerHeight - rect.bottom
  const top = props.centered
    ? rect.top + rect.height / 2 - el.querySelector('.date-wheels').offsetHeight / 2
    : above ? rect.top - el.offsetHeight - 4 : rect.bottom + 4
  position.value = {
    top: `${Math.max(8, Math.min(top, window.innerHeight - el.offsetHeight - 8))}px`,
    left: `${Math.max(8, Math.min(rect.left, window.innerWidth - el.offsetWidth - 8))}px`,
    transformOrigin: props.centered ? 'center' : above ? 'bottom' : 'top',
    '--picker-offset': props.centered ? '0px' : above ? '8px' : '-8px',
    '--fluent-accent': accentStyle ? undefined : getComputedStyle(trigger.value).getPropertyValue('--accent')
  }
}

function outside(event) {
  if (!trigger.value?.contains(event.target) && !panel.value?.contains(event.target)) close(false)
}

watch(() => props.disabled, disabled => { if (disabled) close(false) })
watch(open, async (value, _, cleanup) => {
  if (!value) return
  await nextTick()
  if (!panel.value) return
  reposition()
  panel.value.querySelector('[data-initial-focus]')?.focus()
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('focusin', outside)
  window.addEventListener('resize', reposition)
  window.addEventListener('scroll', reposition, true)
  cleanup(() => {
    document.removeEventListener('pointerdown', outside, true)
    document.removeEventListener('focusin', outside)
    window.removeEventListener('resize', reposition)
    window.removeEventListener('scroll', reposition, true)
  })
})
</script>

<style scoped>
.date-field { display: flex; flex-direction: column; gap: 6px; font: 14px var(--font-ui); color: var(--text-primary); }
.date-field.is-disabled { opacity: .55; }
.date-trigger {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-height: 34px;
  width: 100%;
  padding: 0;
  background: var(--bg-card);
  color: inherit;
  font: inherit;
  border: 1px solid var(--border-default);
  border-bottom-color: var(--border-strong);
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.date-trigger:enabled:hover { background: var(--bg-hover); }
.date-trigger:disabled { cursor: default; }
.date-trigger[aria-invalid="true"] { border-bottom: 2px solid #c42b1c; }
.date-trigger:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.date-hint { font-size: 12px; color: var(--text-secondary); }
.date-hint [role="alert"] { color: #c42b1c; }
.date-flyout {
  position: fixed;
  z-index: 100000;
  box-sizing: border-box;
  width: 320px;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  overflow: auto;
  overscroll-behavior: contain;
  font: 14px var(--font-ui);
  color: var(--text-primary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-16), 0 12px 32px #0002, 0 0 0 1px var(--border-default);
}
.date-wheel-dropdown { width: 296px; }
.date-surface { border-radius: inherit; }
@media (prefers-reduced-motion: no-preference) {
  .date-trigger {
    transition: background-color var(--duration-fast) var(--ease-standard),
                border-color var(--duration-fast) var(--ease-standard);
  }
}
</style>
