<template>
  <div class="chart-demo">
    <h1>{{ text('Chart 图表', 'Chart') }}</h1>
    <p>{{ text('移动鼠标预览数值，点击选中。用方向键切换数据点，按 Home 或 End 跳到首尾。',
      'Hover to preview a value, click to select, or use the arrow keys, Home and End to move between points.') }}</p>
    <FluentControlExample id="FluentChart" :header-text="text('每月净增长', 'Monthly net growth')" :source-code="source">
      <template #example>
        <div class="preview">
          <FluentSegmented v-model="type" :items="modes" />
          <FluentChart v-model="selected" :items="months" :type="type" :label="text('订阅人数变化', 'Subscriber change')" />
          <p aria-live="polite">{{ text('已选月份', 'Selected month') }}: {{ months[selected].label }} · {{ months[selected].value }}</p>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentChart, FluentControlExample, FluentSegmented } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const type = ref('area')
const selected = ref(5)
const modes = computed(() => [
  { label: text('折线', 'Line'), value: 'line' },
  { label: text('面积', 'Area'), value: 'area' },
  { label: text('柱形', 'Bar'), value: 'bar' }
])
const months = computed(() => [18, 36, 24, -12, 15, 52, 39, 66, 58, 73, 54, 82].map((value, i) => ({
  label: text((i + 1) + '月', 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[i]), value
})))
const source = computed(() => `<FluentChart v-model="selected" type="${type.value}" label="${text('订阅人数变化', 'Subscriber change')}"
  :items="[
    { label: 'Jan', value: 18 }, { label: 'Feb', value: 36 },
    { label: 'Mar', value: 24 }, { label: 'Apr', value: -12 }
  ]"
/>`)
</script>

<style scoped>
.chart-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { font-size: 14px; color: var(--text-secondary); margin: 8px 0; }
.preview { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; gap: 18px; }
.preview > :first-child { justify-self: start; }
.preview p { margin: 0; font-size: 13px; }
@media (max-width: 500px) {
  .preview :deep(.segmented-item) { padding-inline: 8px; }
}
</style>
