<template>
  <FluentAcrylic ref="surface" class="acrylic-flyout" :theme="theme" :style="[position, accentStyle]">
    <slot />
  </FluentAcrylic>
</template>

<script setup>
import { inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useOverlay } from '../utils/useOverlay.js'
import FluentAcrylic from './FluentAcrylic.vue'

const props = defineProps({
  target: [Object, String],
  placement: { type: String, default: 'bottom' },
  offset: { type: Number, default: 8 },
  closeOnEscape: { type: Boolean, default: true }
})
const emit = defineEmits(['dismiss'])
const theme = inject('theme', undefined)
const accentStyle = inject('fluentAccentStyle', null)
const surface = ref(null)
const position = ref({})

function reposition() {
  if (!surface.value) return
  const target = typeof props.target === 'string' && props.target
    ? document.querySelector(props.target) : props.target?.$el ?? props.target
  // Measure layout, not the scaled rectangle during the enter transition.
  const { offsetWidth: width, offsetHeight: height } = surface.value.$el
  const gap = props.offset
  let top = (window.innerHeight - height) / 2
  let left = (window.innerWidth - width) / 2
  if (typeof target?.getBoundingClientRect === 'function') {
    const rect = target.getBoundingClientRect()
    const [side, align] = props.placement.split('-')
    // Flip when the requested side would cover the trigger and the other side fits.
    const place = (before, after, size, viewport, preferBefore) => {
      const start = before - gap - size
      const end = after + gap
      const fitsBefore = start >= gap
      const fitsAfter = end + size <= viewport - gap
      if (fitsBefore !== fitsAfter) return fitsBefore ? start : end
      return preferBefore ? start : end
    }
    if (side === 'left' || side === 'right') {
      top = rect.top + (rect.height - height) / 2
      left = place(rect.left, rect.right, width, window.innerWidth, side === 'left')
    } else {
      top = place(rect.top, rect.bottom, height, window.innerHeight, side === 'top')
      left = align === 'start' ? rect.left : align === 'end' ? rect.right - width
        : rect.left + (rect.width - width) / 2
    }
  }
  const clamp = (value, available) => {
    const inset = Math.max(0, Math.min(gap, available / 2))
    return Math.max(inset, Math.min(value, available - inset))
  }
  position.value = {
    top: clamp(top, window.innerHeight - height) + 'px',
    left: clamp(left, window.innerWidth - width) + 'px'
  }
}

useOverlay(() => true, props, () => emit('dismiss'))

let observer
onMounted(() => {
  reposition()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(reposition)
    observer.observe(surface.value.$el)
  }
  window.addEventListener('resize', reposition)
  window.addEventListener('scroll', reposition, true)
})
watch(() => [props.target, props.placement, props.offset], reposition, { flush: 'post' })
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', reposition)
  window.removeEventListener('scroll', reposition, true)
})
</script>

<style scoped>
.fluent-acrylic.acrylic-flyout {
  position: absolute;
  z-index: 1001;
  width: max-content;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.14);
  overflow: hidden;
}
</style>
