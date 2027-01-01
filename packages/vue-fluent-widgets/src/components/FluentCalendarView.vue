<template>
  <div class="fluent-calendar-view" :class="{ 'is-disabled': disabled }">
    <div class="calendar-header">
      <button type="button" class="header-title" :disabled="locked || view === 'years'" @click="zoomOut">
        <span aria-live="polite"><span :key="pageKey" :class="{ 'title-change': motion }">{{ title }}</span></span>
      </button>
      <button v-for="step in [-1, 1]" :key="step" type="button" class="nav-button"
        :disabled="locked || !canPage(step)" :aria-label="step < 0 ? labels.prev : labels.next" @click="page(step)">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path :d="step < 0 ? 'M2 11l6-6 6 6' : 'M2 5l6 6 6-6'" /></svg>
      </button>
    </div>
    <div v-if="view === 'days'" class="calendar-weekdays">
      <span v-for="(day, i) in weekdays" :key="i">{{ day }}</span>
    </div>
    <div ref="grid" :key="pageKey" :class="view === 'days' ? 'calendar-days' : 'calendar-options'"
      :style="{ '--calendar-from': motion }" @keydown="onKey">
      <button
        v-for="cell in cells" :key="cell.key" type="button"
        :class="[view === 'days' ? 'day-button' : 'period-button', {
          'is-other-month': cell.other, 'is-selected': cell.selected, 'is-today': isTodayHighlighted && cell.today,
          'is-disabled': cell.disabled, 'in-range': cell.inRange
        }]"
        :tabindex="cell.active ? 0 : -1" :data-initial-focus="cell.active ? '' : undefined"
        :aria-label="cell.label" :aria-current="cell.today ? 'date' : undefined"
        :aria-pressed="browsing ? undefined : cell.selected" :aria-disabled="browsing || undefined"
        :disabled="locked || cell.disabled" @click="choose(cell)"
      >{{ cell.text }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { dateAt, today, iso, parseDate, dateRange, clamp, changeMonth, selectDates, availableDates } from '../utils/date'
import { useDateLocale } from '../utils/useDateLocale'

const props = defineProps({
  modelValue: { type: [String, Array], default: '' },
  selectionMode: { type: String, default: 'single', validator: v => ['none', 'single', 'multiple', 'range'].includes(v) },
  disabled: { type: Boolean, default: false },
  min: { type: String, default: '' },
  max: { type: String, default: '' },
  locale: { type: String, default: '' },
  firstDayOfWeek: { type: Number, default: 0 },
  isTodayHighlighted: { type: Boolean, default: true }
})
const emit = defineEmits(['update:modelValue', 'change'])
const { locale, labels, format } = useDateLocale(props)
const bounds = computed(() => dateRange(props.min, props.max, props.modelValue))
const locked = computed(() => props.disabled || bounds.value.empty)
const view = ref('days')
const browsing = computed(() => view.value === 'days' && props.selectionMode === 'none')
const grid = ref(null)
const cursor = ref(today())
const year = computed(() => cursor.value.getUTCFullYear())
const month = computed(() => cursor.value.getUTCMonth() + 1)
const decade = computed(() => Math.floor(year.value / 10) * 10)
// Replace only the visible page. An outgoing grid would duplicate focus targets
// and keep the previous selection accessible during rapid keyboard navigation.
const pageIndex = computed(() => {
  if (view.value === 'years') return decade.value
  if (view.value === 'months') return year.value
  return year.value * 12 + month.value
})
const pageKey = computed(() => view.value + pageIndex.value)
const motion = ref('')
watch([view, pageIndex], ([level, index], [previous, oldIndex]) => {
  if (level === previous) {
    motion.value = index > oldIndex ? 'translateY(32px)' : 'translateY(-32px)'
  } else {
    const zoomOut = level === 'years' || previous === 'days'
    motion.value = zoomOut ? 'scale(1.08)' : 'scale(.92)'
  }
})
const firstDay = computed(() => Number.isInteger(props.firstDayOfWeek) && props.firstDayOfWeek >= 0 && props.firstDayOfWeek <= 6 ? props.firstDayOfWeek : 0)
const values = computed(() => availableDates(props.modelValue, bounds.value, props.selectionMode))
let deselecting = false
watch(values, dates => {
  // A local toggle should leave focus on the clicked day, even after removing it.
  const keep = dates.includes(iso(cursor.value)) || deselecting
  const current = keep ? cursor.value : parseDate(dates.at(-1)) || cursor.value
  cursor.value = clamp(current, bounds.value)
  if (grid.value?.contains(document.activeElement)) focusCell()
}, { immediate: true })

const title = computed(() => {
  if (view.value === 'years') {
    const numbers = new Intl.NumberFormat(locale.value, { useGrouping: false })
    return `${numbers.format(Math.max(1, decade.value))} – ${numbers.format(decade.value + 9)}`
  }
  return format({ year: 'numeric', month: view.value === 'days' ? 'long' : undefined }).format(cursor.value)
})
const weekdays = computed(() => {
  const weekday = format({ weekday: locale.value.startsWith('zh') ? 'narrow' : 'short' })
  return Array.from({ length: 7 }, (_, i) => weekday.format(dateAt(2023, 1, 1 + firstDay.value + i)))
})

const cells = computed(() => {
  const { start, end } = bounds.value
  const y = year.value
  const m = month.value
  if (view.value !== 'days') {
    const years = view.value === 'years'
    const short = format(years ? { year: 'numeric' } : { month: 'short' })
    return Array.from({ length: 12 }, (_, index) => {
      const cy = years ? decade.value - 1 + index : y
      const cm = years ? 1 : index + 1
      const first = dateAt(cy, cm)
      const last = dateAt(cy, years ? 13 : cm + 1, 0)
      const active = years ? y === cy : m === cm
      return {
        key: iso(first), text: cy >= 1 && cy <= 9999 ? short.format(first) : '', active, selected: active,
        date: changeMonth(cursor.value, cy, years ? m : cm),
        other: years && (index === 0 || index === 11), disabled: first > end || last < start
      }
    })
  }
  const offset = (dateAt(y, m).getUTCDay() - firstDay.value + 7) % 7
  const full = format({ dateStyle: 'full' })
  const numbers = new Intl.NumberFormat(locale.value)
  const now = iso(today())
  const selected = new Set(values.value)
  const range = props.selectionMode === 'range' && values.value.length === 2 ? [...values.value].sort() : []
  return Array.from({ length: 42 }, (_, i) => {
    const date = dateAt(y, m, 1 - offset + i)
    const key = iso(date)
    return {
      date, key, label: full.format(date), text: numbers.format(date.getUTCDate()),
      active: +date === +cursor.value, other: date.getUTCMonth() !== m - 1, today: key === now,
      selected: !browsing.value && selected.has(key), disabled: date < start || date > end,
      inRange: key > range[0] && key < range[1]
    }
  })
})

function canPage(step) {
  const edge = step < 0 ? bounds.value.start : bounds.value.end
  if (view.value === 'years') return Math.floor(edge.getUTCFullYear() / 10) !== decade.value / 10
  if (view.value === 'months') return edge.getUTCFullYear() !== year.value
  return edge.getUTCFullYear() !== year.value || edge.getUTCMonth() + 1 !== month.value
}

function page(step) {
  if (locked.value || !canPage(step)) return
  const months = { days: 1, months: 12, years: 120 }[view.value]
  cursor.value = clamp(changeMonth(cursor.value, year.value, month.value + months * step), bounds.value)
  // A disabled navigation button cannot keep keyboard focus.
  if (!canPage(step)) focusCell()
}

function focusCell() {
  nextTick(() => grid.value?.querySelector('[tabindex="0"]')?.focus())
}

function zoomOut() {
  if (locked.value || view.value === 'years') return
  view.value = view.value === 'days' ? 'months' : 'years'
  focusCell()
}

function choose(cell) {
  if (locked.value || cell.disabled) return
  cursor.value = clamp(cell.date, bounds.value)
  if (view.value !== 'days') {
    view.value = view.value === 'years' ? 'months' : 'days'
  } else if (!browsing.value) {
    const value = selectDates(props.selectionMode, values.value, cell.key)
    if (props.selectionMode === 'multiple' && cell.selected) deselecting = true
    emit('update:modelValue', value)
    emit('change', value)
    if (deselecting) nextTick(() => { deselecting = false })
  }
  focusCell()
}

function onKey(event) {
  if (locked.value) return
  const days = view.value === 'days'
  const cols = days ? 7 : 4
  const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }
  if (event.ctrlKey && event.key === 'ArrowUp') zoomOut()
  else if (event.ctrlKey && event.key === 'ArrowDown') {
    if (!days) choose(cells.value.find(c => c.active))
  } else if (event.key === 'PageUp' || event.key === 'PageDown') page(event.key === 'PageUp' ? -1 : 1)
  else if (event.key === 'Home' || event.key === 'End') {
    const enabled = cells.value.filter(c => !c.other && !c.disabled)
    cursor.value = clamp(enabled.at(event.key === 'Home' ? 0 : -1).date, bounds.value)
  } else if (Object.hasOwn(steps, event.key)) {
    const step = steps[event.key]
    const next = days
      ? dateAt(year.value, month.value, cursor.value.getUTCDate() + step)
      : changeMonth(cursor.value, year.value, month.value + step * (view.value === 'years' ? 12 : 1))
    cursor.value = clamp(next, bounds.value)
  } else return
  event.preventDefault()
  focusCell()
}
</script>

<style scoped>
.fluent-calendar-view {
  box-sizing: border-box;
  overflow: clip;
  width: 320px;
  max-width: 100%;
  padding: 10px;
  font: 14px var(--font-ui);
  font-variant-numeric: tabular-nums;
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
}
.is-disabled { opacity: .5; }
.calendar-header { display: flex; gap: 4px; align-items: center; margin-bottom: 8px; }
button {
  border: none;
  padding: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
button:enabled:hover { background: var(--bg-hover); }
button[aria-disabled="true"] { cursor: default; }
button[aria-disabled="true"]:hover { background: transparent; }
button:focus-visible { outline: 2px solid var(--text-primary); outline-offset: -2px; }
button:disabled { opacity: .38; cursor: default; }
.header-title { margin-right: auto; padding: 0 10px; font-weight: 600; height: 32px; }
.header-title:disabled { opacity: 1; }
.nav-button { width: 32px; height: 32px; display: grid; place-items: center; }
.nav-button svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.25; }
.calendar-weekdays, .calendar-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.calendar-weekdays { text-align: center; font-size: 12px; line-height: 30px; color: var(--text-secondary); }
.calendar-days { row-gap: 2px; }
.calendar-options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); height: 268px; gap: 4px; }
.day-button { height: 38px; border-radius: 50%; max-width: 38px; width: 100%; justify-self: center; }
.is-other-month { color: var(--text-muted); }
.in-range { border-radius: 4px; background: color-mix(in srgb, var(--accent) 16%, transparent); }
.is-today { box-shadow: inset 0 0 0 1.5px var(--accent); font-weight: 600; }
button.is-selected, button.is-selected:enabled:hover { background: var(--accent); color: var(--text-on-accent); font-weight: 600; }
button.is-selected:enabled:hover { background: var(--accent-hover); }
.is-today.is-selected:not(:focus-visible) { outline: 1px solid var(--accent); outline-offset: 1px; }
@media (prefers-reduced-motion: no-preference) {
  button {
    transition: background-color var(--duration-fast) var(--ease-standard),
                color var(--duration-fast) var(--ease-standard),
                transform var(--duration-fast) var(--ease-standard);
  }
  button:enabled:active { transform: scale(.95); }
  .title-change { animation: title-change var(--duration-fast) ease-out; }
  .calendar-days, .calendar-options {
    animation: calendar-page var(--duration-normal) var(--ease-standard);
  }
}
@keyframes title-change { from { opacity: .25; } }
@keyframes calendar-page {
  from { transform: var(--calendar-from, none); opacity: 0; }
}
</style>
