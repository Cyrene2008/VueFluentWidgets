<template>
  <div ref="panel" class="fluent-viewbox" :style="viewboxStyle">
    <div ref="content" class="viewbox-content" :style="{ transform }">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  stretch: { type: String, default: 'uniform', validator: value => ['none', 'fill', 'uniform', 'uniformToFill', 'uniform-to-fill'].includes(value) },
  width: { type: [Number, String], default: 'auto' },
  height: { type: [Number, String], default: 'auto' }
})
const { panel, size } = usePanelSize()
const { panel: content, size: natural } = usePanelSize()
const cssLength = value => typeof value === 'number' ? Math.max(0, value) + 'px' : value

const viewboxStyle = computed(() => ({
  width: cssLength(props.width),
  height: cssLength(props.height),
  aspectRatio: props.stretch !== 'none' && natural.value.width && natural.value.height
    ? natural.value.width + ' / ' + natural.value.height : undefined
}))

// Measure the untransformed content as well as the viewport: slot content may resize independently.
const transform = computed(() => {
  const { width, height } = natural.value
  if (!width || !height || props.stretch === 'none') return 'none'
  const x = size.value.width / width
  const y = size.value.height / height
  if (props.stretch === 'fill') return `scale(${x}, ${y})`
  const scale = props.stretch === 'uniform' ? Math.min(x, y) : Math.max(x, y)
  return `scale(${scale})`
})
</script>

<style scoped>
.fluent-viewbox {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  min-width: 0;
  min-height: 0;
}

.viewbox-content {
  display: grid;
  flex: none;
  width: max-content;
  height: max-content;
}
</style>
