<template>
  <div class="range-tags-demo">
    <h1>{{ text('区间滑块与标签输入', 'RangeSlider & TagInput') }}</h1>
    <p>{{ text('设置两个筛选边界，或用标签整理一组关键词。', 'Set both ends of a filter or collect keywords as tags.') }}</p>

    <FluentControlExample id="FluentRangeSlider" :header-text="text('RangeSlider 区间滑块', 'RangeSlider')" :source-code="rangeCode">
      <template #example>
        <div class="sample">
          <FluentRangeSlider v-model="range" :label="text('时长（分钟）', 'Duration (minutes)')"
            :min="0" :max="120" :step="5" :disabled="rangeDisabled" />
          <div class="durations">
            <span v-for="duration in durations" :key="duration" :class="{ match: includes(duration) }">
              {{ duration }} {{ text('分钟', 'min') }}
            </span>
          </div>
          <output>{{ text('符合条件的课程：', 'Matching lessons: ') }}{{ durations.filter(includes).length }} / {{ durations.length }}</output>
        </div>
      </template>
      <template #options>
        <FluentToggleSwitch v-model="rangeDisabled" :label="text('禁用', 'Disabled')" />
        <p>{{ text('拖动两端或点击滑轨。按 Tab 选择滑块，方向键微调，Home 和 End 移至可选边界。',
          'Drag either thumb or click the track. Use Tab to select a thumb, arrow keys to adjust it, or Home and End to reach its limits.') }}</p>
        <FluentButton size="sm" variant="secondary" @click="range = [20, 60]">{{ text('重置范围', 'Reset range') }}</FluentButton>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentTagInput" :header-text="text('TagInput 标签输入', 'TagInput')" :source-code="tagsCode">
      <template #example>
        <FluentTagInput v-model="tags" class="sample" :label="text('课程标签', 'Lesson tags')" :max-tags="5" :disabled="tagsDisabled" />
      </template>
      <template #options>
        <FluentToggleSwitch v-model="tagsDisabled" :label="text('禁用', 'Disabled')" />
        <p>{{ text('按回车或逗号添加，或粘贴多行关键词。重复项只保留一次。输入框为空时，按退格删除最后一个标签。',
          'Press Enter or comma to add a tag, or paste multiple lines. Duplicates are skipped. Backspace removes the last tag when the field is empty.') }}</p>
        <FluentButton size="sm" variant="secondary" :disabled="tagsDisabled || tags.length >= 5 || tags.includes('CSS')"
          @click="tags = [...tags, 'CSS']">{{ text('添加 CSS', 'Add CSS') }}</FluentButton>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FluentButton, FluentControlExample, FluentRangeSlider, FluentTagInput, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const range = ref([20, 60])
const rangeDisabled = ref(false)
const durations = [10, 20, 30, 45, 60, 90, 120]
const includes = value => value >= range.value[0] && value <= range.value[1]
const tags = ref(['Vue', 'Fluent'])
const tagsDisabled = ref(false)

const rangeCode = `<script setup>
import { ref } from 'vue'
import { FluentRangeSlider } from 'vue-fluent-widgets'
const range = ref([20, 60])
<\/script>

<template>
  <FluentRangeSlider v-model="range" label="Duration (min)" :min="0" :max="120" :step="5" />
</template>`
const tagsCode = `<script setup>
import { ref } from 'vue'
import { FluentTagInput } from 'vue-fluent-widgets'
const tags = ref(['Vue', 'Fluent'])
<\/script>

<template>
  <FluentTagInput v-model="tags" label="Lesson tags" :max-tags="5" />
</template>`
</script>

<style scoped>
.range-tags-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 10px 0 16px; font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
.sample { width: 100%; min-width: 0; }
.durations { display: flex; flex-wrap: wrap; gap: 6px; margin-block: 16px 10px; }
.durations span {
  padding: 4px 8px; border-radius: var(--radius-sm); background: var(--bg-hover);
  font-size: 13px; color: var(--text-muted); text-decoration: line-through;
}
.durations .match { color: var(--text-on-accent); background: var(--accent); text-decoration: none; }
output { font-size: 13px; color: var(--text-secondary); }
</style>
