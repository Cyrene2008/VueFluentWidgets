<template>
  <div class="ink-demo">
    <h1>{{ text('InkCanvas 手写画布', 'InkCanvas') }}</h1>
    <p>{{ text('用鼠标、触控笔或手指在画布上书写。画布获得焦点后，可用 Ctrl+Z 撤销、Ctrl+Y 重做。',
      'Draw with a mouse, pen or touch. Focus the canvas to undo with Ctrl+Z or redo with Ctrl+Y.') }}</p>
    <FluentControlExample id="FluentInkCanvas" :header-text="text('签名与批注', 'Signatures and notes')" :source-code="example">
      <template #example>
        <div class="workspace">
          <FluentInkToolbar id="FluentInkToolbar" v-model:tool="tool" v-model:color="color" v-model:size="size"
            v-bind="history" :can-clear="strokes.length > 0"
            @undo="canvas.undo()" @redo="canvas.redo()" @clear="canvas.clear()" />
          <FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size"
            :label="text('签名与批注', 'Signatures and notes')" @history-change="history = $event" />
          <div class="actions">
            <span>{{ text('笔迹数', 'Strokes') }}: {{ strokes.length }}</span>
            <FluentButton :disabled="!strokes.length" @click="save">{{ text('保存为 PNG', 'Save PNG') }}</FluentButton>
          </div>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FluentButton, FluentControlExample, FluentInkCanvas, FluentInkToolbar } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const canvas = ref(null)
const strokes = ref([])
const history = ref({ canUndo: false, canRedo: false })
const tool = ref('pen')
const color = ref('#2484df')
const size = ref(5)

function save() {
  const link = document.createElement('a')
  link.download = 'ink.png'
  link.href = canvas.value.toDataURL()
  link.click()
}

const example = `<script setup>
import { ref } from 'vue'
import { FluentInkCanvas, FluentInkToolbar } from 'vue-fluent-widgets'
const canvas = ref(null)
const strokes = ref([])
const history = ref({ canUndo: false, canRedo: false })
const tool = ref('pen')
const color = ref('#2484df')
const size = ref(5)
<\/script>

<template>
  <FluentInkToolbar v-model:tool="tool" v-model:color="color" v-model:size="size"
    v-bind="history" :can-clear="strokes.length > 0"
    @undo="canvas.undo()" @redo="canvas.redo()" @clear="canvas.clear()" />
  <FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color"
    :size="size" @history-change="history = $event" />
</template>`
</script>

<style scoped>
.ink-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; }
p { margin: 8px 0 16px; color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
.workspace { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; gap: 14px; }
.fluent-ink-toolbar { justify-self: center; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: space-between; align-items: center; font-size: 13px; color: var(--text-secondary); }
</style>
