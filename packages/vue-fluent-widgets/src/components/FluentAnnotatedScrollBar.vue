<template>
  <div ref="bar" class="fluent-annotated-scroll-bar" :class="{ 'is-disabled': inactive }">
    <div
      ref="track" role="scrollbar" class="annotated-track" aria-orientation="vertical"
      :aria-label="label || (locale.startsWith('zh') ? '分区滚动条' : 'Section scroll bar')"
      :aria-controls="targetId" :aria-disabled="inactive" :tabindex="inactive ? -1 : 0"
      :aria-valuemin="0" :aria-valuemax="maximum" :aria-valuenow="offset"
      :aria-valuetext="valueText"
      @keydown="onKey" @pointerdown="onDown" @pointermove="onMove"
      @pointerleave="onLeave" @pointerup="release" @pointercancel="release"
      @lostpointercapture="release"
    >
      <span ref="thumb" class="annotated-thumb" :style="{ top: position(offset) + 'px' }" />
    </div>
    <button
      v-for="item in visibleLabels" :key="item.offset" type="button"
      class="annotated-label" :class="{ 'is-current': current === item }"
      :style="{ top: position(item.offset) + 'px' }" :disabled="inactive"
      :title="item.label" @click="select(item)"
    >{{ item.label }}</button>
    <div
      v-if="preview !== null && !inactive" class="annotated-detail"
      :style="{ top: position(preview) + 'px' }" aria-hidden="true"
    >
      <slot name="detail" :offset="preview" :label="sectionAt(preview)?.label || ''">
        {{ sectionAt(preview)?.label || percent(preview) }}
      </slot>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, onMounted, ref, shallowRef, useId, watch } from 'vue'

const props = defineProps({
  target: { type: [String, Object], default: null },
  labels: { type: Array, required: true },
  label: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  smallChange: { type: Number, default: 40 }
})
const emit = defineEmits(['scroll', 'label-click'])
const locale = inject('locale', 'zh-CN')
const id = 'fluent-scroll-target-' + useId()
const targetId = ref()
const target = shallowRef(null)
const bar = ref(null)
const track = ref(null)
const thumb = ref(null)
const height = ref(0)
const offset = ref(0)
const maximum = ref(0)
const preview = ref(null)
const inactive = computed(() => props.disabled || !maximum.value)
const labels = computed(() => props.labels
  .filter(item => Number.isFinite(item.offset) && item.offset >= 0)
  .sort((a, b) => a.offset - b.offset))

// Reserve half a label at each end. Only the captions are thinned; the preview keeps every section.
const inset = 12
const travel = computed(() => Math.max(1, height.value - 2 * inset))
const clamp = value => Math.min(maximum.value, Math.max(0, value))
const position = value => inset + travel.value * clamp(value) / (maximum.value || 1)
const percent = value => Math.round(100 * value / (maximum.value || 1)) + '%'
const visibleLabels = computed(() => {
  let last = -Infinity
  return labels.value.filter(item => {
    const top = position(item.offset)
    if (top - last < 2 * inset) return false
    last = top
    return true
  })
})
function sectionAt(value) {
  return labels.value.findLast(item => item.offset <= value)
}
const current = computed(() => sectionAt(offset.value))
const valueText = computed(() => [current.value?.label, percent(offset.value)].filter(Boolean).join(', '))

function measure() {
  const el = target.value
  height.value = track.value.clientHeight
  maximum.value = el ? Math.max(0, el.scrollHeight - el.clientHeight) : 0
  offset.value = el ? clamp(el.scrollTop) : 0
}

function sync() {
  const previous = offset.value
  measure()
  if (offset.value !== previous) emit('scroll', offset.value)
}

function resolveTarget() {
  if (typeof props.target === 'string') return document.querySelector(props.target)
  return props.target?.viewport ?? props.target ?? bar.value.previousElementSibling
}

onMounted(() => {
  watch([() => props.target, resolveTarget], ([source, el], _, onCleanup) => {
    target.value = el instanceof HTMLElement ? el : null
    // A selector or the preceding sibling can change without a prop update (v-if, keyed lists).
    const selector = typeof source === 'string'
    if (selector || source == null) {
      const observer = new MutationObserver(() => {
        if (selector && target.value?.isConnected) return
        const next = resolveTarget()
        target.value = next instanceof HTMLElement ? next : null
      })
      observer.observe(selector ? document : bar.value.parentNode, { childList: true, subtree: selector })
      onCleanup(() => observer.disconnect())
    }
  }, { immediate: true, flush: 'post' })

  watch(target, (el, _, onCleanup) => {
    if (!el) {
      targetId.value = undefined
      measure()
      return
    }
    if (!el.id) el.id = id
    targetId.value = el.id
    el.addEventListener('scroll', sync)
    // Wrapping, images and list edits can change the extent without resizing the viewport.
    const observer = new ResizeObserver(measure)
    function observeSizes() {
      observer.disconnect()
      observer.observe(track.value)
      observer.observe(el)
      for (const child of el.children) observer.observe(child)
      measure()
    }
    const mutations = new MutationObserver(observeSizes)
    mutations.observe(el, { childList: true })
    observeSizes()
    onCleanup(() => {
      release()
      observer.disconnect()
      mutations.disconnect()
      el.removeEventListener('scroll', sync)
      if (el.id === id) el.removeAttribute('id')
    })
  }, { immediate: true, flush: 'post' })
})

function seek(value) {
  if (inactive.value) return
  target.value.scrollTop = clamp(value)
  sync()
}
function select(item) {
  seek(item.offset)
  emit('label-click', item)
}

function onKey(event) {
  if (inactive.value || event.altKey || event.metaKey || event.ctrlKey) return
  const page = target.value.clientHeight
  const step = props.smallChange > 0 ? props.smallChange : 40
  const actions = {
    ArrowUp: offset.value - step, ArrowDown: offset.value + step,
    PageUp: offset.value - page, PageDown: offset.value + page,
    Home: 0, End: maximum.value
  }
  if (!Object.hasOwn(actions, event.key)) return
  event.preventDefault()
  seek(actions[event.key])
}

let pointerId = null
let grabOffset = 0
function onDown(event) {
  if (inactive.value || event.button !== 0 || pointerId !== null) return
  event.preventDefault()
  track.value.focus({ preventScroll: true })
  track.value.setPointerCapture(event.pointerId)
  pointerId = event.pointerId
  grabOffset = event.target === thumb.value
    ? event.clientY - track.value.getBoundingClientRect().top - position(offset.value) : 0
  onMove(event)
}
function onMove(event) {
  if (inactive.value || (pointerId !== null && event.pointerId !== pointerId)) return
  const y = event.clientY - track.value.getBoundingClientRect().top - inset - grabOffset
  preview.value = clamp(Math.round(maximum.value * y / travel.value))
  if (pointerId !== null) seek(preview.value)
}
function onLeave() {
  if (pointerId === null) preview.value = null
}
function release(event) {
  if (event && event.pointerId !== pointerId) return
  if (pointerId !== null && track.value?.hasPointerCapture(pointerId)) track.value.releasePointerCapture(pointerId)
  pointerId = null
  grabOffset = 0
  preview.value = null
}
watch(inactive, disabled => { if (disabled) release() })
</script>

<style scoped>
.fluent-annotated-scroll-bar {
  flex: none;
  position: relative;
  width: 92px;
  height: 100%;
  min-height: 48px;
  color: var(--text-secondary);
}
.annotated-track {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 0;
  width: 24px;
  border-radius: var(--radius-sm);
  touch-action: none;
  user-select: none;
  cursor: pointer;
}
.annotated-track::before {
  content: '';
  position: absolute;
  inset: 4px 11px;
  background: var(--border-strong);
  border-radius: var(--radius-full);
}
.annotated-thumb {
  position: absolute;
  left: 9px;
  width: 6px;
  height: 20px;
  transform: translateY(-50%);
  border-radius: var(--radius-full);
  background: var(--text-secondary);
}
.annotated-track:is(:hover, :focus-visible, :active) .annotated-thumb {
  background: var(--accent);
}
.annotated-label {
  position: absolute;
  inset-inline: 0 24px;
  transform: translateY(-50%);
  height: 24px;
  padding-inline: 3px;
  border: 0;
  border-radius: var(--radius-sm);
  text-align: end;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.annotated-label.is-current { color: var(--accent); font-weight: 600; }
.annotated-label:enabled:hover { background: var(--bg-hover); }
.annotated-track:focus-visible, .annotated-label:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.is-disabled { opacity: .55; }
.is-disabled :is(.annotated-track, .annotated-label) { cursor: default; }
.annotated-detail {
  position: absolute;
  z-index: 1;
  inset-inline-end: 100%;
  transform: translateY(-50%);
  max-width: min(220px, 48vw);
  width: max-content;
  overflow-wrap: anywhere;
  padding: 6px 10px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-4);
  color: var(--text-primary);
  font-size: 13px;
  pointer-events: none;
}
@media (forced-colors: active) {
  .annotated-track::before, .annotated-thumb { forced-color-adjust: none; background: CanvasText; }
  .annotated-thumb { background: Highlight; }
}
</style>
