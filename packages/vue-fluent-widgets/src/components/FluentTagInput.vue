<template>
  <div class="fluent-tag-input" :class="{ 'is-disabled': disabled }">
    <label v-if="label" :for="id">{{ label }}</label>
    <div class="field" @click.self="input.focus()">
      <span v-for="(tag, i) in tags" :key="tag" class="chip">
        <span>{{ tag }}</span>
        <button type="button" :disabled="disabled" :aria-label="(zh ? '移除 ' : 'Remove ') + tag" @click="remove(i)">
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2 2l8 8m0-8-8 8" fill="none" stroke="currentColor" stroke-linecap="round" />
          </svg>
        </button>
      </span>
      <input :id="id" ref="input" v-model="draft" type="text" autocomplete="off" enterkeyhint="done"
        :aria-label="label || (zh ? '标签' : 'Tags')" :aria-describedby="id + '-status'"
        :disabled="disabled" :readonly="full" :placeholder="hint"
        @input="duplicate = ''" @keydown="onKey" @paste="onPaste" />
    </div>
    <span :id="id + '-status'" class="status" role="status">
      <span v-if="duplicate">{{ zh ? '标签已存在：' : 'Already added: ' }}{{ duplicate }}</span>
      <span v-else-if="full">{{ zh ? '已达标签上限' : 'Tag limit reached' }}</span>
      <span v-if="limit" class="count">{{ tags.length }} / {{ limit }}</span>
    </span>
  </div>
</template>

<script setup>
import { computed, inject, ref, unref, useId, useModel } from 'vue'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  maxTags: { type: Number, default: 0 },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  locale: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change', 'add', 'remove'])
const tags = useModel(props, 'modelValue')
const id = useId()
const input = ref(null)
const draft = ref('')
const duplicate = ref('')
const inherited = inject('locale', 'zh-CN')
const zh = computed(() => (props.locale || unref(inherited)).startsWith('zh'))
const limit = computed(() => Math.max(0, Math.floor(props.maxTags)))
const full = computed(() => limit.value > 0 && tags.value.length >= limit.value)
const hint = computed(() => full.value ? '' : props.placeholder || (zh.value ? '输入后按回车添加' : 'Type and press Enter'))
const separators = /[,，、;；\r\n]+/

function add(value) {
  if (props.disabled || full.value) return
  const unique = new Set(tags.value)
  const added = []
  const pending = []
  duplicate.value = ''
  for (const raw of value.split(separators)) {
    const tag = raw.trim()
    if (!tag) continue
    if (unique.has(tag)) {
      duplicate.value = tag
      continue
    }
    if (limit.value && unique.size >= limit.value) pending.push(tag)
    else added.push(tag)
    unique.add(tag)
  }
  // Keep overflow available for editing when the user removes an existing tag.
  draft.value = pending.join(', ')
  if (!added.length) return
  const next = [...tags.value, ...added]
  tags.value = next
  emit('change', next)
  for (const tag of added) emit('add', tag)
}
function remove(index) {
  if (props.disabled || index < 0) return
  duplicate.value = ''
  const next = [...tags.value]
  const [removed] = next.splice(index, 1)
  tags.value = next
  emit('change', next)
  emit('remove', removed)
  input.value.focus()
}
function onKey(event) {
  if (props.disabled || event.isComposing || event.keyCode === 229) return
  if (event.key === 'Enter' || separators.test(event.key)) {
    event.preventDefault()
    add(draft.value)
  } else if (event.key === 'Backspace' && !draft.value && !event.repeat) {
    event.preventDefault()
    remove(tags.value.length - 1)
  }
}
function onPaste(event) {
  if (props.disabled || full.value) return
  const text = event.clipboardData?.getData('text/plain')
  if (!text || !separators.test(text)) return
  event.preventDefault()
  const { selectionStart, selectionEnd } = event.target
  add(draft.value.slice(0, selectionStart) + text + draft.value.slice(selectionEnd))
}
</script>

<style scoped>
.fluent-tag-input { min-width: 0; color: var(--text-primary); font: 14px var(--font-ui); }
label { display: block; margin-bottom: 6px; }
.field {
  display: flex; flex-wrap: wrap; gap: 4px; align-items: center;
  padding: 4px 6px; cursor: text; border-radius: var(--radius-sm);
  background: var(--bg-card-solid); border: 1px solid var(--border-strong);
  border-bottom-color: var(--text-muted);
}
.field:focus-within { border-bottom-color: var(--accent); box-shadow: inset 0 -1px var(--accent); }
.chip {
  display: inline-flex; align-items: center; max-width: 100%; padding-inline-start: 8px;
  font-size: 13px; background: color-mix(in srgb, var(--accent) 12%, transparent);
  border-radius: var(--radius-sm); gap: 2px; overflow-wrap: anywhere;
}
button {
  display: grid; place-items: center; flex: none; width: 24px; height: 24px; padding: 0; border: 0;
  border-radius: inherit; cursor: pointer; background: transparent; color: inherit;
}
button:enabled:hover { background: var(--bg-hover); }
button:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
input {
  flex: 1 1 140px; min-width: 0; height: 24px; padding: 0 4px;
  font: inherit; color: inherit; border: 0; outline: none; background: transparent;
}
input::placeholder { color: var(--text-muted); }
.status { display: flex; gap: 8px; color: var(--text-secondary); font-size: 12px; overflow-wrap: anywhere; }
.status:not(:empty) { margin-top: 4px; }
.count { margin-inline-start: auto; white-space: nowrap; font-variant-numeric: tabular-nums; }
.is-disabled { opacity: .5; }
.is-disabled :is(.field, button) { cursor: default; }
@media (forced-colors: active) {
  .chip { outline: 1px solid CanvasText; }
  .field:focus-within { outline: 2px solid Highlight; }
}
</style>
