<template>
  <div class="file-picker-demo">
    <h1>{{ text('FilePicker 文件选择器', 'FilePicker') }}</h1>
    <p>{{ text(
      '选择或拖入本地文件，查看文件名和大小。开启文件夹模式后可以导入整个文件夹。文件只保留在当前页面，不会上传。',
      'Choose or drop local files to see their names and sizes. Turn on folder mode to select an entire folder. Files stay on this page and are never uploaded.'
    ) }}</p>
    <FluentControlExample id="FluentFilePicker" :header-text="text('选择附件', 'Choose attachments')" :source-code="source">
      <template #example>
        <div class="preview">
          <FluentFilePicker v-model="files" :label="text('附件', 'Attachments')" :multiple="multiple"
            :accept="accept" :directory="directory" :disabled="disabled"
            @change="cancelled = false" @drop.capture="cancelled = false" @cancel="cancelled = true" />
          <span v-if="accept">{{ text('选择或拖入文件时，只保留图片。', 'Only images are kept when you choose or drop files.') }}</span>
          <span v-if="cancelled" aria-hidden="true">{{ text('已取消选择', 'Selection cancelled') }}</span>
          <ul v-if="files.length">
            <li v-for="(file, i) in files.slice(0, 5)" :key="i">
              <bdi>{{ file.webkitRelativePath || file.name }}</bdi>
              <span>{{ size(file) }}</span>
            </li>
            <li v-if="files.length > 5">
              {{ text('还有 ' + (files.length - 5) + ' 个文件', (files.length - 5) + ' more') }}
            </li>
          </ul>
        </div>
      </template>
      <template #options>
        <div class="options">
          <FluentToggleSwitch :model-value="directory || multiple" @update:model-value="multiple = $event"
            :disabled="directory" :label="text('允许多选', 'Multiple files')" />
          <FluentToggleSwitch :model-value="!!accept" @update:model-value="images = $event"
            :disabled="directory" :label="text('仅选择图片', 'Images only')" />
          <FluentToggleSwitch v-model="directory" :label="text('文件夹模式', 'Folder mode')" />
          <FluentToggleSwitch v-model="disabled" :label="text('禁用', 'Disabled')" />
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentControlExample, FluentFilePicker, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const files = ref([])
const multiple = ref(false)
const images = ref(false)
const directory = ref(false)
const disabled = ref(false)
const cancelled = ref(false)
const accept = computed(() => images.value && !directory.value ? 'image/*' : '')
const size = file => file.size < 1024 ? file.size + ' B' : file.size < 1024 ** 2
  ? (file.size / 1024).toFixed(1) + ' KiB' : (file.size / 1024 ** 2).toFixed(1) + ' MiB'
const source = computed(() => {
  const options = [
    directory.value ? 'directory' : multiple.value && 'multiple',
    accept.value && 'accept="image/*"',
    disabled.value && 'disabled'
  ].filter(Boolean).join(' ')
  return `<script setup>
import { ref } from 'vue'
import { FluentFilePicker } from 'vue-fluent-widgets'
const files = ref([])
<\/script>

<template>
  <FluentFilePicker v-model="files" label="${text('附件', 'Attachments')}"${options ? ' ' + options : ''} />
  <ul>
    <li v-for="(file, i) in files" :key="i">{{ file.webkitRelativePath || file.name }} · {{ file.size }} B</li>
  </ul>
</template>`
})
</script>

<style scoped>
.file-picker-demo { max-width: 900px; font-size: 14px; }
h1 { font-size: 28px; font-weight: 600; overflow-wrap: anywhere; }
p { margin: 10px 0 16px; color: var(--text-secondary); line-height: 1.6; }
.preview, .options { display: grid; gap: 12px; min-width: 0; }
.preview { width: min(100%, 480px); }
ul { margin: 0; padding: 0; list-style: none; }
li { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: space-between; padding: 8px 0; border-top: 1px solid var(--border-default); }
bdi { overflow-wrap: anywhere; }
span { color: var(--text-secondary); font-variant-numeric: tabular-nums; }
</style>
