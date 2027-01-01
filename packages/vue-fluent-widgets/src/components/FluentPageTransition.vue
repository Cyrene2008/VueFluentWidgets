<template>
  <Transition
    name="fluent-page" :mode="animated ? 'out-in' : undefined" :appear="appear"
    :css="animated"
    :enter-from-class="startClass" :leave-to-class="endClass"
  >
    <slot />
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useMedia } from '../utils/useMedia.js'

const props = defineProps({
  effect: {
    type: String, default: 'entrance',
    validator: value => ['entrance', 'drill-in', 'slide', 'fade', 'none'].includes(value)
  },
  reverse: Boolean,
  appear: Boolean
})
const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
// Synchronous removal needs no out-in placeholder or deferred second render.
const animated = computed(() => props.effect !== 'none' && !reducedMotion.value)
const startClass = computed(() => 'fluent-page-' + props.effect + (props.reverse ? '-to' : '-from'))
const endClass = computed(() => 'fluent-page-' + props.effect + (props.reverse ? '-from' : '-to'))
</script>

<style>
/* The transition attaches these classes directly to the keyed page root. */
@media (prefers-reduced-motion: no-preference) {
  .fluent-page-enter-active {
    transition: opacity 160ms ease-out, transform 240ms cubic-bezier(.1, .9, .2, 1);
  }
  .fluent-page-leave-active {
    transition: opacity 100ms ease-in, transform 100ms ease-in;
    pointer-events: none;
  }
  .fluent-page-entrance-from { opacity: 0; transform: translateY(24px); }
  .fluent-page-entrance-to, .fluent-page-fade-from, .fluent-page-fade-to { opacity: 0; }
  .fluent-page-slide-from { opacity: 0; transform: translateX(32px); }
  .fluent-page-slide-to { opacity: 0; transform: translateX(-32px); }
  .fluent-page-drill-in-from { opacity: 0; transform: scale(.94); }
  .fluent-page-drill-in-to { opacity: 0; transform: scale(1.04); }
}
</style>
