<template>
  <div class="date-picker-demo">
    <div class="page-header">
      <h1>{{ text('DatePicker 日期选择器', 'DatePicker') }}</h1>
      <p>{{ text(
        '滚动或按上下键调整年月日，左右键切换列。按 Enter 确认，按 Esc 取消。',
        'Scroll or press Up and Down to change a value. Use Left and Right to switch columns, Enter to confirm, and Esc to cancel.'
      ) }}</p>
    </div>

    <FluentControlExample
      v-for="example in examples" :key="example.id"
      :header-text="example.title" :source-code="sourceFor(example)"
    >
      <template #example>
        <div class="demo-column">
          <FluentDatePicker v-model="dates[example.id]" v-bind="example.props" />
          <p v-if="example.hint" class="model-hint" aria-live="polite">
            {{ example.hint }} {{ dates[example.id] || text('未选择', 'None') }}
          </p>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { FluentDatePicker, FluentControlExample } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const initial = { basic: '', month: '2024-01-31', range: '', disabled: '2024-01-15', error: '' }
const dates = reactive({ ...initial })
const examples = computed(() => {
  const hint = text('选中的日期：', 'Selected date:')
  return [
    {
      id: 'basic', title: text('基本用法', 'Basic usage'), hint,
      props: { label: text('选择日期', 'Select a date') }
    },
    {
      id: 'month', title: text('只选择年月', 'Month and year only'),
      hint: text('绑定值仍为完整日期：', 'Full date stored in the model:'),
      props: { label: text('账单月份', 'Billing month'), 'day-visible': false }
    },
    {
      id: 'range', title: text('带范围限制', 'Date limits'), hint,
      props: { label: text('选择日期（2024年）', 'Choose a date in 2024'), min: '2024-01-01', max: '2024-12-31' }
    },
    {
      id: 'disabled', title: text('禁用状态', 'Disabled'),
      props: { label: text('禁用的日期选择器', 'Disabled date picker'), disabled: true }
    },
    {
      id: 'error', title: text('错误状态', 'Validation error'),
      props: { label: text('带错误的日期选择器', 'Date with an error'), error: text('请选择一个有效的日期', 'Select a valid date.') }
    }
  ]
})

function sourceFor({ id, props }) {
  const attrs = Object.entries(props).map(([key, value]) => {
    if (value === true) return key
    return `${value === false ? ':' : ''}${key}="${value}"`
  })
  return `<script setup>
import { ref } from 'vue'
import { FluentDatePicker } from 'vue-fluent-widgets'
const date = ref('${initial[id]}')
<\/script>

<template>
  <FluentDatePicker
    v-model="date"
    ${attrs.join('\n    ')}
  />
</template>`
}
</script>

<style scoped>
.date-picker-demo {
  max-width: 800px;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.page-header p {
  color: var(--text-secondary);
  font-size: 14px;
}

.demo-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  width: 296px;
  max-width: 100%;
}

.model-hint {
  margin: 0;
  font-size: 14px;
  color: var(--text-secondary);
}
</style>
