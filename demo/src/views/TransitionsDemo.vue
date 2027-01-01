<template>
  <div class="transitions-demo">
    <div class="page-header">
      <h1>{{ text('过渡动画', 'Transitions') }}</h1>
      <p>{{ text('页面转场提示导航方向，共享元素转场让同一张照片在两种布局间平滑移动。系统开启减少动态效果时会直接切换。', 'Page transitions show the direction of navigation. Connected animation moves the same photo between layouts. Both switch instantly when reduced motion is enabled.') }}</p>
    </div>

    <FluentControlExample id="FluentPageTransition" :header-text="text('页面转场', 'Page transitions')" :source-code="pageCode">
      <template #example>
        <div class="page-stage" aria-live="polite">
          <FluentPageTransition :effect="effect" :reverse="!details">
            <section :key="details ? 'details' : 'list'">
              <FluentIcon :icon="details ? 'document-text-24-regular' : 'folder-24-regular'" :width="32" />
              <strong>{{ details ? text('旅行清单', 'Packing list') : text('我的笔记', 'My notes') }}</strong>
              <span>{{ details ? text('相机、雨伞、充电器', 'Camera, umbrella, charger') : text('1 篇笔记', '1 note') }}</span>
            </section>
          </FluentPageTransition>
          <FluentButton @click="details = !details">{{ details ? text('返回', 'Back') : text('打开笔记', 'Open note') }}</FluentButton>
        </div>
      </template>
      <template #options>
        <label>{{ text('转场效果', 'Effect') }}
          <select v-model="effect">
            <option v-for="(label, value) in effects" :key="value" :value="value">{{ text(label, value) }}</option>
          </select>
        </label>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentConnectedAnimation" :header-text="text('共享元素转场', 'Connected animation')" :source-code="connectedCode">
      <template #example>
        <div class="album">
          <FluentConnectedAnimation :transition-key="expanded" :duration="duration">
            <div :key="expanded" class="album-view" :class="{ expanded }">
              <div class="cover" data-connected="cover" aria-hidden="true"></div>
              <div>
                <strong>{{ text('日落时分', 'At sunset') }}</strong>
                <p>{{ expanded ? text('湖畔的最后一缕阳光', 'Last light on the lake') : text('风景相册', 'Landscapes') }}</p>
              </div>
            </div>
          </FluentConnectedAnimation>
          <FluentButton type="button" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? text('返回相册', 'Back to album') : text('查看照片', 'View photo') }}
          </FluentButton>
        </div>
      </template>
      <template #options>
        <label>{{ text('动画时长', 'Duration') }} · {{ duration }} ms
          <input v-model.number="duration" type="range" min="0" max="800" step="50" />
        </label>
      </template>
    </FluentControlExample>

    <FluentControlExample
      :header-text="text('淡入淡出', 'Fade')"
      :source-code="fadeCode"
    >
      <template #example>
        <div class="demo-row">
          <FluentButton @click="showFade = !showFade">{{ text('切换淡入淡出', 'Toggle fade') }}</FluentButton>
          <Transition name="fade">
            <div v-if="showFade" class="transition-box">{{ text('淡入淡出效果', 'Fade') }}</div>
          </Transition>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample 
      :header-text="text('滑动', 'Slide')"
      :source-code="slideCode"
    >
      <template #example>
        <div class="demo-row">
          <FluentButton @click="showSlide = !showSlide">{{ text('切换滑动', 'Toggle slide') }}</FluentButton>
          <Transition name="slide">
            <div v-if="showSlide" class="transition-box">{{ text('滑动效果', 'Slide') }}</div>
          </Transition>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample 
      :header-text="text('缩放', 'Scale')"
      :source-code="scaleCode"
    >
      <template #example>
        <div class="demo-row">
          <FluentButton @click="showScale = !showScale">{{ text('切换缩放', 'Toggle scale') }}</FluentButton>
          <Transition name="scale">
            <div v-if="showScale" class="transition-box">{{ text('缩放效果', 'Scale') }}</div>
          </Transition>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample 
      :header-text="text('组合动画', 'Combined')"
      :source-code="combinedCode"
    >
      <template #example>
        <div class="demo-row">
          <FluentButton @click="showCombined = !showCombined">{{ text('切换组合动画', 'Toggle combined') }}</FluentButton>
          <Transition name="combined">
            <div v-if="showCombined" class="transition-box">{{ text('组合动画效果', 'Combined') }}</div>
          </Transition>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FluentButton, FluentConnectedAnimation, FluentControlExample, FluentIcon, FluentPageTransition } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const effect = ref('slide')
const effects = { entrance: '进入', 'drill-in': '前钻', slide: '滑动', fade: '淡入淡出', none: '无动画' }
const details = ref(false)
const expanded = ref(false)
const duration = ref(350)
const connectedCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentButton, FluentConnectedAnimation } from 'vue-fluent-widgets'
const expanded = ref(false)
<\/script>

<template>
  <FluentConnectedAnimation :transition-key="expanded" :duration="${duration.value}">
    <div :key="expanded" data-connected="cover" :style="{
      width: expanded ? '100%' : '84px', aspectRatio: '7 / 4',
      background: 'linear-gradient(#7b75ad, #ffb287)', borderRadius: '8px'
    }"></div>
  </FluentConnectedAnimation>
  <FluentButton type="button" :aria-expanded="expanded" @click="expanded = !expanded">
    {{ expanded ? '${text('返回相册', 'Back to album')}' : '${text('查看照片', 'View photo')}' }}
  </FluentButton>
</template>`)
const pageCode = computed(() => `<script setup>
import { ref } from 'vue'
import { FluentButton, FluentPageTransition } from 'vue-fluent-widgets'
const details = ref(false)
<\/script>

<template>
  <FluentPageTransition effect="${effect.value}" :reverse="!details">
    <section :key="details ? 'details' : 'list'">{{ details ? '${text('旅行清单', 'Packing list')}' : '${text('我的笔记', 'My notes')}' }}</section>
  </FluentPageTransition>
  <FluentButton @click="details = !details">{{ details ? '${text('返回', 'Back')}' : '${text('打开笔记', 'Open note')}' }}</FluentButton>
</template>`)

const showFade = ref(false)
const showSlide = ref(false)
const showScale = ref(false)
const showCombined = ref(false)

const fadeCode = computed(() => `<Transition name="fade">
  <div v-if="show" class="transition-box">${text('淡入淡出效果', 'Fade')}</div>
</Transition>

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}`)

const slideCode = computed(() => `<Transition name="slide">
  <div v-if="show" class="transition-box">${text('滑动效果', 'Slide')}</div>
</Transition>

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}`)

const scaleCode = computed(() => `<Transition name="scale">
  <div v-if="show" class="transition-box">${text('缩放效果', 'Scale')}</div>
</Transition>

.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  transform: scale(0.9);
  opacity: 0;
}`)

const combinedCode = computed(() => `<Transition name="combined">
  <div v-if="show" class="transition-box">${text('组合动画效果', 'Combined')}</div>
</Transition>

.combined-enter-active,
.combined-leave-active {
  transition: all 0.3s ease;
}

.combined-enter-from,
.combined-leave-to {
  transform: translateY(-20px) scale(0.9);
  opacity: 0;
}`)
</script>

<style scoped>
.transitions-demo {
  max-width: 800px;
}

.page-stage, .page-stage section { display: grid; justify-items: center; gap: 8px; }
.page-stage { width: 100%; overflow: clip; padding: 16px; gap: 18px; }
.page-stage section { color: var(--accent); }
.page-stage strong { font-size: 18px; color: var(--text-primary); }
.page-stage span { color: var(--text-secondary); font-size: 14px; }
.album { display: grid; gap: 18px; width: min(100%, 340px); }
.album > button { justify-self: start; }
.album-view { display: flex; align-items: center; gap: 12px; }
.album-view.expanded { display: grid; }
.album-view p { color: var(--text-secondary); font-size: 13px; margin: 4px 0 0; }
.cover {
  width: 84px;
  aspect-ratio: 7 / 4;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-4);
  background:
    linear-gradient(16deg, #30305c 23%, transparent 23.5%),
    linear-gradient(-23deg, #555381 31%, transparent 31.5%),
    linear-gradient(180deg, transparent 63%, #e8a48e 63%, #7874b4),
    radial-gradient(circle at 64% 48%, #fff2c4 0 10%, transparent 10.5%),
    linear-gradient(#7b75ad, #ffb287 62%);
}
.expanded .cover { width: 100%; }
input[type=range] { accent-color: var(--accent); max-width: 100%; }
label { display: grid; gap: 6px; font-size: 14px; }
select { padding: 7px; background: var(--bg-card-solid); color: var(--text-primary); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); }

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.page-header p {
  color: var(--text-secondary);
  font-size: 14px;
}

.transition-box {
  padding: 20px;
  background: var(--accent);
  color: white;
  border-radius: var(--radius-md);
  margin-left: 20px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  transform: scale(0.9);
  opacity: 0;
}

.combined-enter-active,
.combined-leave-active {
  transition: all 0.3s ease;
}

.combined-enter-from,
.combined-leave-to {
  transform: translateY(-20px) scale(0.9);
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .transition-box { transition: none; }
}
</style>
