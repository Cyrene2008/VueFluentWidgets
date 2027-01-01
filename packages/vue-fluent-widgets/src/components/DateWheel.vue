<template>
  <div
    role="spinbutton" tabindex="0" class="date-wheel"
    :aria-label="label" :aria-valuenow="value" :aria-valuemin="min" :aria-valuemax="max"
    :aria-valuetext="format(value)" @keydown="onKey" @wheel.prevent="onWheel"
    @pointerdown="startDrag" @pointermove="move" @pointerup="endDrag"
    @pointercancel="endDrag" @lostpointercapture="endDrag"
  >
    <span
      v-for="(offset, i) in offsets" :key="offset" aria-hidden="true"
      class="wheel-row" :class="{ current: offset === 0, blank: !allowed(value + offset) }"
      @click="!dragged && allowed(value + offset) && change(value + offset)"
    >
      <span :key="value" class="wheel-label" :class="direction" :data-previous="previous[i]">{{ labels[i] }}</span>
    </span>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({ value: Number, min: Number, max: Number, label: String, format: Function })
const emit = defineEmits(['change'])
const offsets = [-3, -2, -1, 0, 1, 2, 3]
const allowed = n => n >= props.min && n <= props.max
const labels = computed(() => offsets.map(offset => {
  const n = props.value + offset
  return allowed(n) ? props.format(n) : ''
}))
const previous = ref([])
const direction = ref('')
// Keep the captured row and the accent strip stationary. Only its text rolls.
watch([() => props.value, labels], ([value], [oldValue, oldLabels]) => {
  if (value === oldValue) return
  previous.value = oldLabels
  direction.value = value > oldValue ? 'roll-up' : 'roll-down'
})

function change(n) {
  emit('change', Math.max(props.min, Math.min(n, props.max)))
}

function onKey(event) {
  const keys = {
    ArrowUp: props.value - 1, ArrowDown: props.value + 1,
    PageUp: props.value - 7, PageDown: props.value + 7, Home: props.min, End: props.max
  }
  if (Object.hasOwn(keys, event.key)) {
    event.preventDefault()
    change(keys[event.key])
  }
}

let delta = 0
let lastWheel = 0
function onWheel(event) {
  if (event.timeStamp - lastWheel > 150 || delta * event.deltaY < 0) delta = 0
  lastWheel = event.timeStamp
  delta += event.deltaMode ? Math.sign(event.deltaY) * 32 : event.deltaY
  if (Math.abs(delta) < 32) return
  event.currentTarget.focus({ preventScroll: true })
  change(props.value + Math.sign(delta))
  delta = 0
}

let drag = null
let dragged = false
function startDrag(event) {
  if (!event.isPrimary || event.button !== 0) return
  dragged = false
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, value: props.value }
  // Capture the row itself so a tap still clicks it and a release outside is delivered.
  event.target.setPointerCapture(event.pointerId)
  event.currentTarget.focus({ preventScroll: true })
}

function move(event) {
  if (drag?.id !== event.pointerId) return
  if (!(event.buttons & 1)) return endDrag(event)
  const distance = drag.y - event.clientY
  if (!dragged && Math.max(Math.abs(distance), Math.abs(event.clientX - drag.x)) < 5) return
  dragged = true
  const row = event.currentTarget.getBoundingClientRect().height / offsets.length
  change(drag.value + Math.round(distance / row))
}

function endDrag(event) {
  if (drag?.id === event.pointerId) drag = null
}
</script>

<style scoped>
.date-wheel {
  flex: 1;
  min-width: 0;
  user-select: none;
  touch-action: none;
  text-align: center;
  cursor: pointer;
  font-variant-numeric: tabular-nums;
}
.date-wheel:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; border-radius: 4px; }
/* Empty rows at either limit still occupy one full drag step. */
.wheel-row { display: block; height: 36px; line-height: 36px; white-space: nowrap; overflow: clip; }
.wheel-label { display: block; height: 100%; position: relative; pointer-events: none; }
.wheel-row:not(.current, .blank):hover { background: var(--bg-hover); }
.current { background: var(--accent); color: var(--text-on-accent); font-weight: 600; }
.date-wheel:first-child .current { border-radius: 4px 0 0 4px; }
.date-wheel:last-child .current { border-top-right-radius: 4px; border-bottom-right-radius: 4px; }
.blank { cursor: default; }
@media (prefers-reduced-motion: no-preference) {
  .wheel-row { transition: background-color var(--duration-fast) var(--ease-standard); }
  .roll-up { --step: 100%; }
  .roll-down { --step: -100%; }
  .roll-up, .roll-down { animation: roll var(--duration-fast) var(--ease-standard); }
  .roll-up::before, .roll-down::before {
    content: attr(data-previous);
    position: absolute;
    inset-inline: 0;
    top: calc(-1 * var(--step));
  }
}
@keyframes roll { from { transform: translateY(var(--step)); } }
</style>
