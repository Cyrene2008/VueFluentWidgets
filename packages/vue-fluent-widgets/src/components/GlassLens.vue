<template>
  <div ref="lens" class="glass-lens" :style="filterStyle">
    <!-- feImage percentage lengths need a real viewport, even inside defs. -->
    <svg v-if="map" width="100%" height="100%" display="block" aria-hidden="true" focusable="false">
      <defs>
        <filter :id="id" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feImage :href="map" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="normal" />
          <feDisplacementMap in="SourceGraphic" in2="normal" :scale="scale" xChannelSelector="R" yChannelSelector="G" result="center" />
          <template v-if="spread">
            <feDisplacementMap in="SourceGraphic" in2="normal" :scale="scale + spread" xChannelSelector="R" yChannelSelector="G" result="warm" />
            <feDisplacementMap in="SourceGraphic" in2="normal" :scale="scale - spread" xChannelSelector="R" yChannelSelector="G" result="cool" />
            <feColorMatrix in="warm" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feColorMatrix in="center" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feColorMatrix in="cool" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" />
          </template>
        </filter>
      </defs>
    </svg>
  </div>
</template>

<script setup>
import { computed, ref, useId, watchEffect } from 'vue'
import { glassMap } from '../utils/glassMap'

const props = defineProps({ strength: Number, dispersion: Number, radius: String })
const lens = ref(null)
const id = 'fluent-lens-' + useId()
const map = ref('')
const size = ref(0)
const enabled = computed(() => props.strength > 0)
const scale = computed(() => Math.min(size.value * 0.5, 2 * props.strength))
const spread = computed(() => Math.min(6, scale.value * 0.25) * props.dispersion)
const filterStyle = computed(() => ({ '--lens': map.value ? `url("#${id}")` : 'initial' }))

watchEffect(cleanup => {
  const el = lens.value
  if (!el || !enabled.value || !window.ResizeObserver ||
    !window.SVGFEDisplacementMapElement || !window.CSS?.supports('backdrop-filter', 'url("#lens")')) {
    map.value = ''
    return
  }
  const radius = props.radius
  let resizeTimer
  function updateMap(width, height) {
    const style = getComputedStyle(el)
    const corners = [style.borderTopLeftRadius, style.borderTopRightRadius,
      style.borderBottomRightRadius, style.borderBottomLeftRadius]
    map.value = glassMap(width, height, corners.map(value => value || radius))
  }
  const observer = new ResizeObserver(([entry]) => {
    clearTimeout(resizeTimer)
    const { width, height } = entry.contentRect
    size.value = Math.min(width, height)
    if (!size.value) map.value = ''
    else if (!map.value) updateMap(width, height)
    // feImage stretches the existing map during transitions and window drags.
    // Only encode a new one when the layout settles.
    // Let layout transitions (the demo dock uses a 250ms width transition)
    // settle before encoding another map.  A shorter debounce can publish an
    // intermediate map when ResizeObserver delivery briefly pauses mid-frame.
    else resizeTimer = setTimeout(() => updateMap(width, height), 320)
  })
  function stopResizing() {
    clearTimeout(resizeTimer)
    observer.disconnect()
  }
  // Keep native blur while offscreen. Re-observing delivers the current size,
  // including any layout changes made while the lens was out of view.
  let visibility
  if (window.IntersectionObserver) {
    visibility = new IntersectionObserver(entries => {
      if (entries[entries.length - 1].isIntersecting) {
        observer.observe(el)
      } else {
        stopResizing()
        map.value = ''
      }
    }, { rootMargin: '160px', scrollMargin: '160px' })
    visibility.observe(el)
  } else {
    observer.observe(el)
  }
  cleanup(() => {
    visibility?.takeRecords()
    visibility?.disconnect()
    stopResizing()
  })
}, { flush: 'post' })
</script>

<style scoped>
.glass-lens {
  -webkit-backdrop-filter: blur(var(--material-blur)) saturate(var(--material-saturate));
  backdrop-filter: blur(var(--material-blur)) saturate(var(--material-saturate)) var(--lens, );
}
</style>
