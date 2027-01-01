<template>
  <div class="material-demo-page">
    <div class="page-header">
      <h1>{{ text('材质系统', 'Materials') }}</h1>
      <p>{{ text(
        '切换壁纸观察云母的底色，移动图片查看亚克力的实时模糊，或调节液态玻璃的边缘折射。',
        'Change the wallpaper to tint Mica, pan an image behind Acrylic, or adjust the edge refraction of Liquid Glass.'
      ) }}</p>
    </div>

    <FluentControlExample id="FluentMica" :header-text="text('Mica 云母', 'Mica')" :source-code="micaCode">
      <template #example>
        <div class="material-scene" :style="{ backgroundImage: 'url(' + wallpaper + ')' }">
          <FluentMica class="mica-window" radius="12px" :variant="micaVariant"
            :wallpaper="wallpaper" :active="micaActive" :blur-amount="micaBlur">
            <h3><FluentIcon icon="palette" />{{ text('个性化', 'Personalization') }}</h3>
            <p>{{ text('选择应用壁纸', 'Choose an app wallpaper') }}</p>
            <div class="wallpaper-options">
              <button v-for="(image, index) in wallpapers" :key="image" type="button"
                :aria-label="text('壁纸 ', 'Wallpaper ') + (index + 1)" :aria-pressed="image === wallpaper"
                @click="wallpaper = image">
                <img :src="image" alt="" />
                <FluentIcon v-if="image === wallpaper" icon="check" :width="18" />
              </button>
            </div>
          </FluentMica>
        </div>
      </template>
      <template #options>
        <div class="lens-controls">
          <FluentSegmented v-model="micaVariant" :items="[{ label: 'Mica', value: 'base' }, { label: 'Mica Alt', value: 'alt' }]" />
          <FluentToggle v-model="micaActive" :label="text('窗口处于活动状态', 'Active window')" />
          <FluentSlider v-model="micaBlur" :disabled="!micaActive" :max="64" :label="text('壁纸模糊 (px)', 'Wallpaper blur (px)')" />
          <p>{{ text('云母只取壁纸的颜色。Mica Alt 的颜色更浓，窗口失焦时两者都变为纯色。',
            'Mica draws only from the wallpaper. Mica Alt has a stronger tint. Both turn solid when inactive.') }}</p>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentAcrylic" :header-text="text('Acrylic 亚克力', 'Acrylic')" :source-code="acrylicCode">
      <template #example>
        <div class="material-scene acrylic-scene">
          <img class="pan-image" :src="wallpapers[photo]" alt="" :style="{ left: -pan + '%' }" />
          <FluentAcrylic class="photo-toolbar" radius="10px" :blur-amount="acrylicBlur"
            :tint-opacity="tint / 100" :luminosity-opacity="light / 100" :noise-opacity="grain ? 0.06 : 0">
            <button type="button" :aria-label="text('上一张', 'Previous image')" @click="changePhoto(-1)">
              <FluentIcon icon="chevron-left-20-regular" />
            </button>
            <span>{{ text('照片', 'Photo') }} {{ photo + 1 }} / {{ wallpapers.length }}</span>
            <button type="button" :aria-label="text('下一张', 'Next image')" @click="changePhoto(1)">
              <FluentIcon icon="chevron-right-20-regular" />
            </button>
          </FluentAcrylic>
        </div>
      </template>
      <template #options>
        <div class="lens-controls">
          <FluentSlider v-model="pan" :label="text('移动背景 (%)', 'Pan image (%)')" />
          <FluentSlider v-model="acrylicBlur" :max="60" :label="text('背景模糊 (px)', 'Backdrop blur (px)')" />
          <FluentSlider v-model="tint" :label="text('着色不透明度 (%)', 'Tint opacity (%)')" />
          <FluentSlider v-model="light" :label="text('亮度层强度 (%)', 'Luminosity (%)')" />
          <FluentToggle v-model="grain" :label="text('噪点纹理', 'Fine grain')" />
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentLiquidGlass" :header-text="text('Liquid Glass 液态玻璃', 'Liquid Glass')" :source-code="lensCode">
      <template #example>
        <div class="lens-scene">
          <FluentLiquidGlass variant="clear" radius="32px" class="lens-preview"
            :blur="blur" :refraction="refraction" :refraction-strength="strength"
            :dispersion="dispersion" :pointer-tracking="tracking" :animated="false">
            <strong>Liquid Glass</strong>
          </FluentLiquidGlass>
        </div>
      </template>
      <template #options>
        <div class="lens-controls">
          <FluentToggle v-model="refraction" :label="text('边缘折射', 'Edge refraction')" />
          <FluentSlider v-model="strength" :disabled="!refraction" :max="32" :label="text('折射强度 (px)', 'Strength (px)')" />
          <FluentSlider v-model="blur" :max="20" :label="text('背景模糊 (px)', 'Blur (px)')" />
          <FluentToggle v-model="dispersion" :label="text('色散', 'Dispersion')" :disabled="!refraction || !strength" />
          <FluentToggle v-model="tracking" :label="text('高光跟随指针', 'Follow pointer')" />
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentMaterialBackdrop" :header-text="text('材质对比', 'Compare materials')" :source-code="comparisonCode">
      <template #example>
        <div class="material-comparison">
          <div class="material-card">
            <FluentCard material="solid" class="demo-card">
              <h3>Solid</h3>
              <p>{{ text('不透明背景', 'Opaque background') }}</p>
            </FluentCard>
            <span class="material-label">Solid</span>
          </div>
          
          <div class="material-card">
            <FluentCard material="acrylic" class="demo-card">
              <h3>Acrylic</h3>
              <p>{{ text('半透明模糊与噪点纹理', 'Frosted blur and fine grain') }}</p>
            </FluentCard>
            <span class="material-label">Acrylic</span>
          </div>
          
          <div class="material-card">
            <FluentCard material="mica" :wallpaper="asset('images/Cyrene01.webp')" class="demo-card">
              <h3>Mica</h3>
              <p>{{ text('使用应用壁纸着色', 'Tinted by the app wallpaper') }}</p>
            </FluentCard>
            <span class="material-label">Mica</span>
          </div>
          
          <div class="material-card">
            <FluentMaterialBackdrop material="liquid-glass" radius="12px" class="demo-card">
              <h3>Liquid Glass</h3>
              <p>{{ text('折射、色散与动态高光', 'Refraction, dispersion and moving highlights') }}</p>
            </FluentMaterialBackdrop>
            <span class="material-label">Liquid Glass</span>
          </div>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample :header-text="text('液态玻璃变体', 'Glass variants')" :source-code="glassCode">
      <template #example>
        <div class="glass-variants">
          <div class="glass-variant-item">
            <img :src="asset('images/Cyrene01.webp')" alt="" class="glass-bg-image" />
            <FluentLiquidGlass variant="clear" class="glass-overlay">
              <h3>Clear</h3>
              <p>{{ text('透明折射玻璃', 'Clear glass with refracted edges') }}</p>
            </FluentLiquidGlass>
          </div>
          
          <div class="glass-variant-item">
            <img :src="asset('images/Cyrene02.webp')" alt="" class="glass-bg-image" />
            <FluentLiquidGlass variant="light" class="glass-overlay">
              <h3>Light</h3>
              <p>{{ text('移动指针查看高光', 'Move the pointer to see the highlight') }}</p>
            </FluentLiquidGlass>
          </div>
          
          <div class="glass-variant-item">
            <img :src="asset('images/Cyrene03.webp')" alt="" class="glass-bg-image" />
            <FluentLiquidGlass variant="accent" accent-color="#ea5ec1" class="glass-overlay">
              <h3>Accent</h3>
              <p>{{ text('使用主题色着色', 'Glass tinted with the accent color') }}</p>
            </FluentLiquidGlass>
          </div>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentSettingsCard" :header-text="text('材质卡片应用', 'Glass settings cards')" :source-code="cardCode">
      <template #example>
        <div class="material-cards">
          <FluentLiquidGlass :variant="darkMode ? 'dark' : 'light'" class="settings-card">
            <FluentSettingsCard :title="text('外观设置', 'Appearance')" :description="text('切换这张卡片的玻璃颜色', 'Change the tint of this card')" icon="paint-brush-20-regular">
              <FluentToggle v-model="darkMode" :label="text('深色模式', 'Dark mode')" />
            </FluentSettingsCard>
          </FluentLiquidGlass>
          
          <FluentLiquidGlass variant="dark" class="settings-card">
            <FluentSettingsCard :title="text('通知设置', 'Notifications')" :description="text('管理通知偏好', 'Manage notification preferences')" icon="alert-20-regular">
              <FluentToggle v-model="notifications" :label="text('启用通知', 'Enable notifications')" />
            </FluentSettingsCard>
          </FluentLiquidGlass>
        </div>
      </template>
    </FluentControlExample>

    <FluentControlExample id="FluentThemeWrapper" :header-text="text('ThemeWrapper 局部主题', 'ThemeWrapper')" :source-code="wrapperCode">
      <template #example>
        <FluentThemeWrapper class="local-theme" :theme="localDark ? 'dark' : 'light'" accent-color="#7952b3">
          <FluentToggle v-model="localDark" :label="text('只切换此区域的深色模式', 'Dark mode for this section only')" />
        </FluentThemeWrapper>
      </template>
    </FluentControlExample>

    <FluentControlExample :header-text="text('使用方式', 'Usage')" :source-code="usageCode">
      <template #example>
        <div class="usage-section">
          <h3>1. {{ text('Liquid Glass 组件', 'Liquid Glass component') }}</h3>
          <pre><code>&lt;FluentLiquidGlass variant="light" :blur="3" :opacity="0.35"&gt;
  &lt;h3&gt;{{ text('标题', 'Title') }}&lt;/h3&gt;
  &lt;p&gt;{{ text('内容', 'Content') }}&lt;/p&gt;
&lt;/FluentLiquidGlass&gt;</code></pre>
          
          <h3>2. {{ text('变体选项', 'Variants') }}</h3>
          <ul>
            <li><code>light</code> — {{ text('浅色玻璃', 'Light glass') }}</li>
            <li><code>dark</code> — {{ text('深色玻璃', 'Dark glass') }}</li>
            <li><code>colored</code> — {{ text('彩色渐变玻璃', 'Multicolor gradient') }}</li>
            <li><code>accent</code> — {{ text('主题色玻璃', 'Accent tint') }}</li>
            <li><code>clear</code> — {{ text('近乎透明的折射玻璃', 'Nearly transparent glass with refraction') }}</li>
          </ul>
          
          <h3>3. {{ text('属性', 'Props') }}</h3>
          <ul>
            <li><code>blur</code> — {{ text('背景模糊半径，默认 3px', 'Background blur radius, default 3px') }}</li>
            <li><code>opacity</code> — {{ text('着色层不透明度（0–1），默认值随变体而定', 'Tint opacity (0–1), defaults vary by variant') }}</li>
            <li><code>refraction</code> / <code>refraction-strength</code> — {{ text('边缘折射，默认开启，强度 16px', 'Edge refraction, on by default at 16px') }}</li>
            <li><code>dispersion</code> / <code>dispersion-strength</code> — {{ text('折射边缘的色散（0–1），默认开启，强度 0.5', 'Color separation at refracted edges (0–1), on by default at 0.5') }}</li>
            <li><code>animated</code> — {{ text('悬停和按下动画，默认开启', 'Hover and press animations, on by default') }}</li>
            <li><code>noise</code> — {{ text('噪点纹理，默认开启', 'Fine grain, on by default') }}</li>
            <li><code>pointer-tracking</code> — {{ text('高光跟随指针，默认开启', 'Highlight follows the pointer by default') }}</li>
            <li><code>accent-color</code> — {{ text('accent 变体的主题色', 'Tint for the accent variant') }}</li>
          </ul>
          <p>{{ text(
            '折射需要浏览器支持 SVG 背景滤镜。仅支持模糊时保留毛玻璃效果；不支持背景滤镜或系统要求减少透明度时使用纯色。',
            'Refraction requires SVG backdrop filters. Browsers that only support blur show frosted glass. The surface becomes opaque when backdrop filters are unavailable or the system requests reduced transparency.'
          ) }}</p>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  FluentAcrylic,
  FluentMica,
  FluentIcon,
  FluentSegmented,
  FluentLiquidGlass,
  FluentCard,
  FluentMaterialBackdrop,
  FluentSlider,
  FluentSettingsCard,
  FluentThemeWrapper,
  FluentToggle,
  FluentControlExample
} from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'
import { wallpapers } from '../composables/useDemoAppearance.js'

const { text } = useDemoLocale()
const darkMode = ref(false)
const localDark = ref(true)
const wrapperCode = `<FluentThemeWrapper :theme="dark ? 'dark' : 'light'" accent-color="#7952b3">
  <FluentToggle v-model="dark" label="Dark mode" />
</FluentThemeWrapper>`
const refraction = ref(true)
const strength = ref(16)
const blur = ref(1)
const dispersion = ref(true)
const tracking = ref(true)
const notifications = ref(true)
const asset = path => `${import.meta.env.BASE_URL}${path}`
const wallpaper = ref(wallpapers[0])
const micaVariant = ref('base')
const micaActive = ref(true)
const micaBlur = ref(32)
const photo = ref(1)
const pan = ref(50)
const acrylicBlur = ref(30)
const tint = ref(60)
const light = ref(35)
const grain = ref(true)
function changePhoto(step) {
  photo.value = (photo.value + step + wallpapers.length) % wallpapers.length
}

const micaCode = computed(() => `<FluentMica variant="${micaVariant.value}" wallpaper="${wallpaper.value}"
  :active="${micaActive.value}" :blur-amount="${micaBlur.value}" radius="12px">
  ${text('个性化', 'Personalization')}
</FluentMica>`)

const acrylicCode = computed(() => `<FluentAcrylic :blur-amount="${acrylicBlur.value}" :tint-opacity="${tint.value / 100}"
  :luminosity-opacity="${light.value / 100}" :noise-opacity="${grain.value ? 0.06 : 0}" radius="10px">
  ${text('照片', 'Photo')} ${photo.value + 1} / ${wallpapers.length}
</FluentAcrylic>`)

const lensCode = computed(() => `<FluentLiquidGlass
  variant="clear" radius="32px" :animated="false"
  :blur="${blur.value}" :refraction="${refraction.value}" :refraction-strength="${strength.value}"
  :dispersion="${dispersion.value}" :pointer-tracking="${tracking.value}"
>
  Liquid Glass
</FluentLiquidGlass>`)

const comparisonCode = `<FluentCard material="solid">Solid</FluentCard>
<FluentCard material="acrylic">Acrylic</FluentCard>
<FluentCard material="mica" wallpaper="/images/Cyrene01.webp">Mica</FluentCard>
<FluentMaterialBackdrop material="liquid-glass">
  Liquid Glass
</FluentMaterialBackdrop>`

const glassCode = computed(() => `<FluentLiquidGlass variant="clear">
  <h3>Clear</h3>
</FluentLiquidGlass>

<FluentLiquidGlass variant="light" :pointer-tracking="true">
  <h3>Light</h3>
  <!-- ${text('移动指针查看高光', 'Move the pointer to see the highlight')} -->
</FluentLiquidGlass>

<FluentLiquidGlass variant="accent" accent-color="#ea5ec1">
  <h3>Accent</h3>
</FluentLiquidGlass>`)

const cardCode = computed(() => `<FluentLiquidGlass :variant="darkMode ? 'dark' : 'light'">
  <FluentSettingsCard title="${text('外观设置', 'Appearance')}">
    <FluentToggle v-model="darkMode" label="${text('深色模式', 'Dark mode')}" />
  </FluentSettingsCard>
</FluentLiquidGlass>`)

const usageCode = computed(() => `<!-- ${text('基础用法', 'Basic usage')} -->
<FluentLiquidGlass variant="light">
  ${text('内容', 'Content')}
</FluentLiquidGlass>

<!-- ${text('自定义参数', 'Custom settings')} -->
<FluentLiquidGlass variant="dark" :blur="30" :opacity="0.8">
  ${text('内容', 'Content')}
</FluentLiquidGlass>`)
</script>

<style scoped>
.local-theme { padding: 20px; background: var(--bg-base); border-radius: var(--radius-md); }
.material-demo-page {
  max-width: 1000px;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
}

.page-header p {
  color: var(--text-secondary);
}

.material-scene {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 312px;
  padding: 18px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--bg-base) center / cover;
}

.mica-window, .photo-toolbar {
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-16);
}

.mica-window { width: min(100%, 360px); padding: clamp(14px, 3vw, 24px); }
.mica-window h3 { display: flex; align-items: center; gap: 8px; font-size: 18px; }
.mica-window p { margin: 18px 0 8px; font-size: 14px; }
.wallpaper-options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.material-scene button {
  position: relative;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 5px;
  color: inherit;
  background: transparent;
  cursor: pointer;
}
.wallpaper-options img { width: 100%; aspect-ratio: 1.25; object-fit: cover; border-radius: inherit; }
.wallpaper-options [aria-pressed="true"] { outline: 2px solid var(--accent); outline-offset: 2px; }
.wallpaper-options .fluent-icon {
  position: absolute;
  color: white;
  background: var(--accent);
  border-radius: 50%;
}

.acrylic-scene { min-height: 350px; }
.pan-image { position: absolute; top: 0; width: 200%; height: 100%; max-width: none; object-fit: cover; }
.photo-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(100%, 300px);
  padding: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.photo-toolbar button { width: 36px; height: 36px; }
.photo-toolbar button:hover { background: var(--bg-hover); }
.material-scene button:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.lens-controls p { font-size: 13px; color: var(--text-secondary); }
.lens-controls :deep(.segmented-item) { padding-inline: 10px; }
.lens-scene {
  display: grid;
  width: 100%;
  min-height: 286px;
  place-items: center;
  border-radius: var(--radius-lg);
  background:
    repeating-linear-gradient(120deg, #fff6 0 3px, transparent 3px 24px),
    radial-gradient(ellipse at 85% 90%, #c45b91, transparent 58%),
    linear-gradient(140deg, #087f9d, #284282 58%, #603e91);
}

.lens-preview {
  width: min(78%, 360px);
  height: 172px;
  display: grid;
  place-items: center;
  font-size: clamp(16px, 2vw, 26px);
  color: white;
  text-shadow: 0 1px 6px #141637;
}

.lens-controls { display: grid; gap: 14px; }
.lens-controls :deep(.fluent-slider) { min-width: 0; }

.material-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  box-sizing: border-box;
  gap: 16px;
  width: 100%;
  padding: 28px;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(circle at 16% 20%, rgba(234, 94, 193, .2), transparent 30%),
    radial-gradient(circle at 84% 76%, rgba(76, 194, 255, .2), transparent 32%),
    linear-gradient(135deg, color-mix(in srgb, var(--bg-base), #ea5ec1 14%), color-mix(in srgb, var(--bg-base), #4cc2ff 14%));
}

.material-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.demo-card {
  width: 100%;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
}

.demo-card h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
}

.demo-card p {
  margin: 0;
  color: var(--text-secondary);
}

.material-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.glass-variants {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  width: 100%;
  gap: 16px;
  margin-bottom: 16px;
}

.glass-variant-item {
  position: relative;
  height: 200px;
  border-radius: var(--radius-md);
  overflow: hidden;
}

.glass-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.glass-overlay {
  position: absolute;
  bottom: 16px;
  left: 16px;
  right: 16px;
  padding: 16px;
}

.glass-overlay h3 { margin: 0 0 4px; }
.glass-overlay p { margin: 0; }
.glass-overlay:not(.variant-light, .mb-fallback) {
  color: white;
  text-shadow: 0 1px 4px #000c;
}
.lens-preview.mb-fallback, .glass-overlay.mb-fallback {
  color: var(--text-primary);
  text-shadow: none;
}

.material-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  width: 100%;
  gap: 16px;
}

.settings-card {
  padding: 0;
}

.usage-section h3 {
  margin: 24px 0 12px 0;
  font-size: 16px;
}

.usage-section pre {
  background: var(--bg-base);
  padding: 16px;
  border-radius: var(--radius-md);
  overflow-x: auto;
}

.usage-section code {
  font-family: 'Consolas', monospace;
  font-size: 14px;
}

.usage-section ul {
  padding-left: 24px;
  margin: 8px 0;
}

.usage-section li {
  margin: 4px 0;
  line-height: 1.6;
}
</style>
