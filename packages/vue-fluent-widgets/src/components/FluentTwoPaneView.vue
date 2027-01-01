<template>
  <div ref="panel" class="fluent-two-pane-view" :data-mode="mode" :style="layout">
    <div v-show="mode !== 'single-pane' || panePriority === 'pane1'" class="pane">
      <slot name="pane1" :mode="mode" />
    </div>
    <div v-show="mode !== 'single-pane' || panePriority === 'pane2'" class="pane" :style="{ order: reversed ? -1 : 0 }">
      <slot name="pane2" :mode="mode" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  minWideModeWidth: { type: Number, default: 641 },
  minTallModeHeight: { type: Number, default: 641 },
  panePriority: { type: String, default: 'pane1', validator: value => ['pane1', 'pane2'].includes(value) },
  wideModeConfiguration: {
    type: String, default: 'left-right',
    validator: value => ['left-right', 'right-left', 'single-pane'].includes(value)
  },
  tallModeConfiguration: {
    type: String, default: 'top-bottom',
    validator: value => ['top-bottom', 'bottom-top', 'single-pane'].includes(value)
  },
  pane1Length: { type: [Number, String], default: 'auto' },
  pane2Length: { type: [Number, String], default: '*' },
  spacing: { type: Number, default: 0 }
})
const emit = defineEmits(['mode-changed'])
const { panel, size } = usePanelSize()

const mode = computed(() => {
  if (size.value.width > props.minWideModeWidth) {
    return props.wideModeConfiguration === 'single-pane' ? 'single-pane' : 'wide'
  }
  if (size.value.height > props.minTallModeHeight) {
    return props.tallModeConfiguration === 'single-pane' ? 'single-pane' : 'tall'
  }
  return 'single-pane'
})

const reversed = computed(() =>
  (mode.value === 'wide' && props.wideModeConfiguration === 'right-left') ||
  (mode.value === 'tall' && props.tallModeConfiguration === 'bottom-top')
)

function track(length) {
  if (typeof length === 'number') return Math.max(0, length) + 'px'
  const star = length.match(/^(\d+(?:\.\d+)?)?\*$/)
  return star ? 'minmax(0, ' + (star[1] || 1) + 'fr)' : length
}

const layout = computed(() => {
  const tracks = [track(props.pane1Length), track(props.pane2Length)]
  if (reversed.value) tracks.reverse()
  return {
    gridTemplateColumns: mode.value === 'wide' ? tracks.join(' ') : 'minmax(0, 1fr)',
    gridTemplateRows: mode.value === 'tall' ? tracks.join(' ') : 'minmax(0, 1fr)',
    gap: Math.max(0, props.spacing) + 'px'
  }
})

onMounted(() => watch(mode, value => emit('mode-changed', value)))
defineExpose({ mode })
</script>

<style scoped>
.fluent-two-pane-view {
  display: grid;
  min-width: 0;
  min-height: 0;
}

.pane {
  min-width: 0;
  min-height: 0;
  overflow: auto;
}
</style>
