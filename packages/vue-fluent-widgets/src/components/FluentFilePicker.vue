<template>
  <div class="fluent-file-picker" :class="{ dragging }" role="group" :aria-label="label || action"
    @dragover="onDragOver" @dragleave="onDragLeave" @drop="onDrop">
    <span v-if="label" class="picker-label">{{ label }}</span>
    <div class="picker-row">
      <input ref="input" type="file" hidden :accept="accept || undefined"
        :multiple="multiple || directory" :disabled="disabled"
        :webkitdirectory="folder || undefined"
        @click.stop @change.stop="onChange" @cancel.stop="cancel" />
      <FluentButton ref="trigger" type="button" variant="secondary" :disabled="disabled"
        :aria-describedby="describedBy" @click="open">
        <FluentIcon :icon="folder ? 'folder-open-20-regular' : 'document-add-20-regular'" :width="18" aria-hidden="true" />
        {{ action }}
      </FluentButton>
      <span :id="id" class="summary" role="status" aria-atomic="true" :title="first">
        <span v-if="cancelled" class="sr-only">{{ zh ? '已取消选择。' : 'Selection cancelled. ' }}</span>{{ summary }}
      </span>
      <FluentButton v-if="files.length" type="button" variant="subtle" :disabled="disabled" @click="onClear">
        {{ zh ? '清空' : 'Clear' }}
      </FluentButton>
    </div>
    <span v-if="fallback" :id="id + '-hint'" class="hint">
      {{ zh ? '浏览器不支持选择文件夹，请改为选择多个文件。' : 'Folder selection is unavailable in this browser. Choose multiple files instead.' }}
    </span>
    <span v-if="issue" :id="id + '-error'" class="hint" role="alert">{{ message }}</span>
  </div>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, ref, unref, useId, useModel, watch } from 'vue'
import FluentButton from './FluentButton.vue'
import FluentIcon from './FluentIcon.vue'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  multiple: { type: Boolean, default: false },
  directory: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  accept: { type: String, default: '' },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue', 'change', 'cancel'])
const files = useModel(props, 'modelValue')
const input = ref(null)
const trigger = ref(null)
const dragging = ref(false)
const issue = ref('')
const cancelled = ref(false)
const id = useId()
const locale = inject('locale', 'zh-CN')
const zh = computed(() => unref(locale).startsWith('zh'))
const fallback = computed(() => props.directory && input.value && !('webkitdirectory' in input.value))
const folder = computed(() => props.directory && !fallback.value)
const describedBy = computed(() => [id, fallback.value && id + '-hint', issue.value && id + '-error'].filter(Boolean).join(' '))
const action = computed(() => {
  if (folder.value) return zh.value ? '选择文件夹' : 'Choose folder'
  if (props.multiple || props.directory) return zh.value ? '选择多个文件' : 'Choose files'
  return zh.value ? '选择文件' : 'Choose file'
})
const first = computed(() => files.value[0]?.webkitRelativePath || files.value[0]?.name || '')
const summary = computed(() => {
  const count = files.value.length
  if (!count && !props.disabled && !issue.value && !cancelled.value) {
    if (folder.value) return zh.value ? '或将文件夹拖放到此处' : 'Or drop a folder here'
    return zh.value ? '或将文件拖放到此处' : 'Or drop files here'
  }
  if (!count) return zh.value ? '尚未选择文件' : 'No file selected'
  if (count === 1) return first.value
  return zh.value ? '已选择 ' + count + ' 个文件' : count + ' files selected'
})
const message = computed(() => {
  if (issue.value === 'type') return zh.value ? '没有符合类型要求的文件：' + props.accept : 'No files match: ' + props.accept
  if (issue.value === 'read') return zh.value ? '无法读取文件夹，请重新选择。' : 'Could not read the folder. Choose it again.'
  if (folder.value) return zh.value ? '请拖入包含文件的文件夹。' : 'Drop a folder containing files.'
  return zh.value ? '请拖入文件。' : 'Drop files instead of folders.'
})

// A folder may still be reading when the user clears or replaces the selection.
let request = 0
function reset() {
  request++
  dragging.value = false
  issue.value = ''
  cancelled.value = false
}
watch(() => [props.disabled, props.directory, props.multiple, props.accept, props.modelValue], reset)
onBeforeUnmount(reset)

function open() {
  if (props.disabled) return
  reset()
  input.value?.click()
}
function cancel() {
  if (props.disabled) return
  reset()
  cancelled.value = true
  emit('cancel')
}
function update(next) {
  files.value = next
  emit('change', next)
}
const filters = computed(() => props.accept.toLowerCase().split(',').map(s => s.trim()).filter(Boolean))
function accepts(file) {
  const rules = filters.value
  if (!rules.length) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return rules.some(rule => {
    if (rule === '*' || rule === '*/*') return true
    if (rule.startsWith('.')) return name.endsWith(rule)
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
    return type === rule
  })
}
function select(candidates) {
  const next = candidates.filter(accepts)
  if (!next.length) {
    issue.value = candidates.length ? 'type' : 'empty'
    return
  }
  update(props.multiple || props.directory ? next : next.slice(0, 1))
}
function onChange(event) {
  const el = event.target
  const next = Array.from(el.files)
  // Reset the native selection so choosing the same file again fires change.
  el.value = ''
  if (props.disabled) return
  if (!next.length) return cancel()
  reset()
  select(next)
}
function fileDrag(event) {
  const data = event.dataTransfer
  if (!data?.files?.length && !Array.from(data?.types || []).includes('Files')) return false
  // Prevent the browser from navigating to dropped files, even when disabled.
  event.preventDefault()
  event.stopPropagation()
  return true
}
function onDragOver(event) {
  if (!fileDrag(event)) return
  dragging.value = !props.disabled
  event.dataTransfer.dropEffect = props.disabled ? 'none' : 'copy'
}
function onDragLeave(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) dragging.value = false
}
async function readFolder(directory, result, token) {
  const reader = directory.createReader()
  // Chromium returns directory entries in batches. An empty batch marks the end.
  while (token === request) {
    const entries = await new Promise((resolve, reject) => reader.readEntries(resolve, reject))
    if (!entries.length) return
    for (const entry of entries) {
      if (token !== request) return
      if (entry.isDirectory) {
        await readFolder(entry, result, token)
      } else if (entry.isFile) {
        const file = await new Promise((resolve, reject) => entry.file(resolve, reject))
        Object.defineProperty(file, 'webkitRelativePath', { value: entry.fullPath.slice(1) })
        result.push(file)
      }
    }
  }
}
async function onDrop(event) {
  if (!fileDrag(event) || props.disabled) return
  reset()
  const token = request
  const data = event.dataTransfer
  const next = []
  try {
    // The drag data store is only readable synchronously during the drop event.
    const items = Array.from(data.items || []).filter(item => item.kind === 'file')
    const sources = items.length ? items.map((item, index) => {
      const entry = item.webkitGetAsEntry?.()
      return entry?.isDirectory ? entry : item.getAsFile?.() ?? data.files[index]
    }) : Array.from(data.files)
    for (const source of sources) {
      if (token !== request) return
      if (!source) continue
      if (source.isDirectory) {
        if (folder.value) await readFolder(source, next, token)
      } else if (!folder.value || source.webkitRelativePath) {
        next.push(source)
      }
    }
  } catch {
    if (token === request) issue.value = 'read'
    return
  }
  if (token === request) select(next)
}
function clear() {
  if (props.disabled) return
  reset()
  if (files.value.length) update([])
}
function onClear() {
  clear()
  trigger.value?.$el.focus()
}
defineExpose({ open, clear })
</script>

<style scoped>
.fluent-file-picker {
  display: grid;
  gap: 6px;
  min-width: 0;
  color: var(--text-primary);
  font: 14px var(--font-ui);
  overflow-wrap: anywhere;
}
.picker-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dragging { outline: 2px dashed var(--accent); outline-offset: 4px; border-radius: var(--radius-md); }
.summary, .hint { color: var(--text-secondary); }
.summary { flex: 1 1 100px; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.hint { font-size: 12px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
