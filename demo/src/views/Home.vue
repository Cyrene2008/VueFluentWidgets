<template>
  <div class="home-page">
    <div class="hero-section">
      <h1>Vue Fluent Widgets</h1>
      <p class="hero-description">
        {{ text(`基于 Fluent Design System 的 Vue 3 组件库，提供 ${componentCount} 个组件，支持 Acrylic、Mica、Liquid Glass 等材质效果。`, `A Vue 3 library with ${componentCount} Fluent components and Solid, Acrylic, Mica, and Liquid Glass materials.`) }}
      </p>
      <div class="hero-actions">
        <FluentButton variant="primary" size="lg" @click="openRepository">
          <FluentIcon icon="code-20-regular" :width="20" />
          {{ text('查看 GitHub 仓库', 'View on GitHub') }}
        </FluentButton>
        <FluentButton variant="secondary" size="lg" @click="$router.push('/docs/components')">
          <FluentIcon icon="apps-list-20-regular" :width="20" />
          {{ text('浏览组件', 'Browse components') }}
        </FluentButton>
        <FluentButton variant="subtle" size="lg" @click="$router.push('/docs/getting-started')">
          <FluentIcon icon="book-open-20-regular" :width="20" />
          {{ text('查看使用文档', 'Read the docs') }}
        </FluentButton>
      </div>
    </div>

    <div class="stats-section">
      <div class="stat-item">
        <span class="stat-value">{{ componentCount }}</span>
        <span class="stat-label">{{ text('组件', 'Components') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ Object.keys(materials).length }}</span>
        <span class="stat-label">{{ text('材质选项', 'Material choices') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">Vue 3</span>
        <span class="stat-label">{{ text('框架', 'Framework') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">TypeScript</span>
        <span class="stat-label">{{ text('支持', 'Support') }}</span>
      </div>
    </div>

    <div class="features-section">
      <h2>{{ text('主要特性', 'Highlights') }}</h2>
      <div class="features-grid">
        <FluentMaterialBackdrop class="feature-card">
          <FluentIcon icon="paint-brush-20-regular" :width="32" />
          <h3>Fluent Design</h3>
          <p>{{ text('完全遵循微软 Fluent Design System 设计规范', 'Built around Microsoft Fluent Design conventions') }}</p>
        </FluentMaterialBackdrop>
        <FluentMaterialBackdrop class="feature-card">
          <FluentIcon icon="layer-20-regular" :width="32" />
          <h3>{{ text('材质效果', 'Material effects') }}</h3>
          <p>{{ text('支持 Solid、Acrylic、Mica、Liquid Glass 等材质', 'Includes Solid, Acrylic, Mica, and Liquid Glass materials') }}</p>
        </FluentMaterialBackdrop>
        <FluentMaterialBackdrop class="feature-card">
          <FluentIcon icon="code-20-regular" :width="32" />
          <h3>{{ text('Vue 3 原生', 'Native Vue 3') }}</h3>
          <p>{{ text('使用 Composition API，完美支持 TypeScript', 'Composition API architecture with TypeScript support') }}</p>
        </FluentMaterialBackdrop>
        <FluentMaterialBackdrop class="feature-card">
          <FluentIcon icon="accessibility-20-regular" :width="32" />
          <h3>{{ text('无障碍访问', 'Accessibility') }}</h3>
          <p>{{ text('完整的 ARIA 支持，键盘导航友好', 'ARIA semantics and keyboard-friendly navigation') }}</p>
        </FluentMaterialBackdrop>
      </div>
    </div>

    <div class="categories-section">
      <h2>{{ text('组件分类', 'Component categories') }}</h2>
      <div class="categories-grid">
        <FluentMaterialBackdrop v-for="category in categories" :key="category.id" class="category-card">
          <h3>{{ text(category.label, category.englishLabel) }}</h3>
          <ul>
            <li v-for="item in category.items" :key="item.id">
              <router-link :to="item.to">{{ text(item.label, item.englishLabel || item.label) }}</router-link>
            </li>
          </ul>
        </FluentMaterialBackdrop>
      </div>
    </div>

    <div class="material-preview-section">
      <h2>{{ text('材质效果预览', 'Material preview') }}</h2>
      <div class="material-preview-grid">
        <div class="material-preview-item">
          <FluentCard material="solid" class="material-card">
            <FluentIcon icon="layer-20-regular" :width="32" />
            <h3>Solid</h3>
            <p>{{ text('默认不透明背景', 'Opaque surface') }}</p>
          </FluentCard>
        </div>
        <div class="material-preview-item">
          <FluentLiquidGlass variant="light" class="material-card">
            <FluentIcon icon="sparkle-20-regular" :width="32" />
            <h3>Liquid Glass</h3>
            <p>{{ text('液态玻璃效果', 'Liquid glass surface') }}</p>
          </FluentLiquidGlass>
        </div>
        <div class="material-preview-item">
          <FluentLiquidGlass variant="dark" class="material-card">
            <FluentIcon icon="weather-moon-20-regular" :width="32" />
            <h3>Dark Glass</h3>
            <p>{{ text('深色液态玻璃', 'Dark liquid glass') }}</p>
          </FluentLiquidGlass>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { FluentIcon, FluentButton, FluentCard, FluentLiquidGlass, FluentMaterialBackdrop } from 'vue-fluent-widgets'
import { componentCatalog } from '../data/componentCatalog.js'
import { materials } from '../composables/useDemoAppearance.js'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const componentCount = componentCatalog.length
const { text } = useDemoLocale()

const openRepository = () => {
  window.open('https://github.com/Cyrene2008/VueFluentWidgets', '_blank', 'noopener,noreferrer')
}

const categories = [
  {
    id: 'basic-input',
    label: '基础输入', englishLabel: 'Basic input',
    items: [
      { id: 'button', label: 'Button', to: '/button' },
      { id: 'checkbox', label: 'CheckBox', to: '/checkbox' },
      { id: 'input', label: 'Input', to: '/input' },
      { id: 'file-picker', label: '文件选择器', englishLabel: 'File picker', to: '/file-picker' },
      { id: 'select', label: 'Select', to: '/select' },
      { id: 'range-tags', label: '区间滑块与标签输入', englishLabel: 'RangeSlider & TagInput', to: '/range-tags' },
      { id: 'searchbox', label: '搜索框', englishLabel: 'SearchBox', to: '/searchbox' }
    ]
  },
  {
    id: 'feedback',
    label: '反馈', englishLabel: 'Feedback',
    items: [
      { id: 'modal', label: 'Modal', to: '/modal' },
      { id: 'toast', label: 'Toast', to: '/toast' },
      { id: 'infobar', label: 'InfoBar', to: '/infobar' },
      { id: 'tooltip', label: 'Tooltip', to: '/tooltip' },
      { id: 'context-menu', label: '右键与弹出菜单', englishLabel: 'ContextMenu & flyouts', to: '/context-menu' }
    ]
  },
  {
    id: 'navigation',
    label: '导航', englishLabel: 'Navigation',
    items: [
      { id: 'navigationview', label: 'NavigationView', to: '/navigationview' },
      { id: 'menubar', label: 'MenuBar', to: '/menubar' },
      { id: 'commandbar', label: '命令栏与快捷键', englishLabel: 'Commands & shortcuts', to: '/commandbar' },
      { id: 'tabs', label: 'Tabs', to: '/tabs' },
      { id: 'treeview', label: 'TreeView', to: '/treeview' },
      { id: 'scroll-view', label: '缩放与分区滚动', englishLabel: 'ScrollView & annotations', to: '/scroll-view' }
    ]
  },
  {
    id: 'data',
    label: '数据与布局', englishLabel: 'Data & layout',
    items: [
      { id: 'chart', label: '交互式图表', englishLabel: 'Chart', to: '/chart' },
      { id: 'data-grid', label: '数据表格', englishLabel: 'DataGrid', to: '/data-grid' },
      { id: 'table-view', label: '表格与分页', englishLabel: 'TableView & paging', to: '/table-view' },
      { id: 'virtual-list', label: '虚拟列表', englishLabel: 'VirtualList', to: '/table-view#FluentVirtualList' },
      { id: 'panels', label: '自适应面板', englishLabel: 'Adaptive panels', to: '/panels' }
    ]
  },
  {
    id: 'media',
    label: '媒体', englishLabel: 'Media',
    items: [
      { id: 'animated-visual-player', label: '动画播放器', englishLabel: 'AnimatedVisualPlayer', to: '/animated-visual-player' },
      { id: 'capture-element', label: '相机预览', englishLabel: 'Camera preview', to: '/capture-element' },
      { id: 'map-control', label: '离线地图', englishLabel: 'Offline map', to: '/map-control' },
      { id: 'mediaplayer', label: '媒体播放器', englishLabel: 'MediaPlayer', to: '/mediaplayer' }
    ]
  },
  {
    id: 'advanced',
    label: '高级功能', englishLabel: 'Advanced',
    items: [
      { id: 'material', label: '材质系统', englishLabel: 'Materials', to: '/material' },
      { id: 'shape', label: '形状与线条', englishLabel: 'Shapes & lines', to: '/shape' },
      { id: 'transitions', label: '页面转场', englishLabel: 'Page transitions', to: '/transitions#FluentPageTransition' },
      { id: 'connected-animation', label: '共享元素转场', englishLabel: 'Connected animation', to: '/transitions#FluentConnectedAnimation' },
      { id: 'rating', label: 'Rating', to: '/rating' },
      { id: 'ink', label: '手写画布与工具栏', englishLabel: 'InkCanvas & toolbar', to: '/ink' }
    ]
  }
]
</script>

<style scoped>
.home-page {
  --home-accent: color-mix(in srgb, var(--accent) 68%, var(--text-primary));
  max-width: 1200px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 60px 0;
}

.hero-section h1 {
  font-size: 48px;
  font-weight: 700;
  color: var(--home-accent);
  margin-bottom: 16px;
}

.hero-description {
  font-size: 18px;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 32px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.stats-section {
  display: flex;
  justify-content: center;
  gap: 48px;
  padding: 32px 0;
  border-top: 1px solid var(--border-strong);
  border-bottom: 1px solid var(--border-strong);
  margin-bottom: 48px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--home-accent);
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.features-section,
.categories-section,
.material-preview-section {
  margin-bottom: 48px;
}

.features-section h2,
.categories-section h2,
.material-preview-section h2 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  text-align: center;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.feature-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 24px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
}

.feature-card h3 {
  margin: 16px 0 8px;
  font-size: 18px;
}

.feature-card p {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.5;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.category-card {
  padding: 24px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
}

.category-card h3 {
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
}

.category-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-card li {
  margin-bottom: 8px;
}

.category-card a {
  color: var(--home-accent);
  text-decoration: none;
  font-size: 14px;
}

.category-card a:hover {
  text-decoration: underline;
}

.material-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.material-preview-item {
  height: 200px;
}

.material-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.material-card h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
}

.material-card p {
  margin: 0;
  color: var(--text-secondary);
}

@media (max-width: 960px) {
  .features-grid,
  .categories-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stats-section { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
}

@media (max-width: 600px) {
  .hero-section { padding: 32px 0 36px; }
  .hero-section h1 { font-size: 36px; line-height: 1.12; }
  .hero-description { font-size: 16px; }
  .hero-actions { flex-direction: column; align-items: stretch; max-width: 280px; margin-inline: auto; }
  .stats-section { gap: 20px 12px; padding: 24px 0; margin-bottom: 36px; }
  .stat-value { font-size: 26px; }
  .features-grid,
  .categories-grid,
  .material-preview-grid { grid-template-columns: 1fr; gap: 16px; }
  .features-section,
  .categories-section,
  .material-preview-section { margin-bottom: 36px; }
  .features-section h2,
  .categories-section h2,
  .material-preview-section h2 { font-size: 24px; }
  .material-preview-item { height: 160px; }
}
</style>
