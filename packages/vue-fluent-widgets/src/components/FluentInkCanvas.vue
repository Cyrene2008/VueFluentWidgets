<template>
  <canvas ref="canvas" class="fluent-ink-canvas" :tabindex="disabled ? -1 : 0"
    :aria-label="label || ((locale || inheritedLocale).startsWith('zh') ? '手写画布' : 'Ink canvas')"
    :aria-disabled="disabled" aria-keyshortcuts="Control+Z Control+Y Meta+Z Meta+Shift+Z"
    @pointerdown="start" @pointermove="move" @pointerup="finish"
    @pointercancel="cancel" @lostpointercapture="cancel" @keydown="onKey" />
</template>

<script setup>
import { inject, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  tool: { type: String, default: 'pen', validator: v => ['pen', 'highlighter', 'eraser'].includes(v) },
  color: { type: String, default: '#0067c0' },
  size: { type: Number, default: 4 },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' },
  locale: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change', 'history-change'])
const inheritedLocale = inject('locale', 'zh-CN')
const canvas = ref(null)
const past = []
const future = []
let strokes = toRaw(props.modelValue)
let draft, pointer, observer, layer, frame

// A stroke stores relative coordinates, but the nib size is in CSS pixels.
function draw(context, stroke) {
  const { tool, color, size, points } = stroke
  if (!points?.length) return
  const width = canvas.value.clientWidth
  const height = canvas.value.clientHeight
  const pen = tool === 'pen'
  context.save()
  context.scale(context.canvas.width / width, context.canvas.height / height)
  context.lineCap = context.lineJoin = 'round'
  context.strokeStyle = tool === 'eraser' ? '#000' : color
  context.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over'
  context.globalAlpha = tool === 'highlighter' ? 0.38 : 1
  context.lineWidth = size
  const first = points[0]
  context.beginPath()
  context.moveTo(first.x * width, first.y * height)
  if (points.length === 1) context.lineTo(first.x * width, first.y * height)
  for (let i = 1; i < points.length; i++) {
    const current = points[i]
    const prev = points[i - 1]
    if (pen) {
      context.beginPath()
      context.moveTo(prev.x * width, prev.y * height)
      context.lineWidth = size * (0.5 + (prev.pressure + current.pressure) / 2)
    }
    context.lineTo(current.x * width, current.y * height)
    if (pen) context.stroke()
  }
  // A translucent marker must be stroked once, or segment joins darken.
  if (!pen || points.length === 1) context.stroke()
  context.restore()
}

// Cache completed strokes so a moving pointer only repaints the current stroke.
function preview() {
  cancelAnimationFrame(frame)
  frame = null
  const el = canvas.value
  const context = el.getContext('2d')
  context.clearRect(0, 0, el.width, el.height)
  context.drawImage(layer, 0, 0)
  if (draft) draw(context, draft)
}

function redraw() {
  const el = canvas.value
  if (!el?.clientWidth || !el.clientHeight) return
  const ratio = window.devicePixelRatio || 1
  layer.width = el.width = Math.round(el.clientWidth * ratio)
  layer.height = el.height = Math.round(el.clientHeight * ratio)
  const context = layer.getContext('2d')
  for (const stroke of strokes) draw(context, stroke)
  preview()
}

function report() {
  emit('history-change', { canUndo: !!past.length, canRedo: !!future.length })
}

function commit(next, appended) {
  cancel()
  strokes = next
  if (appended) {
    draw(layer.getContext('2d'), appended)
    preview()
  } else redraw()
  emit('update:modelValue', strokes)
  emit('change', strokes)
  report()
}

function record(stroke) {
  past.push(strokes)
  if (past.length > 100) past.shift()
  future.length = 0
  commit(stroke ? [...strokes, stroke] : [], stroke)
}

function undo() {
  if (props.disabled || !past.length) return
  future.push(strokes)
  commit(past.pop())
}

function redo() {
  if (props.disabled || !future.length) return
  past.push(strokes)
  commit(future.pop())
}

function clear() {
  if (!props.disabled && strokes.length) record()
}

function toDataURL() {
  if (draft) preview()
  return canvas.value.toDataURL('image/png')
}

function addPoints(event) {
  const rect = canvas.value.getBoundingClientRect()
  const samples = event.getCoalescedEvents?.()
  for (const sample of samples?.length ? samples : [event]) {
    const x = (sample.clientX - rect.left) / rect.width
    const y = (sample.clientY - rect.top) / rect.height
    const prev = draft.points.at(-1)
    if (prev?.x === x && prev.y === y) continue
    const pressure = sample.pointerType === 'pen' && sample.pressure ? sample.pressure : 0.5
    draft.points.push({ x, y, pressure })
  }
}

function start(event) {
  const erasing = event.pointerType === 'pen' && event.button === 5
  if (props.disabled || draft || (!erasing && event.button !== 0)) return
  const tool = erasing ? 'eraser' : props.tool
  if (tool === 'eraser' && !strokes.length) return
  pointer = event.pointerId
  canvas.value.setPointerCapture(pointer)
  draft = { tool, color: props.color, size: Math.max(1, props.size), points: [] }
  addPoints(event)
  preview()
}

function move(event) {
  if (event.pointerId !== pointer) return
  addPoints(event)
  if (frame == null) frame = requestAnimationFrame(preview)
}

function finish(event) {
  if (event.pointerId !== pointer) return
  addPoints(event)
  const stroke = draft
  draft = pointer = null
  record(stroke)
}

function cancel(event) {
  if (!draft || (event && event.pointerId !== pointer)) return
  if (canvas.value.hasPointerCapture(pointer)) canvas.value.releasePointerCapture(pointer)
  draft = pointer = null
  preview()
}

function onKey(event) {
  if (event.key === 'Escape' && draft) {
    event.preventDefault()
    return cancel()
  }
  if (props.disabled || !(event.ctrlKey || event.metaKey) || event.altKey) return
  const key = event.key.toLowerCase()
  if (key !== 'z' && key !== 'y') return
  event.preventDefault()
  if (key === 'y' || event.shiftKey) redo()
  else undo()
}

watch(() => props.disabled, disabled => { if (disabled) cancel() })
watch(() => props.modelValue, (next, prev) => {
  // A v-model echo preserves undo, but loading another document resets it.
  if (next !== prev && toRaw(next) === strokes) return
  cancel()
  strokes = toRaw(next)
  past.length = future.length = 0
  redraw()
  report()
}, { deep: 1 })

onMounted(() => {
  layer = document.createElement('canvas')
  observer = new ResizeObserver(redraw)
  observer.observe(canvas.value)
  window.addEventListener('resize', redraw)
  redraw()
  report()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer.disconnect()
  window.removeEventListener('resize', redraw)
})

defineExpose({ undo, redo, clear, toDataURL })
</script>

<style scoped>
.fluent-ink-canvas {
  display: block;
  width: 100%;
  height: 280px;
  touch-action: none;
  cursor: crosshair;
  border-radius: var(--radius-md);
  background: var(--bg-card-solid);
  box-shadow: inset 0 0 0 1px var(--border-strong);
}
.fluent-ink-canvas:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.fluent-ink-canvas[aria-disabled=true] { cursor: default; touch-action: auto; opacity: 0.6; }
</style>
