<template>
  <div class="scroll-view-demo">
    <h1>{{ text('ScrollView 滚动视图', 'ScrollView') }}</h1>
    <p>{{ text(
      '聚焦图片后按方向键移动，按 + 或 − 缩放，按 0 还原。也可以按住 Ctrl 滚动鼠标滚轮。',
      'Focus the image and use the arrow keys to move, + or − to zoom, and 0 to reset. You can also hold Ctrl while scrolling.'
    ) }}</p>

    <FluentControlExample id="FluentScrollView" :header-text="text('双轴滚动与缩放', 'Pan and zoom')" :source-code="imageCode">
      <template #example>
        <div class="photo">
          <FluentScrollView ref="viewer" v-model:zoom-factor="zoom" zoom-mode="enabled"
            :min-zoom-factor="0.5" :max-zoom-factor="3" :label="text('照片预览', 'Photo preview')"
            @view-changed="state = $event">
            <img :src="photo" :alt="text('昔涟插画', 'Cyrene illustration')" width="960" height="540" />
          </FluentScrollView>
          <div class="tools">
            <FluentButton size="sm" variant="secondary" :disabled="zoom <= 0.5"
              :aria-label="text('缩小', 'Zoom out')" @click="viewer.zoomBy(-0.25)">−</FluentButton>
            <output>{{ Math.round(zoom * 100) }}%</output>
            <FluentButton size="sm" variant="secondary" :disabled="zoom >= 3"
              :aria-label="text('放大', 'Zoom in')" @click="viewer.zoomBy(0.25)">+</FluentButton>
            <FluentButton size="sm" variant="secondary" @click="viewer.zoomTo(1)">100%</FluentButton>
            <FluentButton size="sm" @click="viewer.scrollTo(state.scrollableWidth / 2, state.scrollableHeight / 2)">
              {{ text('居中', 'Center') }}
            </FluentButton>
            <span v-if="state">X {{ Math.round(state.horizontalOffset) }} · Y {{ Math.round(state.verticalOffset) }}</span>
          </div>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentAnnotatedScrollBar"
      :header-text="text('AnnotatedScrollBar 分区滚动条', 'AnnotatedScrollBar')" :source-code="sectionsCode">
      <template #example>
        <div class="directory">
          <FluentScrollView id="city-list" :label="text('城市列表', 'City directory')" horizontal-scroll-mode="disabled">
            <section v-for="group in groups" :key="group.letter" class="city-group">
              <h2>{{ group.letter }}</h2>
              <div v-for="city in group.cities" :key="city[1]">{{ text(...city) }}</div>
            </section>
          </FluentScrollView>
          <FluentAnnotatedScrollBar target="#city-list" :labels="labels" :label="text('首字母索引', 'City index')">
            <template #detail="{ label }">
              {{ label }} · {{ text(...groups.find(group => group.letter === label).cities[0]) }}
            </template>
          </FluentAnnotatedScrollBar>
        </div>
      </template>
      <template #options>
        <p>{{ text(
          '点击字母跳到对应分区。悬停在滑轨上预览城市，或拖动滑块快速浏览。',
          'Select a letter to jump to a section. Hover over the track to preview cities, or drag the thumb to browse.'
        ) }}</p>
        <p>{{ text(
          '选中滚动条后，按上下键逐行移动，按 Home 或 End 跳到首尾。',
          'Focus the scroll bar and use Up or Down to move one row, or Home and End to jump to the edges.'
        ) }}</p>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FluentAnnotatedScrollBar, FluentButton, FluentControlExample, FluentScrollView } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const viewer = ref(null)
const zoom = ref(1)
const state = ref(null)
const photo = import.meta.env.BASE_URL + 'images/Cyrene03.webp'
const groups = [
  { letter: 'A', cities: [['阿姆斯特丹', 'Amsterdam'], ['安卡拉', 'Ankara'], ['雅典', 'Athens'], ['奥克兰', 'Auckland']] },
  { letter: 'B', cities: [['巴塞罗那', 'Barcelona'], ['北京', 'Beijing'], ['柏林', 'Berlin'], ['波士顿', 'Boston']] },
  { letter: 'C', cities: [['开罗', 'Cairo'], ['成都', 'Chengdu'], ['芝加哥', 'Chicago'], ['重庆', 'Chongqing']] },
  { letter: 'D', cities: [['大连', 'Dalian'], ['丹佛', 'Denver'], ['迪拜', 'Dubai'], ['都柏林', 'Dublin']] },
  { letter: 'F', cities: [['佛罗伦萨', 'Florence'], ['法兰克福', 'Frankfurt'], ['福冈', 'Fukuoka'], ['福州', 'Fuzhou']] },
  { letter: 'H', cities: [['海口', 'Haikou'], ['汉堡', 'Hamburg'], ['杭州', 'Hangzhou'], ['赫尔辛基', 'Helsinki']] }
]
const labels = groups.map(({ letter }, i) => ({ label: letter, offset: i * 200 }))

const imageCode = `<FluentScrollView
  ref="viewer" v-model:zoom-factor="zoom" zoom-mode="enabled"
  :min-zoom-factor="0.5" :max-zoom-factor="3" style="height: 280px"
>
  <img src="${photo}" width="960" height="540" />
</FluentScrollView>
<button @click="viewer.zoomBy(0.25)">+</button>
<button @click="viewer.scrollTo(0, 0)">↖</button>`

const sectionsCode = `<div style="display:flex; height:200px">
  <FluentScrollView id="sections" style="flex:1">
    <section v-for="letter in ['A','B','C']" :key="letter" style="height:200px">
      {{ letter }}
    </section>
  </FluentScrollView>
  <FluentAnnotatedScrollBar target="#sections"
    :labels="[{label:'A',offset:0}, {label:'B',offset:200}, {label:'C',offset:400}]"
  />
</div>`
</script>

<style scoped>
.scroll-view-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { font-size: 14px; color: var(--text-secondary); margin: 8px 0 16px; }
.photo, .directory { min-width: 0; width: 100%; }
.photo .fluent-scroll-view, .directory .fluent-scroll-view {
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--bg-base);
}
.photo .fluent-scroll-view { height: 280px; }
.photo img { display: block; max-width: none; object-fit: cover; }
.tools {
  margin-top: 12px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.tools output { min-width: 44px; text-align: center; }
.tools span { margin-inline-start: auto; }
.directory { display: flex; gap: 4px; height: 200px; }
.directory .fluent-scroll-view { flex: 1; scrollbar-width: none; }
.directory .fluent-annotated-scroll-bar { width: 52px; }
.city-group > * {
  height: 40px;
  line-height: 40px;
  font-size: 14px;
  padding-inline: 14px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.city-group h2 { color: var(--accent); background: var(--bg-hover); }
</style>
