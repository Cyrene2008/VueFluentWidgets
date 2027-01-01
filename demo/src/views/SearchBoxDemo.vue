<template>
  <div class="search-demo">
    <h1>{{ text('SearchBox 搜索框', 'SearchBox') }}</h1>
    <p>{{ text('按 Enter 或点击箭头，按中英文名称查找组件。按 Esc 清除。', 'Press Enter or click the arrow to search components by name. Escape clears the query.') }}</p>
    <FluentControlExample id="FluentSearchBox" :header-text="text('搜索组件目录', 'Search the catalog')" :source-code="basicCode">
      <template #example>
        <div class="demo-column">
          <FluentSearchBox v-model="query" :label="text('组件名称', 'Component name')" :placeholder="text('例如：表格、地图', 'Try Table or Map')"
            show-submit :loading="loading" :readonly="locked" :show-empty="!!submitted && !matches.length"
            @submit="submitted = $event.trim()" @input="submitted = ''" />
          <template v-if="submitted && matches.length && !loading">
            <output>{{ text('匹配组件：', 'Matches: ') }}{{ matches.length }}</output>
            <router-link v-for="item in matches.slice(0, 6)" :key="item.name" :to="item.docsRoute">
              {{ item.name }} {{ text(item.chineseName, '') }}
            </router-link>
          </template>
        </div>
      </template>
      <template #options>
        <FluentToggleSwitch v-model="locked" :label="text('只读', 'Read only')" />
        <FluentToggleSwitch v-model="loading" :label="text('显示加载状态', 'Show loading state')" />
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentControlExample, FluentSearchBox, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'
import { componentCatalog } from '../data/componentCatalog.js'

const { text } = useDemoLocale()
const query = ref('Map')
const submitted = ref(query.value)
const loading = ref(false)
const locked = ref(false)
const matches = computed(() => {
  const value = submitted.value.toLowerCase()
  return componentCatalog.filter(item => item.searchText.includes(value))
})

const basicCode = `<FluentSearchBox v-model="query" label="Search" show-submit
  :loading="loading" :show-empty="!!submitted && !matches.length"
  @submit="submitted = $event.trim()" @input="submitted = ''" />`
</script>

<style scoped>
.search-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 10px 0 16px; line-height: 1.6; }
p, output { color: var(--text-secondary); font-size: 14px; }
.demo-column { display: grid; gap: 10px; width: min(100%, 440px); min-width: 0; }
a { color: var(--text-primary); overflow-wrap: anywhere; text-underline-offset: 3px; }
</style>
