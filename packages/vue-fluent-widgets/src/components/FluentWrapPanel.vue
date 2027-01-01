<template>
  <div class="fluent-wrap-panel" :class="{ 'stretch-last': stretchChild === 'last' }" :style="panelStyle">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  orientation: { type: String, default: 'horizontal', validator: value => ['horizontal', 'vertical'].includes(value) },
  itemSpacing: { type: Number, default: 0 },
  lineSpacing: { type: Number, default: 0 },
  stretchChild: { type: String, default: 'none', validator: value => ['none', 'last'].includes(value) },
  padding: { type: [Number, String], default: 0 }
})

const panelStyle = computed(() => {
  const vertical = props.orientation === 'vertical'
  return {
    flexDirection: vertical ? 'column' : 'row',
    columnGap: Math.max(0, vertical ? props.lineSpacing : props.itemSpacing) + 'px',
    rowGap: Math.max(0, vertical ? props.itemSpacing : props.lineSpacing) + 'px',
    padding: typeof props.padding === 'number' ? Math.max(0, props.padding) + 'px' : props.padding
  }
})
</script>

<style scoped>
.fluent-wrap-panel {
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  align-content: flex-start;
}

.fluent-wrap-panel > :slotted(*) {
  box-sizing: border-box;
  flex-shrink: 0;
  max-width: 100%;
}

.fluent-wrap-panel.stretch-last > :slotted(:last-child) {
  flex-grow: 1;
}
</style>
