<template>
  <FluentTheme
    class="demo-app peach"
    :theme="isDark ? 'dark' : 'light'"
    :locale="language === 'en' ? 'en-US' : 'zh-CN'"
    :material="pageMaterial"
    :wallpaper="wallpaper"
  >
    <NavigationDock
      :items="navItems"
      :language="language"
      @update:language="setLanguage"
    />
    <div class="demo-main">
      <main ref="content" class="demo-content">
        <router-view v-slot="{ Component, route }">
          <FluentPageTransition effect="slide" @before-enter="resetScroll" @after-enter="scrollToExample">
            <component :is="Component" :key="route.path" />
          </FluentPageTransition>
        </router-view>
        <DemoFooter />
      </main>
    </div>
    <Transition name="persistent-player">
      <FluentMaterialBackdrop v-if="activeMedia" role="complementary" class="persistent-player" :aria-label="language === 'en' ? 'Persistent media player' : '跨路由媒体播放器'">
        <header class="persistent-player__header">
          <div><strong>{{ activeMedia.title }}</strong><span v-if="activeMedia.artist">{{ activeMedia.artist }}</span></div>
          <button type="button" :aria-label="language === 'en' ? 'Close player' : '关闭播放器'" @click="closePersistentMedia">
            <FluentIcon icon="dismiss-20-regular" :width="18" />
          </button>
        </header>
        <FluentMediaPlayer
          :key="persistentMediaKey"
          ref="persistentPlayerRef"
          :src="activeMedia.src"
          :poster="activeMedia.poster"
          :type="activeMedia.type"
          :title="activeMedia.title"
          :artist="activeMedia.artist"
          :loop="activeMedia.loop"
          :muted="activeMedia.muted"
          :volume="activeMedia.volume"
          :playback-rate="activeMedia.playbackRate"
          :max-height="activeMedia.type === 'audio' ? 160 : 220"
          :show-picture-in-picture="activeMedia.type !== 'audio'"
          @loadedmetadata="resumePersistentMedia"
        />
      </FluentMaterialBackdrop>
    </Transition>
  </FluentTheme>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { isNavigationFailure, NavigationFailureType, useRoute, useRouter } from 'vue-router'
import { FluentIcon, FluentMaterialBackdrop, FluentMediaPlayer, FluentPageTransition, FluentTheme } from 'vue-fluent-widgets'
import NavigationDock from './components/NavigationDock.vue'
import DemoFooter from './components/DemoFooter.vue'
import { preference, provideDemoAppearance } from './composables/useDemoAppearance.js'
import { provideDemoLocale } from './composables/useDemoLocale.js'
import { providePersistentMedia } from './composables/usePersistentMedia.js'

const { themeMode, material, wallpaper } = provideDemoAppearance()
// The page, dock and every inherited card share this setting. Reserve SVG
// refraction and pointer highlights for the dedicated glass examples.
const pageMaterial = computed(() => material.value === 'liquid-glass'
  ? { type: 'liquid-glass', refraction: false, pointerTracking: false }
  : material.value)
const language = preference('demo-language', ['zh', 'en'], 'zh')
provideDemoLocale(language)
const activeMedia = ref(null)
const persistentMediaKey = ref(0)
const persistentPlayerRef = ref(null)
const startPersistentMedia = media => {
  persistentPlayerRef.value?.pause()
  activeMedia.value = { ...media }
  persistentMediaKey.value += 1
}
const resumePersistentMedia = async () => {
  if (!activeMedia.value) return
  persistentPlayerRef.value?.seek(activeMedia.value.currentTime)
  if (activeMedia.value.playing) await persistentPlayerRef.value?.play()
}
const closePersistentMedia = () => {
  persistentPlayerRef.value?.pause()
  activeMedia.value = null
}
providePersistentMedia({ startMedia: startPersistentMedia, closeMedia: closePersistentMedia })
const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)')
const systemDark = ref(colorSchemeQuery.matches)
const updateSystemDark = event => { systemDark.value = event.matches }
colorSchemeQuery.addEventListener('change', updateSystemDark)
onUnmounted(() => colorSchemeQuery.removeEventListener('change', updateSystemDark))

const isDark = computed(() => themeMode.value === 'dark' || (themeMode.value === 'system' && systemDark.value))

// Overlays teleported to body also need the active palette.
watch(isDark, dark => {
  const root = document.documentElement
  root.classList.toggle('theme-dark', dark)
  root.classList.toggle('theme-light', !dark)
  root.classList.add('peach')
}, { immediate: true })

const setLanguage = value => { language.value = value === 'en' ? 'en' : 'zh' }
// Vue Router scrolls the window, but the gallery scrolls inside .demo-content.
const content = ref(null)
const currentRoute = useRoute()
const resetScroll = () => content.value?.scrollTo(0, 0)
const scrollToExample = () => {
  if (!currentRoute.hash) return
  const target = document.getElementById(currentRoute.hash.slice(1))
  if (content.value?.contains(target)) target.scrollIntoView({ block: 'start' })
}
onMounted(scrollToExample)
// Selecting the current search result again leaves the hash unchanged, but
// should still bring its example back into view after the user scrolls away.
const stopSectionScroll = useRouter().afterEach((to, from, failure) => {
  if (to.path !== from.path) return
  if (failure && !isNavigationFailure(failure, NavigationFailureType.duplicated)) return
  if (to.hash) scrollToExample()
  else if (from.hash) resetScroll()
})
onUnmounted(stopSectionScroll)

watch(language, value => {
  document.documentElement.lang = value === 'en' ? 'en' : 'zh-CN'
}, { immediate: true })

const navItems = [
  { id: 'home', label: '首页', to: '/', icon: 'home' },
  { id: 'docs', label: '使用文档', icon: 'book-open-20-regular', children: [
    { id: 'getting-started', label: '快速开始', to: '/docs/getting-started', icon: 'rocket-20-regular' },
    { id: 'components', label: '组件索引', to: '/docs/components', icon: 'apps-list-20-regular' },
    { id: 'composition', label: '组合与插槽', to: '/docs/composition', icon: 'layer-20-regular' },
    { id: 'playground', label: '在线 Playground', to: '/playground', icon: 'code-20-regular' }
  ]},
  { id: 'basic-input', label: '基础输入', icon: 'options', children: [
    { id: 'autosuggestbox', label: 'AutoSuggestBox 自动建议框', to: '/autosuggestbox', icon: 'auto-suggest' },
    { id: 'button', label: 'Button 按钮', to: '/button', icon: 'button' },
    { id: 'checkbox', label: 'CheckBox 复选框', to: '/checkbox', icon: 'checkbox' },
    { id: 'colorpicker', label: 'ColorPicker 颜色选择器', to: '/colorpicker', icon: 'color-picker' },
    { id: 'calendar-date-picker', label: 'CalendarDatePicker 日历日期选择器', to: '/calendar-date-picker', icon: 'calendar' },
    { id: 'combo-box', label: 'ComboBox 组合框', to: '/combo-box', icon: 'list' },
    { id: 'datepicker', label: 'DatePicker 日期选择器', to: '/datepicker', icon: 'calendar' },
    { id: 'file-picker', label: 'FilePicker 文件选择器', to: '/file-picker', icon: 'folder-open-20-regular', keywords: '目录 文件夹 多选 folder directory storage picker' },
    { id: 'dropdownbutton', label: 'DropDownButton 下拉按钮', to: '/dropdownbutton', icon: 'dropdown-button' },
    { id: 'hyperlinkbutton', label: 'HyperlinkButton 超链接按钮', to: '/hyperlinkbutton', icon: 'hyperlink' },
    { id: 'input', label: 'Input 输入框', to: '/input', icon: 'text-field' },
    { id: 'ink', label: 'InkCanvas 手写画布与工具栏', to: '/ink', icon: 'pen-20-regular', keywords: 'InkToolbar 手写工具栏' },
    { id: 'listbox', label: 'ListBox 列表框', to: '/listbox', icon: 'list-box' },
    { id: 'numberbox', label: 'NumberBox 数字输入框', to: '/numberbox', icon: 'number' },
    { id: 'passwordbox', label: 'PasswordBox 密码框', to: '/passwordbox', icon: 'password' },
    { id: 'radio', label: 'RadioButton 单选按钮', to: '/radio', icon: 'radio-button' },
    { id: 'range-tags', label: '区间滑块与标签输入', to: '/range-tags', icon: 'options', keywords: 'RangeSlider TagInput' },
    { id: 'repeatbutton', label: 'RepeatButton 重复按钮', to: '/repeatbutton', icon: 'repeat-button' },
    { id: 'rich-edit-box', label: 'RichEditBox 富文本编辑框', to: '/rich-edit-box', icon: 'text-field' },
    { id: 'searchbox', label: 'SearchBox 搜索框', to: '/searchbox', icon: 'search' },
    { id: 'select', label: 'Select 选择器', to: '/select', icon: 'list' },
    { id: 'slider', label: 'Slider 滑块', to: '/slider', icon: 'slider' },
    { id: 'splitbutton', label: 'SplitButton 分割按钮', to: '/splitbutton', icon: 'split-button' },
    { id: 'textblock', label: 'TextBlock 文本块', to: '/textblock', icon: 'text' },
    { id: 'control-primitives', label: 'MoreControls 扩展控件', to: '/control-primitives', icon: 'options' },
    { id: 'timepicker', label: 'TimePicker 时间选择器', to: '/timepicker', icon: 'clock' },
    { id: 'toggle', label: 'Toggle 开关', to: '/toggle', icon: 'toggle-left' }
  ]},
  { id: 'layout', label: '布局', icon: 'layout', children: [
    { id: 'card', label: 'Card 卡片', to: '/card', icon: 'card' },
    { id: 'expander', label: 'Expander 折叠面板', to: '/expander', icon: 'expander' },
    { id: 'panels', label: '自适应面板', to: '/panels', icon: 'layout', keywords: 'Border 边框 LayoutPanel 布局面板 WrapPanel 换行面板 TwoPaneView 双窗格视图 Viewbox 缩放容器 VariableSizedWrapGrid 可变尺寸网格' },
    { id: 'tabs', label: 'Tabs 标签页', to: '/tabs', icon: 'tabs' }
  ]},
  { id: 'feedback', label: '反馈', icon: 'feedback', children: [
    { id: 'flyout', label: 'Flyout 弹出框', to: '/flyout', icon: 'flyout' },
    { id: 'content-dialog', label: 'ContentDialog 内容对话框', to: '/content-dialog', icon: 'modal' },
    { id: 'drawer', label: 'Drawer 侧边抽屉', to: '/drawer', icon: 'sidebar' },
    { id: 'infobar', label: 'InfoBar 信息栏', to: '/infobar', icon: 'info-bar' },
    { id: 'modal', label: 'Modal 模态框', to: '/modal', icon: 'modal' },
    { id: 'progressbar', label: 'ProgressBar 进度条', to: '/progressbar', icon: 'progress-bar' },
    { id: 'progressring', label: 'ProgressRing 进度环', to: '/progressring', icon: 'progress-ring' },
    { id: 'teachingtip', label: 'TeachingTip 教学提示', to: '/teachingtip', icon: 'teaching-tip' },
    { id: 'toast', label: 'Toast 消息提示', to: '/toast', icon: 'toast' },
    { id: 'content-states', label: 'ContentStates 内容状态', to: '/content-states', icon: 'info-bar' },
    { id: 'tooltip', label: 'Tooltip 工具提示', to: '/tooltip', icon: 'tooltip' }
  ]},
  { id: 'navigation', label: '导航', icon: 'navigation', children: [
    { id: 'breadcrumbbar', label: 'BreadcrumbBar 面包屑导航', to: '/breadcrumbbar', icon: 'breadcrumb' },
    { id: 'commandbar', label: 'CommandBar 命令栏', to: '/commandbar', icon: 'command-bar', keywords: 'StandardUICommand XamlUICommand 标准命令 快捷键 createStandardCommand createCommand executeShortcut' },
    { id: 'context-menu', label: 'ContextMenu 右键与弹出菜单', to: '/context-menu', icon: 'menu-bar', keywords: '上下文菜单 MenuFlyout CommandBarFlyout 命令栏弹出面板 ToggleSplitButton 切换分割按钮 RadioButtons 单选按钮组' },
    { id: 'menubar', label: 'MenuBar 菜单栏', to: '/menubar', icon: 'menu-bar' },
    { id: 'navigationview', label: 'NavigationView 导航视图', to: '/navigationview', icon: 'navigation-view' },
    { id: 'pivot', label: 'Pivot 枢轴', to: '/pivot', icon: 'pivot' },
    { id: 'selectorbar', label: 'SelectorBar 选择器栏', to: '/selectorbar', icon: 'selector-bar' },
    { id: 'sidebar', label: 'Sidebar 侧边栏', to: '/sidebar', icon: 'sidebar' },
    { id: 'treeview', label: 'TreeView 树形视图', to: '/treeview', icon: 'tree-view' }
  ]},
  { id: 'collections', label: '集合', icon: 'collections', children: [
    { id: 'chart', label: 'Chart 图表', to: '/chart', icon: 'data-line-20-regular' },
    { id: 'data-grid', label: 'DataGrid 数据表格', to: '/data-grid', icon: 'grid-view' },
    { id: 'flipview', label: 'FlipView 翻转视图', to: '/flipview', icon: 'flip-view' },
    { id: 'gridview', label: 'GridView 网格视图', to: '/gridview', icon: 'grid-view' },
    { id: 'listview', label: 'ListView 列表视图', to: '/listview', icon: 'list-view' },
    { id: 'table-view', label: 'TableView 表格与分页', to: '/table-view', icon: 'table-20-regular', keywords: '表格视图 PagerControl 数字分页 VirtualList 虚拟列表 ItemContainer 项目容器' },
    { id: 'interaction-patterns', label: 'Interactions 扩展交互', to: '/interaction-patterns', icon: 'gesture' }
  ]},
  { id: 'media', label: '媒体', icon: 'movies-and-tv-20-regular', children: [
    { id: 'animated-visual-player', label: 'AnimatedVisualPlayer 动画播放器', to: '/animated-visual-player', icon: 'play-circle-20-regular', keywords: '帧动画 倒放 animation frames' },
    { id: 'capture-element', label: 'CaptureElement 相机预览', to: '/capture-element', icon: 'camera-20-regular', keywords: '摄像头 拍照 camera preview MediaStream' },
    { id: 'map-control', label: 'MapControl 地图', to: '/map-control', icon: 'map-20-regular', keywords: '离线地图 标记 路线 GeoJSON markers' },
    { id: 'mediaplayer', label: 'MediaPlayer 媒体播放器', to: '/mediaplayer', icon: 'media-player', keywords: 'MediaPlayerElement 媒体播放器元素 ImageViewer 图片查看器' }
  ]},
  { id: 'scrolling', label: '滚动', icon: 'scrolling', children: [
    { id: 'pipspager', label: 'PipsPager 分页指示器', to: '/pipspager', icon: 'pips-pager' },
    { id: 'scroll-view', label: 'ScrollView 缩放与分区滚动', to: '/scroll-view', icon: 'semantic-zoom', keywords: 'AnnotatedScrollBar 分区滚动条 标注滚动条' },
    { id: 'scrollviewer', label: 'ScrollViewer 滚动视图', to: '/scrollviewer', icon: 'scroll-viewer' },
    { id: 'semanticzoom', label: 'SemanticZoom 语义缩放', to: '/semanticzoom', icon: 'semantic-zoom' }
  ]},
  { id: 'other', label: '其他', icon: 'more', children: [
    { id: 'icon', label: 'Icon 图标', to: '/icon', icon: 'icon' },
    { id: 'shape', label: 'Shape 形状与线条', to: '/shape', icon: 'shapes-20-regular', keywords: 'Line RadialGradientBrush Path SVG 径向渐变 路径' },
    { id: 'fullscreen', label: 'Fullscreen 全屏', to: '/fullscreen', icon: 'fullscreen' },
    { id: 'personpicture', label: 'PersonPicture 人物图片', to: '/personpicture', icon: 'person' },
    { id: 'rating', label: 'Rating 评分', to: '/rating', icon: 'rating' },
    { id: 'splash', label: 'Splash 启动画面', to: '/splash', icon: 'splash' }
  ]},
  { id: 'advanced', label: '高级功能', icon: 'settings', children: [
    { id: 'theming', label: '主题定制', icon: 'palette', children: [
      { id: 'colors', label: '颜色系统', to: '/colors', icon: 'color' },
      { id: 'material', label: '材质系统', to: '/material', icon: 'material' },
      { id: 'typography', label: '字体排版', to: '/typography', icon: 'text' }
    ]},
    { id: 'animations', label: '动画效果', icon: 'animation', children: [
      { id: 'transitions', label: '过渡动画', to: '/transitions', icon: 'transition', keywords: 'PageTransition 页面转场 前钻 滑动 淡入淡出 ConnectedAnimation 共享元素' },
      { id: 'gestures', label: '手势交互', to: '/gestures', icon: 'gesture' }
    ]}
  ]}
]
</script>

<style>
:root {
  --font-ui: 'MiSans', 'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-ui);
  background: var(--bg-base);
  color: var(--text-primary);
}

.demo-app {
  display: flex;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow: hidden;
}

/* Mica paints its own wallpaper. Acrylic and glass sample the layer behind them. */
.demo-app:is(.mb-acrylic, .mb-liquid-glass):not(.mb-fallback) {
  --demo-veil: color-mix(in srgb, var(--bg-base) 24%, transparent);
  background: linear-gradient(var(--demo-veil), var(--demo-veil)), var(--mica-wallpaper) center / cover;
  --bg-card: color-mix(in srgb, var(--bg-card-solid) 64%, transparent);
}

.demo-app.mb-liquid-glass:not(.mb-fallback) {
  --demo-veil: color-mix(in srgb, var(--bg-base) 54%, transparent);
  --bg-card: color-mix(in srgb, var(--bg-card-solid) 48%, transparent);
  --text-secondary: color-mix(in srgb, var(--text-primary) 85%, var(--bg-base));
}

.demo-app.mb-solid, .demo-app.mb-fallback {
  --bg-card: var(--bg-card-solid);
}

.demo-app:is(.mb-acrylic, .mb-liquid-glass, .mb-mica, .mb-mica-alt) .control-example-frame .example-display {
  background: transparent;
}

.demo-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.demo-app .persistent-player {
  position: fixed;
  right: 20px;
  bottom: max(20px, env(safe-area-inset-bottom));
  z-index: 70;
  width: min(420px, calc(100vw - 40px));
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-16);
}

.persistent-player:is(.mb-none, .mb-liquid-glass) { background: var(--bg-acrylic); }

.persistent-player__header { display: flex; min-height: 42px; align-items: center; justify-content: space-between; gap: 12px; padding: 7px 8px 7px 12px; color: var(--text-primary); }
.persistent-player__header div { display: flex; min-width: 0; flex-direction: column; }
.persistent-player__header strong, .persistent-player__header span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.persistent-player__header strong { font-size: 13px; }
.persistent-player__header span { color: var(--text-muted); font-size: 11px; }
.persistent-player__header button { display: inline-flex; flex: 0 0 32px; align-items: center; justify-content: center; width: 32px; height: 32px; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-secondary); cursor: pointer; }
.persistent-player__header button:hover { background: var(--bg-hover); color: var(--text-primary); }
.persistent-player-enter-active, .persistent-player-leave-active { transition: opacity var(--duration-fast) ease, transform var(--duration-normal) var(--ease-standard); }
.persistent-player-enter-from, .persistent-player-leave-to { opacity: 0; transform: translateY(16px); }

.demo-content {
  flex: 1;
  min-height: 0;
  padding: 40px 40px 80px;
  scroll-padding-top: 20px;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}

.demo-content > :not(.demo-footer) {
  width: 100%;
  max-width: 1280px !important;
  margin-inline: auto;
}

.demo-section {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: var(--shadow-2);
}

.demo-section h2 {
  margin-bottom: 16px;
  color: var(--text-primary);
}

.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.demo-row label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.demo-code {
  background: var(--bg-code);
  color: var(--text-code);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-top: 16px;
  overflow-x: auto;
}

@media (max-width: 768px) {
  .demo-content {
    padding: 72px 16px 24px;
    scroll-padding-top: 72px;
  }

  .demo-section {
    padding: 18px;
  }

  .demo-app .persistent-player { right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); width: calc(100vw - 24px); }
}

@media (max-width: 420px) {
  .demo-content {
    padding-inline: 12px;
  }
}

.demo-code pre {
  margin: 0;
  font-family: 'Consolas', monospace;
  font-size: 14px;
  line-height: 1.5;
}
</style>
