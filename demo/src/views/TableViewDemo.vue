<template>
  <div class="table-view-demo">
    <h1>{{ text('表格与长列表', 'Tables and long lists') }}</h1>
    <p>{{ text('在库存表中查找和修改记录，再试试分页和虚拟滚动。', 'Find and edit inventory records, then try paging and virtual scrolling.') }}</p>

    <FluentControlExample id="FluentTableView" :header-text="text('TableView 表格视图', 'TableView')" :source-code="tableCode">
      <template #example>
        <div class="sample">
          <FluentTableView v-model="selected" v-model:items="rows" item-key="sku" :columns="columns"
            :label="text('库存', 'Inventory')" :height="200" filterable />
          <output>{{ text('选中货号', 'Selected SKU') }}: {{ selected ?? '—' }} · {{ text('库存总量', 'Total stock') }}: {{ total }}</output>
        </div>
      </template>
      <template #options>
        <p>{{ text('点击列标题排序。拖动货号列的分隔线，或聚焦分隔线后按左右方向键调宽。双击库存数量或聚焦后按 Enter 修改，按 Enter 确认，Esc 取消。',
          'Click a header to sort. Drag the SKU divider or focus it and use the left and right arrows to resize. Double-click a stock count or press Enter to edit. Press Enter to save or Esc to cancel.') }}</p>
        <FluentButton size="sm" variant="secondary" @click="rows = inventory()">{{ text('重置库存', 'Reset stock') }}</FluentButton>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentPagerControl" :header-text="text('PagerControl 数字分页', 'PagerControl')" :source-code="pagerCode">
      <template #example>
        <div class="sample">
          <FluentPagerControl v-model="page" :total-pages="12" :display-mode="mode" :show-first-last="firstLast" />
          <output>{{ text('第 ' + (page + 1) + ' 页', 'Page ' + (page + 1)) }} · v-model = {{ page }}</output>
        </div>
      </template>
      <template #options>
        <FluentRadioButtons v-model="mode" :label="text('显示方式', 'Display mode')" :items="modes" />
        <FluentToggleSwitch v-model="firstLast" :label="text('显示首页和末页', 'Show first and last')" />
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentVirtualList" :header-text="text('VirtualList 虚拟列表', 'VirtualList')" :source-code="listCode">
      <template #example>
        <div class="sample">
          <FluentVirtualList ref="list" :items="entries" :label="text('文件目录', 'File directory')"
            :height="180" :item-height="36" @range-change="range = $event">
            <template #default="{ item, index }">
              <div class="file"><span>{{ index + 1 }}</span>{{ item }}</div>
            </template>
          </FluentVirtualList>
          <output>{{ text('已渲染（含缓冲行）', 'Rendered (including buffer)') }}: {{ range.start + 1 }}–{{ range.end }} / {{ entries.length }}</output>
        </div>
      </template>
      <template #options>
        <div class="jumps">
          <FluentButton v-for="n in [1, 5000, 10000]" :key="n" size="sm" variant="secondary"
            @click="list.scrollToIndex(n - 1, 'center')">{{ text('跳至第 ' + n + ' 行', 'Go to row ' + n) }}</FluentButton>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentItemContainer" :header-text="text('ItemContainer 项目容器', 'ItemContainer')" :source-code="itemCode">
      <template #example>
        <div class="sample">
          <FluentItemContainer v-for="file in files" :key="file.name" v-model="file.selected" :show-check="checks" :disabled="disabled">
            <FluentIcon icon="document-20-regular" :width="20" />
            {{ file.name }}
          </FluentItemContainer>
          <output>{{ text('已选择', 'Selected') }}: {{ files.filter(file => file.selected).length }} / {{ files.length }}</output>
        </div>
      </template>
      <template #options>
        <FluentToggleSwitch v-model="checks" :label="text('显示勾选框', 'Show checkboxes')" />
        <FluentToggleSwitch v-model="disabled" :label="text('禁用', 'Disabled')" />
        <p>{{ text('点击、按 Enter 或空格键切换选择。', 'Click or press Enter or Space to toggle selection.') }}</p>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  FluentButton, FluentControlExample, FluentIcon, FluentItemContainer, FluentPagerControl,
  FluentRadioButtons, FluentTableView, FluentToggleSwitch, FluentVirtualList
} from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const inventory = () => [16, 7, 38, 4, 25, 11, 30, 18].map((stock, i) => ({
  sku: 'SKU-10' + (i + 1), shelf: ['A1', 'A2', 'B1', 'B2'][i % 4], stock
}))
const rows = ref(inventory())
const selected = ref(null)
const total = computed(() => rows.value.reduce((sum, row) => sum + row.stock, 0))
const columns = computed(() => [
  { key: 'sku', label: text('货号', 'SKU'), sortable: true, resizable: true },
  { key: 'shelf', label: text('货架', 'Shelf'), sortable: true },
  { key: 'stock', label: text('库存', 'Stock'), sortable: true, editable: true }
])
const page = ref(0)
const firstLast = ref(false)
const mode = ref('buttons')
const modes = computed(() => [
  { value: 'auto', label: text('自动', 'Auto') },
  { value: 'buttons', label: text('页码按钮', 'Buttons') },
  { value: 'combo-box', label: text('下拉框', 'Combo box') },
  { value: 'number-box', label: text('数字输入框', 'Number box') }
])
const list = ref()
const range = ref({ start: 0, end: 0 })
const entries = Array.from({ length: 10000 }, (_, i) => 'IMG_' + String(i + 1).padStart(5, '0') + '.jpg')
const files = ref(['Brief.pdf', 'Cover.png', 'Notes.txt'].map((name, i) => ({ name, selected: i === 0 })))
const checks = ref(true)
const disabled = ref(false)

const tableCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentTableView } from 'vue-fluent-widgets'
const selected = ref(null)
const rows = ref([
  ${inventory().slice(0, 3).map(item => JSON.stringify(item)).join(',\n  ')}
])
const columns = [
  ${columns.value.map(column => JSON.stringify(column)).join(',\n  ')}
]
<\/script>

<template>
  <FluentTableView v-model="selected" v-model:items="rows" item-key="sku"
    :columns="columns" :height="200" filterable />
</template>`)

const pagerCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentPagerControl } from 'vue-fluent-widgets'
const page = ref(0)
<\/script>

<template>
  <FluentPagerControl v-model="page" :total-pages="12" display-mode="${mode.value}"${firstLast.value ? ' show-first-last' : ''} />
</template>`)

const listCode = `<script setup>
import { ref } from 'vue'
import { FluentVirtualList } from 'vue-fluent-widgets'
const list = ref()
const entries = Array.from({ length: 10000 }, (_, i) => 'IMG_' + String(i + 1).padStart(5, '0') + '.jpg')
<\/script>

<template>
  <button @click="list.scrollToIndex(4999, 'center')">Go to row 5000</button>
  <FluentVirtualList ref="list" :items="entries" :height="180" :item-height="36">
    <template #default="{ item, index }">{{ index + 1 }} · {{ item }}</template>
  </FluentVirtualList>
</template>`
const itemCode = `<script setup>
import { ref } from 'vue'
import { FluentItemContainer } from 'vue-fluent-widgets'
const selected = ref(true)
<\/script>

<template>
  <FluentItemContainer v-model="selected" show-check>Brief.pdf</FluentItemContainer>
</template>`
</script>

<style scoped>
.table-view-demo { max-width: 960px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 10px 0 16px; font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
.sample { width: 100%; min-width: 0; font-size: 14px; }
output { display: block; margin-top: 12px; font-size: 13px; color: var(--text-secondary); }
.jumps { display: flex; flex-wrap: wrap; gap: 8px; }
.file { display: flex; gap: 14px; align-items: center; height: 100%; border-bottom: 1px solid var(--border-default); }
.file span { width: 5ch; text-align: end; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
</style>
