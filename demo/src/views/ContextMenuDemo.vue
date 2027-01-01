<template>
  <div class="menu-demo">
    <h1>{{ text('右键与弹出菜单', 'Context menus and flyouts') }}</h1>
    <p>{{ text('右键单击笔记，或用旁边的按钮打开同一组操作。', 'Right-click the note or use the button to open the same actions.') }}</p>

    <FluentControlExample id="FluentContextMenu" header-text="ContextMenu · MenuFlyout" :source-code="menuCode">
      <template #example>
        <div class="note-row">
          <FluentContextMenu class="note" :items="items" @select="applyAction">
            <div class="note-title">
              <FluentIcon :icon="pinned ? 'pin-20-filled' : 'document-20-regular'" :width="20" />
              <strong>{{ text('旅行清单', 'Packing list') }}</strong>
            </div>
            <output>{{ currentFolder }} · {{ pinned ? text('已置顶', 'Pinned') : text('未置顶', 'Unpinned') }}</output>
          </FluentContextMenu>
          <FluentMenuFlyout id="FluentMenuFlyout" :items="items" @select="applyAction">
            <template #trigger="{ expanded, controls }">
              <FluentButton variant="secondary" aria-haspopup="menu" :aria-expanded="expanded" :aria-controls="controls">
                {{ text('笔记操作', 'Note actions') }}
                <FluentIcon icon="chevron-down-20-regular" :width="14" />
              </FluentButton>
            </template>
          </FluentMenuFlyout>
        </div>
      </template>
      <template #options>
        <p>{{ text('试试置顶笔记，或在「移动到」子菜单中切换文件夹。两个入口会同步勾选状态。',
          'Pin the note or choose a folder under Move to. Both menus share the same check marks.') }}</p>
        <p>{{ text('用 Tab 聚焦笔记，按 Shift + F10 打开菜单。用左右方向键进出子菜单。',
          'Tab to the note and press Shift + F10. Use the left and right arrows to leave or enter a submenu.') }}</p>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentCommandBarFlyout" header-text="CommandBarFlyout · RadioButtons" :source-code="commandCode">
      <template #example>
        <div class="sample">
          <FluentCommandBarFlyout :commands="commands" :placement="placement" @command="alignment = $event.value">
            <template #trigger="{ expanded, controls }">
              <FluentButton aria-haspopup="menu" :aria-expanded="expanded" :aria-controls="controls">
                {{ text('段落对齐', 'Align text') }}
                <FluentIcon icon="chevron-down-20-regular" :width="14" />
              </FluentButton>
            </template>
          </FluentCommandBarFlyout>
          <div class="preview" :style="{ textAlign: alignment }">
            <strong>{{ text('出发前', 'Before departure') }}</strong><br />
            {{ text('带上相机和备用电池。', 'Pack the camera and spare batteries.') }}
          </div>
        </div>
      </template>
      <template #options>
        <FluentRadioButtons id="FluentRadioButtons" v-model="placement" :items="placements" :label="text('菜单位置', 'Menu placement')" />
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentToggleSplitButton" :header-text="text('ToggleSplitButton 切换分割按钮', 'ToggleSplitButton')"
      :source-code="highlightCode">
      <template #example>
        <div class="sample">
          <FluentToggleSplitButton v-model="highlighted" icon="highlight-20-regular" :label="text('高亮', 'Highlight')"
            :items="colors" :disabled="disabled" @select="setColor" />
          <div class="preview">
            {{ text('记得带上', 'Remember to bring ') }}<span :class="{ highlighted }" :style="{ '--marker': color }">{{ text('护照', 'your passport') }}</span>{{ text('。', '.') }}
          </div>
        </div>
      </template>
      <template #options>
        <FluentToggleSwitch v-model="disabled" :label="text('禁用', 'Disabled')" />
        <p>{{ text('按主按钮切换高亮，按箭头选择颜色并应用。', 'Toggle highlighting with the main button, or use the arrow to pick and apply a color.') }}</p>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  FluentButton, FluentCommandBarFlyout, FluentContextMenu, FluentControlExample, FluentIcon,
  FluentMenuFlyout, FluentRadioButtons, FluentToggleSplitButton, FluentToggleSwitch
} from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const pinned = ref(false)
const folder = ref('personal')
const folders = computed(() => [
  { label: text('个人', 'Personal'), value: 'personal' },
  { label: text('工作', 'Work'), value: 'work' },
  { label: text('归档', 'Archive'), value: 'archive' }
])
const currentFolder = computed(() => folders.value.find(entry => entry.value === folder.value).label)
const items = computed(() => [
  { type: 'checkbox', label: text('置顶', 'Pin'), checked: pinned.value },
  { type: 'separator' },
  {
    label: text('移动到', 'Move to'), icon: 'folder-20-regular',
    children: folders.value.map(entry => ({ ...entry, type: 'radio', group: 'folder', checked: entry.value === folder.value }))
  }
])
function applyAction(item) {
  if (item.type === 'checkbox') pinned.value = item.checked
  if (item.type === 'radio') folder.value = item.value
}

const placement = ref('bottom-start')
const alignment = ref('left')
const placements = computed(() => [
  { label: text('下方', 'Below'), value: 'bottom-start' },
  { label: text('上方', 'Above'), value: 'top-start' }
])
const commands = computed(() => [
  { label: text('左对齐', 'Align left'), value: 'left', icon: 'text-align-left-20-regular' },
  { label: text('居中', 'Center'), value: 'center', icon: 'text-align-center-20-regular' },
  { label: text('右对齐', 'Align right'), value: 'right', icon: 'text-align-right-20-regular' }
])

const highlighted = ref(true)
const disabled = ref(false)
const color = ref('#ffe28a')
const colors = computed(() => [
  { label: text('柠檬黄', 'Lemon'), value: '#ffe28a' },
  { label: text('薄荷绿', 'Mint'), value: '#98efd2' },
  { label: text('丁香紫', 'Lilac'), value: '#dbbefd' }
])
function setColor(item) {
  color.value = item.value
  highlighted.value = true
}

const menuCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentContextMenu, FluentMenuFlyout, FluentButton } from 'vue-fluent-widgets'

const items = ref([
  { type: 'checkbox', label: '${text('置顶', 'Pin')}', checked: false },
  { type: 'separator' },
  { label: '${text('移动到', 'Move to')}', children: [
    ${folders.value.map((item, i) => `{ type: 'radio', group: 'folder', label: '${item.label}', checked: ${i === 0} }`).join(',\n    ')}
  ] }
])
<\/script>

<template>
  <FluentContextMenu v-model:items="items">
    ${text('旅行清单', 'Packing list')} {{ items[0].checked ? '📌' : '' }} · {{ items[2].children.find(item => item.checked).label }}
  </FluentContextMenu>
  <FluentMenuFlyout v-model:items="items">
    <template #trigger><FluentButton>${text('笔记操作', 'Note actions')}</FluentButton></template>
  </FluentMenuFlyout>
</template>`)
const commandCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentButton, FluentCommandBarFlyout, FluentRadioButtons } from 'vue-fluent-widgets'

const placement = ref('bottom-start')
const alignment = ref('left')
const commands = [
  ${commands.value.map(item => JSON.stringify(item)).join(',\n  ')}
]
<\/script>

<template>
  <FluentRadioButtons v-model="placement" label="${text('菜单位置', 'Menu placement')}"
    :items='${JSON.stringify(placements.value)}' />
  <FluentCommandBarFlyout :commands="commands" :placement="placement" @command="alignment = $event.value">
    <template #trigger><FluentButton>${text('段落对齐', 'Align text')}</FluentButton></template>
  </FluentCommandBarFlyout>
  <p :style="{ textAlign: alignment }">${text('带上相机和备用电池。', 'Pack the camera and spare batteries.')}</p>
</template>`)
const highlightCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentToggleSplitButton } from 'vue-fluent-widgets'

const highlighted = ref(true)
const color = ref('#ffe28a')
const colors = [
  ${colors.value.map(item => JSON.stringify(item)).join(',\n  ')}
]
function setColor(item) {
  color.value = item.value
  highlighted.value = true
}
<\/script>

<template>
  <FluentToggleSplitButton v-model="highlighted" label="${text('高亮', 'Highlight')}"
    :items="colors" @select="setColor" />
  <p :style="highlighted ? { background: color, color: '#222' } : {}">${text('记得带上护照。', 'Remember to bring your passport.')}</p>
</template>`)
</script>

<style scoped>
.menu-demo { max-width: 960px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 8px 0 16px; color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
.note-row, .note-title { display: flex; align-items: center; gap: 12px; }
.note-row { width: 100%; flex-wrap: wrap; }
.note { flex: 1 1 180px; min-width: 0; padding: 18px; border: 1px dashed var(--accent); border-radius: var(--radius-md); cursor: context-menu; }
.note:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.note-title { gap: 8px; }
output { display: block; color: var(--text-secondary); margin-top: 8px; font-size: 13px; }
.sample { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; width: 100%; }
.preview { box-sizing: border-box; width: 100%; padding: 16px; background: var(--bg-hover); border-radius: var(--radius-md); line-height: 1.8; }
.highlighted { color: #222; background: var(--marker); border-radius: 3px; }
.menu-demo :deep(.control-example-header) { overflow-wrap: anywhere; }
@media (max-width: 720px) {
  .menu-demo :deep(.example-options) { box-sizing: border-box; flex-basis: auto; }
}
</style>
