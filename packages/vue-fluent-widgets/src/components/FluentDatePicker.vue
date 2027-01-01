<template>
  <DatePickerFlyout
    class="fluent-date-picker" centered :title="labels.select" :label="label"
    :disabled="disabled || bounds.empty || !fields.length"
    :error="error" :description="description" @open="reset"
  >
    <template #trigger>
      <span v-if="!selected && placeholder" class="segment placeholder">{{ placeholder }}</span>
      <template v-else>
        <span
          v-for="field in fields" :key="field" :data-field="field" class="segment"
          :class="{ placeholder: !selected }"
        >{{ selected ? formats[field](parts(selected)[field]) : labels[field] }}</span>
      </template>
    </template>
    <template #default="{ close }">
      <div ref="wheels" class="date-wheels" @keydown.left.prevent="focusNext($event, -1)"
        @keydown.right.prevent="focusNext($event, 1)" @keydown.enter.prevent="accept(close)">
        <DateWheel
          v-for="field in fields" :key="field" :data-field="field"
          :data-initial-focus="field === initialField ? '' : undefined"
          :label="labels[field]" :value="parts(draft)[field]" :format="formats[field]"
          :min="limits[field][0]" :max="limits[field][1]" @change="update(field, $event)"
        />
      </div>
      <div class="date-actions">
        <button type="button" :aria-label="labels.accept" :title="labels.accept" @click="accept(close)">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10l5 5 9-10" /></svg>
        </button>
        <button type="button" :aria-label="labels.cancel" :title="labels.cancel" @click="close()">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" /></svg>
        </button>
      </div>
    </template>
  </DatePickerFlyout>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import DatePickerFlyout from './DatePickerFlyout.vue'
import DateWheel from './DateWheel.vue'
import { dateAt, today, iso, availableDate, dateRange, clamp, changeMonth, fieldLimits } from '../utils/date'
import { useDateLocale } from '../utils/useDateLocale'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  min: { type: String, default: '' },
  max: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  description: { type: String, default: '' },
  locale: { type: String, default: '' },
  yearVisible: { type: Boolean, default: true },
  monthVisible: { type: Boolean, default: true },
  dayVisible: { type: Boolean, default: true }
})
const emit = defineEmits(['update:modelValue', 'change'])
const { locale, labels, format } = useDateLocale(props)
const bounds = computed(() => dateRange(props.min, props.max, props.modelValue))
const selected = computed(() => availableDate(props.modelValue, bounds.value))
const draft = ref(today())
const wheels = ref(null)
const initialField = ref('')
const limits = computed(() => fieldLimits(draft.value, bounds.value))
const parts = date => ({ year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() })
const fields = computed(() => format({ year: 'numeric', month: 'long', day: 'numeric' })
  .formatToParts(today()).map(part => part.type).filter(field => props[field + 'Visible']))
const formats = computed(() => {
  const numbers = new Intl.NumberFormat(locale.value, { useGrouping: false })
  const months = format({ month: 'long' })
  const zh = locale.value.startsWith('zh')
  return {
    year: n => numbers.format(n) + (zh ? '年' : ''),
    month: n => months.format(dateAt(2000, n)),
    day: n => numbers.format(n) + (zh ? '日' : '')
  }
})

function reset(field) {
  initialField.value = fields.value.includes(field) ? field : fields.value[0]
  draft.value = clamp(selected.value || today(), bounds.value)
}
watch([() => props.modelValue, bounds], ([value, range], [previous]) => {
  if (value !== previous) reset()
  else draft.value = clamp(draft.value, range)
})
watch(fields, (visible, previous) => {
  if (!wheels.value || !visible.length || !wheels.value.contains(document.activeElement)) return
  const field = document.activeElement.dataset.field
  if (visible.includes(field)) return
  // Keep the draft and move to the nearest column if the focused wheel disappears.
  const index = Math.min(previous.indexOf(field), visible.length - 1)
  nextTick(() => wheels.value?.children[index]?.focus({ preventScroll: true }))
})

function update(field, value) {
  const { year, month, day } = { ...parts(draft.value), [field]: value }
  const next = field === 'day' ? dateAt(year, month, day) : changeMonth(draft.value, year, month)
  draft.value = clamp(next, bounds.value)
}

function focusNext(event, step) {
  const columns = [...event.currentTarget.children]
  columns[columns.indexOf(event.target) + step]?.focus()
}

function accept(close) {
  if (props.disabled || bounds.value.empty) return
  const value = iso(draft.value)
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
    emit('change', value)
  }
  close()
}
</script>

<style scoped>
.fluent-date-picker { width: 296px; max-width: 100%; }
.segment { flex: 1; padding: 7px 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.segment + .segment { border-left: 1px solid var(--border-default); }
.placeholder { color: var(--text-muted); }
.date-wheels {
  display: flex;
  align-items: center;
  padding: 4px;
  /* Keep the middle row and actions visible even in landscape. */
  box-sizing: content-box;
  max-height: max(36px, 100vh - 69px);
  overflow: clip;
}
.date-actions { display: flex; padding: 4px; gap: 4px; border-top: 1px solid var(--border-default); }
.date-actions button {
  flex: 1;
  height: 36px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.date-actions button:hover { background: var(--bg-hover); }
@media (prefers-reduced-motion: no-preference) {
  .date-actions button {
    transition: background-color var(--duration-fast) var(--ease-standard),
                transform var(--duration-fast) var(--ease-standard);
  }
  .date-actions button:active { transform: scale(.96); }
}
.date-actions svg { display: block; margin: auto; width: 20px; fill: none; stroke: currentColor; stroke-width: 1.4; }
</style>
