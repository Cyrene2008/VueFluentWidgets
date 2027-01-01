<template>
  <div class="panels-demo">
    <h1>{{ text('自适应面板', 'Adaptive panels') }}</h1>
    <p>{{ text('调整每个示例的尺寸，观察内容怎样换行、重排或缩放。', 'Resize each example to see how content wraps, reflows or scales.') }}</p>

    <FluentControlExample id="FluentTwoPaneView" :header-text="text('TwoPaneView 双窗格视图', 'TwoPaneView')" :source-code="paneCode">
      <template #example>
        <div class="stage">
          <FluentTwoPaneView ref="panes" :style="{ width: paneWidth + 'px', height: paneHeight + 'px' }"
            :min-wide-mode-width="320" :min-tall-mode-height="220" :pane-priority="showDetails ? 'pane2' : 'pane1'"
            pane1-length="*" pane2-length="2*" :spacing="8">
            <template #pane1>
              <div class="pane">
                <FluentIcon icon="list-20-regular" :width="24" />
                {{ text('列表', 'List') }}
              </div>
            </template>
            <template #pane2>
              <div class="pane details">
                <FluentIcon icon="document-20-regular" :width="24" />
                {{ text('详情', 'Details') }}
              </div>
            </template>
          </FluentTwoPaneView>
          <output>{{ text('当前布局', 'Current layout') }}: {{ modeLabel }}</output>
        </div>
      </template>
      <template #options>
        <label>{{ text('最大宽度', 'Max width') }} · {{ paneWidth }} px
          <input v-model.number="paneWidth" type="range" min="160" max="560" step="10" />
        </label>
        <label>{{ text('高度', 'Height') }} · {{ paneHeight }} px
          <input v-model.number="paneHeight" type="range" min="120" max="320" step="10" />
        </label>
        <FluentToggleSwitch v-model="showDetails" :label="text('单窗格优先显示详情', 'Prefer details in single pane')" />
        <p>{{ text('宽度超过 320 px 时左右排列。较窄时，高度超过 220 px 就上下排列，否则只显示一个窗格。',
          'Above 320 px the panes sit side by side. Narrower views stack above 220 px high, or show just one pane.') }}</p>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentLayoutPanel" header-text="LayoutPanel · Border" :source-code="layoutCode">
      <template #example>
        <FluentLayoutPanel :layout="layout" :style="{ width: layoutWidth + 'px' }">
          <template #default="{ width }">
            <output class="measure">{{ Math.round(width) }} px · {{ columns(width) }} {{ text('列', columns(width) === 1 ? 'column' : 'columns') }}</output>
            <FluentBorder v-for="n in 6" :id="n === 1 ? 'FluentBorder' : undefined" :key="n" class="cell"
              :corner-radius="radius" :padding="14" border-brush="var(--accent)" background="var(--bg-hover)">
              {{ n }}
            </FluentBorder>
          </template>
        </FluentLayoutPanel>
      </template>
      <template #options>
        <label>{{ text('最大宽度', 'Max width') }} · {{ layoutWidth }} px
          <input v-model.number="layoutWidth" type="range" min="140" max="560" step="10" />
        </label>
        <label>{{ text('边框圆角', 'Corner radius') }} · {{ radius }} px
          <input v-model.number="radius" type="range" min="0" max="24" />
        </label>
        <p>{{ text('面板每增加 140 px 就多显示一列，最多三列。', 'The panel adds a column for every 140 px, up to three columns.') }}</p>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentWrapPanel" :header-text="text('WrapPanel 换行面板', 'WrapPanel')" :source-code="wrapCode">
      <template #example>
        <FluentWrapPanel class="wrap" :item-spacing="spacing" :line-spacing="spacing" :stretch-child="stretchLast ? 'last' : 'none'">
          <FluentBorder v-for="city in cities" :key="city" :padding="'8px 14px'" :corner-radius="8" background="var(--bg-hover)">
            {{ city }}
          </FluentBorder>
        </FluentWrapPanel>
      </template>
      <template #options>
        <label>{{ text('项目与行间距', 'Item and line spacing') }} · {{ spacing }} px
          <input v-model.number="spacing" type="range" min="0" max="32" />
        </label>
        <FluentToggleSwitch v-model="stretchLast" :label="text('拉伸最后一项', 'Stretch last item')" />
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentVariableSizedWrapGrid" :header-text="text('VariableSizedWrapGrid 可变尺寸换行网格', 'VariableSizedWrapGrid')"
      :source-code="gridCode">
      <template #example>
        <FluentVariableSizedWrapGrid class="tiles" :item-width="tileWidth" :item-height="46" :spacing="6"
          horizontal-children-alignment="stretch" :maximum-rows-or-columns="5">
          <div v-for="n in 10" :key="n" class="tile"
            :style="{ '--column-span': large && n === 1 ? 2 : 1, '--row-span': large && n === 3 ? 2 : 1 }">
            {{ n }}
          </div>
        </FluentVariableSizedWrapGrid>
      </template>
      <template #options>
        <label>{{ text('目标列宽', 'Target column width') }} · {{ tileWidth }} px
          <input v-model.number="tileWidth" type="range" min="50" max="150" step="5" />
        </label>
        <FluentToggleSwitch v-model="large" :label="text('让第 1、3 项跨格', 'Span tiles 1 and 3')" />
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentViewbox" :header-text="text('Viewbox 视图盒', 'Viewbox')" :source-code="viewCode">
      <template #example>
        <FluentViewbox class="viewbox" :stretch="stretch" :width="boxWidth" :height="160">
          <svg width="240" height="120" viewBox="0 0 240 120" role="img" :aria-label="text('山间日出', 'Sunrise')">
            <rect width="240" height="120" fill="#c7e8ff" />
            <circle cx="158" cy="44" r="26" fill="#ffb54a" />
            <path d="M0 90 75 32 148 88 206 58 240 80V120H0Z" fill="#3882af" />
            <path d="M0 76 66 103 168 70 240 99V120H0Z" fill="#13536a" />
          </svg>
        </FluentViewbox>
      </template>
      <template #options>
        <label>{{ text('最大宽度', 'Max width') }} · {{ boxWidth }} px
          <input v-model.number="boxWidth" type="range" min="120" max="500" step="10" />
        </label>
        <FluentRadioButtons v-model="stretch" :items="stretchOptions" :label="text('缩放方式', 'Stretch mode')" />
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  FluentBorder, FluentControlExample, FluentIcon, FluentLayoutPanel, FluentRadioButtons, FluentToggleSwitch,
  FluentTwoPaneView, FluentVariableSizedWrapGrid, FluentViewbox, FluentWrapPanel
} from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const panes = ref(null)
const paneWidth = ref(480)
const paneHeight = ref(160)
const showDetails = ref(false)
const modeLabel = computed(() => ({
  wide: text('左右排列', 'Side by side'),
  tall: text('上下排列', 'Stacked'),
  'single-pane': text('单窗格', 'Single pane')
})[panes.value?.mode] || '')

const layoutWidth = ref(460)
const radius = ref(10)
const columns = width => Math.min(3, Math.max(1, Math.floor(width / 140)))
const layout = ({ width }) => ({ gridTemplateColumns: `repeat(${columns(width)}, minmax(0, 1fr))`, gap: '8px' })

const spacing = ref(10)
const stretchLast = ref(true)
const cities = computed(() => text(
  ['北京', '圣彼得堡', '新加坡', '伦敦', '旧金山', '墨西哥城', '东京', '哥本哈根', '重庆', '墨尔本'],
  ['Beijing', 'St. Petersburg', 'Singapore', 'London', 'San Francisco', 'Mexico City', 'Tokyo', 'Copenhagen', 'Chongqing', 'Melbourne']
))
const tileWidth = ref(80)
const large = ref(true)
const boxWidth = ref(400)
const stretch = ref('uniform')
const stretchOptions = computed(() => [
  { label: text('等比适应', 'Fit'), value: 'uniform' },
  { label: text('等比填满', 'Cover'), value: 'uniform-to-fill' },
  { label: text('拉伸填满', 'Fill'), value: 'fill' },
  { label: text('原始尺寸', 'Original size'), value: 'none' }
])

const paneCode = computed(() => `<FluentTwoPaneView
  style="width: ${paneWidth.value}px; max-width: 100%; height: ${paneHeight.value}px"
  :min-wide-mode-width="320" :min-tall-mode-height="220"
  pane-priority="${showDetails.value ? 'pane2' : 'pane1'}" pane1-length="*" pane2-length="2*" :spacing="8"
>
  <template #pane1>${text('列表', 'List')}</template>
  <template #pane2>${text('详情', 'Details')}</template>
</FluentTwoPaneView>`)

const layoutCode = computed(() => `<script setup>
import { FluentLayoutPanel, FluentBorder } from 'vue-fluent-widgets'

function layout({ width }) {
  const columns = Math.min(3, Math.max(1, Math.floor(width / 140)))
  return { gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))', gap: '8px' }
}
<\/script>

<template>
  <FluentLayoutPanel :layout="layout" style="width: ${layoutWidth.value}px; max-width: 100%">
    <FluentBorder v-for="n in 6" :key="n" :corner-radius="${radius.value}" :padding="14"
      border-brush="var(--accent)" background="var(--bg-hover)">
      {{ n }}
    </FluentBorder>
  </FluentLayoutPanel>
</template>`)

const wrapCode = computed(() => `<FluentWrapPanel :item-spacing="${spacing.value}" :line-spacing="${spacing.value}" stretch-child="${stretchLast.value ? 'last' : 'none'}">
  <FluentBorder v-for="city in ['${cities.value.join("', '")}']"
    :key="city" padding="8px 14px" :corner-radius="8" background="var(--bg-hover)">
    {{ city }}
  </FluentBorder>
</FluentWrapPanel>`)

const gridCode = computed(() => `<FluentVariableSizedWrapGrid :item-width="${tileWidth.value}" :item-height="46" :spacing="6"
  horizontal-children-alignment="stretch" :maximum-rows-or-columns="5">
  <div v-for="n in 10" :key="n" style="background: var(--bg-hover)"${large.value ? `
    :style="{ '--column-span': n === 1 ? 2 : 1, '--row-span': n === 3 ? 2 : 1 }"` : ''}>
    {{ n }}
  </div>
</FluentVariableSizedWrapGrid>`)

const viewCode = computed(() => `<FluentViewbox stretch="${stretch.value}" :width="${boxWidth.value}" :height="160" style="max-width: 100%">
  <svg width="240" height="120" viewBox="0 0 240 120" role="img" aria-label="${text('山间日出', 'Sunrise')}">
    <rect width="240" height="120" fill="#c7e8ff" />
    <circle cx="158" cy="44" r="26" fill="#ffb54a" />
    <path d="M0 90 75 32 148 88 206 58 240 80V120H0Z" fill="#3882af" />
    <path d="M0 76 66 103 168 70 240 99V120H0Z" fill="#13536a" />
  </svg>
</FluentViewbox>`)
</script>

<style scoped>
.panels-demo { max-width: 1000px; }
h1 { font-size: 28px; font-weight: 600; }
p, output { margin: 8px 0; font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
label { display: grid; gap: 8px; margin-bottom: 18px; font-size: 14px; }
input { width: 100%; margin: 0; accent-color: var(--accent); }
.stage { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; justify-items: center; }
.stage > * { max-width: 100%; }
.pane, .tile { display: grid; place-content: center; justify-items: center; gap: 8px; border-radius: var(--radius-md); background: var(--bg-hover); }
.pane { height: 100%; }
.details, .tile:nth-child(odd) { background: color-mix(in srgb, var(--accent) 20%, transparent); }
.measure { grid-column: 1 / -1; }
.cell, .wrap { text-align: center; }
.tiles, .wrap { width: 100%; }
.viewbox { background: var(--bg-hover); outline: 1px dashed var(--border-strong); }
.panels-demo :deep(.control-example-header) { overflow-wrap: anywhere; }
@media (max-width: 720px) {
  .panels-demo :deep(.example-options) { box-sizing: border-box; flex-basis: auto; }
}
</style>
