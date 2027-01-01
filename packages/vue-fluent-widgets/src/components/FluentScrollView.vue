<template>
  <div
    ref="viewport" class="fluent-scroll-view" role="region" tabindex="0"
    :aria-label="label || (locale.startsWith('zh') ? '滚动视图' : 'Scroll view')"
    :style="{ overflowX: overflow(horizontalScrollMode), overflowY: overflow(verticalScrollMode) }"
    @scroll="report" @keydown.self="onKey" @wheel="onWheel"
  >
    <div ref="content" class="scroll-view-content" :style="{ zoom: scale }">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  horizontalScrollMode: { type: String, default: 'auto', validator: v => ['auto', 'enabled', 'disabled'].includes(v) },
  verticalScrollMode: { type: String, default: 'auto', validator: v => ['auto', 'enabled', 'disabled'].includes(v) },
  zoomMode: { type: String, default: 'disabled', validator: v => ['enabled', 'disabled'].includes(v) },
  zoomFactor: { type: Number, default: 1 },
  minZoomFactor: { type: Number, default: 0.25 },
  maxZoomFactor: { type: Number, default: 4 },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:zoomFactor', 'view-changed'])
const locale = inject('locale', 'zh-CN')
const viewport = ref(null)
const content = ref(null)
const scale = ref(clampZoom(props.zoomFactor))
const overflow = mode => mode === 'disabled' ? 'hidden' : mode === 'enabled' ? 'scroll' : 'auto'

function clampZoom(value) {
  const min = Number.isFinite(props.minZoomFactor) && props.minZoomFactor > 0 ? props.minZoomFactor : 0.25
  const max = Number.isFinite(props.maxZoomFactor) ? Math.max(min, props.maxZoomFactor) : Math.max(min, 4)
  return Math.max(min, Math.min(max, Number.isFinite(value) ? value : 1))
}

let lastState
function report() {
  const el = viewport.value
  if (!el) return
  const horizontal = props.horizontalScrollMode !== 'disabled'
  const vertical = props.verticalScrollMode !== 'disabled'
  // Focusing a descendant can move even an overflow:hidden viewport.
  if (!horizontal && el.scrollLeft) el.scrollLeft = 0
  if (!vertical && el.scrollTop) el.scrollTop = 0
  const state = {
    horizontalOffset: el.scrollLeft,
    verticalOffset: el.scrollTop,
    scrollableWidth: horizontal ? Math.max(0, el.scrollWidth - el.clientWidth) : 0,
    scrollableHeight: vertical ? Math.max(0, el.scrollHeight - el.clientHeight) : 0,
    zoomFactor: scale.value
  }
  if (lastState && Object.keys(state).every(key => lastState[key] === state[key])) return
  lastState = state
  emit('view-changed', state)
}

// A zoom changes the scroll extent on the next Vue render. Compose synchronous
// calls against the requested offsets until the new layout is available.
let pendingScroll
function scrollTo(x, y) {
  const el = viewport.value
  if (!el) return
  if (pendingScroll) {
    pendingScroll = { scrollLeft: x, scrollTop: y }
    return
  }
  el.scrollLeft = props.horizontalScrollMode === 'disabled' ? 0 : x
  el.scrollTop = props.verticalScrollMode === 'disabled' ? 0 : y
  report()
}

function scrollBy(x, y) {
  const el = pendingScroll ?? viewport.value
  if (el) scrollTo(el.scrollLeft + x, el.scrollTop + y)
}

function applyZoomOffset() {
  const { scrollLeft, scrollTop } = pendingScroll
  pendingScroll = undefined
  scrollTo(scrollLeft, scrollTop)
}

// Native layout zoom shrinks the scroll extent too; a transform retains the unscaled overflow.
function zoomAt(value, x, y, notify = true) {
  const el = viewport.value
  const next = clampZoom(value)
  if (next === scale.value) return
  const ratio = next / scale.value
  scale.value = next
  if (el) {
    const anchorX = x ?? el.clientWidth / 2
    const anchorY = y ?? el.clientHeight / 2
    const { scrollLeft, scrollTop } = pendingScroll ?? el
    if (!pendingScroll) nextTick(applyZoomOffset)
    pendingScroll = {
      scrollLeft: (scrollLeft + anchorX) * ratio - anchorX,
      scrollTop: (scrollTop + anchorY) * ratio - anchorY
    }
  }
  if (notify) emit('update:zoomFactor', next)
}

function zoomTo(factor) { zoomAt(factor) }
function zoomBy(delta) { zoomTo(scale.value + delta) }

function onWheel(event) {
  if (event.defaultPrevented || !event.ctrlKey || props.zoomMode !== 'enabled') return
  event.preventDefault()
  const rect = viewport.value.getBoundingClientRect()
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1)
  zoomAt(scale.value * Math.exp(-delta / 500), event.clientX - rect.left, event.clientY - rect.top)
}

function onKey(event) {
  if (event.defaultPrevented || event.altKey || event.metaKey) return
  const el = viewport.value
  const page = el.clientHeight
  const key = event.key
  if (props.zoomMode === 'enabled' && ['+', '=', '-', '0'].includes(key)) {
    if (key === '0') zoomTo(1)
    else zoomBy(key === '-' ? -0.1 : 0.1)
  } else if (key === 'Home' || key === 'End') {
    const end = key === 'End'
    const both = event.ctrlKey || props.verticalScrollMode === 'disabled'
    scrollTo(both ? (end ? el.scrollWidth : 0) : el.scrollLeft, end ? el.scrollHeight : 0)
  } else {
    const offsets = {
      ArrowLeft: [-40, 0], ArrowRight: [40, 0],
      ArrowUp: [0, -40], ArrowDown: [0, 40],
      PageUp: [0, -page], PageDown: [0, page]
    }
    const offset = offsets[key]
    if (!offset || event.ctrlKey) return
    scrollBy(...offset)
  }
  event.preventDefault()
}

watch(() => props.zoomFactor, value => zoomAt(value, undefined, undefined, false))
watch(() => [props.minZoomFactor, props.maxZoomFactor], () => zoomTo(scale.value))
watch(() => [props.horizontalScrollMode, props.verticalScrollMode], report, { flush: 'post' })

let observer
onMounted(() => {
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(report)
    observer.observe(viewport.value)
    observer.observe(content.value)
  }
  report()
})
onBeforeUnmount(() => observer?.disconnect())
defineExpose({ viewport, scrollTo, scrollBy, zoomTo, zoomBy })
</script>

<style scoped>
.fluent-scroll-view {
  min-width: 0;
  min-height: 0;
  overflow-anchor: none;
}
.fluent-scroll-view:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.scroll-view-content {
  display: flow-root;
  min-width: min-content;
}
</style>
