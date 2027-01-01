<template>
  <DatePickerFlyout
    class="fluent-calendar-date-picker" :label="label" :title="labels.select"
    :disabled="disabled || bounds.empty" :error="error" :description="description"
  >
    <template #trigger>
      <span class="input-text" :class="{ 'has-value': selected }">
        {{ selected ? display : placeholder ?? labels.select }}
      </span>
      <FluentIcon icon="calendar-16-regular" :width="16" class="input-icon" />
    </template>
    <template #default="{ close }">
      <FluentCalendarView
        :model-value="modelValue" :min="min" :max="max" :disabled="disabled"
        :locale="locale" :first-day-of-week="firstDayOfWeek" :is-today-highlighted="isTodayHighlighted"
        @change="select($event, close)"
      />
    </template>
  </DatePickerFlyout>
</template>

<script setup>
import { computed } from 'vue'
import FluentCalendarView from './FluentCalendarView.vue'
import DatePickerFlyout from './DatePickerFlyout.vue'
import FluentIcon from './FluentIcon.vue'
import { dateRange, availableDate } from '../utils/date'
import { useDateLocale } from '../utils/useDateLocale'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String },
  disabled: { type: Boolean, default: false },
  min: { type: String, default: '' },
  max: { type: String, default: '' },
  error: { type: String, default: '' },
  description: { type: String, default: '' },
  locale: { type: String, default: '' },
  firstDayOfWeek: { type: Number, default: 0 },
  isTodayHighlighted: { type: Boolean, default: true }
})

const emit = defineEmits(['update:modelValue', 'change'])
const { labels, format } = useDateLocale(props)
const bounds = computed(() => dateRange(props.min, props.max, props.modelValue))
const selected = computed(() => availableDate(props.modelValue, bounds.value))
const display = computed(() => format({ year: 'numeric', month: 'numeric', day: 'numeric' }).format(selected.value))

function select(value, close) {
  if (props.disabled || (value !== '' && !availableDate(value, bounds.value))) return
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
    emit('change', value)
  }
  close()
}
</script>

<style scoped>
.fluent-calendar-date-picker { width: 296px; max-width: 100%; }
.input-text { flex: 1; padding: 0 12px; font-size: 14px; color: var(--text-muted); text-align: start; }
.input-text.has-value { color: var(--text-primary); }
.input-icon { margin-right: 10px; }
.fluent-calendar-view { background: transparent; border: 0; }
</style>
