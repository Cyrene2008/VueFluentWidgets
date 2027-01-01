<template>
  <div
    class="fluent-material-backdrop" :class="['mb-' + type, props.theme && 'theme-' + theme, { 'mb-fallback': fallback }]"
    :style="styles" v-on="tracking ? { pointermove: track, pointerleave: clear } : {}"
  >
    <!-- Sample before any blend groups: a blend inside .mb-layers isolates its descendants. -->
    <GlassLens v-if="glass && !fallback" class="mb-sample" aria-hidden="true"
      :strength="config.refraction === false ? 0 : config.refractionStrength ?? 16"
      :dispersion="config.dispersion === false ? 0 : Math.min(1, Math.max(0, config.dispersionStrength ?? 0.5))"
      :radius="radius"
    />
    <AcrylicBrush v-else-if="type === 'acrylic' && !fallback" class="mb-sample mb-blur" aria-hidden="true"
      :luminosity="+styles['--material-luminosity-opacity']" />
    <div v-if="type !== 'none'" class="mb-layers" aria-hidden="true">
      <template v-if="!fallback">
        <div v-if="mica" class="mb-wallpaper" />
        <div v-if="glass && +styles['--material-luminosity-opacity']" class="mb-luminosity" />
        <div class="mb-tint" />
        <div v-if="translucent && +styles['--material-noise-opacity']" class="mb-noise" />
        <div v-if="glass" class="mb-edge" />
        <div v-if="tracking" ref="highlight" class="mb-specular" />
      </template>
    </div>
    <slot />
  </div>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, onMounted, provide, ref, unref, watchEffect } from 'vue'
import GlassLens from './GlassLens.vue'
import AcrylicBrush from './AcrylicBrush.vue'
import { getMaterialStyles, supportsBackdropFilter, wallpaperImage } from '../utils/material'
import { useMedia } from '../utils/useMedia'

const props = defineProps({
  material: { type: [String, Object] },
  theme: { type: String, default: '' },
  wallpaper: { type: String, default: '' },
  radius: { type: String, default: '' }
})
const inheritedTheme = inject('theme', null)
const inheritedMaterial = inject('material', 'acrylic')
const supported = ref(false)
onMounted(() => { supported.value = supportsBackdropFilter() })
const mode = computed(() => props.theme || unref(inheritedTheme) || 'system')
const systemDark = useMedia('(prefers-color-scheme: dark)', () => mode.value === 'system')
const theme = computed(() => mode.value === 'dark' || (mode.value === 'system' && systemDark.value) ? 'dark' : 'light')
provide('theme', theme)
const config = computed(() => {
  const material = props.material || unref(inheritedMaterial) || 'acrylic'
  return typeof material === 'string' ? { type: material } : material
})
const styles = computed(() => {
  const vars = getMaterialStyles(config.value, theme.value, supported.value)
  if (props.wallpaper) vars['--mica-wallpaper'] = wallpaperImage(props.wallpaper)
  if (props.radius) vars.borderRadius = props.radius
  return vars
})
const type = computed(() => styles.value['--material-type'])
const mica = computed(() => type.value === 'mica' || type.value === 'mica-alt')
const glass = computed(() => type.value === 'liquid-glass')
const translucent = computed(() => glass.value || type.value === 'acrylic')
const reduced = useMedia('(prefers-reduced-transparency: reduce), (forced-colors: active)', () => translucent.value || mica.value)
const focused = ref(true)
onMounted(() => {
  watchEffect(cleanup => {
    if (!mica.value || config.value.active != null) return
    const update = () => { focused.value = document.hasFocus() }
    update()
    window.addEventListener('focus', update)
    window.addEventListener('blur', update)
    cleanup(() => {
      window.removeEventListener('focus', update)
      window.removeEventListener('blur', update)
    })
  })
})
const fallback = computed(() =>
  (translucent.value && !supported.value) ||
  (mica.value && !(config.value.active ?? focused.value)) ||
  ((translucent.value || mica.value) && reduced.value)
)
const interactive = computed(() => glass.value && !fallback.value && config.value.pointerTracking !== false)
const motion = useMedia('(prefers-reduced-motion: reduce)', () => interactive.value)
const tracking = computed(() => interactive.value && !motion.value)
const highlight = ref(null)
let frame = null
let pointerX, pointerY

function track({ clientX, clientY }) {
  if (!highlight.value) return
  pointerX = clientX
  pointerY = clientY
  if (frame === null) frame = requestAnimationFrame(positionHighlight)
}

function positionHighlight() {
  frame = null
  const el = highlight.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--glass-x', `${pointerX - rect.left}px`)
  el.style.setProperty('--glass-y', `${pointerY - rect.top}px`)
  el.style.opacity = '1'
}
function clear() {
  if (frame !== null) cancelAnimationFrame(frame)
  frame = null
  if (highlight.value) highlight.value.style.opacity = '0'
}
onBeforeUnmount(clear)
</script>

<style scoped>
.fluent-material-backdrop {
  position: relative;
  isolation: isolate;
  border-radius: inherit;
}
.theme-light { color-scheme: light; color: var(--text-primary); }
.theme-dark { color-scheme: dark; color: var(--text-primary); }
.mb-sample, .mb-layers, .mb-layers > * {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.mb-sample { z-index: -2; }
.mb-layers { z-index: -1; overflow: hidden; }
.mb-fallback > .mb-layers, .mb-mica > .mb-layers, .mb-mica-alt > .mb-layers {
  background: var(--material-fallback);
}
.mb-layers > .mb-wallpaper {
  background-image: var(--mica-wallpaper, linear-gradient(115deg, #4287ce, #b49fe6 45%, #ee83aa));
  background-position: center;
  background-size: cover;
  background-attachment: fixed;
  filter: blur(var(--material-blur)) saturate(var(--material-saturate));
  inset: calc(-2 * var(--material-blur));
}
.mb-luminosity {
  background: var(--material-luminosity-color);
  opacity: var(--material-luminosity-opacity);
}
.mb-tint { background: var(--material-tint-color); opacity: var(--material-tint-opacity); }
.mb-noise { background-image: var(--material-noise); opacity: var(--material-noise-opacity); }
.mb-edge {
  box-shadow: inset 0 1px 1px #fffd, inset 1px 0 1px #fff6,
    inset 0 -1px 1px #ffffff80, inset -1px 0 1px #fff4, inset 0 0 10px #ffffff25;
  background: linear-gradient(155deg, #ffffff21, transparent 32%, transparent 75%, #ffffff18);
}
.mb-specular {
  background: radial-gradient(130px circle at var(--glass-x) var(--glass-y), #ffffff52, transparent);
  opacity: 0;
  transition: opacity .18s ease;
}
@media (forced-colors: active) {
  .mb-fallback > .mb-layers { background: Canvas; }
}
</style>
