<template>
  <nav ref="panel" class="fluent-pager" :aria-label="label || (zh ? '分页' : 'Pagination')">
    <button v-if="showFirstLast" type="button" :disabled="disabled || !current" :aria-label="zh ? '首页' : 'First page'" @click="go(0)">«</button>
    <button type="button" :disabled="disabled || !current" :aria-label="zh ? '上一页' : 'Previous page'" @click="go(current - 1)">‹</button>
    <div v-if="mode === 'buttons'" class="pages" @keydown="onKey">
      <template v-for="p in pages" :key="p">
        <span v-if="p < 0" aria-hidden="true">…</span>
        <button v-else type="button" :data-page="p" :disabled="disabled"
          :aria-current="current === p ? 'page' : undefined" :tabindex="current === p ? 0 : -1"
          :aria-label="zh ? '第 ' + (p + 1) + ' 页' : 'Page ' + (p + 1)" @click="go(p)">{{ p + 1 }}</button>
      </template>
    </div>
    <template v-else>
      <select v-if="mode === 'combo-box'" :value="current" :disabled="disabled || !count"
        :aria-label="zh ? '页码' : 'Page'" @change="go(Number($event.target.value))">
        <option v-for="p in count" :key="p" :value="p - 1">{{ p }}</option>
      </select>
      <input v-else type="number" :min="count ? 1 : 0" :max="count" :value="count ? current + 1 : 0"
        :disabled="disabled || !count" :aria-label="zh ? '页码' : 'Page'" @change="commit" @keydown.enter.prevent="commit" />
      <span>/ {{ count }}</span>
    </template>
    <button type="button" :disabled="disabled || current >= count - 1" :aria-label="zh ? '下一页' : 'Next page'" @click="go(current + 1)">›</button>
    <button v-if="showFirstLast" type="button" :disabled="disabled || current >= count - 1" :aria-label="zh ? '末页' : 'Last page'" @click="go(count - 1)">»</button>
  </nav>
</template>

<script setup>
import { computed, inject, nextTick, ref, unref, watch } from 'vue'
import { usePanelSize } from '../utils/usePanelSize.js'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  totalPages: { type: Number, required: true },
  displayMode: { type: String, default: 'auto', validator: v => ['auto', 'buttons', 'combo-box', 'number-box'].includes(v) },
  showFirstLast: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change'])
const locale = inject('locale', 'zh-CN')
const zh = computed(() => unref(locale).startsWith('zh'))
const { panel, size } = usePanelSize()
const count = computed(() => Number.isFinite(props.totalPages) ? Math.max(0, Math.floor(props.totalPages)) : 0)
const clamp = n => Math.max(0, Math.min(count.value - 1, Number.isFinite(n) ? Math.floor(n) : 0))
// Preserve a requested page while the total is still being loaded.
const requested = ref(props.modelValue)
const current = computed(() => clamp(requested.value))
watch(() => props.modelValue, value => { requested.value = value })
watch([count, requested], () => {
  const next = current.value
  if (count.value && next !== requested.value) {
    requested.value = next
    emit('update:modelValue', next)
  }
}, { immediate: true })
const mode = computed(() => {
  if (props.displayMode !== 'auto') return props.displayMode
  if (count.value <= 7 && size.value.width >= 36 * (count.value + (props.showFirstLast ? 4 : 2))) return 'buttons'
  return count.value <= 10 ? 'combo-box' : 'number-box'
})
const pages = computed(() => {
  const n = count.value
  if (n <= 7) return Array.from({ length: n }, (_, i) => i)
  const p = current.value
  if (p < 4) return [0, 1, 2, 3, 4, -1, n - 1]
  if (p >= n - 4) return [0, -1, n - 5, n - 4, n - 3, n - 2, n - 1]
  return [0, -1, p - 1, p, p + 1, -2, n - 1]
})
function go(index) {
  const next = clamp(index)
  if (props.disabled || !count.value || current.value === next) return
  requested.value = next
  emit('update:modelValue', next)
  emit('change', next)
}
function commit({ target }) {
  if (Number.isFinite(target.valueAsNumber)) go(target.valueAsNumber - 1)
  target.value = String(current.value + 1)
}
function onKey(event) {
  const keys = { ArrowLeft: current.value - 1, ArrowRight: current.value + 1, Home: 0, End: count.value - 1 }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  go(keys[event.key])
  nextTick(() => panel.value?.querySelector('[aria-current]')?.focus())
}
</script>

<style scoped>
.fluent-pager, .pages { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
.fluent-pager { width: 100%; font: 14px var(--font-ui); color: var(--text-primary); }
button, input, select { min-width: 32px; height: 32px; background: var(--bg-card); color: inherit; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); font: inherit; }
button { cursor: pointer; font-size: 18px; }
.pages button { font-size: 14px; border-color: transparent; background: transparent; }
input { width: 74px; padding-inline: 6px; }
select, option { background: var(--bg-card-solid); }
span { padding-inline: 4px; }
button:enabled:hover { background: var(--bg-hover); }
.pages [aria-current], .pages [aria-current]:enabled:hover { background: var(--accent); color: var(--text-on-accent); }
:disabled { cursor: default; opacity: .5; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
</style>
