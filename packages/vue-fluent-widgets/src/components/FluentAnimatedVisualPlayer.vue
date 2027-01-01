<template>
  <div class="fluent-animated-visual-player">
    <slot :progress="progress" :isPlaying="isPlaying" :frameIndex="frameIndex">
      <img v-if="frames.length" :src="frames[frameIndex]" :alt="alt" draggable="false" />
    </slot>
  </div>
</template>

<script setup>
import { computed, onActivated, onBeforeUnmount, onDeactivated, onMounted, readonly, ref, watch } from 'vue'
import { useMedia } from '../utils/useMedia.js'

const props = defineProps({
  frames: { type: Array, default: () => [] },
  duration: { type: Number, default: 1000 },
  autoPlay: { type: Boolean, default: false },
  loop: { type: Boolean, default: false },
  playbackRate: { type: Number, default: 1 },
  alt: { type: String, default: '' }
})
const emit = defineEmits(['progress', 'playingChange', 'ended'])
const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
const progress = ref(0)
const isPlaying = ref(false)
const frameIndex = computed(() => Math.max(0,
  Math.min(props.frames.length - 1, Math.floor(progress.value * props.frames.length))))

let from = 0
let to = 1
let loopOverride
let automatic = false
let requested = false
let inactive = false
let frame = null
let lastTime = 0

function clamp(value) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0
}

function seek(value) {
  if (progress.value === value) return
  progress.value = value
  emit('progress', value)
}

function setPlaying(value) {
  if (isPlaying.value === value) return
  isPlaying.value = value
  emit('playingChange', value)
}

function suspend() {
  if (frame !== null) cancelAnimationFrame(frame)
  frame = null
  setPlaying(false)
}

function pause() {
  requested = false
  suspend()
}

function finish(end) {
  pause()
  seek(end)
  emit('ended', end)
}

function tick(time) {
  frame = null
  // Progress is measured against the full visual, even on a short segment.
  const [start, end] = props.playbackRate < 0 ? [to, from] : [from, to]
  const length = Math.abs(end - start)
  const direction = Math.sign(end - start)
  const elapsed = Math.max(0, time - lastTime)
  lastTime = time
  const distance = (progress.value - start) * direction + elapsed * Math.abs(props.playbackRate) / props.duration
  if (distance >= length && !(loopOverride ?? props.loop)) return finish(end)
  seek(start + direction * (distance % length))
  if (isPlaying.value && frame === null) frame = requestAnimationFrame(tick)
}

function resume() {
  requested = true
  if (inactive || !Number.isFinite(props.playbackRate) || props.playbackRate === 0) return suspend()
  if (from === to || !Number.isFinite(props.duration) || props.duration <= 0) {
    return finish(props.playbackRate < 0 ? from : to)
  }
  if (frame !== null) return
  lastTime = performance.now()
  frame = requestAnimationFrame(tick)
  setPlaying(true)
}

function play(start = 0, end = 1, loop) {
  automatic = false
  from = clamp(start)
  to = clamp(end)
  loopOverride = loop
  lastTime = performance.now()
  seek(props.playbackRate < 0 ? to : from)
  resume()
}

function setProgress(value) {
  pause()
  automatic = false
  from = 0
  to = 1
  loopOverride = undefined
  seek(clamp(value))
}

function stop() {
  setProgress(0)
}

onMounted(() => {
  watch([() => props.autoPlay, reducedMotion], ([autoPlay, reduced]) => {
    if (autoPlay && !reduced) {
      play()
      automatic = true
    } else if (automatic) pause()
  }, { immediate: true })
  watch([() => props.playbackRate, () => props.duration], () => {
    if (requested) resume()
  })
})

onDeactivated(() => {
  inactive = true
  suspend()
})
onActivated(() => {
  if (!inactive) return
  inactive = false
  if (requested) resume()
})
onBeforeUnmount(() => {
  inactive = true
  if (frame !== null) cancelAnimationFrame(frame)
})

defineExpose({ play, pause, resume, stop, setProgress, progress: readonly(progress), isPlaying: readonly(isPlaying) })
</script>

<style scoped>
.fluent-animated-visual-player {
  display: inline-grid;
  place-items: center;
  max-width: 100%;
  vertical-align: middle;
}

.fluent-animated-visual-player > img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
