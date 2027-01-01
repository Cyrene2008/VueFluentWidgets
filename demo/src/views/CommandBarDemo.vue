<template>
  <div class="command-bar-demo">
    <h1>{{ text('CommandBar 命令栏', 'CommandBar') }}</h1>
    <p>{{ text('窗口变窄时，放不下的命令会移到“更多”菜单。方向键可在命令之间切换。', 'Commands move into More when space is limited. Use the arrow keys to move between them.') }}</p>
    <FluentControlExample id="FluentCommandBar" :header-text="text('主要命令与更多菜单', 'Primary and overflow commands')" :source-code="basicCode">
      <template #example>
        <div class="sample">
          <FluentCommandBar :primary-commands="primary" :secondary-commands="secondary" :show-labels="showLabels" @command-click="last = $event.label" />
          <output>{{ last || text('请选择命令', 'Choose a command') }}</output>
        </div>
      </template>
      <template #options>
        <FluentToggleSwitch v-model="showLabels" :label="text('显示标签', 'Show labels')" />
      </template>
    </FluentControlExample>

    <FluentControlExample :header-text="text('共享命令和快捷键', 'Shared commands and shortcuts')" :source-code="commandsCode">
      <template #example>
        <div class="sample shared" @keydown="executeShortcut($event, commands)">
          <FluentCommandBar :primary-commands="commands" />
          <FluentContextMenu :items="commands">
            <div tabindex="0" class="note" aria-live="polite">
              <FluentIcon :icon="deleted ? 'delete' : 'document-20-regular'" />
              {{ deleted ? text('已移入回收站', 'Moved to trash') : 'Notes.txt' }}
            </div>
          </FluentContextMenu>
        </div>
      </template>
      <template #options>
        <p>{{ text('右键点击文件或使用上方命令栏。焦点在示例内时，可按 Delete 删除，按 Ctrl+Z 撤销。', 'Right-click the file or use the toolbar. With focus inside the example, press Delete to remove it or Ctrl+Z to undo.') }}</p>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentCommandBar, FluentContextMenu, FluentControlExample, FluentIcon, FluentToggleSwitch,
  createStandardCommand, executeShortcut } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const last = ref('')
const showLabels = ref(true)
const deleted = ref(false)
const primary = computed(() => [
  { label: text('新建', 'New'), icon: 'add', children: [
    { label: text('文档', 'Document'), icon: 'text' },
    { label: text('文件夹', 'Folder'), icon: 'folder-20-regular' }
  ] },
  { label: text('打开', 'Open'), icon: 'folder-open-20-regular' },
  { type: 'separator' },
  { label: text('保存', 'Save'), icon: 'save-20-regular' },
  { label: text('另存为', 'Save as'), icon: 'save-as-20-regular', disabled: true }
])
const secondary = computed(() => [
  { label: text('打印', 'Print'), icon: 'print-20-regular' },
  { label: text('分享', 'Share'), icon: 'share' },
  { type: 'separator' },
  { label: text('自动保存', 'Auto save'), type: 'checkbox', checked: true },
  { label: text('帮助', 'Help'), icon: 'question-20-regular' }
])
const commands = computed(() => {
  const locale = text('zh-CN', 'en-US')
  return [
    createStandardCommand('delete', { locale, canExecute: () => !deleted.value, execute: () => { deleted.value = true } }),
    createStandardCommand('undo', { locale, canExecute: () => deleted.value, execute: () => { deleted.value = false } })
  ]
})

const basicCode = `<FluentCommandBar
  :primary-commands="[{ label: 'New', icon: 'add', children: [{ label: 'Document' }, { label: 'Folder' }] }]"
  :secondary-commands="[{ label: 'Auto save', type: 'checkbox', checked: true }]"
  @command-click="last = $event.label" />`
const commandsCode = `<script setup>
import { ref } from 'vue'
import { FluentCommandBar, FluentContextMenu, createStandardCommand, executeShortcut } from 'vue-fluent-widgets'
const deleted = ref(false)
const commands = [
  createStandardCommand('delete', { canExecute: () => !deleted.value, execute: () => { deleted.value = true } }),
  createStandardCommand('undo', { canExecute: () => deleted.value, execute: () => { deleted.value = false } })
]
<\/script>

<template>
  <div @keydown="executeShortcut($event, commands)">
    <FluentCommandBar :primary-commands="commands" />
    <FluentContextMenu :items="commands">
      <div tabindex="0">{{ deleted ? 'Moved to trash' : 'Notes.txt' }}</div>
    </FluentContextMenu>
  </div>
</template>`
</script>

<style scoped>
.command-bar-demo { max-width: 1000px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 10px 0 16px; color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
.sample { min-width: 0; width: 100%; border: 1px solid var(--border-strong); border-radius: var(--radius-md); }
output, .note { display: flex; gap: 8px; align-items: center; padding: 20px; font-size: 14px; overflow-wrap: anywhere; }
.shared :deep(.fluent-context-menu-wrapper) { display: block; }
.note:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
</style>
