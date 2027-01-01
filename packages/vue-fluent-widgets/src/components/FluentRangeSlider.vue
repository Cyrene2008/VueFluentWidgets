<template>
  <div class="fluent-range-slider" role="group" :aria-label="label || (zh ? '范围' : 'Range')"
    :class="{ 'is-disabled': disabled }">
    <div v-if="label || showValue" class="caption">
      <span v-if="label">{{ label }}</span>
      <span v-if="showValue" class="values" dir="ltr">{{ values[0] }} – {{ values[1] }}</span>
    </div>
    <div class="track" @pointerdown="start" @pointermove="move" @pointerup="finish"
      @pointercancel="finish" @lostpointercapture="finish">
      <div ref="rail" class="rail">
        <div class="selection" :style="{ insetInlineStart: position(0), insetInlineEnd: 'calc(100% - ' + position(1) + ')' }" />
        <button v-for="(value, i) in values" :key="i" type="button" class="thumb" role="slider"
          :class="{ active: drag?.index === i }" :disabled="disabled"
          :style="{ insetInlineStart: position(i) }" :aria-label="names[i]"
          :aria-valuemin="i ? values[0] : min" :aria-valuemax="i ? upper : values[1]"
          :aria-valuenow="value" @keydown="onKey($event, i)" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, unref, useModel } from 'vue'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' },
  showValue: { type: Boolean, default: true },
  locale: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change'])
const model = useModel(props, 'modelValue')
const inherited = inject('locale', 'zh-CN')
const zh = computed(() => (props.locale || unref(inherited)).startsWith('zh'))
const names = computed(() => zh.value ? ['下限', '上限'] : ['Minimum', 'Maximum'])
const rail = ref(null)
const drag = ref(null)
const upper = computed(() => Math.max(props.min, props.max))
const step = computed(() => props.step > 0 ? props.step : 1)
function snap(n) {
  if (n >= upper.value) return upper.value
  const ticks = Math.round((n - props.min) / step.value)
  const rounded = Number((props.min + ticks * step.value).toPrecision(14))
  return Math.max(props.min, Math.min(upper.value, rounded))
}
const values = computed(() => [props.min, upper.value].map((fallback, i) =>
  Number.isFinite(model.value[i]) ? snap(model.value[i]) : fallback
).sort((a, b) => a - b))
const position = i => 100 * (values.value[i] - props.min) / (upper.value - props.min || 1) + '%'
function update(i, n) {
  const next = [...values.value]
  next[i] = i ? Math.max(next[0], snap(n)) : Math.min(next[1], snap(n))
  if (next[i] === values.value[i]) return
  model.value = next
  if (drag.value) drag.value.latest = next
  else emit('change', next)
}

const rtl = () => getComputedStyle(rail.value).direction === 'rtl'
function valueAt(event) {
  const { left, right, width } = rail.value.getBoundingClientRect()
  const offset = rtl() ? right - event.clientX : event.clientX - left
  return props.min + offset / (width || 1) * (upper.value - props.min)
}
function start(event) {
  if (props.disabled || drag.value || event.button !== 0) return
  event.preventDefault()
  const n = valueAt(event)
  const [low, high] = values.value
  const thumbs = rail.value.querySelectorAll('button')
  const hit = Array.from(thumbs).indexOf(event.target)
  const index = hit >= 0 ? hit : Number(n > (low + high) / 2)
  drag.value = { id: event.pointerId, index, overlap: hit >= 0 && low === high, initial: low }
  event.currentTarget.setPointerCapture(event.pointerId)
  thumbs[index].focus({ preventScroll: true })
  if (hit < 0) update(index, n)
}
function move(event) {
  const d = drag.value
  if (props.disabled || event.pointerId !== d?.id) return
  const n = valueAt(event)
  // Coincident thumbs must be separable in either direction.
  if (d.overlap) {
    if (snap(n) === d.initial) return
    d.index = Number(n > d.initial)
    d.overlap = false
    rail.value.querySelectorAll('button')[d.index].focus({ preventScroll: true })
  }
  update(d.index, n)
}
function finish(event) {
  if (event.pointerId !== drag.value?.id) return
  if (drag.value.latest) emit('change', drag.value.latest)
  drag.value = null
}
function onKey(event, i) {
  if (props.disabled || drag.value) return
  // The final interval can be shorter than a step. Move by tick index so
  // stepping back from the maximum always reaches the last full tick.
  const tick = Math.ceil(Number(((values.value[i] - props.min) / step.value).toPrecision(14)))
  const moveBy = delta => props.min + (tick + delta) * step.value
  const direction = rtl() ? -1 : 1
  const keys = {
    Home: props.min, End: upper.value, PageUp: moveBy(10), PageDown: moveBy(-10),
    ArrowUp: moveBy(1), ArrowDown: moveBy(-1),
    ArrowRight: moveBy(direction), ArrowLeft: moveBy(-direction)
  }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  update(i, keys[event.key])
}
</script>

<style scoped>
.fluent-range-slider { min-width: 60px; color: var(--text-primary); font: 14px var(--font-ui); }
.caption { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 4px; }
.values { margin-inline-start: auto; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
.track { display: flex; align-items: center; height: 32px; padding-inline: 10px; touch-action: pan-y; cursor: pointer; }
.rail, .selection { height: 4px; border-radius: 2px; }
.rail { width: 100%; position: relative; background: var(--border-strong); }
.selection { position: absolute; background: var(--accent); }
.thumb {
  position: absolute; top: 50%; margin: -10px; padding: 0; width: 20px; height: 20px;
  border-radius: 50%; border: 1px solid var(--border-strong); cursor: inherit;
  background: var(--bg-card-solid); box-shadow: var(--shadow-2);
}
.thumb::before { content: ''; position: absolute; inset: 3px; border-radius: 50%; background: var(--accent); }
.thumb:enabled:hover::before { inset: 2px; }
.thumb.active::before { inset: 4px; }
.thumb:focus, .thumb.active { z-index: 1; }
.thumb:focus-visible { outline: 2px solid var(--text-primary); outline-offset: 2px; }
.is-disabled { opacity: .5; }
.is-disabled .track { cursor: default; }
@media (forced-colors: active) {
  .rail, .selection, .thumb::before { forced-color-adjust: none; background: Highlight; }
  .rail { background: GrayText; }
}
</style>
