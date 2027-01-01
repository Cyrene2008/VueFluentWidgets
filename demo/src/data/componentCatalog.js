import * as Widgets from 'vue-fluent-widgets'
import { generatedComponentApi } from './componentApi.generated.js'
import { componentExamples } from './componentExamples.js'

// Shared demos expose an anchor for each component, including nested controls.
const demoSections = {
  '/transitions': ['FluentPageTransition', 'FluentConnectedAnimation'],
  '/calendar-date-picker': ['FluentCalendarDatePicker', 'FluentCalendarView'],
  '/control-primitives': ['FluentTextBox', 'FluentToggleSwitch', 'FluentToggleButton', 'FluentSegmented'],
  '/interaction-patterns': ['FluentItemsView', 'FluentTabView', 'FluentPopup', 'FluentPullToRefresh', 'FluentSwipeControl'],
  '/content-states': ['FluentEmptyState', 'FluentResult', 'FluentSkeleton'],
  '/scroll-view': ['FluentScrollView', 'FluentAnnotatedScrollBar'],
  '/panels': ['FluentTwoPaneView', 'FluentLayoutPanel', 'FluentBorder', 'FluentWrapPanel', 'FluentVariableSizedWrapGrid', 'FluentViewbox'],
  '/context-menu': ['FluentContextMenu', 'FluentMenuFlyout', 'FluentCommandBarFlyout', 'FluentRadioButtons', 'FluentToggleSplitButton'],
  '/ink': ['FluentInkCanvas', 'FluentInkToolbar'],
  '/material': ['FluentMica', 'FluentAcrylic', 'FluentLiquidGlass', 'FluentMaterialBackdrop', 'FluentSettingsCard', 'FluentThemeWrapper'],
  '/mediaplayer': ['FluentMediaPlayer', 'FluentMediaPlayerElement', 'FluentImageViewer'],
  '/table-view': ['FluentTableView', 'FluentPagerControl', 'FluentVirtualList', 'FluentItemContainer'],
  '/range-tags': ['FluentRangeSlider', 'FluentTagInput']
}

const demoRoutes = {
  FluentAnimatedVisualPlayer: '/animated-visual-player',
  FluentCaptureElement: '/capture-element',
  FluentChart: '/chart',
  FluentMapControl: '/map-control',
  FluentAutoSuggestBox: '/autosuggestbox',
  FluentBreadcrumbBar: '/breadcrumbbar',
  FluentButton: '/button',
  FluentCard: '/card',
  FluentCheckBox: '/checkbox',
  FluentColorPicker: '/colorpicker',
  FluentCommandBar: '/commandbar',
  FluentComboBox: '/combo-box',
  FluentContentDialog: '/content-dialog',
  FluentDataGrid: '/data-grid',
  FluentDatePicker: '/datepicker',
  FluentDropDownButton: '/dropdownbutton',
  FluentDrawer: '/drawer',
  FluentExpander: '/expander',
  FluentFilePicker: '/file-picker',
  FluentFlipView: '/flipview',
  FluentFlyout: '/flyout',
  FluentGridView: '/gridview',
  FluentHyperlinkButton: '/hyperlinkbutton',
  FluentIcon: '/icon',
  FluentInfoBar: '/infobar',
  FluentInput: '/input',
  FluentListBox: '/listbox',
  FluentListView: '/listview',
  FluentMenuBar: '/menubar',
  FluentModal: '/modal',
  FluentNavigationView: '/navigationview',
  FluentNumberBox: '/numberbox',
  FluentPasswordBox: '/passwordbox',
  FluentPersonPicture: '/personpicture',
  FluentPipsPager: '/pipspager',
  FluentPivot: '/pivot',
  FluentProgressBar: '/progressbar',
  FluentProgressRing: '/progressring',
  FluentRadioButton: '/radio',
  FluentRating: '/rating',
  FluentRichEditBox: '/rich-edit-box',
  FluentSearchBox: '/searchbox',
  FluentShape: '/shape',
  FluentRepeatButton: '/repeatbutton',
  FluentScrollViewer: '/scrollviewer',
  FluentSelect: '/select',
  FluentSelectorBar: '/selectorbar',
  FluentSemanticZoom: '/semanticzoom',
  FluentSlider: '/slider',
  FluentSplitButton: '/splitbutton',
  FluentTabs: '/tabs',
  FluentTeachingTip: '/teachingtip',
  FluentTextBlock: '/textblock',
  FluentTimePicker: '/timepicker',
  FluentToast: '/toast',
  FluentToggle: '/toggle',
  FluentTooltip: '/tooltip',
  FluentTreeView: '/treeview',
  FullscreenToggle: '/fullscreen',
  SecondarySidebarMenu: '/sidebar',
  SplashScreen: '/splash'
}

for (const [path, names] of Object.entries(demoSections)) {
  for (const name of names) demoRoutes[name] = `${path}#${name}`
}

const chineseNames = {
  FluentConnectedAnimation: '共享元素转场', FluentFilePicker: '文件选择器',
  FluentThemeWrapper: '局部主题',
  FluentShape: '形状与线条',
  FluentPageTransition: '页面转场', FluentControlExample: '控件示例',
  FluentAnimatedVisualPlayer: '动画播放器', FluentCaptureElement: '相机预览', FluentMapControl: '地图',
  FluentAnnotatedScrollBar: '分区滚动条', FluentBorder: '边框', FluentChart: '图表',
  FluentCommandBarFlyout: '命令栏弹出面板', FluentContextMenu: '右键菜单', FluentMenuFlyout: '弹出菜单',
  FluentInkCanvas: '手写画布', FluentInkToolbar: '手写工具栏', FluentItemContainer: '项目容器',
  FluentLayoutPanel: '布局面板', FluentPagerControl: '数字分页', FluentRadioButtons: '单选按钮组',
  FluentRangeSlider: '区间滑块', FluentScrollView: '缩放滚动视图', FluentSearchBox: '搜索框', FluentTableView: '表格视图',
  FluentTagInput: '标签输入', FluentToggleSplitButton: '切换分割按钮', FluentTwoPaneView: '双窗格视图',
  FluentVirtualList: '虚拟列表', FluentWrapPanel: '换行面板',
  FluentAcrylic: '亚克力', FluentMica: '云母',
  FluentCalendarView: '日历视图', FluentMaterialBackdrop: '材质背景',
  FluentAnimatedIcon: '动画图标', FluentAppBarButton: '应用栏按钮', FluentAppBarSeparator: '应用栏分隔符', FluentAppBarToggleButton: '应用栏切换按钮', FluentAutoSuggestBox: '自动建议框', FluentBackToTop: '返回顶部', FluentBreadcrumbBar: '面包屑导航', FluentButton: '按钮', FluentCalendarDatePicker: '日历日期选择器', FluentCanvas: '画布', FluentCard: '卡片', FluentCheckBox: '复选框', FluentCol: '列布局', FluentColorPicker: '颜色选择器', FluentComboBox: '组合框', FluentCommandBar: '命令栏', FluentContentDialog: '内容对话框', FluentDataGrid: '数据表格', FluentDatePicker: '日期选择器', FluentDescriptions: '描述列表', FluentDivider: '分隔线', FluentDrawer: '抽屉', FluentDropDownButton: '下拉按钮', FluentEmptyState: '空状态', FluentExpander: '折叠面板', FluentFlipView: '翻转视图', FluentFloatButton: '浮动按钮', FluentFlyout: '弹出面板', FluentGrid: '网格布局', FluentGridView: '网格视图', FluentHorizontalScrollContainer: '横向滚动容器', FluentHyperlinkButton: '超链接按钮', FluentIcon: '图标', FluentImage: '图片', FluentImageViewer: '图片查看器', FluentInfoBadge: '信息徽章', FluentInfoBar: '信息栏', FluentInput: '输入框', FluentItemsRepeater: '项目重复器', FluentItemsView: '项目视图', FluentLiquidGlass: '液态玻璃', FluentListBox: '列表框', FluentListView: '列表视图', FluentMediaPlayer: '媒体播放器', FluentMediaPlayerElement: '媒体播放器元素', FluentMenuBar: '菜单栏', FluentModal: '模态框', FluentNavigationView: '导航视图', FluentNumberBox: '数字输入框', FluentPageHeader: '页面标题', FluentParallaxView: '视差视图', FluentPasswordBox: '密码框', FluentPersonPicture: '人物图片', FluentPipsPager: '分页指示器', FluentPivot: '枢轴', FluentPivotItem: '枢轴项目', FluentPopup: '弹出层', FluentProgressBar: '进度条', FluentProgressRing: '进度环', FluentPullToRefresh: '下拉刷新', FluentRadioButton: '单选按钮', FluentRating: '评分', FluentRelativePanel: '相对面板', FluentRepeatButton: '重复按钮', FluentResult: '结果', FluentRichEditBox: '富文本编辑框', FluentRichTextBlock: '富文本块', FluentRow: '行布局', FluentScrollBar: '滚动条', FluentScrollViewer: '滚动查看器', FluentSegmented: '分段选择器', FluentSelect: '选择器', FluentSelectorBar: '选择器栏', FluentSelectorBarItem: '选择器栏项目', FluentSemanticZoom: '语义缩放', FluentSettingsCard: '设置卡片', FluentSkeleton: '骨架屏', FluentSlider: '滑块', FluentSpace: '间距', FluentSplitButton: '分割按钮', FluentSplitView: '分割视图', FluentStackPanel: '堆叠面板', FluentStatistics: '统计数据', FluentSwipeControl: '滑动控件', FluentTabView: '选项卡视图', FluentTabs: '标签页', FluentTeachingTip: '教学提示', FluentTextBlock: '文本块', FluentTextBox: '文本框', FluentTheme: '主题容器', FluentTimeline: '时间线', FluentTimePicker: '时间选择器', FluentTitleBar: '标题栏', FluentToast: '消息提示', FluentToggle: '开关', FluentToggleButton: '切换按钮', FluentToggleSwitch: '切换开关', FluentTooltip: '工具提示', FluentTreeView: '树视图', FluentVariableSizedWrapGrid: '可变尺寸换行网格', FluentViewbox: '视图盒', FluentWatermark: '水印', FullscreenToggle: '全屏切换', SecondarySidebarMenu: '二级侧边栏', SplashScreen: '启动画面'
}

const api = {
  FluentButton: { slots: ['default'], props: ['variant', 'size', 'disabled'], events: ['click'], example: '<FluentButton variant="primary">保存</FluentButton>' },
  FluentCard: { slots: ['default'], props: ['material', 'hoverable'], events: ['click'], example: '<FluentCard material="solid">任意卡片内容</FluentCard>' },
  FluentInput: { slots: ['prefix', 'suffix'], props: ['modelValue', 'type', 'placeholder', 'label', 'readonly', 'error'], events: ['update:modelValue', 'enter'], example: '<FluentInput v-model="value" label="名称"><template #prefix>🔎</template></FluentInput>' },
  FluentSelect: { slots: ['option'], props: ['modelValue', 'options', 'placeholder', 'label', 'error'], events: ['update:modelValue', 'change'], example: '<FluentSelect v-model="value" :options="options" label="城市" />' },
  FluentFlipView: { slots: ['default: { item, index }'], props: ['items', 'modelValue', 'vertical', 'disabled'], events: ['update:modelValue', 'change'], example: '<FluentFlipView v-model="currentIndex" :items="items" style="height: 300px;">\n  <template #default="{ item }">\n    <img v-if="item.kind === \'image\'" :src="item.src" :alt="item.title" />\n    <FluentMediaPlayer v-else-if="item.kind === \'video\'" :src="item.src" />\n    <YourCard v-else :item="item" />\n  </template>\n</FluentFlipView>' },
  FluentGridView: { slots: ['default: { item, index }'], props: ['items', 'columns', 'selectionMode', 'selectedItems', 'canDrag', 'canReorder', 'itemKey'], events: ['select', 'invoke', 'update:selectedItems', 'reorder'], example: '<FluentGridView :items="items" selection-mode="multiple" v-model:selected-items="selectedItems">\n  <template #default="{ item }"><YourCard :item="item" /></template>\n</FluentGridView>' },
  FluentListView: { slots: ['default: { item, index }', 'header', 'group-header'], props: ['items', 'header', 'selectionMode', 'selectedItems', 'isGrouped', 'showGroupHeaders', 'stickyHeaders', 'itemKey'], events: ['select', 'invoke', 'update:selectedItems'], example: '<FluentListView :items="items"><template #default="{ item }"><YourRow :item="item" /></template></FluentListView>' },
  FluentMediaPlayer: { slots: [], props: ['src', 'poster', 'title', 'artist', 'subtitle', 'type', 'fit', 'width', 'height', 'maxWidth', 'maxHeight', 'disableAnimations', 'autoplay', 'loop', 'muted', 'volume', 'playbackRate', 'showLoop', 'showPlaybackRate', 'showPictureInPicture', 'showMinimize'], events: ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'volumechange', 'ratechange', 'autoplayblocked', 'minimize'], example: '<FluentMediaPlayer\n  :src="asset(\'loop.mp4\')"\n  :poster="asset(\'images/Cyrene01.webp\')"\n  type="video"\n  :volume="0.75"\n  :loop="true"\n  show-minimize\n  @minimize="continuePlaying"\n/>' },
  FluentModal: { slots: ['default', 'icon', 'footer'], props: ['modelValue', 'title', 'maxWidth', 'persistent'], events: ['update:modelValue', 'close'], example: '<FluentModal v-model="open" title="确认操作"><template #footer><FluentButton>确认</FluentButton></template></FluentModal>' },
  FluentInfoBar: { slots: ['default'], props: ['modelValue', 'title', 'message', 'severity', 'closable', 'action'], events: ['update:modelValue', 'close', 'action'], example: '<FluentInfoBar severity="info" title="提示">可以放任意说明内容。</FluentInfoBar>' },
  FluentTooltip: { slots: ['default', 'content'], props: ['content', 'placement', 'disabled', 'delay'], events: [], example: '<FluentTooltip><FluentButton>悬停</FluentButton><template #content>详细说明</template></FluentTooltip>' },
  FluentTeachingTip: { slots: ['default', 'actions'], props: ['modelValue', 'target', 'placement'], events: ['update:modelValue', 'close'], example: '<FluentTeachingTip v-model="open" target="#save">说明内容<template #actions><FluentButton>知道了</FluentButton></template></FluentTeachingTip>' },
  FluentPivot: { slots: ['default', 'tab-0', 'tab-1'], props: ['items', 'modelValue'], events: ['update:modelValue', 'change'], example: '<FluentPivot v-model="active" :items="items"><template #tab-0>任意面板内容</template></FluentPivot>' },
  FluentTabs: { slots: ['tab-N'], props: ['tabs', 'modelValue'], events: ['update:modelValue'], example: '<FluentTabs v-model="active" :tabs="tabs"><template #tab-0>面板内容</template></FluentTabs>' },
  FluentTreeView: { slots: [], props: ['items', 'selectedId', 'expandedIds'], events: ['select', 'expand', 'collapse'], example: '<FluentTreeView :items="tree" @select="onSelect" />' },
  FluentComboBox: { slots: ['item: { item }'], props: ['modelValue', 'items', 'label', 'placeholder', 'labelKey', 'valueKey', 'disabled', 'error', 'description'], events: ['update:modelValue', 'change'], example: '<FluentComboBox :items="items" model-value="design" label="团队" />' },
  FluentContentDialog: { slots: ['default', 'footer'], props: ['modelValue', 'title', 'subtitle', 'icon', 'size', 'closable', 'closeOnOverlay', 'closeOnEscape', 'primaryButtonText', 'secondaryButtonText'], events: ['update:modelValue', 'close', 'primary-click', 'secondary-click'], example: '<FluentContentDialog v-model="open" title="确认操作">这里是对话框内容。</FluentContentDialog>' },
  FluentDataGrid: { slots: ['toolbar', 'cell-{key}: { row, value }', 'actions: { row }'], props: ['data', 'columns', 'selectable', 'selectedRows', 'loading', 'paginated', 'pageSize'], events: ['update:selectedRows', 'row-click', 'row-dblclick', 'sort'], example: '<FluentDataGrid :data="rows" :columns="columns" selectable />' },
  FluentDrawer: { slots: ['default', 'header', 'footer'], props: ['modelValue', 'title', 'placement', 'size', 'closable', 'closeOnOverlay', 'closeOnEscape'], events: ['update:modelValue', 'open', 'close'], example: '<FluentDrawer v-model="open" title="侧边抽屉">这里是抽屉内容。</FluentDrawer>' },
  FluentRichEditBox: { slots: [], props: ['modelValue', 'label', 'placeholder', 'disabled', 'showToolbar', 'maxLength', 'error', 'description'], events: ['update:modelValue', 'change', 'focus', 'blur'], example: '<FluentRichEditBox v-model="content" label="内容" />' }
}

const playgroundState = {
  FluentContentDialog: { open: false },
  FluentDrawer: { open: false },
  FluentModal: { open: false },
  FluentCalendarDatePicker: { date: '2026-08-06' },
  FluentComboBox: { team: 'design' },
  FluentRichEditBox: { content: '<p>Notes</p>' },
  FluentTabView: { active: 0 },
  FluentSearchBox: { query: '', submitted: '' },
  FluentCaptureElement: { active: false, pending: false },
  FluentMapControl: { center: [0, 0], zoom: 5 },
  FluentChart: { selected: 1 },
  FluentDataGrid: { selected: [], rows: [{ name: 'Ada', role: '工程师' }, { name: 'Lin', role: '设计师' }] },
  FluentInkToolbar: { tool: 'pen', color: '#0067c0', size: 4 },
  FluentItemContainer: { selected: true },
  FluentPagerControl: { page: 2 },
  FluentRadioButtons: { selected: 'Fluent' },
  FluentRangeSlider: { range: [20, 80] },
  FluentTableView: { selected: 1, rows: [{ id: 1, name: 'Ada', score: 64 }, { id: 2, name: 'Lin', score: 82 }] },
  FluentTagInput: { tags: ['Vue', 'Fluent'] },
  FluentToggleSplitButton: { checked: false }
}

const playgroundExamples = {
  FluentConnectedAnimation: `<FluentConnectedAnimation :transition-key="state.expanded" style="width:100%">
  <div data-connected="cover" :style="{
    width: state.expanded ? '100%' : '84px', aspectRatio: '7 / 4',
    background: 'linear-gradient(#7b75ad, #ffb287)', borderRadius: '8px'
  }"></div>
</FluentConnectedAnimation>
<FluentButton type="button" :aria-expanded="state.expanded" @click="state.expanded = !state.expanded">
  {{ state.expanded ? text('返回相册', 'Back to album') : text('查看照片', 'View photo') }}
</FluentButton>`,
  FluentFilePicker: `<FluentFilePicker v-model="state.files" :label="text('附件', 'Attachments')" multiple />
<output>{{ text('已选择 ' + state.files.length + ' 个文件', state.files.length + ' selected') }}</output>`,
  FluentTabView: `<FluentTabView v-model="state.active" :tabs="[{label:'Files'},{label:'History'}]" :scrollable="false">
  <template #default="{ activeIndex }">{{ activeIndex === 0 ? 'Files' : 'History' }}</template>
</FluentTabView>`,
  FluentShape: `<FluentShape type="polygon" points="50,4 95,36 78,93 22,93 5,36"
  :fill="{ stops: [{ offset: 0, color: '#ffeeaf' }, { offset: 1, color: '#db6b61' }] }"
  stroke="none" :width="180" :height="180" label="Pentagon" />`,
  FluentCommandBar: `<FluentCommandBar style="width:100%" :primary-commands="[{label:'Save', icon:'save-20-regular'}]"
  :secondary-commands="[{label:'Copy', icon:'copy'}]" @command-click="state.last = $event.label" />
<output>{{ state.last }}</output>`,
  FluentAnimatedVisualPlayer: `<FluentAnimatedVisualPlayer :duration="2400" auto-play loop
  :ref="el => state.player = el" v-slot="{ progress, isPlaying }">
  <svg width="160" height="160" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="58" fill="none" stroke="var(--border-strong)" />
    <circle cx="80" cy="22" r="10" fill="var(--accent)"
      :transform="'rotate(' + progress * 360 + ' 80 80)'" />
  </svg>
  <FluentButton @click="isPlaying ? state.player.pause() : state.player.resume()">
    {{ isPlaying ? text('暂停', 'Pause') : text('播放', 'Play') }}
  </FluentButton>
</FluentAnimatedVisualPlayer>`,
  FluentCaptureElement: `<FluentCaptureElement mirror :ref="el => state.camera = el"
  @started="state.active = true; state.pending = false"
  @stopped="state.active = state.pending = false"
  @error="state.pending = false" />
<FluentButton v-if="state.active || state.pending" @click="state.camera.stop()">
  {{ text('关闭相机', 'Stop camera') }}
</FluentButton>
<FluentButton v-else @click="state.pending = true; state.camera.start()">
  {{ text('开启相机', 'Start camera') }}
</FluentButton>`,
  FluentMapControl: `<FluentMapControl v-model:center="state.center" v-model:zoom="state.zoom"
  :geo-json="{ type: 'Polygon', coordinates: [[[-6,-4],[-5,3],[2,4],[6,-2],[0,-3],[-6,-4]]] }"
  :route="[[-3,-1],[0,1],[3,0]]"
  :markers="[{ label: 'A', position: [-3,-1] }, { label: 'B', position: [3,0] }]"
  @marker-click="state.center = $event.position" />
<output>{{ state.center.map(n => n.toFixed(2)).join(', ') }} · ×{{ state.zoom }}</output>`,
  FluentAnnotatedScrollBar: `<div style="display:flex; width:100%; height:160px">
  <FluentScrollView id="directory" style="flex:1">
    <h3 v-for="letter in ['A','B','C']" :key="letter" style="height:160px">{{ letter }}</h3>
  </FluentScrollView>
  <FluentAnnotatedScrollBar target="#directory"
    :labels="[{label:'A',offset:0},{label:'B',offset:160},{label:'C',offset:320}]" />
</div>`,
  FluentBorder: '<FluentBorder :corner-radius="12" :padding="20" border-brush="var(--accent)">Fluent</FluentBorder>',
  FluentChart: `<FluentChart v-model="state.selected" type="area" label="Visits"
  :items="[{label:'Jan',value:12},{label:'Feb',value:27},{label:'Mar',value:19}]" />`,
  FluentCommandBarFlyout: `<FluentCommandBarFlyout :commands="[{label:'Save',icon:'check'},{label:'Copy',icon:'copy'}]">
  <template #trigger><FluentButton>Commands</FluentButton></template>
</FluentCommandBarFlyout>`,
  FluentContextMenu: `<FluentContextMenu :items="[{label:'Pin', type:'checkbox'},{label:'More',children:[{label:'Share'}]}]">
  <FluentBorder :padding="24" :corner-radius="8">Right-click · Shift + F10</FluentBorder>
</FluentContextMenu>`,
  FluentInkCanvas: '<FluentInkCanvas color="#0078d4" :size="5" />',
  FluentInkToolbar: `<FluentInkToolbar v-model:tool="state.tool" v-model:color="state.color" v-model:size="state.size" />
<FluentInkCanvas :tool="state.tool" :color="state.color" :size="state.size" />`,
  FluentItemContainer: '<FluentItemContainer v-model="state.selected" show-check>Fluent</FluentItemContainer>',
  FluentLayoutPanel: `<FluentLayoutPanel style="width:100%" :layout="({ width }) => ({ gridTemplateColumns: width > 350 ? '1fr 1fr' : '1fr', gap: '8px' })">
  <FluentBorder v-for="n in 4" :key="n" :padding="12">{{ n }}</FluentBorder>
</FluentLayoutPanel>`,
  FluentMenuFlyout: `<FluentMenuFlyout :items="[{label:'Compact',type:'checkbox'},{label:'Refresh'}]">
  <template #trigger><FluentButton>Menu</FluentButton></template>
</FluentMenuFlyout>`,
  FluentPagerControl: '<FluentPagerControl v-model="state.page" :total-pages="7" />',
  FluentRadioButtons: `<FluentRadioButtons v-model="state.selected" :items="['Fluent', 'Classic']" label="Style" />`,
  FluentRangeSlider: '<FluentRangeSlider v-model="state.range" label="Range" show-value style="width:100%" />',
  FluentScrollView: `<FluentScrollView zoom-mode="enabled" style="height:240px; width:100%">
  <img :src="asset('images/Cyrene03.webp')" width="960" alt="Cyrene" />
</FluentScrollView>`,
  FluentSearchBox: `<FluentSearchBox v-model="state.query" :label="text('搜索组件', 'Search components')" show-submit
  @submit="state.submitted = $event" @clear="state.submitted = ''" />
<output>{{ state.submitted }}</output>`,
  FluentThemeWrapper: `<FluentThemeWrapper theme="dark" accent-color="#8661c5" style="padding:24px;background:var(--bg-base)">
  <FluentButton variant="primary">{{ text('局部主题', 'Local theme') }}</FluentButton>
</FluentThemeWrapper>`,
  FluentTableView: `<FluentTableView v-model="state.selected" v-model:items="state.rows" filterable :height="160"
  :columns="[{key:'name',label:'Name',sortable:true,resizable:true},{key:'score',label:'Score',sortable:true,editable:true}]" />`,
  FluentTagInput: '<FluentTagInput v-model="state.tags" :max-tags="6" label="Tags" />',
  FluentToggleSplitButton: `<FluentToggleSplitButton v-model="state.checked" label="Bold"
  :items="[{label:'On',value:true},{label:'Off',value:false}]" @select="state.checked = $event.value" />`,
  FluentTwoPaneView: `<FluentTwoPaneView style="width:100%" pane1-length="*" :min-wide-mode-width="300" :spacing="8">
  <template #pane1><FluentBorder :padding="16">List</FluentBorder></template>
  <template #pane2><FluentBorder :padding="16">Details</FluentBorder></template>
</FluentTwoPaneView>`,
  FluentVirtualList: `<FluentVirtualList :items="Array.from({length:10000}, (_,i) => i + 1)" :height="240">
  <template #default="{ item }"># {{ item }}</template>
</FluentVirtualList>`,
  FluentWrapPanel: `<FluentWrapPanel :item-spacing="8" :line-spacing="8">
  <FluentBorder v-for="n in 12" :key="n" :padding="14">{{ n }}</FluentBorder>
</FluentWrapPanel>`,
  FluentMica: `<FluentMica variant="alt" :wallpaper="asset('images/Cyrene01.webp')" radius="12px" style="padding: 32px">
  Mica Alt
</FluentMica>`,
  FluentAcrylic: `<div style="padding: 24px; background: linear-gradient(110deg, #87c8ff, #dc77b6)">
  <FluentAcrylic :blur-amount="20" radius="8px" style="padding: 20px">Acrylic</FluentAcrylic>
</div>`,
  FluentCalendarDatePicker: '<FluentCalendarDatePicker v-model="state.date" label="Date" />',
  FluentComboBox: `<FluentComboBox
  :items='[{"label":"设计","value":"design"},{"label":"工程","value":"engineering"}]'
  v-model="state.team"
  label="团队"
/>`,
  FluentContentDialog: `<FluentButton @click="state.open = true">{{ text('打开对话框', 'Open dialog') }}</FluentButton>
<FluentContentDialog v-model="state.open" :title="text('保存更改？', 'Save changes?')"
  :primary-button-text="text('保存', 'Save')" :secondary-button-text="text('取消', 'Cancel')">
  Notes.txt
</FluentContentDialog>`,
  FluentDataGrid: `<FluentDataGrid
  v-model:selected-rows="state.selected"
  :data="state.rows"
  :columns='[{"key":"name","label":"姓名"},{"key":"role","label":"角色"}]'
  selectable
/>`,
  FluentDrawer: `<FluentButton @click="state.open = true">{{ text('打开抽屉', 'Open drawer') }}</FluentButton>
<FluentDrawer v-model="state.open" :title="text('文件', 'Files')">Notes.txt</FluentDrawer>`,
  FluentModal: `<FluentButton @click="state.open = true">{{ text('打开模态框', 'Open modal') }}</FluentButton>
<FluentModal v-model="state.open" title="Notes.txt">
  <FluentButton @click="state.open = false">{{ text('关闭', 'Close') }}</FluentButton>
</FluentModal>`,
  FluentToast: `<FluentToast :ref="el => state.toast = el" />
<FluentButton @click="state.toast.add({ title: text('保存成功', 'Saved'), message: 'Notes.txt' })">
  {{ text('显示通知', 'Show notification') }}
</FluentButton>`,
  FluentImage: `<FluentImage :src="asset('images/Cyrene01.webp')" alt="Cyrene" :width="240" />`,
  FluentImageViewer: `<FluentImageViewer :src="asset('images/Cyrene01.webp')" alt="Cyrene" :width="240" clickable />`,
  FluentMediaPlayer: `<FluentMediaPlayer
  :src="asset('loop.mp4')"
  :poster="asset('images/Cyrene01.webp')"
  type="video"
/>`,
  FluentMediaPlayerElement: `<FluentMediaPlayerElement
  :src="asset('loop.mp4')"
  :poster="asset('images/Cyrene01.webp')"
  muted
/>`,
  FluentRichEditBox: '<FluentRichEditBox v-model="state.content" label="Notes" />'
}

const specialExamples = {
  FluentConnectedAnimation: `<FluentConnectedAnimation :transition-key="expanded" :duration="300" :disabled="false">
  <img data-connected="cover" :src="cover" :width="expanded ? 240 : 64" alt="Cover" />
</FluentConnectedAnimation>`,
  FluentFilePicker: '<FluentFilePicker v-model="files" label="Choose images" accept="image/*" multiple :directory="false" :disabled="false" />',
  FluentPageTransition: `<FluentPageTransition effect="slide" :reverse="isBack" :appear="false">
  <section :key="page.id">{{ page.title }}</section>
</FluentPageTransition>`,
  FluentToast: `<FluentToast ref="toast" />
<FluentButton @click="toast.add({ title: '保存完成', message: '数据已保存。', duration: 4000 })">
  显示通知
</FluentButton>`,
  FullscreenToggle: '<FullscreenToggle />\n<!-- 点击图标切换当前页面全屏状态。 -->'
}

const propSamples = {
  src: { expression: "asset('images/Cyrene01.webp')" },
  poster: { expression: "asset('images/Cyrene01.webp')" },
  icon: 'home-20-regular',
  variant: 'primary',
  size: 'md',
  type: 'video',
  fit: 'contain',
  placement: 'bottom',
  severity: 'info',
  material: 'solid',
  selectionMode: 'multiple',
  orientation: 'horizontal',
  target: '#demo-target',
  modelValue: '示例值',
  label: '示例标签',
  title: '示例标题',
  subtitle: '示例副标题',
  placeholder: '请输入内容',
  description: '这里是组件说明。',
  message: '这是一条示例消息。',
  text: '示例文本',
  content: '示例内容',
  artist: '示例作者',
  items: [{ id: 1, label: '项目 1', title: '项目 1' }, { id: 2, label: '项目 2', title: '项目 2' }],
  options: [{ label: '选项 1', value: 'one' }, { label: '选项 2', value: 'two' }],
  suggestions: ['建议 1', '建议 2'],
  data: [{ id: 1, name: 'Ada', value: 64 }, { id: 2, name: 'Lin', value: 82 }],
  columns: [{ key: 'name', label: '名称' }, { key: 'value', label: '数值' }],
  tabs: [{ label: '概览' }, { label: '详情' }],
  tree: [{ id: 'root', label: '根节点', children: [{ id: 'child', label: '子节点' }] }],
  commands: [{ id: 'save', label: '保存' }, { id: 'cancel', label: '取消' }]
}

const dateSamples = { min: '2024-01-01', max: '2028-12-31', modelValue: '2026-08-06', locale: 'zh-CN', error: '', placeholder: '选择日期' }
const componentPropSamples = {
  FluentConnectedAnimation: { transitionKey: { expression: 'expanded' }, duration: 300 },
  FluentFilePicker: { modelValue: [], multiple: true, accept: 'image/*', label: 'Choose images' },
  FluentShape: { type: 'rectangle', radius: 16, fill: 'var(--accent)', data: 'M10 50L90 50', points: '10,90 50,10 90,90' },
  FluentCommandBar: { primaryCommands: [{ label: 'Save' }], secondaryCommands: [{ label: 'Copy' }], showLabels: true },
  FluentTimePicker: { modelValue: '09:30', minuteStep: 5 },
  FluentAnimatedVisualPlayer: { duration: 2400, autoPlay: true, loop: true, playbackRate: 1, alt: 'Orbit' },
  FluentCaptureElement: { source: { expression: 'null' }, constraints: { video: true, audio: false }, muted: true, mirror: true, label: 'Camera', locale: 'en-US' },
  FluentMapControl: {
    ...playgroundState.FluentMapControl, minZoom: 1, maxZoom: 16, height: 320, showControls: true, interactive: true,
    markers: [{ label: 'A', position: [-3, -1] }, { label: 'B', position: [3, 0] }], route: [[-3, -1], [0, 1], [3, 0]],
    geoJson: { type: 'Polygon', coordinates: [[[-6, -4], [-5, 3], [2, 4], [6, -2], [0, -3], [-6, -4]]] }, ariaLabel: 'Map'
  },
  FluentAnnotatedScrollBar: { labels: [{ label: 'A', offset: 0 }, { label: 'B', offset: 160 }] },
  FluentBorder: { borderBrush: 'var(--accent)', borderThickness: 1, padding: 12, cornerRadius: 8 },
  FluentChart: { type: 'line', modelValue: 1, items: [{ label: 'Jan', value: 12 }, { label: 'Feb', value: 27 }] },
  FluentInkCanvas: { modelValue: [], tool: 'pen', color: '#0067c0', size: 4 },
  FluentInkToolbar: { tool: 'pen', color: '#0067c0', size: 4 },
  FluentLayoutPanel: { layout: { gridTemplateColumns: '1fr 1fr', gap: '8px' } },
  FluentPagerControl: { totalPages: 7, modelValue: 2 },
  FluentRadioButtons: { items: ['Fluent', 'Classic'], modelValue: 'Fluent' },
  FluentRangeSlider: { modelValue: [20, 80], min: 0, max: 100, step: 5 },
  FluentScrollView: { zoomMode: 'enabled', minZoomFactor: 0.5, maxZoomFactor: 3 },
  FluentSearchBox: { modelValue: 'Fluent', placeholder: '输入关键词', showSubmit: true, clearable: true },
  FluentTableView: {
    items: playgroundState.FluentTableView.rows, modelValue: 1,
    columns: [{ key: 'name', label: 'Name', sortable: true, resizable: true }, { key: 'score', label: 'Score', editable: true }]
  },
  FluentTagInput: { modelValue: ['Vue', 'Fluent'], maxTags: 6 },
  FluentTwoPaneView: { pane1Length: '*', pane2Length: '2*', spacing: 12 },
  FluentVirtualList: { itemKey: 'id', itemHeight: 40, height: 200 },
  FluentWrapPanel: { itemSpacing: 8, lineSpacing: 8 },
  FluentDatePicker: { ...dateSamples, yearVisible: true, monthVisible: true, dayVisible: true },
  FluentCalendarDatePicker: { ...dateSamples, firstDayOfWeek: 1, isTodayHighlighted: true },
  FluentCalendarView: { ...dateSamples, selectionMode: 'range', modelValue: ['2026-08-06', '2026-08-12'], firstDayOfWeek: 1, isTodayHighlighted: true },
  FluentMica: {
    variant: 'alt', theme: 'light', wallpaper: { expression: "asset('images/Cyrene01.webp')" }, active: true,
    blurAmount: 32, saturate: 1.2, tintColor: '#ececec', tintOpacity: 0.72, fallbackColor: '#ececec', radius: '12px'
  },
  FluentAcrylic: {
    theme: 'light', blurAmount: 30, saturate: 1.4, tintColor: '#fcfcfc', tintOpacity: 0.6,
    luminosityColor: '#fcfcfc', luminosityOpacity: 0.35, noiseOpacity: 0.06, fallbackColor: '#f7f7f7', radius: '8px'
  },
  FluentLiquidGlass: { variant: 'clear', opacity: 0.12, radius: '20px', refraction: true, dispersion: true, pointerTracking: true },
  FluentMaterialBackdrop: { material: 'acrylic', theme: 'light', wallpaper: '', radius: '12px' },
  FluentTheme: { material: 'mica', wallpaper: { expression: "asset('images/Cyrene01.webp')" } },
  FluentCard: { material: 'acrylic', wallpaper: '' },
  FluentMediaPlayer: { src: { expression: "asset('loop.mp4')" }, type: 'video', fit: 'cover', volume: 0.75, playbackRate: 1.25 },
  FluentMediaPlayerElement: { src: { expression: "asset('loop.mp4')" } },
  FluentImage: { src: { expression: "asset('images/Cyrene01.webp')" }, fit: 'cover' },
  FluentImageViewer: { src: { expression: "asset('images/Cyrene01.webp')" }, fit: 'contain' },
  FluentPersonPicture: { src: { expression: "asset('images/avatar.webp')" } },
  FluentInput: { type: 'text' },
  FluentTextBox: { type: 'text' },
  FluentDivider: { orientation: 'horizontal' },
  FluentStackPanel: { orientation: 'vertical' },
  FluentSlider: { orientation: 'horizontal' },
  FluentProgressRing: { indeterminate: false, value: 64 },
  FluentProgressBar: { indeterminate: false, value: 64 },
  FluentContentDialog: { size: 'standard' },
  FluentDrawer: { size: 'medium', placement: 'right' },
  FluentTeachingTip: { placement: 'bottom' },
  FluentWatermark: { rotate: -22, gap: [100, 100], offset: [0, 0] }
}

const sampleFor = (componentName, prop) => {
  const name = prop.name
  const types = prop.types || []
  const componentSample = componentPropSamples[componentName]?.[name]
  if (componentSample !== undefined) return componentSample
  if (types.includes('Boolean')) return false
  if (prop.values?.length) return prop.values[0]
  if (prop.defaultValue !== undefined && prop.defaultValue !== null && prop.defaultValue !== '') return prop.defaultValue
  if (types.includes('Number')) {
    if (/volume/i.test(name)) return 0.75
    if (/rate|scale/i.test(name)) return 1.25
    if (/width/i.test(name)) return 320
    if (/height/i.test(name)) return 220
    if (/max|total/i.test(name)) return 100
    return 1
  }
  if (propSamples[name]) return propSamples[name]
  if (types.includes('Array')) return []
  if (types.includes('Object')) return {}
  if (types.includes('Function')) return { expression: '(value) => value' }
  if (/color/i.test(name)) return '#0078d4'
  if (/date/i.test(name)) return '2026-08-06'
  if (/url|href|to/i.test(name)) return '/'
  if (/value|name|id/i.test(name)) return '示例值'
  return '示例文本'
}

const escapeAttribute = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const kebabCase = value => value.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`)
const jsonAttribute = value => `:${kebabCase(value.name)}='${JSON.stringify(value.sample)}'`

const propAttribute = (componentName, prop) => {
  if (prop.name === 'modelValue' && ['FluentContextMenu', 'FluentMenuFlyout'].includes(componentName)) return 'v-model="open"'
  const sample = sampleFor(componentName, prop)
  const attrName = kebabCase(prop.name)
  if (sample?.expression) return `:${attrName}="${sample.expression}"`
  if (typeof sample === 'boolean') return `:${attrName}="${sample}"`
  if (typeof sample === 'number') return `:${attrName}="${sample}"`
  if (Array.isArray(sample) || (sample && typeof sample === 'object')) return jsonAttribute({ name: prop.name, sample })
  if (prop.types?.includes('String') || !prop.types?.length) return `${attrName}="${escapeAttribute(sample)}"`
  return `:${attrName}="${JSON.stringify(sample)}"`
}

const slotExample = (slot, index, componentName) => {
  const scope = slot.props?.length ? `="{ ${slot.props.join(', ')} }"` : ''
  if (slot.name === 'default') {
    return slot.props?.length ? `<template #default="{ ${slot.props.join(', ')} }">示例内容</template>` : '示例内容'
  }
  if (slot.name.startsWith('dynamic:')) {
    const name = ['FluentDataGrid', 'FluentTableView'].includes(componentName) ? 'cell-name' : /Pivot|Tabs/.test(componentName) ? 'tab-0' : `item-${index}`
    return `<template #${name}${scope}>动态插槽内容</template>`
  }
  return `<template #${slot.name}${scope}>示例内容</template>`
}

const fullPropsExample = (name, generated, curated) => {
  const props = generated.props || []
  const slots = generated.slots?.length ? generated.slots : (curated?.slots || []).map(slot => ({ name: String(slot).split(':')[0], props: [] }))
  const attributes = props.map(prop => `  ${propAttribute(name, prop)}`).join('\n')
  const hasSlots = slots.length > 0
  const body = hasSlots ? slots.map((slot, index) => slotExample(slot, index, name)).join('\n  ') : ''
  const open = attributes ? `<${name}\n${attributes}${hasSlots ? '>' : '\n/>'}` : `<${name}${hasSlots ? '>' : ' />'}`
  if (!hasSlots) return open
  return `${open}\n  ${body}\n</${name}>`
}

const normalizedApiFor = name => {
  const generated = generatedComponentApi[name] || { props: [], events: [], slots: [], exposed: [] }
  const curated = api[name] || {}
  const props = generated.props.map(prop => ({
    ...prop,
    sample: sampleFor(name, prop),
    values: prop.values?.length ? prop.values : []
  }))
  const slots = generated.slots.length ? generated.slots : (curated.slots || []).map(slot => ({ name: String(slot).split(':')[0], props: [] }))
  return {
    props,
    events: generated.events.length ? generated.events : (curated.events || []),
    slots,
    exposed: generated.exposed || [],
    example: specialExamples[name] || fullPropsExample(name, { ...generated, props, slots }, curated),
    playgroundState: playgroundState[name] ?? componentExamples[name]?.state,
    playgroundTemplate: playgroundExamples[name] || componentExamples[name]?.template
  }
}

const categoryFor = name => {
  if (/CaptureElement|MapControl|InkCanvas|InkToolbar|ScrollView|AnnotatedScrollBar|Shape/.test(name)) return '媒体与系统'
  if (/Chart|DataGrid|GridView|TableView|VirtualList|ItemContainer|PagerControl/.test(name)) return '集合与数据'
  if (/Border|TwoPaneView/.test(name)) return '布局与内容'
  if (name === 'FluentContextMenu') return '反馈与状态'
  if (/Button|Input|Box|Picker|Calendar|Select|Slider|Toggle|Radio|Color|Rating/.test(name)) return '基础输入'
  if (/Card|Grid|Row|Col|Stack|Panel|Space|Divider|Canvas|Viewbox|Wrap|Expander|Tabs|Pivot/.test(name)) return '布局与内容'
  if (/Modal|Dialog|Flyout|Popup|Toast|InfoBar|Tooltip|Teaching|Progress|Result|Empty|Skeleton/.test(name)) return '反馈与状态'
  if (/Navigation|Menu|Bar|Tree|Breadcrumb|Sidebar|Drawer|Title|PageHeader|PageTransition|ConnectedAnimation/.test(name)) return '导航'
  if (/List|Items|Data|Descriptions|Statistics|Timeline|Collection/.test(name)) return '集合与数据'
  if (/Media|Image|Person|Animated|Watermark|Liquid|Material|Mica|Acrylic|Theme|Fullscreen|Splash/.test(name)) return '媒体与系统'
  return '其他'
}

export const componentCatalog = Object.keys(Widgets)
  .filter(name => name.startsWith('Fluent') || ['FullscreenToggle', 'SplashScreen', 'SecondarySidebarMenu'].includes(name))
  .map(name => ({
    name,
    chineseName: chineseNames[name] || '组件',
    // Include the spaced English headings (e.g. "Connected animation").
    searchText: `${name} ${name.replace(/([a-z])([A-Z])/g, '$1 $2')} ${chineseNames[name] || ''}`.toLowerCase(),
    category: categoryFor(name),
    route: demoRoutes[name] || `/playground?component=${encodeURIComponent(name)}`,
    docsRoute: `/docs/component/${encodeURIComponent(name)}`,
    hasDemo: Boolean(demoRoutes[name]),
    api: normalizedApiFor(name)
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

export { Widgets }
