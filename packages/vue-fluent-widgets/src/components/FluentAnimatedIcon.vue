<template>
  <div
    class="fluent-animated-icon"
    :class="{ 'is-animating': isAnimating }"
    :data-animation="animation"
    :style="{ animationDuration: duration + 'ms' }"
    @mouseenter="trigger === 'hover' && startAnimation()"
    @click="trigger === 'click' && startAnimation()"
    @animationend.self="finishAnimation"
  >
    <slot></slot>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useMedia } from '../utils/useMedia.js'

const props = defineProps({
  animation: { type: String, default: 'bounce' },
  duration: { type: Number, default: 300 },
  trigger: { type: String, default: 'hover' } // hover, click, auto
})

const emit = defineEmits(['animation-start', 'animation-end'])

const isAnimating = ref(false)
const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
const enabled = computed(() => !reducedMotion.value && Number.isFinite(props.duration) && props.duration > 0)

function startAnimation() {
  if (!enabled.value || isAnimating.value) return
  isAnimating.value = true
  emit('animation-start')
}

function finishAnimation() {
  if (!isAnimating.value) return
  isAnimating.value = false
  emit('animation-end')
}

onMounted(() => {
  watch([() => props.trigger, () => props.duration, enabled], ([trigger, duration, canPlay], _, cleanup) => {
    if (!canPlay) return finishAnimation()
    if (trigger !== 'auto') return
    startAnimation()
    const interval = setInterval(startAnimation, duration * 3)
    cleanup(() => clearInterval(interval))
  }, { immediate: true })
})
</script>

<style scoped>
.fluent-animated-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fluent-animated-icon.is-animating {
  animation-name: bounce;
}

.is-animating[data-animation="spin"],
.is-animating[data-animation="rotate"] {
  animation-name: spin;
  animation-timing-function: linear;
}

.is-animating[data-animation="pulse"] {
  animation-name: pulse;
}

.is-animating[data-animation="shake"] {
  animation-name: shake;
}

@keyframes bounce {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  50% { opacity: .45; transform: scale(.9); }
}

@keyframes shake {
  25%, 75% { transform: rotate(-12deg); }
  50% { transform: rotate(12deg); }
}
</style>
