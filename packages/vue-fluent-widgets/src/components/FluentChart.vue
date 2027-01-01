<template>
  <div ref="panel" class="fluent-chart" :style="{ '--series': color }" @mouseleave="hover = null">
    <div class="chart-header">
      <span>{{ title }}</span>
      <output v-if="active">{{ active.label }} · {{ format(active.value) }}</output>
    </div>
    <svg v-if="points.length" width="100%" :height="plotHeight" role="radiogroup" :aria-label="title">
      <g aria-hidden="true" class="grid">
        <g v-for="tick in ticks" :key="tick">
          <text :x="left - 10" :y="y(tick)" text-anchor="end" dy=".35em">{{ format(tick) }}</text>
          <line :x1="left" :x2="width - 4" :y1="y(tick)" :y2="y(tick)" :class="{ baseline: tick === 0 }" />
        </g>
        <polygon v-if="type === 'area'" :points="area" fill="var(--series)" opacity=".15" />
        <polyline v-if="type !== 'bar'" :points="path" stroke="var(--series)" stroke-width="2.5" stroke-linejoin="round" fill="none" />
      </g>
      <g v-for="(p, i) in points" :key="p.index" role="radio" :aria-checked="selected === p.index"
        :aria-label="p.label + ': ' + format(p.value)" :tabindex="i === focusIndex ? 0 : -1"
        class="point" :class="{ active: p === active }"
        @mouseenter="hover = p.index" @focus="hover = null" @click="choose(i)" @keydown="navigate($event, i)">
        <rect v-if="type === 'bar'" :x="p.x - barWidth / 2" :y="Math.min(p.y, y(0))"
          :width="barWidth" :height="Math.max(1, Math.abs(p.y - y(0)))" rx="3" fill="var(--series)" />
        <circle v-else :cx="p.x" :cy="p.y" :r="p === active ? 5 : 3"
          fill="var(--bg-card-solid)" stroke="var(--series)" stroke-width="2.5" />
        <text v-if="i % stride === 0" :x="p.x" :y="plotHeight - 6" text-anchor="middle">{{ caption(p.label) }}</text>
        <rect class="target" :x="left + i * step" y="1" :width="step" :height="plotHeight - 2" rx="4" />
      </g>
    </svg>
    <div v-else class="empty" :style="{ height: plotHeight + 'px' }">
      <slot name="empty">{{ zh ? '暂无数据' : 'No data' }}</slot>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, unref, watch } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  items: { type: Array, required: true },
  type: { type: String, default: 'line', validator: value => ['line', 'area', 'bar'].includes(value) },
  modelValue: { type: Number, default: -1 },
  height: { type: Number, default: 220 },
  color: { type: String, default: 'var(--accent)' },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change'])
const { panel, size } = usePanelSize()
const locale = inject('locale', 'zh-CN')
const zh = computed(() => unref(locale).startsWith('zh'))
const title = computed(() => props.label || (zh.value ? '图表' : 'Chart'))
const formatter = computed(() => new Intl.NumberFormat(zh.value ? 'zh-CN' : 'en-US', { maximumSignificantDigits: 5 }))
const format = value => formatter.value.format(value)
const selected = ref(props.modelValue)
const hover = ref(null)
watch(() => props.modelValue, value => { selected.value = value })
const data = computed(() => props.items.flatMap((item, index) =>
  Number.isFinite(item?.value) ? [{ index, label: String(item.label ?? index + 1), value: item.value }] : []))

// Use a shared zero baseline and round the grid interval to 1, 2, 5 or 10 units.
const ticks = computed(() => {
  let min = 0, max = 0
  for (const { value } of data.value) {
    min = Math.min(min, value)
    max = Math.max(max, value)
  }
  if (max === min) return [0, 1, 2, 3, 4]
  const raw = (max - min) / 4
  const unit = 10 ** Math.floor(Math.log10(raw))
  const interval = [1, 2, 5, 10].find(n => n * unit >= raw) * unit
  const first = Math.floor(min / interval)
  const last = Math.ceil(max / interval)
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * interval)
})
const width = computed(() => size.value.width)
const plotHeight = computed(() => Math.max(100, props.height))
const left = computed(() => Math.min(width.value / 3, 12 + Math.max(...ticks.value.map(v => format(v).length)) * 7))
const step = computed(() => Math.max(0, width.value - left.value - 4) / (data.value.length || 1))
const barWidth = computed(() => Math.min(48, step.value * 0.62))
const stride = computed(() => Math.ceil(56 / Math.max(step.value, 1)))
const caption = label => {
  const chars = Array.from(label)
  const limit = Math.max(1, Math.floor(Math.min(step.value, 90) / 12))
  return chars.length > limit ? chars.slice(0, limit - 1).join('') + '…' : label
}
function y(value) {
  const grid = ticks.value
  return 12 + (plotHeight.value - 42) * (grid.at(-1) - value) / (grid.at(-1) - grid[0])
}
const points = computed(() => data.value.map((item, i) => ({
  ...item, x: left.value + (i + 0.5) * step.value, y: y(item.value)
})))
const path = computed(() => points.value.map(p => p.x + ',' + p.y).join(' '))
const area = computed(() => [points.value[0].x + ',' + y(0), path.value, points.value.at(-1).x + ',' + y(0)].join(' '))
const focusIndex = computed(() => Math.max(0, points.value.findIndex(p => p.index === selected.value)))
const active = computed(() => points.value.find(p => p.index === hover.value) ?? points.value[focusIndex.value])

function choose(i) {
  const { index } = points.value[i]
  hover.value = null
  if (selected.value === index) return
  selected.value = index
  emit('update:modelValue', index)
  emit('change', { index, item: props.items[index] })
}
function navigate(event, i) {
  const count = points.value.length
  const keys = { ArrowLeft: i - 1, ArrowUp: i - 1, ArrowRight: i + 1, ArrowDown: i + 1, Home: 0, End: count - 1, Enter: i, ' ': i }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  const next = (keys[event.key] + count) % count
  choose(next)
  panel.value.querySelectorAll('[role=radio]')[next].focus()
}
</script>

<style scoped>
.fluent-chart { width: 100%; min-width: 0; font: 14px var(--font-ui); color: var(--text-primary); font-variant-numeric: tabular-nums; }
.chart-header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; font-weight: 600; margin-bottom: 12px; overflow-wrap: anywhere; }
output { color: var(--series); }
svg { display: block; overflow: hidden; }
text { font: 12px var(--font-ui); fill: var(--text-secondary); }
.grid line { stroke: var(--border-default); }
.grid .baseline { stroke: var(--border-strong); }
.point { cursor: pointer; outline: none; }
.point:not(.active) > rect:first-child { opacity: .67; }
.active text { font-weight: 600; fill: var(--text-primary); }
.target { fill: transparent; }
.active .target { fill: var(--series); fill-opacity: .07; }
.point:focus-visible .target { stroke: var(--text-primary); stroke-width: 2; }
.empty { display: grid; place-content: center; color: var(--text-secondary); }
</style>
