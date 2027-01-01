import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { componentExamples } from '../demo/src/data/componentExamples.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const apiPath = resolve(root, 'demo/src/data/componentApi.generated.js')
const checkOnly = process.argv.includes('--check')

const chineseNames = {
  FluentSearchBox: '搜索框', FluentThemeWrapper: '局部主题', FluentShape: '形状与线条', FluentControlExample: '控件示例',
  FluentPageTransition: '页面转场', FluentConnectedAnimation: '共享元素转场', FluentFilePicker: '文件选择器',
  FluentAnimatedVisualPlayer: '动画播放器', FluentCaptureElement: '相机预览', FluentMapControl: '地图',
  FluentAnnotatedScrollBar: '分区滚动条', FluentBorder: '边框', FluentChart: '图表', FluentContextMenu: '右键菜单',
  FluentInkCanvas: '手写画布', FluentInkToolbar: '手写工具栏', FluentItemContainer: '项目容器', FluentLayoutPanel: '布局面板',
  FluentPagerControl: '数字分页', FluentRangeSlider: '区间滑块', FluentScrollView: '缩放滚动视图', FluentTableView: '表格视图',
  FluentTagInput: '标签输入框', FluentTwoPaneView: '双窗格视图', FluentVirtualList: '虚拟列表', FluentWrapPanel: '换行面板',
  FluentCommandBarFlyout: '命令栏弹出面板', FluentMenuFlyout: '弹出菜单', FluentToggleSplitButton: '切换分割按钮',
  FluentAcrylic: '亚克力', FluentMica: '云母',
  FluentCalendarView: '日历视图', FluentMaterialBackdrop: '材质背景', FluentRadioButtons: '单选按钮组',
  FluentAnimatedIcon: '动画图标', FluentAppBarButton: '应用栏按钮', FluentAppBarSeparator: '应用栏分隔符', FluentAppBarToggleButton: '应用栏切换按钮', FluentAutoSuggestBox: '自动建议框', FluentBackToTop: '返回顶部', FluentBreadcrumbBar: '面包屑导航', FluentButton: '按钮', FluentCalendarDatePicker: '日历日期选择器', FluentCanvas: '画布', FluentCard: '卡片', FluentCheckBox: '复选框', FluentCol: '列布局', FluentColorPicker: '颜色选择器', FluentComboBox: '组合框', FluentCommandBar: '命令栏', FluentContentDialog: '内容对话框', FluentDataGrid: '数据表格', FluentDatePicker: '日期选择器', FluentDescriptions: '描述列表', FluentDivider: '分隔线', FluentDrawer: '抽屉', FluentDropDownButton: '下拉按钮', FluentEmptyState: '空状态', FluentExpander: '折叠面板', FluentFlipView: '翻转视图', FluentFloatButton: '浮动按钮', FluentFlyout: '弹出面板', FluentGrid: '网格布局', FluentGridView: '网格视图', FluentHorizontalScrollContainer: '横向滚动容器', FluentHyperlinkButton: '超链接按钮', FluentIcon: '图标', FluentImage: '图片', FluentImageViewer: '图片查看器', FluentInfoBadge: '信息徽章', FluentInfoBar: '信息栏', FluentInput: '输入框', FluentItemsRepeater: '项目重复器', FluentItemsView: '项目视图', FluentLiquidGlass: '液态玻璃', FluentListBox: '列表框', FluentListView: '列表视图', FluentMediaPlayer: '媒体播放器', FluentMediaPlayerElement: '媒体播放器元素', FluentMenuBar: '菜单栏', FluentModal: '模态框', FluentNavigationView: '导航视图', FluentNumberBox: '数字输入框', FluentPageHeader: '页面标题', FluentParallaxView: '视差视图', FluentPasswordBox: '密码框', FluentPersonPicture: '人物图片', FluentPipsPager: '分页指示器', FluentPivot: '枢轴', FluentPivotItem: '枢轴项目', FluentPopup: '弹出层', FluentProgressBar: '进度条', FluentProgressRing: '进度环', FluentPullToRefresh: '下拉刷新', FluentRadioButton: '单选按钮', FluentRating: '评分', FluentRelativePanel: '相对面板', FluentRepeatButton: '重复按钮', FluentResult: '结果', FluentRichEditBox: '富文本编辑框', FluentRichTextBlock: '富文本块', FluentRow: '行布局', FluentScrollBar: '滚动条', FluentScrollViewer: '滚动查看器', FluentSegmented: '分段选择器', FluentSelect: '选择器', FluentSelectorBar: '选择器栏', FluentSelectorBarItem: '选择器栏项目', FluentSemanticZoom: '语义缩放', FluentSettingsCard: '设置卡片', FluentSkeleton: '骨架屏', FluentSlider: '滑块', FluentSpace: '间距', FluentSplitButton: '分割按钮', FluentSplitView: '分割视图', FluentStackPanel: '堆叠面板', FluentStatistics: '统计', FluentSwipeControl: '滑动控制', FluentTabView: '标签视图', FluentTabs: '标签页', FluentTeachingTip: '教学提示', FluentTextBox: '文本框', FluentTextBlock: '文本块', FluentTheme: '主题', FluentTimePicker: '时间选择器', FluentTimeline: '时间线', FluentTitleBar: '标题栏', FluentToast: '消息提示', FluentToggle: '切换', FluentToggleButton: '切换按钮', FluentToggleSwitch: '切换开关', FluentTooltip: '工具提示', FluentTreeView: '树形视图', FluentVariableSizedWrapGrid: '可变尺寸网格', FluentViewbox: '视图框', FluentWatermark: '水印', FullscreenToggle: '全屏切换', SecondarySidebarMenu: '侧边栏菜单', SplashScreen: '启动画面'
}

const categories = {
  'Basic Input': ['FluentAutoSuggestBox', 'FluentButton', 'FluentCalendarDatePicker', 'FluentCalendarView', 'FluentCheckBox', 'FluentColorPicker', 'FluentComboBox', 'FluentDatePicker', 'FluentTimePicker', 'FluentDropDownButton', 'FluentFilePicker', 'FluentHyperlinkButton', 'FluentInput', 'FluentListBox', 'FluentNumberBox', 'FluentPasswordBox', 'FluentRadioButton', 'FluentRadioButtons', 'FluentRangeSlider', 'FluentRepeatButton', 'FluentRichEditBox', 'FluentSearchBox', 'FluentSegmented', 'FluentSelect', 'FluentSlider', 'FluentSplitButton', 'FluentTagInput', 'FluentTextBox', 'FluentToggleButton', 'FluentToggleSwitch', 'FluentToggleSplitButton', 'FluentRating'],
  'Layout & Content': ['FluentBorder', 'FluentCard', 'FluentCol', 'FluentDivider', 'FluentExpander', 'FluentGrid', 'FluentLayoutPanel', 'FluentPageHeader', 'FluentRelativePanel', 'FluentRow', 'FluentSettingsCard', 'FluentSpace', 'FluentStackPanel', 'FluentTextBlock', 'FluentTabs', 'FluentPivot', 'FluentPivotItem', 'FluentTwoPaneView', 'FluentWrapPanel'],
  'Feedback & Status': ['FluentContentDialog', 'FluentEmptyState', 'FluentInfoBadge', 'FluentInfoBar', 'FluentModal', 'FluentPopup', 'FluentProgressBar', 'FluentProgressRing', 'FluentResult', 'FluentSkeleton', 'FluentTeachingTip', 'FluentToast', 'FluentTooltip', 'FluentFlyout', 'FluentContextMenu', 'FluentMenuFlyout', 'FluentCommandBarFlyout'],
  'Navigation': ['FluentBreadcrumbBar', 'FluentCommandBar', 'FluentDrawer', 'FluentMenuBar', 'FluentNavigationView', 'FluentPageTransition', 'FluentConnectedAnimation', 'FluentSelectorBar', 'FluentSelectorBarItem', 'FluentTreeView'],
  'Collections & Data': ['FluentChart', 'FluentDataGrid', 'FluentDescriptions', 'FluentFlipView', 'FluentGridView', 'FluentHorizontalScrollContainer', 'FluentItemContainer', 'FluentItemsRepeater', 'FluentItemsView', 'FluentListView', 'FluentPagerControl', 'FluentPipsPager', 'FluentSemanticZoom', 'FluentStatistics', 'FluentTableView', 'FluentTimeline', 'FluentVirtualList'],
  'Media & System': ['FluentAnimatedIcon', 'FluentAnimatedVisualPlayer', 'FluentBackToTop', 'FluentCanvas', 'FluentCaptureElement', 'FluentFloatButton', 'FluentIcon', 'FluentImage', 'FluentImageViewer', 'FluentInkCanvas', 'FluentInkToolbar', 'FluentAcrylic', 'FluentMica', 'FluentLiquidGlass', 'FluentMaterialBackdrop', 'FluentMapControl', 'FluentMediaPlayer', 'FluentMediaPlayerElement', 'FluentParallaxView', 'FluentPersonPicture', 'FluentRichTextBlock', 'FluentShape', 'FluentScrollViewer', 'FluentScrollView', 'FluentScrollBar', 'FluentAnnotatedScrollBar', 'FluentSwipeControl', 'FluentPullToRefresh', 'FluentTabView', 'FluentTitleBar', 'FluentToggle', 'FluentVariableSizedWrapGrid', 'FluentViewbox', 'FluentWatermark', 'FullscreenToggle', 'SplashScreen', 'FluentTheme', 'FluentThemeWrapper'],
  'Other': ['FluentControlExample', 'FluentAppBarButton', 'FluentAppBarSeparator', 'FluentAppBarToggleButton', 'FluentSplitView', 'SecondarySidebarMenu']
}

const cnCategories = {
  '基础输入': categories['Basic Input'],
  '布局与内容': categories['Layout & Content'],
  '反馈与状态': categories['Feedback & Status'],
  '导航': categories['Navigation'],
  '集合与数据': categories['Collections & Data'],
  '媒体与系统': categories['Media & System'],
  '其他': categories['Other']
}

const createCuratedExamples = text => ({
  FluentCommandBar: `<script setup>
import { ref } from 'vue'
import { FluentCommandBar, createStandardCommand, executeShortcut } from 'vue-fluent-widgets'
const saved = ref(false)
const commands = [
  createStandardCommand('save', { canExecute: () => !saved.value, execute: () => { saved.value = true } })
]
</script>

<template>
  <div @keydown="executeShortcut($event, commands)">
    <FluentCommandBar :primary-commands="commands" />
  </div>
</template>`,
  FluentTabView: `<FluentTabView v-model="active" :tabs="tabs">
  <template #default="{ activeIndex }">{{ tabs[activeIndex].label }}</template>
</FluentTabView>`,
  FluentSearchBox: '<FluentSearchBox v-model="query" show-submit :loading="loading" @submit="search" />',
  FluentThemeWrapper: `<FluentThemeWrapper theme="dark" accent-color="#7952b3"><FluentButton>${text('保存', 'Save')}</FluentButton></FluentThemeWrapper>`,
  FluentShape: `<FluentShape type="ellipse" :width="96" :height="96" stroke="none"
  :fill="{ stops: [{ offset: 0, color: '#ffe6ac' }, { offset: 1, color: '#885dd6' }] }" />
<FluentShape type="line" :x1="5" :y1="85" :x2="95" :y2="15" :dash-array="[6, 3]" />`,
  FluentAnimatedVisualPlayer: `<FluentAnimatedVisualPlayer :duration="2000" auto-play loop v-slot="{ progress }">
  <svg width="160" height="160" viewBox="0 0 160 160">
    <circle cx="80" cy="22" r="10" fill="currentColor"
      :transform="'rotate(' + progress * 360 + ' 80 80)'" />
  </svg>
</FluentAnimatedVisualPlayer>`,
  FluentCaptureElement: `<FluentCaptureElement ref="camera" mirror @captured="photo = $event" @error="onError" />
<FluentButton @click="camera.start()">${text('启动相机', 'Start')}</FluentButton>
<FluentButton @click="camera.capture()">${text('拍照', 'Capture')}</FluentButton>
<FluentButton @click="camera.stop()">${text('停止', 'Stop')}</FluentButton>`,
  FluentMapControl: `<FluentMapControl v-model:center="center" v-model:zoom="zoom" :geo-json="land"
  :markers="[{ position: [120, 30], label: '${text('码头', 'Pier')}' }]"
  :route="[[120, 30], [120.05, 30.02]]" @marker-click="center = $event.position" />`,
  FluentAnnotatedScrollBar: `<FluentAnnotatedScrollBar target="#chapters" style="height: 240px"
  :labels="[{ label: 'A', offset: 0 }, { label: 'B', offset: 480 }]" />`,
  FluentBorder: '<FluentBorder :corner-radius="8" :padding="16" border-brush="var(--accent)">{{ title }}</FluentBorder>',
  FluentChart: `<FluentChart v-model="point" type="bar" label="${text('销售额', 'Sales')}"
  :items="[{ label: 'Q1', value: 24 }, { label: 'Q2', value: 42 }]" />`,
  FluentContextMenu: '<FluentContextMenu v-model:items="commands" @select="onSelect"><span>{{ filename }}</span></FluentContextMenu>',
  FluentInkCanvas: '<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size" />',
  FluentInkToolbar: `<FluentInkToolbar v-model:tool="tool" v-model:color="color" v-model:size="size"
  :can-undo="history.canUndo" :can-redo="history.canRedo" :can-clear="strokes.length > 0"
  @undo="canvas.undo()" @redo="canvas.redo()" @clear="canvas.clear()" />
<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size"
  @history-change="history = $event" />`,
  FluentItemContainer: '<FluentItemContainer v-model="selected" show-check>{{ item.name }}</FluentItemContainer>',
  FluentLayoutPanel: `<FluentLayoutPanel :layout="({ width }) => ({ gridTemplateColumns: width > 480 ? '1fr 1fr' : '1fr' })">
  <span v-for="name in names" :key="name">{{ name }}</span>
</FluentLayoutPanel>`,
  FluentPagerControl: '<FluentPagerControl v-model="pageIndex" :total-pages="12" display-mode="buttons" show-first-last />',
  FluentRangeSlider: '<FluentRangeSlider v-model="priceRange" :min="0" :max="500" :step="5" show-value />',
  FluentScrollView: '<FluentScrollView v-model:zoom-factor="zoom" zoom-mode="enabled" style="height: 240px"><img :src="src" :alt="title" /></FluentScrollView>',
  FluentTableView: `<FluentTableView v-model="selectedId" v-model:items="rows" item-key="id" filterable
  :columns="[{ key: 'name', label: '${text('名称', 'Name')}', sortable: true, editable: true, resizable: true }]" />`,
  FluentTagInput: `<FluentTagInput v-model="tags" :max-tags="6" label="${text('标签', 'Tags')}" />`,
  FluentTwoPaneView: `<FluentTwoPaneView :pane1-length="220" :spacing="12" pane-priority="pane2">
  <template #pane1>{{ listTitle }}</template>
  <template #pane2>{{ details }}</template>
</FluentTwoPaneView>`,
  FluentVirtualList: `<FluentVirtualList :items="rows" item-key="id" :item-height="36" :height="360">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item.name }}</template>
</FluentVirtualList>`,
  FluentWrapPanel: `<FluentWrapPanel :item-spacing="8" :line-spacing="12">
  <FluentButton v-for="tag in tags" :key="tag">{{ tag }}</FluentButton>
</FluentWrapPanel>`,
  FluentMenuFlyout: `<FluentMenuFlyout :items="items" @select="onSelect"><template #trigger><FluentButton>${text('菜单', 'Menu')}</FluentButton></template></FluentMenuFlyout>`,
  FluentCommandBarFlyout: `<FluentCommandBarFlyout :commands="commands" @command="onCommand"><template #trigger><FluentButton>${text('命令', 'Commands')}</FluentButton></template></FluentCommandBarFlyout>`,
  FluentToggleSplitButton: `<FluentToggleSplitButton v-model="checked" label="${text('加粗', 'Bold')}" :items="items" />`,
  FluentTextBlock: '<FluentTextBlock>{{ title }}</FluentTextBlock>',
  FluentMica: '<FluentMica variant="alt" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMica>',
  FluentAcrylic: '<FluentAcrylic :blur-amount="24" :tint-opacity="0.55" radius="8px">{{ title }}</FluentAcrylic>',
  FluentButton: `<FluentButton variant="primary">${text('保存', 'Save')}</FluentButton>`,
  FluentCard: `<FluentCard :material="{ type: 'acrylic', blurAmount: 18, tintOpacity: 0.6 }">{{ title }}</FluentCard>`,
  FluentInput: `<FluentInput v-model="value" label="${text('名称', 'Name')}"><template #prefix>🔎</template></FluentInput>`,
  FluentSelect: `<FluentSelect v-model="value" :options="options" label="${text('城市', 'City')}" />`,
  FluentMediaPlayer: '<FluentMediaPlayer src="/media.mp4" poster="/cover.webp" type="video" show-minimize @minimize="onMinimize" />',
  FluentModal: `<FluentModal v-model="open" title="${text('确认操作', 'Confirm action')}"><template #footer><FluentButton>${text('确认', 'Confirm')}</FluentButton></template></FluentModal>`,
  FluentInfoBar: `<FluentInfoBar severity="info" title="${text('提示', 'Tip')}">${text('可以放任意说明内容。', 'Add a helpful message here.')}</FluentInfoBar>`,
  FluentContentDialog: `<FluentContentDialog v-model="open" title="${text('确认操作', 'Confirm action')}">${text('这里是对话框内容。', 'Dialog content goes here.')}</FluentContentDialog>`,
  FluentDrawer: `<FluentDrawer v-model="open" title="${text('侧边抽屉', 'Side panel')}">${text('这里是抽屉内容。', 'Drawer content goes here.')}</FluentDrawer>`,
  FluentDataGrid: '<FluentDataGrid :data="rows" :columns="columns" selectable />',
  FluentTreeView: '<FluentTreeView :items="tree" @select="onSelect" />',
  FluentToast: `<FluentToast ref="toast" />
<FluentButton @click="toast.add({ title: '${text('已保存', 'Saved')}', message: 'Notes.txt' })">${text('保存', 'Save')}</FluentButton>`,
  FluentFlipView: '<FluentFlipView v-model="index" :items="items" style="height: 300px;"><template #default="{ item }">{{ item.title }}</template></FluentFlipView>',
  FluentGridView: '<FluentGridView :items="items" selection-mode="multiple" v-model:selected-items="selected"><template #default="{ item }"><YourCard :item="item" /></template></FluentGridView>',
  FluentListView: '<FluentListView :items="items"><template #default="{ item }"><YourRow :item="item" /></template></FluentListView>',
  FluentCalendarDatePicker: '<FluentCalendarDatePicker v-model="date" :first-day-of-week="1" />',
  FluentCalendarView: '<FluentCalendarView v-model="range" selection-mode="range" :first-day-of-week="1" />',
  FluentDatePicker: '<FluentDatePicker v-model="date" min="2024-01-01" :day-visible="false" />',
  FluentTimePicker: '<FluentTimePicker v-model="time" :minute-step="5" />',
  FluentRadioButtons: '<FluentRadioButtons v-model="value" :items="options" />',
  FluentLiquidGlass: '<FluentLiquidGlass variant="clear" radius="24px" :blur="2" :refraction-strength="16" :dispersion-strength="0.5">{{ title }}</FluentLiquidGlass>',
  FluentMaterialBackdrop: '<FluentMaterialBackdrop material="mica" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMaterialBackdrop>',
  FluentComboBox: `<FluentComboBox :items="items" model-value="design" label="${text('团队', 'Team')}" />`,
  FluentRichEditBox: `<FluentRichEditBox v-model="content" label="${text('内容', 'Content')}" />`,
  FluentTheme: `<FluentTheme theme="system" material="acrylic" locale="${text('zh-CN', 'en-US')}"><App /></FluentTheme>`
})

const curatedExamples = {
  cn: createCuratedExamples(cn => cn),
  en: createCuratedExamples((cn, en) => en)
}

const summaries = {
  FluentCommandBar: {
    cn: '放不下的主要命令和次要命令会进入“更多”菜单。使用 `children` 创建子菜单，使用 `v-model:primary-commands` 或 `v-model:secondary-commands` 同步勾选状态。用 `createStandardCommand(kind, options)` 创建内置命令，或用 `createCommand({ label, shortcut, canExecute, execute })` 创建自定义命令。同一个对象可传给命令栏和右键菜单。仅在需要响应快捷键的区域绑定 `executeShortcut`。',
    en: 'Extra primary commands and secondary commands move into More. Use `children` for submenus and `v-model:primary-commands` or `v-model:secondary-commands` to synchronize checked states. Share a `createStandardCommand(kind, options)` or `createCommand({ label, shortcut, canExecute, execute })` between a toolbar and a context menu. Bind `executeShortcut` to the desired keyboard scope.'
  },
  FluentSearchBox: {
    cn: '按 Enter 或点击提交按钮触发 `submit`，按 Esc 清空。输入法选词期间不会提交。用 `loading` 阻止重复提交，用 `show-empty` 显示无结果提示。',
    en: 'Press Enter or the submit button to emit `submit`, or Escape to clear. IME composition does not submit. Use `loading` to block repeated submissions and `show-empty` for no results.'
  },
  FluentThemeWrapper: {
    cn: '为局部内容和关联的弹出菜单设置主题与强调色，不添加背景材质。默认跟随系统深浅色。需要材质或语言配置时使用 `FluentTheme`。',
    en: 'Scope the theme and accent to content and its menus without adding a background material. Follows the system color scheme by default. Use `FluentTheme` to configure material or locale.'
  },
  FluentTitleBar: {
    cn: '设置 `show-window-controls` 可显示最小化、最大化和关闭按钮。按钮只发出事件，由桌面宿主执行窗口操作。网页预览可设置 `:draggable="false"` 关闭宿主拖动区域。',
    en: 'Set `show-window-controls` to show minimize, maximize and close buttons. They emit events for a desktop host to handle. Set `:draggable="false"` to opt out of the host drag region in a web preview.'
  },
  FluentPageTransition: {
    cn: '给默认插槽中的单个页面根元素设置不同的 `key`，切换时旧页先退出，新页再进入。可选进入、前钻、滑动、淡入淡出或无动画。返回时设置 `reverse`，首次渲染时可用 `appear`。自动遵循系统的减少动态效果设置。',
    en: 'Give the single page root in the default slot a distinct `key` for each page. The old page leaves before the next enters. Choose entrance, drill-in, slide, fade or none. Set `reverse` for back navigation and `appear` to animate the initial render. Respects reduced motion.'
  },
  FluentConnectedAnimation: {
    cn: '保持组件挂载，切换布局时同步更新 `transition-key`。在两种布局中给对应元素设置相同的 `data-connected` 值（如 `cover`），每个值在同一布局内应唯一。组件会平滑过渡元素的位置和尺寸。调用 `cancel()` 可立即结束转场；系统启用减少动态效果时会跳过动画。',
    en: 'Keep the component mounted and change `transition-key` when switching layouts. Give matching elements the same `data-connected` value (e.g. `cover`), unique within each layout. The component animates their position and size. Call `cancel()` to finish immediately. Reduced motion skips the animation.'
  },
  FluentFilePicker: {
    cn: '用 `v-model` 绑定 `File[]`。选择或拖入文件时，组件先按 `accept` 过滤。单选只取第一个匹配文件，`multiple` 或 `directory` 模式保留全部匹配文件。匹配结果会替换原列表；没有匹配项时显示提示，保留原选择且不触发 `change`。\n\n启用 `directory` 且浏览器支持 `webkitdirectory` 时，组件进入文件夹模式。拖放时，只有浏览器通过 `webkitGetAsEntry()` 提供文件夹条目，组件才会递归读取子目录。此模式也接受带 `webkitRelativePath` 的文件，忽略没有相对路径的单独文件。空文件夹或读取失败不会覆盖原选择。浏览器不支持 `webkitdirectory` 时回退到普通文件多选。\n\n在点击事件中调用 `open()` 可打开选择器，调用 `clear()` 可清空选择。组件不会自动上传文件。',
    en: 'Bind `v-model` to a `File[]`. The picker applies `accept` to both chosen and dropped files. Single selection takes the first match; `multiple` or `directory` keeps all matches. Matches replace the previous list. If none match, the picker shows a message, keeps the previous selection and does not emit `change`.\n\nFolder mode requires `directory` and browser support for `webkitdirectory`. The picker scans subfolders only when the browser supplies a directory entry through `webkitGetAsEntry()` on drop. It also accepts dropped files with a `webkitRelativePath` and ignores loose files without one. Empty folders and read errors leave the previous selection intact. Without `webkitdirectory`, the picker falls back to multiple file selection.\n\nCall `open()` from a click handler to show the picker and `clear()` to reset the selection. The component does not upload files.'
  },
  FluentShape: {
    cn: '使用 SVG 绘制图形。线段使用 x1、y1、x2、y2，多边形与折线使用 `points`，路径使用 `data`。填充可用 CSS 颜色或包含 `stops` 的径向渐变对象。图形传达信息时请设置 `label`。',
    en: 'Draw SVG shapes. Lines use x1, y1, x2 and y2; polygons and polylines use `points`; paths use `data`. Fill with a CSS color or a radial gradient object with `stops`. Give meaningful shapes a `label`.'
  },
  FluentAnimatedVisualPlayer: {
    cn: '按进度绘制插槽内容，或依次显示图片帧。用实例方法 `play(from, to, loop)` 播放 0–1 范围内的片段，例如 `play(1, 0)` 倒放。调用 `setProgress(value)` 会暂停并定位。',
    en: 'Render a slot from the current progress or display a sequence of images. Call `play(from, to, loop)` with endpoints from 0 to 1, e.g. `play(1, 0)` to reverse. Use `setProgress(value)` to pause and seek.'
  },
  FluentCaptureElement: {
    cn: '在 HTTPS 或 localhost 下，由按钮调用 `start()` 请求相机，成功后返回视频流，失败返回 `null`。调用 `capture()` 获取 PNG 数据地址。停止或卸载时只关闭组件自行申请的轨道。',
    en: 'On HTTPS or localhost, call `start()` from a button to request camera access. It resolves to a stream or `null` on failure. Call `capture()` for a PNG data URL. Stopping or unmounting releases only tracks acquired by the component.'
  },
  FluentMapControl: {
    cn: '使用本地 GeoJSON 绘制地图，无需密钥或在线底图。坐标按 `[经度, 纬度]` 排列，例如初始化 `center = [120, 30]`、`zoom = 11`。拖动或按方向键平移，按 +、− 或 Ctrl 加滚轮缩放。',
    en: 'Render local GeoJSON without a map service or API key. Positions use `[longitude, latitude]`, e.g. initialize `center = [120, 30]` and `zoom = 11`. Drag or press arrow keys to pan. Zoom with +, − or Ctrl + wheel.'
  },
  FluentAnnotatedScrollBar: {
    cn: '用 `{ label, offset }` 标记分区，偏移量以像素为单位。点击标签可跳转，悬停在轨道上可预览分区。目标可以是 CSS 选择器、滚动元素或 FluentScrollView 实例。',
    en: 'Mark sections with `{ label, offset }` in pixels. Click a label to jump or hover over the track to preview a section. Target a CSS selector, scrolling element or FluentScrollView instance.'
  },
  FluentBorder: {
    cn: '给内容添加边框和背景，超出圆角的部分会被裁剪。边框粗细、圆角和内边距可用像素数值或 CSS 长度。',
    en: 'Frame content with a border and background, clipping it to rounded corners. Use numbers in pixels or CSS lengths for thickness, radius and padding.'
  },
  FluentChart: {
    cn: '将 `{ label, value }` 数据绘制为折线图、柱状图或面积图。用 `v-model` 绑定选中数据点的索引。',
    en: 'Plot `{ label, value }` items as a line, bar or area chart. Bind the selected point index with `v-model`.'
  },
  FluentContextMenu: {
    cn: '右键点击内容或按 Shift + F10 打开菜单。用 `children` 嵌套子菜单，用 `v-model:items` 接收复选和单选项的状态变化。',
    en: 'Right-click the content or press Shift + F10 to open the menu. Nest submenus with `children` and bind `v-model:items` to track checkbox and radio states.'
  },
  FluentInkCanvas: {
    cn: '使用鼠标、触控或压感笔书写。绑定值是笔画数组，点坐标相对于画布尺寸保存。调用 `toDataURL()` 可导出 PNG 数据地址。',
    en: 'Draw with a mouse, touch or a pressure-sensitive pen. The model stores strokes with points relative to the canvas size. Call `toDataURL()` to export a PNG data URL.'
  },
  FluentInkToolbar: {
    cn: '与画布共享画笔、颜色和粗细。画布的 `history-change` 事件提供撤销、重做状态；根据笔画数量单独设置 `can-clear`。',
    en: 'Share the tool, color and size with the canvas. Use its `history-change` event for undo and redo availability, and set `can-clear` from the stroke count.'
  },
  FluentItemContainer: {
    cn: '点击、按 Enter 或空格键均可触发 `invoke`。默认同时切换选中状态，设置 `:selectable="false"` 可仅触发操作。',
    en: 'Click or press Enter or Space to trigger `invoke` and toggle selection. Set `:selectable="false"` to invoke without changing selection.'
  },
  FluentLayoutPanel: {
    cn: '向 `layout` 传入样式对象，或传入根据容器 `{ width, height }` 返回样式的函数。默认插槽也提供这两个尺寸。',
    en: 'Pass a style object to `layout`, or a function that returns styles based on the panel’s `{ width, height }`. The default slot also receives these dimensions.'
  },
  FluentPagerControl: {
    cn: '页码从 1 显示，`v-model` 和 `change` 使用从 0 开始的索引。自动模式根据总页数和可用宽度选择按钮、下拉框或数字输入框。',
    en: 'Page numbers start at 1, while `v-model` and `change` use zero-based indices. Auto mode chooses buttons, a combo box or a number field based on page count and available width.'
  },
  FluentRangeSlider: {
    cn: '用 `[下限, 上限]` 数组绑定两个滑块。通过 `min`、`max` 和 `step` 设置可选范围及步长。',
    en: 'Bind both thumbs to a `[lower, upper]` pair. Set the bounds and increment with `min`, `max` and `step`.'
  },
  FluentScrollView: {
    cn: '为视口设置高度，使超出的内容可滚动。启用缩放后，按住 Ctrl 滚动鼠标滚轮可围绕指针缩放；视口聚焦时按 +、− 或 0 可放大、缩小或重置。',
    en: 'Constrain the viewport height to scroll overflowing content. With zoom enabled, use Ctrl + wheel to zoom around the pointer. When focused, press +, − or 0 to zoom in, out or reset.'
  },
  FluentTableView: {
    cn: '用 `v-model` 绑定所选行的键，用 `v-model:items` 接收编辑后的数据。用 `#cell-name` 自定义 `name` 列。双击可编辑单元格或按 Enter 开始编辑，按 Enter 或失焦时提交，按 Esc 取消。\n\n编辑期间插入新行时，请保留原行对象及其稳定的 `item-key`。草稿会跟随原行移动；如果原行移出虚拟列表的渲染范围，组件会自动提交。删除原行或用新对象替换它时，即使键相同，组件也会丢弃草稿。',
    en: 'Bind the selected row key with `v-model` and edited rows with `v-model:items`. Use `#cell-name` to customize the `name` column. Double-click an editable cell or press Enter to edit. Press Enter or move focus away to commit, or press Esc to cancel.\n\nWhen inserting rows during an edit, keep the original row object and its stable `item-key`. The draft follows that row and commits automatically if it moves outside the virtual list’s rendered range. Removing the row or replacing it with a new object discards the draft, even if the key is reused.'
  },
  FluentTagInput: {
    cn: '用字符串数组绑定标签。按 Enter 添加标签，设置 `max-tags` 可限制数量，0 表示不限制。',
    en: 'Bind tags to an array of strings. Press Enter to add a tag. Use `max-tags` to cap the number of tags, or 0 for no limit.'
  },
  FluentTwoPaneView: {
    cn: '根据容器宽高并排或上下排列两个窗格。空间不足时，仅显示 `pane-priority` 指定的窗格。窗格长度支持像素数值、CSS 长度和 `2*` 等比例值。',
    en: 'Arrange two panes side by side or vertically based on the container size. When space is limited, only the pane chosen by `pane-priority` is visible. Set pane lengths in pixels, CSS lengths or proportions such as `2*`.'
  },
  FluentVirtualList: {
    cn: '只渲染可见的固定高度行及两侧缓冲行。默认插槽提供数据项和原始索引；调用 `scrollToIndex(index, "center")` 可将指定行滚动到视口中央。',
    en: 'Render only visible fixed-height rows and a buffer on either side. The default slot receives the item and its original index. Call `scrollToIndex(index, "center")` to center a row in the viewport.'
  },
  FluentWrapPanel: {
    cn: '空间不足时自动换行。垂直排列时需限制容器高度才能换列。用 `stretch-child="last"` 让最后一项填满剩余空间。',
    en: 'Wrap items when space runs out. For vertical layouts, constrain the height to wrap into new columns. Set `stretch-child="last"` to let the final item fill the remaining space.'
  },
  FluentMica: {
    cn: '用于应用窗口的不透明底层。只模糊应用壁纸，不采样后方控件。默认跟随窗口焦点，失焦时改用纯色。',
    en: 'An opaque window base that blurs only the app wallpaper, never the controls behind it. It turns solid when the window loses focus.'
  },
  FluentAcrylic: {
    cn: '适合浮层和菜单。实时模糊背后的内容，再调整亮度、叠加着色与细微噪点。系统要求减少透明度或不支持背景滤镜时改用纯色。',
    en: 'For flyouts and menus. Blurs the live backdrop, then adds luminosity, tint and grain. Falls back to a solid color for reduced transparency or missing backdrop filters.'
  },
  FluentCalendarDatePicker: {
    cn: "在弹出日历中选中日期即提交。再次点击已选日期会清空选择，绑定值变为 `''`。点击标题或按 Ctrl + ↑ 依次切换到月份、年份视图，按 Ctrl + ↓ 返回下一级。",
    en: "Selecting a day in the popup commits the date. Select the same day again to clear the value to `''`. Click the heading or press Ctrl + ↑ to browse months, then years. Press Ctrl + ↓ to zoom back in."
  },
  FluentCalendarView: {
    cn: "常驻日历。单选绑定日期字符串，再次点击已选日期会清空为 `''`。多选和区间绑定字符串数组。区间第一次选择返回一个起点，第二次返回按日期排序的两个端点。",
    en: "An inline calendar. Bind a date string in single mode and select the same day again to clear the value to `''`. Multiple and range modes use an array of strings. A range starts with one date and becomes two chronologically ordered endpoints on the next selection."
  },
  FluentDatePicker: {
    cn: '左右键切换滚轮，上下键调整日期。按 Enter 或点击对勾提交，按 Esc 取消。隐藏年月日中的某一列不会改变绑定值的完整日期格式。',
    en: 'Use Left and Right to switch wheels and Up and Down to adjust the date. Press Enter or select the check mark to commit, or Esc to cancel. The model retains a full date even when a column is hidden.'
  },
  FluentTimePicker: {
    cn: '控件使用 Teleport 将自绘面板挂载到 `body`，不依赖浏览器原生时间选择器，也不会被父级 `overflow` 裁剪。',
    en: 'The custom time picker panel is teleported to the document body to avoid clipping by parent containers.'
  },
  FluentCard: {
    cn: '默认继承 FluentTheme 的材质。可用材质名称或 MaterialConfig 对象单独设置卡片背景。',
    en: 'Cards inherit the material from FluentTheme. Override the background with a material name or a MaterialConfig object.'
  },
  FluentLiquidGlass: {
    cn: '折射只作用于背景，前景内容保持清晰。浏览器支持背景模糊但不支持 SVG 位移时保留模糊；系统要求减少透明度时改用纯色。',
    en: 'Refraction affects the backdrop, leaving the content sharp. Browsers with backdrop blur but no SVG displacement retain the blur. Reduced transparency uses a solid background.'
  },
  FluentMaterialBackdrop: {
    cn: '默认继承 FluentTheme 的主题和材质。云母使用应用提供的图片或 CSS 渐变；亚克力和液态玻璃采样背后的内容。',
    en: 'Inherits the theme and material from FluentTheme. Mica uses an app-supplied image or CSS gradient. Acrylic and liquid glass sample the content behind the component.'
  },
  FluentTheme: {
    cn: '为后代组件提供主题、材质和日期显示语言。主题可设为 system、light 或 dark。',
    en: 'Provides the theme, material and date locale to descendants. Set the theme to system, light or dark.'
  }
}

const dateProps = {
  modelValue: { cn: '日期格式：`YYYY-MM-DD`', en: 'Date format: `YYYY-MM-DD`' },
  label: { cn: '字段标签', en: 'Field label' },
  placeholder: { cn: '未选择日期时的提示', en: 'Prompt when no date is selected' },
  disabled: { cn: '禁用控件', en: 'Disable the control' },
  error: { cn: '错误信息', en: 'Validation error' },
  description: { cn: '字段下方的辅助说明', en: 'Supporting text below the field' },
  yearVisible: { cn: '显示年份列', en: 'Show the year column' },
  monthVisible: { cn: '显示月份列', en: 'Show the month column' },
  dayVisible: { cn: '显示日期列', en: 'Show the day column' },
  min: { cn: '最早可选日期，含当天', en: 'First selectable date, inclusive' },
  max: { cn: '最晚可选日期，含当天', en: 'Last selectable date, inclusive' },
  locale: { cn: '默认继承 `FluentTheme` 的语言', en: 'Defaults to the locale from `FluentTheme`' },
  firstDayOfWeek: { cn: '星期日为 0，星期六为 6', en: '0 for Sunday through 6 for Saturday' },
  isTodayHighlighted: { cn: '是否高亮今天', en: 'Highlight today on the calendar' },
  selectionMode: { cn: '`none` 仅供浏览，仍可翻页，不会修改绑定值。', en: 'In `none` mode, you can browse pages without changing the bound value.' }
}
const materialProps = {
  theme: { cn: '继承主题，或指定 system、light、dark', en: 'Inherit the theme or set system, light or dark' },
  tintColor: { cn: '着色层颜色，默认随主题变化', en: 'Tint color, derived from the theme by default' },
  tintOpacity: { cn: '着色不透明度，范围 0–1', en: 'Tint opacity, from 0 to 1' },
  saturate: { cn: '饱和度倍率，1 为原色', en: 'Saturation multiplier; 1 preserves original colors' },
  fallbackColor: { cn: '回退时使用的不透明颜色', en: 'Opaque fallback color' },
  material: {
    cn: '`solid`、`none`、`acrylic`、`mica`、`mica-alt`、`liquid-glass` 或 `MaterialConfig` 对象',
    en: '`solid`, `none`, `acrylic`, `mica`, `mica-alt`, `liquid-glass` or a `MaterialConfig` object'
  },
  wallpaper: { cn: '云母背景图片地址或 CSS 渐变', en: 'Image URL or CSS gradient for mica' },
  radius: { cn: 'CSS 圆角半径', en: 'CSS border radius' }
}
const propDescriptions = {
  FluentTableView: {
    columns: {
      cn: '每列指定 `key` 和 `label`，按需启用 `sortable`、`editable` 或 `resizable`。可调列的 `width` 默认为 160 px，支持拖动分隔线或用左右方向键调宽（64–4096 px）。',
      en: 'Set `key` and `label` for each column. Enable `sortable`, `editable` or `resizable` as needed. Resizable columns default to a `width` of 160 px. Drag the divider or use the left and right arrows to resize (64–4096 px).'
    }
  },
  FluentConnectedAnimation: {
    transitionKey: { cn: '值变化时匹配布局更新前后的共享元素', en: 'Change this value to match shared elements before and after a layout update' },
    duration: { cn: '转场时长（毫秒），设为 0 跳过动画', en: 'Duration in milliseconds; set to 0 to skip the animation' },
    disabled: { cn: '停止当前动画并禁用后续转场', en: 'Cancel active animations and disable transitions while set' }
  },
  FluentFilePicker: {
    modelValue: { cn: '已选文件数组，未选择时为 `[]`', en: 'Selected files as a `File[]`, or `[]` when empty' },
    multiple: { cn: '允许一次选择或拖入多个文件', en: 'Allow multiple files per selection or drop' },
    directory: { cn: '选择或拖入文件夹，无需另设 `multiple`。通过 `file.webkitRelativePath` 读取相对路径。', en: 'Select or drop a folder without setting `multiple`. Read each relative path from `file.webkitRelativePath`.' },
    disabled: { cn: '禁用选择、拖放和清空操作', en: 'Disable picking, dropping and clearing files' },
    accept: { cn: '用逗号分隔扩展名、MIME 类型或类型通配符，如 `.txt,application/pdf,image/*`。匹配任一项即可，不区分大小写。', en: 'Comma-separated extensions, MIME types or wildcards, e.g. `.txt,application/pdf,image/*`. Any case-insensitive match is accepted.' },
    label: { cn: '选择器标签', en: 'Picker label' }
  },
  FluentCalendarDatePicker: dateProps,
  FluentCalendarView: {
    ...dateProps,
    modelValue: { cn: '单选使用 `YYYY-MM-DD` 字符串，多选或区间使用日期字符串数组。', en: 'A `YYYY-MM-DD` string for single selection, or an array of date strings for multiple dates or a range.' }
  },
  FluentDatePicker: dateProps,
  FluentTimePicker: {
    modelValue: { cn: '`HH:mm`，启用秒时为 `HH:mm:ss`', en: '`HH:mm`, or `HH:mm:ss` with seconds enabled' },
    label: { cn: '标签', en: 'Label' },
    placeholder: { cn: '空值提示', en: 'Placeholder for an empty value' },
    showSeconds: { cn: '显示秒列', en: 'Show the seconds column' },
    minuteStep: { cn: '分钟步长', en: 'Minute increment' },
    disabled: { cn: '禁用控件', en: 'Disable the picker' },
    error: { cn: '错误信息', en: 'Error message' },
    description: { cn: '辅助说明', en: 'Supporting text' }
  },
  FluentCard: materialProps,
  FluentMica: {
    ...materialProps,
    variant: { cn: '标准云母或对比度更高的云母 Alt', en: 'Standard Mica or higher-contrast Mica Alt' },
    active: { cn: '窗口是否激活；省略时自动跟随焦点', en: 'Window activation; follows focus when omitted' },
    blurAmount: { cn: '壁纸模糊半径，默认 32px', en: 'Wallpaper blur radius in CSS pixels, default 32' }
  },
  FluentAcrylic: {
    ...materialProps,
    blurAmount: { cn: '背景模糊半径，默认 30px', en: 'Backdrop blur radius in CSS pixels, default 30' },
    luminosityColor: { cn: '亮度层颜色，默认随主题变化', en: 'Luminosity color, derived from the theme by default' },
    luminosityOpacity: { cn: '亮度层强度，范围 0–1，默认 0.35', en: 'Luminosity strength from 0 to 1, default 0.35' },
    noiseOpacity: { cn: '噪点强度，默认 0.06，设为 0 关闭', en: 'Grain opacity, default 0.06; set to 0 to disable' }
  },
  FluentMaterialBackdrop: materialProps,
  FluentTheme: materialProps,
  FluentLiquidGlass: {
    variant: { cn: '玻璃着色样式', en: 'Glass tint preset' },
    animated: { cn: '启用悬停和按下动画', en: 'Animate hover and press states' },
    accentColor: { cn: '`accent` 变体使用的颜色', en: 'Color used by the `accent` variant' },
    noise: { cn: '叠加细微颗粒', en: 'Overlay fine grain' },
    refraction: { cn: '启用背景边缘折射', en: 'Refract the backdrop at the edges' },
    dispersion: { cn: '折射时分离颜色通道', en: 'Separate color channels during refraction' },
    blur: { cn: '背景模糊半径，单位为 px', en: 'Backdrop blur radius in CSS pixels' },
    opacity: { cn: '着色不透明度，默认由 variant 决定', en: 'Tint opacity; defaults to the selected variant' },
    refractionStrength: { cn: '边缘最大位移，单位为 px', en: 'Maximum edge displacement in CSS pixels' },
    dispersionStrength: { cn: '折射时的色散强度，范围为 0–1', en: 'Color dispersion during refraction, from 0 to 1' },
    pointerTracking: { cn: '高光跟随指针', en: 'Move the highlight with the pointer' },
    radius: materialProps.radius
  }
}

const eventDescriptions = {
  FluentFilePicker: {
    'update:modelValue': { cn: '选择或清空后更新绑定的文件数组', en: 'Update the bound file array after picking or clearing files' },
    change: { cn: '返回本次选择的 `File[]`，清空时返回 `[]`', en: 'The new `File[]` selection, or `[]` when cleared' },
    cancel: { cn: '浏览器报告取消选择时触发，保留原选择', en: 'The browser reports cancellation. The previous selection is preserved.' }
  },
  FluentTableView: {
    'update:modelValue': { cn: '选中行的键', en: 'Key of the selected row' },
    'column-resize': { cn: '列宽调整完成后返回 `{ key, width }`（像素），不修改传入的列配置。拖动时按 Esc 取消。', en: 'Emits `{ key, width }` in pixels after resizing without mutating the column definitions. Press Esc to cancel a drag.' },
    'update:items': { cn: '提交修改后的新行数组，保持源数据顺序', en: 'New array of rows in source order after a change is committed' },
    'cell-edit': { cn: '提交修改时返回 `{ index, key, value, row }`。`key` 是列键，`index` 是提交时该行在 `items` 中的索引，从 0 开始。', en: 'Emits `{ index, key, value, row }` on a committed change. `key` identifies the column and `index` is the zero-based row index in `items` at commit time.' },
    sort: { cn: '返回列键 `key` 和排序方向 `direction`（`asc` 或 `desc`）', en: 'Column `key` and sort `direction` (`asc` or `desc`)' }
  },
  FluentDatePicker: {
    'update:modelValue': { cn: '确认新日期后更新绑定值', en: 'Update the model when a new date is confirmed' },
    change: { cn: '提交新日期时触发。滚动和取消不会触发。', en: 'Emitted on a new confirmed date, never on scrolling or cancellation.' }
  },
  FluentCalendarDatePicker: {
    'update:modelValue': { cn: '选择或清空日期后更新绑定值', en: 'Update the model on selection or clearing' },
    change: { cn: "返回所选日期，清空时返回 `''`", en: "The selected date, or `''` when cleared" }
  },
  FluentCalendarView: {
    'update:modelValue': { cn: '按选择模式更新绑定值，浏览模式不触发', en: 'Update the selection unless the mode is `none`' },
    change: { cn: '返回新的日期字符串或数组，包含未完成区间的起点', en: 'The new date string or array, including the first endpoint of a pending range' }
  },
  FluentTimePicker: {
    'update:modelValue': { cn: '时间值改变', en: 'Update the bound time' },
    change: { cn: '点击“完成”后提交', en: 'Commit the time on confirmation' }
  },
  FluentTheme: {
    'theme-change': { cn: '当前生效的主题：`light` 或 `dark`', en: 'Resolved theme: `light` or `dark`' },
    'material-change': { cn: '新的材质名称或配置对象', en: 'New material name or configuration object' }
  }
}

const kebab = s => s.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)

const formatDefault = val => {
  if (val === undefined || val === null || val === '') return '—'
  if (typeof val === 'boolean') return val ? 'true' : 'false'
  if (typeof val === 'string') return `\`${val}\``
  return `\`${JSON.stringify(val)}\``
}

const exampleFor = (name, lang) => {
  if (curatedExamples[lang][name]) return curatedExamples[lang][name]
  const sample = componentExamples[name]
  if (!sample) throw new Error('Missing component example: ' + name)
  const setup = []
  if (sample.state) {
    setup.push("import { reactive } from 'vue'", `const state = reactive(${JSON.stringify(sample.state)})`)
  }
  // The live editor supplies text(zh, en); standalone examples need their own binding.
  if (/\btext\s*\(/.test(sample.template)) {
    setup.push(`const text = (zh, en) => ${lang === 'cn' ? 'zh' : 'en'}`)
  }
  if (!setup.length) return sample.template
  return `<script setup>
${setup.join('\n')}
</script>

<template>
${sample.template.split('\n').map(line => '  ' + line).join('\n')}
</template>`
}

const generateComponentSection = (name, api, lang) => {
  const cn = chineseNames[name] || name
  const isCn = lang === 'cn'
  const lines = []
  const example = exampleFor(name, lang)

  lines.push(`### ${name}`)
  if (isCn) lines.push(`**${cn}**`)
  lines.push('')
  const summary = summaries[name]?.[lang]
  if (summary) lines.push(summary, '')

  if (api.props?.length) {
    lines.push(isCn ? '#### Props' : '#### Props')
    lines.push('')
    lines.push(isCn
      ? '| Prop | 类型 | 必填 | 默认值 | 说明 |'
      : '| Prop | Type | Required | Default | Description |')
    lines.push('|---|---|---|---|---|')
    for (const prop of api.props) {
      const types = (prop.types || []).join(' \\| ')
      const req = prop.required ? '✓' : ''
      const def = formatDefault(prop.default ?? prop.defaultValue)
      const description = propDescriptions[name]?.[prop.name]?.[lang] || ''
      const values = prop.values?.length ? `${isCn ? '可选值' : 'Options'}: ${prop.values.map(v => `\`${v}\``).join(', ')}` : ''
      lines.push(`| \`${kebab(prop.name)}\` | ${types} | ${req} | ${def} | ${[description, values].filter(Boolean).join(' ')} |`)
    }
    lines.push('')
  }

  if (api.events?.length) {
    lines.push(isCn ? '#### Events' : '#### Events')
    lines.push('')
    lines.push(isCn
      ? '| 事件名 | 说明 |'
      : '| Event | Description |')
    lines.push('|---|---|')
    for (const event of api.events) {
      const description = eventDescriptions[name]?.[event]?.[lang]
      lines.push(`| \`@${kebab(event)}\` | ${description ? description + ' ' : ''}|`)
    }
    lines.push('')
  }

  if (api.slots?.length) {
    lines.push(isCn ? '#### Slots' : '#### Slots')
    lines.push('')
    lines.push(isCn
      ? '| 插槽名 | 说明 |'
      : '| Slot | Description |')
    lines.push('|---|---|')
    for (const slot of api.slots) {
      const name = slot.name.replaceAll('`', '').replaceAll('|', '\\|')
      const scope = slot.props?.length ? `\`{ ${slot.props.join(', ')} }\`` : ''
      lines.push(`| \`#${name}\` | ${scope} |`)
    }
    lines.push('')
  }

  if (api.exposed?.length) {
    lines.push(isCn ? '#### 实例成员' : '#### Exposed')
    lines.push('')
    for (const exp of api.exposed) {
      lines.push(`- \`${exp}\``)
    }
    lines.push('')
  }

  if (example) {
    lines.push(isCn ? '#### 示例' : '#### Example')
    lines.push('')
    lines.push('```vue')
    lines.push(example)
    lines.push('```')
    lines.push('')
  }

  return lines.join('\n')
}

const { generatedComponentApi: api } = await import(pathToFileURL(apiPath).href)
const listed = Object.values(categories).flat()
const names = new Set(listed)
const invalid = [
  ...listed.filter((name, index) => !api[name] || listed.indexOf(name) !== index),
  ...Object.keys(api).filter(name => !names.has(name))
]
if (invalid.length) throw new Error('List every exported component exactly once: ' + invalid.join(', '))

const generateDoc = lang => {
  const isCn = lang === 'cn'
  const lines = []

  lines.push(isCn
    ? '# Vue Fluent Widgets 组件文档'
    : '# Vue Fluent Widgets Component Reference')
  lines.push('')
  lines.push(isCn
    ? 'Vue 3 Fluent Design 组件库完整 API 文档。包含所有公开组件的 Props、Events、Slots 和示例代码。'
    : 'Complete API reference for the Vue 3 Fluent Design component library. Includes Props, Events, Slots, and examples for all public components.')
  lines.push('')
  lines.push(isCn
    ? '**安装：** `npm i vue-fluent-widgets`'
    : '**Install:** `npm i vue-fluent-widgets`')
  lines.push('')
  lines.push(isCn
    ? '**样式：** `import \'vue-fluent-widgets/style.css\'`'
    : '**Styles:** `import \'vue-fluent-widgets/style.css\'`')
  lines.push('')

  const gallery = '[WinUI Gallery](https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/SampleSupport/Data/ControlInfoData.json)'
  const sdkNotes = `https://learn.microsoft.com/${isCn ? 'zh-cn' : 'en-us'}/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=experimental`
  lines.push(isCn ? '## 与 WinUI 3 的对应关系' : '## WinUI 3 coverage', '')
  lines.push(isCn
    ? `本库参考 ${gallery} 的交互，为浏览器提供 Vue 组件。示例目录还包含平台能力和设计指南，并非每一项都对应独立组件。`
    : `This library adapts interactions from the ${gallery} for Vue in the browser. The gallery also includes platform features and design guidance, so not every sample maps to a component.`, '')
  lines.push(...(isCn ? [
    '- **常用控件**：RatingControl 对应 `FluentRating`，下拉刷新对应 `FluentPullToRefresh`。需要缩放时用 `FluentScrollView`，仅需滚动时可用 `FluentScrollViewer`。',
    `- **[实验性控件](${sdkNotes})**：PagerControl、TableView、Chart、WrapPanel、InkCanvas 和 InkToolbar 提供 Web 版常用交互，具体功能以本页 API 为准。`,
    '- **媒体**：`FluentAnimatedVisualPlayer` 用进度插槽或图片序列播放动画；`FluentMapControl` 用本地 GeoJSON 展示图形、路线和标记，不包含在线地图服务。',
    '- **命令**：StandardUICommand 与 XamlUICommand 分别对应 `createStandardCommand` 和 `createCommand`。应用提供执行回调，示例见 [FluentCommandBar](#fluentcommandbar)。',
    '- **形状**：Shape、Line 与 RadialGradientBrush 使用 [FluentShape](#fluentshape) 的图形类型和填充配置。',
    '- **动效**：页面切换使用 [FluentPageTransition](#fluentpagetransition)，共享元素转场使用 [FluentConnectedAnimation](#fluentconnectedanimation)，滚动视差使用 [FluentParallaxView](#fluentparallaxview)。',
    '- **文件选择**：[FluentFilePicker](#fluentfilepicker) 支持选择或拖入本地文件和文件夹，按 `accept` 过滤后返回文件数组。',
    '- **实用扩展**：`FluentVirtualList`、`FluentRangeSlider`、`FluentTagInput` 和 `FluentSearchBox` 分别用于长列表、区间选择、标签输入和搜索。`FluentCaptureElement` 使用浏览器的 MediaStream 预览和拍照。',
    '- **原生宿主**：Window、AppWindow、JumpList、WebView2 等需要 Windows 宿主，本库不提供这些系统接口。'
  ] : [
    '- **Common controls**: Use `FluentRating` for RatingControl and `FluentPullToRefresh` for pull-to-refresh. Choose `FluentScrollView` for zooming or `FluentScrollViewer` for basic scrolling.',
    `- **[Experimental controls](${sdkNotes})**: The web versions of PagerControl, TableView, Chart, WrapPanel, InkCanvas and InkToolbar cover common interactions. See each component’s API below for supported features.`,
    '- **Media**: `FluentAnimatedVisualPlayer` animates a scoped slot or a sequence of images. `FluentMapControl` displays local GeoJSON, routes and markers without an online map service.',
    '- **Commands**: Use `createStandardCommand` for StandardUICommand and `createCommand` for XamlUICommand. Supply the action as a callback; see [FluentCommandBar](#fluentcommandbar).',
    '- **Shapes**: Use the shape type and fill options on [FluentShape](#fluentshape) for Shape, Line and RadialGradientBrush.',
    '- **Motion**: Use [FluentPageTransition](#fluentpagetransition) for page navigation, [FluentConnectedAnimation](#fluentconnectedanimation) for shared elements and [FluentParallaxView](#fluentparallaxview) for scroll parallax.',
    '- **File selection**: [FluentFilePicker](#fluentfilepicker) returns an array of local files filtered by `accept` after picking or dropping files or folders.',
    '- **Extensions**: Use `FluentVirtualList` for long lists, `FluentRangeSlider` for ranges, `FluentTagInput` for tags and `FluentSearchBox` for search. `FluentCaptureElement` uses browser MediaStreams for camera previews and snapshots.',
    '- **Native host**: Window, AppWindow, JumpList and WebView2 require a Windows host. This library does not expose those system APIs.'
  ]), '')
  lines.push('---')
  lines.push('')

  // Table of contents
  lines.push(isCn ? '## 目录' : '## Table of Contents')
  lines.push('')
  const cats = isCn ? cnCategories : categories
  for (const [cat, components] of Object.entries(cats)) {
    lines.push(`- **${cat}**`)
    for (const c of components) {
      lines.push(`  - [${c}](#${c.toLowerCase()})`)
    }
  }
  lines.push('')

  lines.push('---')
  lines.push('')

  // Component sections
  for (const [cat, components] of Object.entries(cats)) {
    lines.push(`## ${cat}`)
    lines.push('')
    for (const name of components) {
      lines.push(generateComponentSection(name, api[name], lang))
    }
  }

  return lines.join('\n')
}

for (const [lang, filename] of [['cn', 'COMPONENTS.md'], ['en', 'COMPONENTS_EN.md']]) {
  const path = resolve(root, filename)
  const contents = generateDoc(lang)
  if (checkOnly) {
    const current = await readFile(path, 'utf8').catch(() => '')
    if (current.replaceAll('\r\n', '\n') !== contents) {
      console.error(`${filename} is out of date. Run bun run docs:generate.`)
      process.exitCode = 1
    }
  } else {
    await writeFile(path, contents, 'utf8')
    console.log(`Generated ${filename}`)
  }
}
