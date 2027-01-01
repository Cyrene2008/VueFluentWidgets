<template>
  <div class="fluent-table-view">
    <input v-if="filterable" v-model="query" type="search" :placeholder="zh ? '筛选行' : 'Filter rows'" :aria-label="zh ? '筛选行' : 'Filter rows'" />
    <div class="scroll-area" role="table" :aria-label="label" :aria-rowcount="rows.length + 1" :aria-colcount="columns.length">
      <div :style="{ minWidth: minWidth + 'px' }">
        <div role="row" class="header" aria-rowindex="1" :style="{ gridTemplateColumns: tracks, paddingInlineEnd: gutter + 'px' }">
          <div v-for="col in columns" :key="col.key" role="columnheader"
            :aria-sort="sortKey === col.key ? (ascending ? 'ascending' : 'descending') : undefined">
            <button v-if="col.sortable" type="button" @click="sort(col.key)">
              {{ col.label }} <span aria-hidden="true">{{ sortKey === col.key ? (ascending ? '↑' : '↓') : '↕' }}</span>
            </button>
            <template v-else>{{ col.label }}</template>
            <span v-if="col.resizable" class="resize-handle" role="separator" tabindex="0"
              aria-orientation="vertical" :aria-label="zh ? '调整列宽：' + col.label : 'Resize ' + col.label"
              :aria-valuemin="minColumn" :aria-valuemax="maxColumn" :aria-valuenow="columnWidth(col)"
              :aria-valuetext="columnWidth(col) + ' px'"
              @pointerdown="startResize($event, col)" @pointermove="moveResize"
              @pointerup="finishResize" @pointercancel="cancelResize" @lostpointercapture="cancelResize"
              @keydown="resizeKey($event, col)" />
          </div>
        </div>
        <FluentVirtualList ref="list" :items="rows" :height="height" :item-height="rowHeight" row-group item-key="key"
          @range-change="checkEditorRange">
          <template #default="{ item, index }">
            <div role="row" :aria-rowindex="index + 2" class="row" :style="{ gridTemplateColumns: tracks }"
              :class="{ selected: modelValue === item.key }" @click="select(item)">
              <div v-for="col in columns" :key="col.key" role="cell" :tabindex="0" @keydown.space.self.prevent="select(item)"
                @keydown.enter.self.prevent="edit(item, col, index)" @dblclick="edit(item, col, index)">
                <input v-if="editing?.item.key === item.key && editing.key === col.key" :ref="focusEditor"
                  :aria-label="col.label" v-model="editing.draft" :type="typeof item.row[col.key] === 'number' ? 'number' : 'text'"
                  @compositionstart="setComposing(true)" @compositionend="setComposing(false)"
                  @keydown.enter.esc.stop="onEditorKey" @blur="commit" />
                <slot v-else :name="'cell-' + col.key" :row="item.row" :value="item.row[col.key]" :index="item.index">{{ item.row[col.key] }}</slot>
              </div>
            </div>
          </template>
          <template #empty><slot name="empty"><p>{{ zh ? '暂无数据' : 'No rows' }}</p></slot></template>
        </FluentVirtualList>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, shallowRef, unref, watch, onMounted, onBeforeUnmount } from 'vue'
import FluentVirtualList from './FluentVirtualList.vue'

const props = defineProps({
  items: { type: Array, required: true },
  columns: { type: Array, required: true },
  itemKey: { type: String, default: 'id' },
  modelValue: { type: [String, Number], default: null },
  height: { type: [Number, String], default: 320 },
  rowHeight: { type: Number, default: 40 },
  filterable: { type: Boolean, default: false },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'update:items', 'cell-edit', 'sort', 'column-resize'])
const locale = inject('locale', 'zh-CN')
const zh = computed(() => unref(locale).startsWith('zh'))
const query = ref('')
const list = ref()
const sortKey = ref(null)
const ascending = ref(true)
const editing = shallowRef(null)
const gutter = ref(0)
// Keep the header and recycled rows on the same tracks without changing the caller's columns.
const minColumn = 64
const maxColumn = 4096
const widths = ref(new Map())
const resizing = ref(null)
const clampWidth = n => Math.max(minColumn, Math.min(maxColumn, Math.round(n)))
function columnWidth(col) {
  if (!col.resizable) return col.width
  if (resizing.value?.key === col.key) return resizing.value.width
  return widths.value.get(col.key) ?? clampWidth(Number.isFinite(col.width) ? col.width : 160)
}
const sizes = computed(() => props.columns.map(columnWidth))
const minWidth = computed(() => sizes.value.reduce((n, width) => n + (width || 104), gutter.value))
const tracks = computed(() => sizes.value.map(width => width ? width + 'px' : 'minmax(104px, 1fr)').join(' '))
watch(() => new Map(props.columns.filter(c => c.resizable).map(c => [c.key, c.width])), (next, prev) => {
  for (const [key, width] of prev) {
    if (next.has(key) && next.get(key) === width) continue
    widths.value.delete(key)
    if (resizing.value?.key === key) resizing.value = null
  }
})
const direction = el => getComputedStyle(el).direction === 'rtl' ? -1 : 1
function startResize(event, col) {
  if (resizing.value || event.button !== 0) return
  event.preventDefault()
  const el = event.currentTarget
  el.setPointerCapture(event.pointerId)
  el.focus({ preventScroll: true })
  const width = columnWidth(col)
  resizing.value = { key: col.key, id: event.pointerId, x: event.clientX, direction: direction(el), initial: width, width }
}
function moveResize(event) {
  const drag = resizing.value
  if (drag?.id === event.pointerId) drag.width = clampWidth(drag.initial + (event.clientX - drag.x) * drag.direction)
}
function cancelResize(event) {
  if (resizing.value?.id === event.pointerId) resizing.value = null
}
function commitWidth(key, initial, width) {
  if (width === initial) return
  widths.value.set(key, width)
  emit('column-resize', { key, width })
}
function finishResize(event) {
  const drag = resizing.value
  if (drag?.id !== event.pointerId) return
  moveResize(event)
  resizing.value = null
  commitWidth(drag.key, drag.initial, drag.width)
}
function resizeKey(event, col) {
  if (event.key === 'Escape' && resizing.value) {
    event.stopPropagation()
    resizing.value = null
    return
  }
  if (resizing.value || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  event.stopPropagation()
  const width = columnWidth(col)
  const delta = (event.key === 'ArrowRight' ? 8 : -8) * direction(event.currentTarget)
  const next = event.key === 'Home' ? minColumn : event.key === 'End' ? maxColumn : clampWidth(width + delta)
  commitWidth(col.key, width, next)
}

const rows = computed(() => {
  const term = props.filterable && query.value.trim().toLowerCase()
  const result = []
  props.items.forEach((row, index) => {
    if (!term || props.columns.some(c => String(row[c.key] ?? '').toLowerCase().includes(term))) {
      result.push({ row, index, key: row[props.itemKey] ?? index })
    }
  })
  const key = sortKey.value
  if (key !== null) {
    const collator = new Intl.Collator(undefined, { numeric: true })
    result.sort((a, b) => {
      const x = a.row[key], y = b.row[key]
      return (ascending.value ? 1 : -1) * (typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(x ?? '', y ?? ''))
    })
  }
  return result
})
let observer
onMounted(() => {
  const el = list.value.$el
  observer = new ResizeObserver(() => { gutter.value = el.offsetWidth - el.clientWidth })
  observer.observe(el)
})
onBeforeUnmount(() => observer?.disconnect())
watch([query, sortKey, ascending], () => list.value?.scrollToIndex(0))
watch(rows, current => {
  const editor = editing.value
  if (!editor) return
  // Follow the same record through insertions, but never apply a draft to a
  // replacement record, even if the parent reused its key.
  const position = current.findIndex(item => item.key === editor.item.key && item.row === editor.item.row)
  if (position < 0) {
    editing.value = null
    return
  }
  editor.item = current[position]
  editor.position = position
})
// An insertion can move an editor beyond an unchanged virtual range, or grow
// the range to include it. Wait for the list to recalculate before deciding.
watch(rows, () => checkEditorRange(visibleRange), { flush: 'post' })
function sort(key) {
  ascending.value = key !== sortKey.value || !ascending.value
  sortKey.value = key
  emit('sort', { key, direction: ascending.value ? 'asc' : 'desc' })
}
function select(item) { emit('update:modelValue', item.key) }
function edit(item, col, position) {
  if (col.editable && !editing.value) editing.value = { item, position, key: col.key, draft: item.row[col.key] }
}
function focusEditor(el) {
  if (el && el !== document.activeElement) { el.focus(); el.select() }
}
function setComposing(composing) {
  if (editing.value) editing.value.composing = composing
}
function onEditorKey(event) {
  if (editing.value?.composing || event.isComposing || event.keyCode === 229) return
  if (event.key === 'Enter') event.target.blur()
  else editing.value = null
}
let visibleRange
function checkEditorRange(range) {
  visibleRange = range
  // Removing a focused input when recycling a row does not reliably fire blur.
  const pos = editing.value?.position
  if (range && (pos < range.start || pos >= range.end)) commit()
}
function commit() {
  if (!editing.value) return
  const { item, key, draft: value } = editing.value
  editing.value = null
  if (typeof item.row[key] === 'number' && !Number.isFinite(value)) return
  if (value === item.row[key] || props.items[item.index] !== item.row) return
  const items = props.items.slice()
  items[item.index] = { ...item.row, [key]: value }
  emit('update:items', items)
  emit('cell-edit', { index: item.index, key, value, row: items[item.index] })
}
</script>

<style scoped>
.fluent-table-view { min-width: 0; width: 100%; color: var(--text-primary); font-size: 14px; }
.scroll-area { overflow-x: auto; border: 1px solid var(--border-strong); border-radius: var(--radius-md); }
.header, .row { display: grid; align-items: center; height: 100%; border-bottom: 1px solid var(--border-default); box-sizing: border-box; }
.header { height: 42px; font-weight: 600; background: var(--bg-base); }
.row:hover { background: var(--bg-hover); }
.row.selected { background: color-mix(in srgb, var(--accent) 14%, transparent); box-shadow: inset 3px 0 var(--accent); }
[role=columnheader], [role=cell] { padding-inline: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
[role=columnheader] { position: relative; height: 100%; align-content: center; }
.resize-handle { position: absolute; inset-block: 0; inset-inline-end: 0; width: 12px; cursor: col-resize; touch-action: none; user-select: none; }
.resize-handle::after { content: ''; position: absolute; inset-block: 10px; inset-inline-end: 2px; width: 1px; background: var(--border-strong); }
.resize-handle:is(:hover, :focus-visible, :active)::after { background: var(--accent); width: 2px; }
[role=cell] { display: block; align-content: center; height: 100%; }
button, input { font: inherit; color: inherit; border: none; background: transparent; }
button { cursor: pointer; padding: 0; }
input { box-sizing: border-box; height: 30px; padding: 0 8px; width: 100%; background: var(--bg-card-solid); border: 1px solid var(--border-strong); border-radius: 4px; }
input[type=search] { max-width: 280px; margin-bottom: 10px; }
p { text-align: center; color: var(--text-muted); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
</style>
