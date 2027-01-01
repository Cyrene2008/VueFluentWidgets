<template>
  <div ref="panel" class="fluent-layout-panel" :style="{ padding: typeof padding === 'number' ? Math.max(0, padding) + 'px' : padding }">
    <div class="layout-content" :style="layoutStyle">
      <slot :width="size.width" :height="size.height" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  layout: { type: [Object, Function], default: () => ({}) },
  padding: { type: [Number, String], default: 0 }
})

const { panel, size } = usePanelSize()
const layoutStyle = computed(() => typeof props.layout === 'function' ? props.layout(size.value) : props.layout)
</script>

<style scoped>
.fluent-layout-panel {
  box-sizing: border-box;
  min-width: 0;
}

.layout-content {
  box-sizing: border-box;
  min-width: 0;
  display: grid;
  height: 100%;
}
</style>
