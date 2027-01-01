<template>
  <div class="capture-demo">
    <h1>{{ text('CaptureElement 相机预览', 'CaptureElement') }}</h1>
    <p>{{ text(
      '点击“开启相机”才会请求视频权限。照片只保留在当前页面，关闭预览或离开页面会释放相机。',
      'Only Start camera requests video access. Photos stay on this page. Stopping the preview or leaving the page releases the camera.'
    ) }}</p>
    <FluentControlExample id="FluentCaptureElement" :header-text="text('预览与拍照', 'Preview and capture')" :source-code="source">
      <template #example>
        <div class="preview">
          <FluentCaptureElement ref="camera" :mirror="mirror" @started="status = 'playing'"
            @stopped="status = 'idle'" @error="onError" @captured="photo = $event" />
          <div class="controls">
            <FluentButton v-if="status === 'idle'" @click="start">{{ text('开启相机', 'Start camera') }}</FluentButton>
            <FluentButton v-else variant="secondary" @click="camera.stop()">
              {{ status === 'starting' ? text('取消', 'Cancel') : text('关闭相机', 'Stop camera') }}
            </FluentButton>
            <FluentButton :disabled="status !== 'playing'" @click="capture">{{ text('拍照', 'Take photo') }}</FluentButton>
            <FluentToggleSwitch v-model="mirror" :label="text('镜像', 'Mirror')" />
          </div>
          <p v-if="error" role="alert">{{ errorMessage }}</p>
          <figure v-if="photo">
            <img :src="photo" :alt="text('刚拍摄的照片', 'Last captured photo')" />
            <figcaption>
              <a :href="photo" download="photo.png">{{ text('下载照片', 'Download photo') }}</a>
              <FluentButton variant="secondary" size="sm" @click="photo = ''">{{ text('移除', 'Remove') }}</FluentButton>
            </figcaption>
          </figure>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentButton, FluentCaptureElement, FluentControlExample, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const camera = ref(null)
const status = ref('idle')
const mirror = ref(true)
const photo = ref('')
const error = ref('')
const errorMessage = computed(() => {
  switch (error.value) {
    case 'NotAllowedError':
    case 'SecurityError':
      return text('请在浏览器的网站设置中允许使用相机，然后重试。', 'Allow camera access in your browser’s site settings, then try again.')
    case 'NotFoundError':
      return text('未找到可用相机，请连接设备后重试。', 'No camera found. Connect a camera and try again.')
    case 'NotSupportedError':
      return text('请使用支持相机的浏览器，通过 HTTPS 或 localhost 打开此页。', 'Open this page over HTTPS or localhost in a browser with camera support.')
    case 'capture':
      return text('暂时无法拍照，请稍后重试。', 'Could not capture a frame. Try again in a moment.')
    default:
      return text('无法开启相机，请检查是否有其他应用正在使用它。', 'Could not start the camera. Check whether another app is using it.')
  }
})

function start() {
  error.value = ''
  status.value = 'starting'
  camera.value.start()
}

function onError(reason) {
  if (status.value === 'playing') {
    error.value = 'capture'
  } else {
    status.value = 'idle'
    error.value = reason?.name || 'unavailable'
  }
}

function capture() {
  error.value = camera.value.capture() ? '' : 'capture'
}

const source = computed(() => `<FluentCaptureElement ref="preview" mirror @captured="$refs.photo.src = $event" />
<button @click="$refs.preview.start()">${text('开启相机', 'Start camera')}</button>
<button @click="$refs.preview.stop()">${text('关闭相机', 'Stop camera')}</button>
<button @click="$refs.preview.capture()">${text('拍照', 'Take photo')}</button>
<img ref="photo" width="240" alt="" />`)
</script>

<style scoped>
.capture-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; overflow-wrap: anywhere; }
p { font-size: 14px; color: var(--text-secondary); margin: 8px 0; }
.preview { display: grid; gap: 16px; width: 100%; max-width: 640px; min-width: 0; }
.controls, figcaption { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
[role="alert"] { margin: 0; color: var(--text-primary); }
figure { display: grid; gap: 10px; margin: 0; }
img { display: block; width: min(100%, 320px); border-radius: var(--radius-md); }
a { font-size: 14px; color: var(--accent); }
</style>
