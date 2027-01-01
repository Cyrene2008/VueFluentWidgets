<template>
  <div class="shape-demo">
    <h1>{{ text('Shape 形状与线条', 'Shapes & lines') }}</h1>
    <p>{{ text('切换图形，调整描边和渐变。坐标使用 100 × 100 的画布。', 'Choose a shape and adjust its outline and gradient on a 100 × 100 canvas.') }}</p>
    <FluentControlExample id="FluentShape" :header-text="text('绘制矢量图形', 'Draw a vector shape')" :source-code="code">
      <template #example>
        <div class="stage">
          <FluentShape :type="kind" :width="192" :height="192" :radius="18"
            :fill="fill" stroke="var(--text-primary)" :stroke-thickness="weight" :dash-array="dashed ? [6, 4] : []"
            :x1="8" :y1="78" :x2="92" :y2="22" :points="points" :data="path" :label="kind" />
        </div>
      </template>
      <template #options>
        <label>{{ text('形状', 'Shape') }}
          <select v-model="kind">
            <option v-for="(title, value) in shapes" :key="value" :value="value">{{ text(title, value) }}</option>
          </select>
        </label>
        <FluentSlider v-model="weight" :min="0" :max="8" :label="text('描边宽度', 'Stroke width')" />
        <FluentToggleSwitch v-model="dashed" :label="text('虚线', 'Dashed')" />
        <FluentToggleSwitch v-model="gradient" :disabled="open" :label="text('径向渐变', 'Radial gradient')" />
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentControlExample, FluentShape, FluentSlider, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const shapes = { rectangle: '矩形', ellipse: '椭圆', polygon: '多边形', polyline: '折线', path: '路径', line: '直线' }
const kind = ref('path')
const weight = ref(2)
const dashed = ref(false)
const gradient = ref(true)
const path = 'M50 7 Q55 44 93 50 Q55 56 50 93 Q45 56 7 50 Q45 44 50 7Z'
const points = '50,6 94,38 77,91 23,91 6,38'
const brush = { cx: '40%', cy: '35%', r: '70%', stops: [
  { offset: 0, color: '#ffe6ac' }, { offset: 0.55, color: '#fa91a6' }, { offset: 1, color: '#885dd6' }
] }
const open = computed(() => ['polyline', 'line'].includes(kind.value))
const fill = computed(() => open.value ? 'none' : gradient.value ? brush : 'var(--accent)')
const code = computed(() => {
  const geometry = {
    rectangle: ':radius="18"', line: ':x1="8" :y1="78" :x2="92" :y2="22"',
    polygon: `points="${points}"`, polyline: `points="${points}"`, path: `data="${path}"`
  }[kind.value] || ''
  return `<FluentShape type="${kind.value}" ${geometry}
  :width="192" :height="192" :stroke-thickness="${weight.value}"${dashed.value ? ' :dash-array="[6, 4]"' : ''}
  :fill='${JSON.stringify(fill.value)}' />`
})
</script>

<style scoped>
.shape-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 10px 0 16px; color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
.stage { display: grid; place-items: center; width: 100%; padding-block: 20px; background: radial-gradient(var(--border-strong) 1px, transparent 1px) 0 0 / 16px 16px; }
label { display: grid; gap: 6px; margin-bottom: 16px; font-size: 14px; }
select { padding: 7px; border-radius: var(--radius-sm); background: var(--bg-card-solid); color: var(--text-primary); border: 1px solid var(--border-strong); }
.shape-demo :deep(.fluent-toggle-switch) { display: flex; margin-top: 12px; }
</style>
