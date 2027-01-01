<template>
  <div ref="panel" class="fluent-variable-sized-wrap-grid" :style="panelStyle">
    <div class="tiles" :style="gridStyle">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  itemWidth: { type: Number, default: 100 },
  itemHeight: { type: Number, default: 100 },
  orientation: { type: String, default: 'horizontal', validator: value => ['horizontal', 'vertical'].includes(value) },
  horizontalChildrenAlignment: { type: String, default: 'left' },
  verticalChildrenAlignment: { type: String, default: 'top' },
  padding: { type: [String, Number], default: 0 },
  maximumRowsOrColumns: { type: Number, default: 0 },
  spacing: { type: Number, default: 8 }
})
const { panel, size } = usePanelSize()

const alignment = { left: 'start', right: 'end', top: 'start', bottom: 'end', center: 'center', stretch: 'stretch' }
const panelStyle = computed(() => ({
  justifyContent: alignment[props.horizontalChildrenAlignment],
  alignItems: alignment[props.verticalChildrenAlignment],
  padding: typeof props.padding === 'number' ? Math.max(0, props.padding) + 'px' : props.padding
}))

const gridStyle = computed(() => {
  const vertical = props.orientation === 'vertical'
  const gap = Math.max(0, props.spacing)
  const width = Math.max(1, props.itemWidth)
  const height = Math.max(1, props.itemHeight)
  const cell = vertical ? height : width
  const available = vertical ? size.value.height : size.value.width
  const capacity = Math.max(1, Math.floor((available + gap) / (cell + gap)))
  const limit = Math.max(0, Math.floor(props.maximumRowsOrColumns))
  const count = limit ? Math.min(capacity, limit) : capacity
  const horizontalAlign = alignment[props.horizontalChildrenAlignment]
  const verticalAlign = alignment[props.verticalChildrenAlignment]
  const stretch = (vertical ? verticalAlign : horizontalAlign) === 'stretch'
  // auto-fit collapses unused tracks so a short line can still be centered or end-aligned.
  const tracks = stretch ? `repeat(${count}, minmax(0, 1fr))` : `repeat(auto-fit, ${cell}px)`
  return {
    gap: gap + 'px',
    justifyContent: horizontalAlign,
    alignContent: verticalAlign,
    gridAutoFlow: vertical ? 'column dense' : 'row dense',
    [vertical ? 'gridTemplateRows' : 'gridTemplateColumns']: tracks,
    [vertical ? 'gridAutoColumns' : 'gridAutoRows']: (vertical ? width : height) + 'px',
    [vertical ? 'maxHeight' : 'maxWidth']: limit && !stretch ? (cell + gap) * limit - gap + 'px' : undefined,
    [vertical ? '--max-row-span' : '--max-column-span']: count
  }
})
</script>

<style scoped>
.fluent-variable-sized-wrap-grid {
  display: flex;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
}

.tiles {
  display: grid;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  --column-span: 1;
  --row-span: 1;
  --max-column-span: 1000;
  --max-row-span: 1000;
}

.tiles > :slotted(*) {
  grid-column: span clamp(1, var(--column-span), var(--max-column-span));
  grid-row: span clamp(1, var(--row-span), var(--max-row-span));
  min-width: 0;
  min-height: 0;
}
</style>
