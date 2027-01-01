<template>
  <FluentMaterialBackdrop
    class="fluent-liquid-glass" :class="['variant-' + variant, { 'is-animated': animated }]"
    :material="material" :theme="variant === 'dark' || variant === 'light' ? variant : ''"
    :radius="radius || 'var(--radius-md, 8px)'"
  >
    <div class="glass-content"><slot /></div>
  </FluentMaterialBackdrop>
</template>

<script setup>
import { computed } from 'vue'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'

const props = defineProps({
  variant: { type: String, default: 'light', validator: v => ['light', 'dark', 'colored', 'accent', 'clear'].includes(v) },
  blur: { type: Number, default: 3 },
  opacity: { type: Number },
  animated: { type: Boolean, default: true },
  accentColor: { type: String, default: 'var(--accent, #0078d4)' },
  noise: { type: Boolean, default: true },
  dispersion: { type: Boolean, default: true },
  refraction: { type: Boolean, default: true },
  refractionStrength: { type: Number, default: 16 },
  dispersionStrength: { type: Number, default: 0.5 },
  pointerTracking: { type: Boolean, default: true },
  radius: { type: String, default: '' }
})

const material = computed(() => {
  const tints = {
    light: ['#fff', 0.35], dark: ['#15151a', 0.52], clear: ['#fff', 0.07],
    colored: ['linear-gradient(135deg, #f66bcc, #71bcff 48%, #a369ec)', 0.38],
    accent: [props.accentColor, 0.3]
  }
  const [tintColor, opacity] = tints[props.variant] || tints.light
  return {
    type: 'liquid-glass', tintColor, tintOpacity: props.opacity ?? opacity,
    blurAmount: props.blur, luminosityOpacity: 0, noiseOpacity: props.noise ? 0.05 : 0,
    dispersion: props.dispersion, dispersionStrength: props.dispersionStrength,
    refraction: props.refraction, refractionStrength: props.refractionStrength,
    pointerTracking: props.pointerTracking
  }
})
</script>

<style scoped>
.fluent-liquid-glass { overflow: hidden; box-shadow: 0 8px 24px #0002; }
.variant-dark { color: #fff; }
.variant-light { color: #1b1b1b; }
@media (prefers-reduced-motion: no-preference) {
  .is-animated { transition: box-shadow .3s ease, transform .3s var(--ease-standard); }
  .is-animated:hover { transform: translateY(-3px); box-shadow: 0 12px 32px #0003; }
  .is-animated:active { transform: scale(.99); }
}
</style>
