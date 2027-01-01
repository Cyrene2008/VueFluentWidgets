<template>
  <div class="fluent-search-box" :class="{ 'is-disabled': disabled, 'is-focused': focused }">
    <label v-if="label" :for="id" class="search-box-label">{{ label }}</label>
    <div class="search-box-field" role="search">
      <span v-if="$slots.leading" class="search-box-leading"><slot name="leading" /></span>
      <FluentIcon v-else :icon="searchIcon" :width="18" class="search-box-icon" aria-hidden="true" />
      <input
        :id="id"
        ref="inputRef"
        class="search-box-input"
        :type="clearable ? 'search' : 'text'"
        role="searchbox"
        v-model="query"
        :placeholder="placeholder || searchText"
        :disabled="disabled"
        :readonly="readonly"
        :aria-label="ariaLabel || label || placeholder || searchText"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error || description ? id + '-hint' : undefined"
        :aria-busy="loading || undefined"
        autocomplete="off"
        @keydown="onKeydown"
        @focus="onFocus"
        @blur="onBlur"
      />
      <FluentProgressRing v-if="loading" :size="18" class="search-box-progress" :aria-label="zh ? '搜索中' : 'Searching'" />
      <button v-else-if="canClear" type="button" class="search-box-clear" :aria-label="zh ? '清除搜索' : 'Clear search'" @mousedown.prevent @click="clear">
        <FluentIcon icon="dismiss-16-regular" :width="14" aria-hidden="true" />
      </button>
      <button v-if="showSubmit" type="button" class="search-box-submit" :disabled="disabled || loading" :aria-label="submitLabel || searchText" @click="submit">
        <slot name="trailing"><FluentIcon :icon="submitIcon" :width="16" aria-hidden="true" /></slot>
      </button>
    </div>
    <p v-if="error || description" :id="id + '-hint'" :class="error ? 'search-box-error' : 'search-box-description'">{{ error || description }}</p>
    <div v-if="showEmpty && !loading && !error && query" class="search-box-empty" role="status">
      <slot name="empty">{{ noResultsText || (zh ? '没有找到匹配项' : 'No results found') }}</slot>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, unref, useId, useModel } from 'vue'
import FluentIcon from './FluentIcon.vue'
import FluentProgressRing from './FluentProgressRing.vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  locale: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
  searchIcon: { type: String, default: 'search-20-regular' },
  submitIcon: { type: String, default: 'arrow-right-20-regular' },
  submitLabel: { type: String, default: '' },
  noResultsText: { type: String, default: '' },
  description: { type: String, default: '' },
  error: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  clearable: { type: Boolean, default: true },
  showSubmit: { type: Boolean, default: false },
  showEmpty: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'input', 'submit', 'clear', 'focus', 'blur'])
const id = useId()
const inheritedLocale = inject('locale', 'en-US')
const zh = computed(() => (props.locale || unref(inheritedLocale)).startsWith('zh'))
const searchText = computed(() => zh.value ? '搜索' : 'Search')
const inputRef = ref(null)
const focused = ref(false)
const model = useModel(props, 'modelValue')
const query = computed({
  get: () => model.value,
  set(value) {
    if (props.disabled || props.readonly) return
    model.value = value
    emit('input', value)
  }
})
const canClear = computed(() => props.clearable && !props.disabled && !props.readonly && !!query.value)

const submit = () => {
  if (props.disabled || props.loading) return
  emit('submit', query.value)
}

const onKeydown = event => {
  if (event.target.composing || event.isComposing || event.keyCode === 229 || event.defaultPrevented) return
  if (event.key === 'Enter') {
    event.preventDefault()
    if (!event.repeat) submit()
  } else if (event.key === 'Escape' && canClear.value) {
    event.preventDefault()
    event.stopPropagation()
    clear()
  }
}

const clear = () => {
  if (!canClear.value) return
  query.value = ''
  emit('clear')
  inputRef.value?.focus()
}

const onFocus = event => {
  focused.value = true
  emit('focus', event)
}

const onBlur = event => {
  focused.value = false
  emit('blur', event)
}

const focus = () => inputRef.value?.focus()
const blur = () => inputRef.value?.blur()

defineExpose({ focus, blur, submit, clear })
</script>

<style scoped>
.fluent-search-box { display: flex; flex-direction: column; gap: 6px; min-width: 0; font: 14px var(--font-ui); }
.fluent-search-box.is-disabled { opacity: .55; }
.search-box-label { color: var(--text-primary); }
.search-box-field { display: flex; align-items: center; min-height: 36px; border: 1px solid var(--border-strong); border-bottom-color: var(--text-muted); border-radius: var(--radius-sm); background: var(--bg-card); }
.fluent-search-box.is-focused .search-box-field { background: var(--bg-card-solid); border-bottom-color: var(--accent); box-shadow: inset 0 -1px var(--accent); }
.search-box-icon, .search-box-leading { flex: 0 0 auto; margin-left: 12px; color: var(--text-muted); }
.search-box-input { flex: 1; min-width: 0; height: 36px; padding: 8px 10px; border: 0; outline: 0; background: transparent; color: var(--text-primary); font: inherit; }
.search-box-input::placeholder { color: var(--text-muted); }
.search-box-input::-webkit-search-cancel-button { display: none; }
.search-box-clear, .search-box-submit { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; width: 32px; height: 32px; margin-right: 4px; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-muted); cursor: pointer; }
.search-box-clear:hover, .search-box-submit:hover { background: var(--bg-hover); color: var(--text-primary); }
.search-box-submit:disabled { cursor: not-allowed; opacity: .5; }
.search-box-progress { margin: 0 10px; }
.search-box-error { margin: 0; color: light-dark(#c42b1c, #ff99a4); font-size: 12px; }
@media (forced-colors: active) { .search-box-field:focus-within { outline: 2px solid Highlight; } }
.search-box-description, .search-box-empty { margin: 0; color: var(--text-secondary); font-size: 12px; }
.search-box-empty { padding: 8px 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); background: var(--bg-card); }
</style>
