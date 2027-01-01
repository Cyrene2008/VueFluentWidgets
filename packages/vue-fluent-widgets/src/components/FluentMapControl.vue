<template>
  <div ref="panel" class="fluent-map-control" :class="{ interactive }" role="region"
    :tabindex="interactive ? 0 : undefined" :aria-label="ariaLabel || (zh ? '地图' : 'Map')"
    :style="{ height: typeof height === 'number' ? height + 'px' : height }"
    @keydown.self="onKey" @wheel="onWheel" @pointerdown="begin" @pointermove="move"
    @pointerup="finish" @pointercancel="cancel" @lostpointercapture="cancel">
    <svg width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd">
      <g v-for="(shape, i) in shapes" :key="i"
        :stroke="shape.properties.stroke || 'var(--border-strong)'"
        :stroke-width="shape.properties.strokeWidth ?? 1.5"
        :fill="shape.properties.fill || 'var(--land)'">
        <circle v-if="shape.point" v-bind="pointLocation(shape.point)" r="4" />
        <path v-else :d="path(shape)" :fill="shape.closed ? 'inherit' : 'none'" />
      </g>
      <path v-if="line" :d="path(line)" fill="none" stroke="var(--accent)" stroke-width="4" />
    </svg>
    <button v-for="{ marker, index, x, y } in pins" :key="marker.id ?? index"
      type="button" class="map-pin" :disabled="!interactive" :aria-label="marker.label" :title="marker.label"
      :style="{ left: x + 'px', top: y + 'px', '--pin': marker.color || 'var(--accent)' }"
      @click="emit('marker-click', marker, index)">
      <span>{{ marker.label }}</span>
    </button>
    <div v-if="interactive && showControls" class="map-controls">
      <button type="button" :disabled="level >= max" :aria-label="zh ? '放大' : 'Zoom in'" @click="zoomIn">+</button>
      <button type="button" :disabled="level <= min" :aria-label="zh ? '缩小' : 'Zoom out'" @click="zoomOut">−</button>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, unref, watch } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'
import { mapShapes, normalizePosition, project, relativeX, shapePath, unproject, validPosition } from '../utils/mapProjection.js'

const props = defineProps({
  center: { type: Array, default: () => [0, 0] },
  zoom: { type: Number, default: 2 },
  minZoom: { type: Number, default: 0 },
  maxZoom: { type: Number, default: 20 },
  geoJson: { type: Object, default: null },
  markers: { type: Array, default: () => [] },
  route: { type: Array, default: () => [] },
  height: { type: [Number, String], default: 320 },
  showControls: { type: Boolean, default: true },
  interactive: { type: Boolean, default: true },
  ariaLabel: { type: String, default: '' }
})
const emit = defineEmits(['update:center', 'update:zoom', 'marker-click', 'map-click'])
const { panel, size } = usePanelSize()
const locale = inject('locale', 'zh-CN')
const zh = computed(() => unref(locale).startsWith('zh'))
const min = computed(() => Number.isFinite(props.minZoom) ? Math.max(0, Math.min(24, props.minZoom)) : 0)
const max = computed(() => Math.max(min.value, Number.isFinite(props.maxZoom) ? Math.min(24, props.maxZoom) : 20))
const clampZoom = zoom => Math.min(max.value, Math.max(min.value, Number.isFinite(zoom) ? zoom : 2))
const center = ref([0, 0])
const level = ref(clampZoom(props.zoom))
const origin = computed(() => project(center.value))
const scale = computed(() => 256 * 2 ** level.value)
const shapes = computed(() => mapShapes(props.geoJson))
const line = computed(() => mapShapes({ type: 'LineString', coordinates: props.route })[0])
const path = shape => shapePath(shape, origin.value, scale.value, size.value)

function pointLocation([x, y]) {
  return {
    cx: size.value.width / 2 + relativeX(x, origin.value[0]) * scale.value,
    cy: size.value.height / 2 + (y - origin.value[1]) * scale.value
  }
}
const pins = computed(() => props.markers.flatMap((marker, index) => {
  if (!validPosition(marker?.position)) return []
  const { cx: x, cy: y } = pointLocation(project(marker.position))
  if (x < 0 || y < 0 || x > size.value.width || y > size.value.height) return []
  return [{ marker, index, x, y }]
}))

watch(() => props.center, value => {
  if (validPosition(value)) center.value = normalizePosition(value)
}, { deep: true, immediate: true })
watch(() => props.zoom, value => { level.value = clampZoom(value) })
watch([min, max], () => setView(center.value))

function setView(position, zoom = level.value) {
  if (!validPosition(position)) return
  const next = normalizePosition(position)
  if (next.some((n, i) => n !== center.value[i])) {
    center.value = next
    emit('update:center', next)
  }
  const value = clampZoom(zoom)
  if (value !== level.value) {
    level.value = value
    emit('update:zoom', value)
  }
}
function zoomIn() { setView(center.value, level.value + 1) }
function zoomOut() { setView(center.value, level.value - 1) }

function offset(x, y, factor = 1 / scale.value) {
  return unproject([origin.value[0] + x * factor, origin.value[1] + y * factor])
}
function cursor(event) {
  const rect = panel.value.getBoundingClientRect()
  return [
    (event.clientX - rect.left - rect.width / 2) * size.value.width / rect.width,
    (event.clientY - rect.top - rect.height / 2) * size.value.height / rect.height
  ]
}
function onWheel(event) {
  if (!props.interactive || !event.ctrlKey || event.defaultPrevented) return
  event.preventDefault()
  const next = clampZoom(level.value - Math.sign(event.deltaY))
  if (next === level.value) return
  // Preserve the geographic coordinate under the pointer.
  const [x, y] = cursor(event)
  setView(offset(x, y, (1 - 2 ** (level.value - next)) / scale.value), next)
}
function onKey(event) {
  if (!props.interactive || event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return
  const moves = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }
  if (Object.hasOwn(moves, event.key)) setView(offset(...moves[event.key]))
  else if (event.key === '+' || event.key === '=') zoomIn()
  else if (event.key === '-') zoomOut()
  else if (event.key === 'Enter') emit('map-click', [...center.value])
  else return
  event.preventDefault()
}

let drag
function begin(event) {
  if (!props.interactive || drag || event.button !== 0 || event.target !== panel.value) return
  panel.value.setPointerCapture(event.pointerId)
  const [x, y] = cursor(event)
  drag = { id: event.pointerId, x, y, moved: false }
}
function move(event) {
  if (event.pointerId !== drag?.id || !props.interactive) return
  const [x, y] = cursor(event)
  if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) < 4) return
  setView(offset(drag.x - x, drag.y - y))
  drag = { id: event.pointerId, x, y, moved: true }
}
function finish(event) {
  if (event.pointerId !== drag?.id) return
  move(event)
  if (props.interactive && !drag.moved) emit('map-click', offset(...cursor(event)))
  drag = null
}
function cancel(event) {
  if (event.pointerId === drag?.id) drag = null
}
watch(() => props.interactive, () => { drag = null })
defineExpose({ setView, zoomIn, zoomOut })
</script>

<style scoped>
.fluent-map-control {
  position: relative;
  isolation: isolate;
  overflow: clip;
  width: 100%;
  min-width: 0;
  color: var(--text-primary);
  font: 12px var(--font-ui);
  --land: color-mix(in srgb, var(--bg-card-solid) 83%, #80b982);
  background: color-mix(in srgb, var(--bg-card-solid) 78%, #72b6dd);
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px var(--border-default);
  user-select: none;
}
.interactive { cursor: grab; touch-action: none; }
.interactive:active { cursor: grabbing; }
.fluent-map-control:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
svg { display: block; pointer-events: none; }
button {
  appearance: none;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
button:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
button:disabled { cursor: default; }
.map-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.map-pin::before {
  content: '';
  width: 12px;
  height: 12px;
  background: var(--pin);
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: var(--shadow-4);
}
.map-pin span {
  position: absolute;
  bottom: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px;
  padding: 3px 7px;
  font-weight: 600;
  line-height: 18px;
  background: var(--bg-card-solid);
  box-shadow: var(--shadow-2);
  border-radius: var(--radius-sm);
}
.map-pin:is(:hover, :focus-visible) { z-index: 1; }
.map-pin:enabled:is(:hover, :focus-visible)::before { transform: scale(1.2); }
.map-controls {
  position: absolute;
  z-index: 2;
  top: 10px;
  right: 10px;
  display: grid;
  background: var(--bg-card-solid);
  box-shadow: var(--shadow-4);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  cursor: default;
}
.map-controls button { width: 32px; height: 32px; font-size: 20px; }
.map-controls button + button { border-top: 1px solid var(--border-default); }
.map-controls button:hover:enabled { background: var(--border-default); }
.map-controls button:disabled { color: var(--text-disabled); }
</style>
