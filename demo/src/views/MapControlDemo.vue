<template>
  <div class="map-demo">
    <h1>{{ text('MapControl 地图控件', 'MapControl') }}</h1>
    <p>{{ text(
      '拖动地图或按方向键平移，按 + 或 − 缩放。选择沿途的标记，或点击地图查看经纬度。',
      'Drag or use the arrow keys to pan. Press + or − to zoom. Select a stop or click the map to inspect its coordinates.'
    ) }}</p>
    <FluentControlExample id="FluentMapControl" :header-text="text('离线海岛步道', 'Offline island trail')" :source-code="source">
      <template #example>
        <div class="preview">
          <FluentMapControl ref="map" v-model:zoom="zoom" :center="origin" :min-zoom="10" :max-zoom="15"
            :geo-json="islands" :markers="markers" :route="showRoute ? trail : []"
            :aria-label="text('海岛步道示意图', 'Island trail map')"
            @marker-click="selectStop" @map-click="selectPosition" />
          <div class="controls">
            <FluentButton variant="secondary" @click="reset">{{ text('重置视图', 'Reset view') }}</FluentButton>
            <FluentToggleSwitch v-model="showRoute" :label="text('显示路线', 'Show route')" />
            <span>{{ text('缩放级别', 'Zoom') }}: {{ zoom }}</span>
          </div>
          <output>
            {{ selected >= 0 ? markers[selected].label : text('所选位置', 'Selected point') }} ·
            {{ position[0].toFixed(4) }}, {{ position[1].toFixed(4) }}
          </output>
        </div>
      </template>
    </FluentControlExample>
    <p>{{ text(
      '岛屿轮廓是本地 GeoJSON 示例数据，位置按 [经度, 纬度] 排列。此示意图不需要地图服务或 API 密钥。',
      'The fictional islands use local GeoJSON, with positions in [longitude, latitude] order. No map service or API key is required.'
    ) }}</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentButton, FluentControlExample, FluentMapControl, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const map = ref(null)
const origin = [120, 30]
const zoom = ref(11)
const showRoute = ref(true)
const islands = {
  type: 'MultiPolygon',
  coordinates: [
    [[
      [119.84, 30.005], [119.886, 30.043], [119.931, 30.039], [119.97, 30.074],
      [120.014, 30.046], [120.03, 30.023], [120.076, 30.034], [120.138, 29.996],
      [120.094, 29.964], [120.032, 29.953], [120.008, 29.974], [119.959, 29.933],
      [119.915, 29.967], [119.901, 29.991], [119.868, 29.987], [119.84, 30.005]
    ], [
      [119.975, 30.01], [119.987, 29.989], [120.016, 29.997], [120.004, 30.017], [119.975, 30.01]
    ]],
    [[[120.084, 30.07], [120.12, 30.078], [120.151, 30.04], [120.104, 30.046], [120.084, 30.07]]],
    [[[119.819, 29.964], [119.87, 29.954], [119.894, 29.917], [119.83, 29.927], [119.819, 29.964]]]
  ]
}
const trail = [
  [119.954, 29.947], [119.939, 29.981], [119.954, 30.001], [119.95, 30.022],
  [119.974, 30.045], [120.006, 30.03], [120.024, 30.011], [120.055, 30.002]
]
const selected = ref(0)
const position = ref(trail[0])
const markers = computed(() => [
  { position: trail[0], label: text('码头', 'Pier') },
  { position: trail[4], label: text('观景台', 'Lookout') },
  { position: trail[7], label: text('灯塔', 'Lighthouse') }
].map((marker, i) => ({ ...marker, color: i === selected.value ? '#c94f21' : 'var(--accent)' })))

function selectStop(marker, index) {
  selected.value = index
  position.value = marker.position
}

function selectPosition(point) {
  selected.value = -1
  position.value = point
}

function reset() {
  map.value.setView(origin, 11)
  selectStop(markers.value[0], 0)
}

const source = computed(() => `<FluentMapControl :center="[120, 30]" :zoom="11"
  :geo-json="{ type: 'Polygon', coordinates: [[
    [119.9, 30], [119.97, 30.07], [120.11, 30],
    [119.95, 29.93], [119.9, 30]
  ]] }"
  :markers="[
    { position: [119.954, 29.947], label: '${text('码头', 'Pier')}' },
    { position: [120.055, 30.002], label: '${text('灯塔', 'Lighthouse')}' }
  ]"
  :route="[[119.954, 29.947], [119.974, 30.045], [120.055, 30.002]]"
/>`)
</script>

<style scoped>
.map-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { font-size: 14px; color: var(--text-secondary); margin: 8px 0; }
.preview { display: grid; width: 100%; min-width: 0; gap: 14px; }
.controls { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.controls span, output { font-size: 13px; font-variant-numeric: tabular-nums; color: var(--text-secondary); }
.controls span { margin-inline-start: auto; }
</style>
