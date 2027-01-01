<template>
  <svg class="fluent-shape" xmlns="http://www.w3.org/2000/svg"
    :width="width" :height="height" :viewBox="box.join(' ')" :preserveAspectRatio="aspect"
    :role="label ? 'img' : undefined" :aria-label="label || undefined" :aria-hidden="!label || undefined">
    <defs v-if="gradient">
      <radialGradient :id="id" :cx="gradient.cx" :cy="gradient.cy" :r="gradient.r">
        <stop v-for="(stop, index) in gradient.stops" :key="index"
          :offset="stop.offset" :stop-color="stop.color" :stop-opacity="stop.opacity" />
      </radialGradient>
    </defs>
    <g :fill="gradient ? 'url(#' + id + ')' : fill" :stroke="stroke" :stroke-width="strokeThickness"
      :stroke-dasharray="dashArray.length ? dashArray.join(' ') : undefined" :stroke-linecap="lineCap" stroke-linejoin="round">
      <rect v-if="type === 'rectangle'" :x="left" :y="top" :width="w" :height="h" :rx="radius" />
      <ellipse v-else-if="type === 'ellipse'" :cx="left + w / 2" :cy="top + h / 2" :rx="w / 2" :ry="h / 2" />
      <line v-else-if="type === 'line'" :x1="x1" :y1="y1" :x2="x2" :y2="y2" />
      <polygon v-else-if="type === 'polygon'" :points="points" />
      <polyline v-else-if="type === 'polyline'" :points="points" />
      <path v-else-if="type === 'path'" :d="data" />
    </g>
  </svg>
</template>

<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  type: { type: String, default: 'rectangle', validator: v => ['rectangle', 'ellipse', 'line', 'polygon', 'polyline', 'path'].includes(v) },
  width: { type: [Number, String], default: 100 },
  height: { type: [Number, String], default: 100 },
  viewBox: { type: String, default: '0 0 100 100' },
  stretch: { type: String, default: 'uniform', validator: v => ['fill', 'uniform', 'uniformToFill'].includes(v) },
  fill: { type: [String, Object], default: 'none' },
  stroke: { type: String, default: 'currentColor' },
  strokeThickness: { type: Number, default: 2 },
  dashArray: { type: Array, default: () => [] },
  lineCap: { type: String, default: 'round', validator: v => ['butt', 'round', 'square'].includes(v) },
  radius: { type: Number, default: 0 },
  x1: { type: Number, default: 0 },
  y1: { type: Number, default: 50 },
  x2: { type: Number, default: 100 },
  y2: { type: Number, default: 50 },
  points: { type: String, default: '' },
  data: { type: String, default: '' },
  label: { type: String, default: '' }
})

const id = 'fluent-gradient-' + useId()
const gradient = computed(() => typeof props.fill === 'object' ? props.fill : null)
const aspect = computed(() => props.stretch === 'fill' ? 'none' :
  props.stretch === 'uniformToFill' ? 'xMidYMid slice' : 'xMidYMid meet')
// Inset box-based geometry so the outer half of the stroke stays inside the SVG.
const box = computed(() => {
  const values = props.viewBox.trim().split(/[\s,]+/).map(Number)
  return values.length === 4 && values.every(Number.isFinite) && values[2] > 0 && values[3] > 0
    ? values : [0, 0, 100, 100]
})
const inset = computed(() => props.stroke === 'none' ? 0 : props.strokeThickness / 2)
const left = computed(() => box.value[0] + inset.value)
const top = computed(() => box.value[1] + inset.value)
const w = computed(() => Math.max(0, box.value[2] - 2 * inset.value))
const h = computed(() => Math.max(0, box.value[3] - 2 * inset.value))
</script>

<style scoped>
.fluent-shape { display: inline-block; vertical-align: middle; max-width: 100%; }
</style>
