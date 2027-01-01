<template>
  <div ref="panel" class="fluent-virtual-list" :style="{ height: typeof height === 'number' ? height + 'px' : height }"
    :role="rowGroup ? 'rowgroup' : 'list'" :aria-label="label || undefined" tabindex="0" @scroll="onScroll">
    <div v-if="items.length" role="presentation" :style="{ height: items.length * rowSize + 'px' }">
      <div role="presentation" :style="{ transform: 'translateY(' + start * rowSize + 'px)' }">
        <div v-for="(item, i) in visible" :key="keyFor(item, start + i)" class="virtual-row"
          :style="{ height: rowSize + 'px' }" :role="rowGroup ? 'presentation' : 'listitem'"
          :aria-setsize="rowGroup ? undefined : items.length" :aria-posinset="rowGroup ? undefined : start + i + 1">
          <slot :item="item" :index="start + i">{{ item }}</slot>
        </div>
      </div>
    </div>
    <slot v-else name="empty" />
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  items: { type: Array, required: true },
  itemHeight: { type: Number, default: 40 },
  height: { type: [String, Number], default: 320 },
  itemKey: { type: [String, Function], default: 'id' },
  overscan: { type: Number, default: 4 },
  label: { type: String, default: '' },
  rowGroup: { type: Boolean, default: false }
})
const emit = defineEmits(['range-change'])
const { panel, size } = usePanelSize()
const top = ref(0)
const rowSize = computed(() => props.itemHeight > 0 ? props.itemHeight : 40)
const buffer = computed(() => Math.max(0, Math.floor(props.overscan)))
const maxTop = computed(() => Math.max(0, props.items.length * rowSize.value - size.value.height))
const offset = computed(() => Math.min(maxTop.value, Math.max(0, top.value)))
const start = computed(() => Math.max(0, Math.floor(offset.value / rowSize.value) - buffer.value))
const end = computed(() => Math.min(props.items.length, Math.ceil((offset.value + size.value.height) / rowSize.value) + buffer.value))
const visible = computed(() => props.items.slice(start.value, end.value))
const keyFor = (item, i) => (typeof props.itemKey === 'function' ? props.itemKey(item, i) : item?.[props.itemKey]) ?? i
watch([start, end], ([start, end]) => emit('range-change', { start, end }), { immediate: true })
watch(maxTop, max => { if (top.value > max) top.value = max })
function onScroll(event) { top.value = event.target.scrollTop }
function scrollToIndex(index, align = 'start') {
  if (!panel.value || !Number.isFinite(index)) return
  const gap = panel.value.clientHeight - rowSize.value
  const shift = align === 'center' ? gap / 2 : align === 'end' ? gap : 0
  panel.value.scrollTop = Math.floor(index) * rowSize.value - shift
  top.value = panel.value.scrollTop
}
defineExpose({ scrollToIndex })
</script>

<style scoped>
.fluent-virtual-list { overflow: auto; overflow-anchor: none; min-width: 0; width: 100%; }
.fluent-virtual-list:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.virtual-row { box-sizing: border-box; overflow: hidden; }
</style>
