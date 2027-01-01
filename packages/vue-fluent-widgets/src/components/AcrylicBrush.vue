<template>
  <div class="acrylic-brush" :style="filterStyle">
    <!-- Blend against the blurred sample. CSS mix-blend-mode would see the page behind it. -->
    <svg v-if="luminosity && canBlend" width="0" height="0" focusable="false">
      <defs>
        <filter :id="id" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feFlood flood-color="var(--material-luminosity-color)" :flood-opacity="luminosity" result="light" />
          <feBlend in="light" in2="SourceGraphic" mode="luminosity" />
        </filter>
      </defs>
    </svg>
    <div v-else-if="luminosity" class="mb-luminosity" />
  </div>
</template>

<script setup>
import { computed, useId } from 'vue'

const props = defineProps({ luminosity: Number })
const id = 'fluent-acrylic-' + useId()
const canBlend = typeof window !== 'undefined' && window.SVGFEBlendElement &&
  window.CSS?.supports('backdrop-filter', 'url("#light")')
const filterStyle = computed(() => ({
  '--acrylic-light': props.luminosity && canBlend ? `url("#${id}")` : 'initial'
}))
</script>

<style scoped>
.acrylic-brush {
  -webkit-backdrop-filter: blur(var(--material-blur)) saturate(var(--material-saturate));
  backdrop-filter: blur(var(--material-blur)) saturate(var(--material-saturate)) var(--acrylic-light, );
}
.mb-luminosity {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--material-luminosity-color);
  opacity: var(--material-luminosity-opacity);
}
</style>
