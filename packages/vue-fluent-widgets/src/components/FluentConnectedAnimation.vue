<template>
  <div ref="root" class="fluent-connected-animation">
    <slot />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useMedia } from '../utils/useMedia.js'

const props = defineProps({
  transitionKey: { type: [String, Number, Boolean], required: true },
  duration: { type: Number, default: 300 },
  disabled: Boolean
})
const root = ref(null)
const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
const enabled = computed(() => !props.disabled && !reducedMotion.value &&
  Number.isFinite(props.duration) && props.duration > 0)
const running = new Set()
let previous
let motionObserver

function cancel() {
  previous = undefined
  motionObserver?.disconnect()
  for (const animation of running) animation.cancel()
  running.clear()
}

function watchMotionClass() {
  // CSS animation-duration cannot stop a Web Animation already in progress.
  motionObserver ??= new MutationObserver(() => {
    if (root.value?.closest('.perf-no-anim')) cancel()
  })
  for (let el = root.value; el; el = el.parentElement) {
    motionObserver.observe(el, { attributeFilter: ['class'] })
  }
}

function elements() {
  const result = new Map()
  for (const el of root.value.querySelectorAll('[data-connected]')) {
    if (el.closest('.fluent-connected-animation') !== root.value) continue
    const key = el.dataset.connected
    if (!key) continue
    const rect = el.getBoundingClientRect()
    if (rect.width && rect.height) result.set(key, { el, rect })
  }
  return result
}

function frames(el, start, end) {
  const sx = start.width / end.width
  const sy = start.height / end.height
  let x = start.left - end.left
  let y = start.top - end.top
  if (!x && !y && sx === 1 && sy === 1) return

  const { transform, transformOrigin, transformBox } = getComputedStyle(el)
  if (el.ownerSVGElement && el.parentElement?.getScreenCTM) {
    // Convert the screen-space move to SVG user units around the CSS pivot.
    const parent = el.parentElement.getScreenCTM()
    if (!parent) return
    let [ox, oy] = transformOrigin.split(' ').map(parseFloat)
    if (transformBox !== 'view-box' && el.getBBox) {
      const box = el.getBBox()
      ox += box.x
      oy += box.y
    }
    const pivot = DOMMatrix.fromMatrix(parent).translate(ox, oy)
    const inverse = pivot.inverse()
    if (!Number.isFinite(inverse.a)) return
    const move = inverse.translate(start.left, start.top).scale(sx, sy)
      .translate(-end.left, -end.top).multiply(pivot)
    const base = transform === 'none' ? '' : transform
    return [
      { transform: `${move} ${base}` },
      { transform: `matrix(1, 0, 0, 1, 0, 0) ${base}` }
    ]
  }

  if (transform === 'none') {
    return [
      { transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${sx}, ${sy})` },
      { transformOrigin: '0 0', transform: 'none' }
    ]
  }

  // Scale around the existing CSS origin. Locate it relative to the visual
  // bounds by projecting the box center through the element's own transform.
  const [ox, oy] = transformOrigin.split(' ').map(parseFloat)
  const center = new DOMMatrixReadOnly(transform).transformPoint({
    x: (el.offsetWidth ?? el.clientWidth) / 2 - ox,
    y: (el.offsetHeight ?? el.clientHeight) / 2 - oy
  })
  x += (sx - 1) * (end.width / 2 - center.x)
  y += (sy - 1) * (end.height / 2 - center.y)
  return [
    { transform: `translate(${x}px, ${y}px) scale(${sx}, ${sy}) ${transform}` },
    { transform: `translate(0px, 0px) scale(1, 1) ${transform}` }
  ]
}

// Measure the current visual position before cancelling an interrupted move.
// Vue patches the slot between the pre- and post-flush watchers.
watch(() => props.transitionKey, () => {
  const from = enabled.value && root.value ? elements() : null
  cancel()
  previous = from
})
watch(() => props.transitionKey, () => {
  const from = previous
  previous = undefined
  if (!from?.size || !root.value || !enabled.value || root.value.closest('.perf-no-anim')) return
  for (const [key, { el, rect: end }] of elements()) {
    const start = from.get(key)?.rect
    if (!start || !el.animate) continue
    const keyframes = frames(el, start, end)
    if (!keyframes) continue
    const animation = el.animate(keyframes, { duration: props.duration, easing: 'cubic-bezier(.1, .9, .2, 1)' })
    running.add(animation)
    animation.onfinish = animation.oncancel = () => {
      running.delete(animation)
      if (!running.size) motionObserver?.disconnect()
    }
  }
  if (running.size) watchMotionClass()
}, { flush: 'post' })
watch(enabled, value => { if (!value) cancel() })
onBeforeUnmount(cancel)
defineExpose({ cancel })
</script>

<style scoped>
.fluent-connected-animation { min-width: 0; }
</style>
