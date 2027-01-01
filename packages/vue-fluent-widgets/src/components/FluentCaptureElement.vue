<template>
  <div class="fluent-capture-element" role="group" :aria-label="label || (zh ? '相机预览' : 'Camera preview')"
    :aria-busy="status === 'starting'">
    <video ref="video" playsinline :muted="muted" :class="{ mirror }"
      :style="{ objectFit: fit[stretch] }" :aria-hidden="status !== 'playing'" />
    <div v-if="status !== 'playing'" class="placeholder" role="status">
      <slot>{{ message }}</slot>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, onActivated, onBeforeUnmount, onDeactivated, onMounted, ref, unref, watch } from 'vue'

const props = defineProps({
  source: { type: Object, default: null },
  constraints: { type: Object, default: () => ({ video: true, audio: false }) },
  mirror: { type: Boolean, default: false },
  stretch: { type: String, default: 'uniform', validator: v => ['uniform', 'uniformToFill', 'fill', 'none'].includes(v) },
  muted: { type: Boolean, default: true },
  label: { type: String, default: '' },
  locale: { type: String, default: '' }
})
const emit = defineEmits(['started', 'stopped', 'error', 'captured'])
const inheritedLocale = inject('locale', 'zh-CN')
const zh = computed(() => (props.locale || unref(inheritedLocale)).startsWith('zh'))
const fit = { uniform: 'contain', uniformToFill: 'cover', fill: 'fill', none: 'none' }
const video = ref(null)
const status = ref('idle')
const message = computed(() => {
  if (status.value === 'starting') return zh.value ? '正在启动预览…' : 'Starting preview…'
  if (status.value === 'error') return zh.value ? '无法启动预览' : 'Preview unavailable'
  return zh.value ? '预览已关闭' : 'Preview is off'
})

// Each session owns only the tracks acquired by its own getUserMedia request.
let session
let inactive = false
let restoreSource = false
function release() {
  const current = session
  session = null
  current?.listeners.abort()
  if (video.value?.srcObject) {
    video.value.pause()
    video.value.srcObject = null
  }
  current?.owned?.forEach(track => track.stop())
  status.value = 'idle'
}

function stop() {
  const wasActive = !!session
  release()
  if (wasActive) emit('stopped')
}

async function play(current, stream) {
  try {
    if (!stream) {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new DOMException(zh.value ? '无法访问相机' : 'Camera access unavailable', 'NotSupportedError')
      }
      stream = await navigator.mediaDevices.getUserMedia(props.constraints)
      // Permission can arrive long after stop(), unmount or a source change.
      if (session !== current) {
        stream.getTracks().forEach(track => track.stop())
        return null
      }
      current.owned = stream.getTracks()
    }
    const hasVideo = () => stream.getVideoTracks().some(track => track.readyState === 'live')
    if (!hasVideo()) {
      throw new DOMException(zh.value ? '没有可用的视频轨道' : 'No live video track', 'NotFoundError')
    }
    const options = { signal: current.listeners.signal }
    const checkVideo = () => { if (!hasVideo()) stop() }
    stream.addEventListener('inactive', checkVideo, options)
    stream.addEventListener('removetrack', checkVideo, options)
    for (const track of stream.getVideoTracks()) track.addEventListener('ended', checkVideo, options)
    video.value.srcObject = stream
    await video.value.play()
    if (session !== current) return null
    status.value = 'playing'
    emit('started', stream)
    return stream
  } catch (error) {
    if (session === current) {
      release()
      status.value = 'error'
      emit('error', error)
    }
    return null
  }
}

function start() {
  if (inactive || !video.value) return Promise.resolve(null)
  if (session) return session.promise
  const current = session = { listeners: new AbortController() }
  status.value = 'starting'
  current.promise = play(current, props.source)
  return current.promise
}

function capture(type = 'image/png', quality) {
  const el = video.value
  if (status.value !== 'playing' || !el?.videoWidth || el.readyState < 2) return null
  try {
    const canvas = document.createElement('canvas')
    canvas.width = el.videoWidth
    canvas.height = el.videoHeight
    const ctx = canvas.getContext('2d')
    if (props.mirror) ctx.setTransform(-1, 0, 0, 1, canvas.width, 0)
    ctx.drawImage(el, 0, 0)
    const dataUrl = canvas.toDataURL(type, quality)
    emit('captured', dataUrl)
    return dataUrl
  } catch (error) {
    emit('error', error)
    return null
  }
}

onMounted(() => { if (props.source) start() })
onDeactivated(() => {
  inactive = true
  // Only reconnect a supplied stream. Reopening the camera requires another start().
  restoreSource = !!session && !!props.source
  stop()
})
onActivated(() => {
  inactive = false
  if (restoreSource && props.source) start()
  restoreSource = false
})
watch(() => props.source, stream => {
  if (inactive) {
    restoreSource = !!stream
    return
  }
  if (stream && stream === video.value?.srcObject) return
  stop()
  if (stream) start()
})
onBeforeUnmount(release)
defineExpose({ start, stop, capture })
</script>

<style scoped>
.fluent-capture-element {
  position: relative;
  overflow: hidden;
  width: 100%;
  min-width: 0;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-md);
  background: #000;
}
video { position: absolute; inset: 0; width: 100%; height: 100%; }
video.mirror { transform: scaleX(-1); }
.placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  padding: 12px;
  background: var(--bg-card-solid);
  box-shadow: inset 0 0 0 1px var(--border-subtle);
  border-radius: inherit;
  color: var(--text-secondary);
  font: 14px var(--font-ui);
  text-align: center;
}
</style>
