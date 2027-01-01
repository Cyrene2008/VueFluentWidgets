import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const apiPath = resolve(root, 'demo/src/data/componentApi.generated.js')
const checkOnly = process.argv.includes('--check')

const chineseNames = {
  FluentCommandBarFlyout: '命令栏弹出面板', FluentMenuFlyout: '弹出菜单', FluentToggleSplitButton: '切换分割按钮',
  FluentAcrylic: '亚克力', FluentMica: '云母',
  FluentCalendarView: '日历视图', FluentMaterialBackdrop: '材质背景', FluentRadioButtons: '单选按钮组',
  FluentAnimatedIcon: '动画图标', FluentAppBarButton: '应用栏按钮', FluentAppBarSeparator: '应用栏分隔符', FluentAppBarToggleButton: '应用栏切换按钮', FluentAutoSuggestBox: '自动建议框', FluentBackToTop: '返回顶部', FluentBreadcrumbBar: '面包屑导航', FluentButton: '按钮', FluentCalendarDatePicker: '日历日期选择器', FluentCanvas: '画布', FluentCard: '卡片', FluentCheckBox: '复选框', FluentCol: '列布局', FluentColorPicker: '颜色选择器', FluentComboBox: '组合框', FluentCommandBar: '命令栏', FluentContentDialog: '内容对话框', FluentDataGrid: '数据表格', FluentDatePicker: '日期选择器', FluentDescriptions: '描述列表', FluentDivider: '分隔线', FluentDrawer: '抽屉', FluentDropDownButton: '下拉按钮', FluentEmptyState: '空状态', FluentExpander: '折叠面板', FluentFlipView: '翻转视图', FluentFloatButton: '浮动按钮', FluentFlyout: '弹出面板', FluentGrid: '网格布局', FluentGridView: '网格视图', FluentHorizontalScrollContainer: '横向滚动容器', FluentHyperlinkButton: '超链接按钮', FluentIcon: '图标', FluentImage: '图片', FluentImageViewer: '图片查看器', FluentInfoBadge: '信息徽章', FluentInfoBar: '信息栏', FluentInput: '输入框', FluentItemsRepeater: '项目重复器', FluentItemsView: '项目视图', FluentLiquidGlass: '液态玻璃', FluentListBox: '列表框', FluentListView: '列表视图', FluentMediaPlayer: '媒体播放器', FluentMediaPlayerElement: '媒体播放器元素', FluentMenuBar: '菜单栏', FluentModal: '模态框', FluentNavigationView: '导航视图', FluentNumberBox: '数字输入框', FluentPageHeader: '页面标题', FluentParallaxView: '视差视图', FluentPasswordBox: '密码框', FluentPersonPicture: '人物图片', FluentPipsPager: '分页指示器', FluentPivot: '枢轴', FluentPivotItem: '枢轴项目', FluentPopup: '弹出层', FluentProgressBar: '进度条', FluentProgressRing: '进度环', FluentPullToRefresh: '下拉刷新', FluentRadioButton: '单选按钮', FluentRating: '评分', FluentRelativePanel: '相对面板', FluentRepeatButton: '重复按钮', FluentResult: '结果', FluentRichEditBox: '富文本编辑框', FluentRichTextBlock: '富文本块', FluentRow: '行布局', FluentScrollBar: '滚动条', FluentScrollViewer: '滚动查看器', FluentSegmented: '分段选择器', FluentSelect: '选择器', FluentSelectorBar: '选择器栏', FluentSelectorBarItem: '选择器栏项目', FluentSemanticZoom: '语义缩放', FluentSettingsCard: '设置卡片', FluentSkeleton: '骨架屏', FluentSlider: '滑块', FluentSpace: '间距', FluentSplitButton: '分割按钮', FluentSplitView: '分割视图', FluentStackPanel: '堆叠面板', FluentStatistics: '统计', FluentSwipeControl: '滑动控制', FluentTabView: '标签视图', FluentTabs: '标签页', FluentTeachingTip: '教学提示', FluentTextBox: '文本框', FluentTextBlock: '文本块', FluentTheme: '主题', FluentTimePicker: '时间选择器', FluentTimeline: '时间线', FluentTitleBar: '标题栏', FluentToast: '消息提示', FluentToggle: '切换', FluentToggleButton: '切换按钮', FluentToggleSwitch: '切换开关', FluentTooltip: '工具提示', FluentTreeView: '树形视图', FluentVariableSizedWrapGrid: '可变尺寸网格', FluentViewbox: '视图框', FluentWatermark: '水印', FullscreenToggle: '全屏切换', SecondarySidebarMenu: '侧边栏菜单', SplashScreen: '启动画面'
}

const categories = {
  'Basic Input': ['FluentAutoSuggestBox', 'FluentButton', 'FluentCalendarDatePicker', 'FluentCalendarView', 'FluentCheckBox', 'FluentColorPicker', 'FluentComboBox', 'FluentDatePicker', 'FluentTimePicker', 'FluentDropDownButton', 'FluentHyperlinkButton', 'FluentInput', 'FluentListBox', 'FluentNumberBox', 'FluentPasswordBox', 'FluentRadioButton', 'FluentRadioButtons', 'FluentRepeatButton', 'FluentRichEditBox', 'FluentSegmented', 'FluentSelect', 'FluentSlider', 'FluentSplitButton', 'FluentTextBox', 'FluentToggleButton', 'FluentToggleSwitch', 'FluentToggleSplitButton', 'FluentRating'],
  'Layout & Content': ['FluentCard', 'FluentCol', 'FluentDivider', 'FluentExpander', 'FluentGrid', 'FluentPageHeader', 'FluentRelativePanel', 'FluentRow', 'FluentSettingsCard', 'FluentSpace', 'FluentStackPanel', 'FluentTextBlock', 'FluentTabs', 'FluentPivot', 'FluentPivotItem'],
  'Feedback & Status': ['FluentContentDialog', 'FluentEmptyState', 'FluentInfoBadge', 'FluentInfoBar', 'FluentModal', 'FluentPopup', 'FluentProgressBar', 'FluentProgressRing', 'FluentResult', 'FluentSkeleton', 'FluentTeachingTip', 'FluentToast', 'FluentTooltip', 'FluentFlyout', 'FluentMenuFlyout', 'FluentCommandBarFlyout'],
  'Navigation': ['FluentBreadcrumbBar', 'FluentCommandBar', 'FluentDrawer', 'FluentMenuBar', 'FluentNavigationView', 'FluentSelectorBar', 'FluentSelectorBarItem', 'FluentTreeView'],
  'Collections & Data': ['FluentDataGrid', 'FluentDescriptions', 'FluentFlipView', 'FluentGridView', 'FluentHorizontalScrollContainer', 'FluentItemsRepeater', 'FluentItemsView', 'FluentListView', 'FluentPipsPager', 'FluentSemanticZoom', 'FluentStatistics', 'FluentTimeline'],
  'Media & System': ['FluentAnimatedIcon', 'FluentBackToTop', 'FluentCanvas', 'FluentFloatButton', 'FluentIcon', 'FluentImage', 'FluentImageViewer', 'FluentAcrylic', 'FluentMica', 'FluentLiquidGlass', 'FluentMaterialBackdrop', 'FluentMediaPlayer', 'FluentMediaPlayerElement', 'FluentParallaxView', 'FluentPersonPicture', 'FluentRichTextBlock', 'FluentScrollViewer', 'FluentScrollBar', 'FluentSwipeControl', 'FluentPullToRefresh', 'FluentTabView', 'FluentTitleBar', 'FluentToggle', 'FluentVariableSizedWrapGrid', 'FluentViewbox', 'FluentWatermark', 'FullscreenToggle', 'SplashScreen', 'FluentTheme'],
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

const curatedExamples = {
  FluentMenuFlyout: '<FluentMenuFlyout :items="items" @select="onSelect"><template #trigger><FluentButton>Menu</FluentButton></template></FluentMenuFlyout>',
  FluentCommandBarFlyout: '<FluentCommandBarFlyout :commands="commands" @command="onCommand"><template #trigger><FluentButton>Commands</FluentButton></template></FluentCommandBarFlyout>',
  FluentToggleSplitButton: '<FluentToggleSplitButton v-model="checked" label="Bold" :items="items" />',
  FluentTextBlock: '<FluentTextBlock>{{ title }}</FluentTextBlock>',
  FluentMica: '<FluentMica variant="alt" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMica>',
  FluentAcrylic: '<FluentAcrylic :blur-amount="24" :tint-opacity="0.55" radius="8px">{{ title }}</FluentAcrylic>',
  FluentButton: '<FluentButton variant="primary">保存</FluentButton>',
  FluentCard: `<FluentCard :material="{ type: 'acrylic', blurAmount: 18, tintOpacity: 0.6 }">{{ title }}</FluentCard>`,
  FluentInput: '<FluentInput v-model="value" label="名称"><template #prefix>🔎</template></FluentInput>',
  FluentSelect: '<FluentSelect v-model="value" :options="options" label="城市" />',
  FluentMediaPlayer: '<FluentMediaPlayer src="/media.mp4" poster="/cover.webp" type="video" show-minimize @minimize="onMinimize" />',
  FluentModal: '<FluentModal v-model="open" title="确认操作"><template #footer><FluentButton>确认</FluentButton></template></FluentModal>',
  FluentInfoBar: '<FluentInfoBar severity="info" title="提示">可以放任意说明内容。</FluentInfoBar>',
  FluentContentDialog: '<FluentContentDialog v-model="open" title="确认操作">这里是对话框内容。</FluentContentDialog>',
  FluentDrawer: '<FluentDrawer v-model="open" title="侧边抽屉">这里是抽屉内容。</FluentDrawer>',
  FluentDataGrid: '<FluentDataGrid :data="rows" :columns="columns" selectable />',
  FluentTreeView: '<FluentTreeView :items="tree" @select="onSelect" />',
  FluentTabs: '<FluentTabs v-model="active" :tabs="tabs"><template #tab-0>面板内容</template></FluentTabs>',
  FluentToast: '<FluentToast ref="toast" />',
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
  FluentComboBox: '<FluentComboBox :items="items" model-value="design" label="团队" />',
  FluentRichEditBox: '<FluentRichEditBox v-model="content" label="内容" />',
  FluentTheme: '<FluentTheme theme="system" material="acrylic" locale="en-US"><App /></FluentTheme>'
}

const summaries = {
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

const generateComponentSection = (name, api, lang) => {
  const cn = chineseNames[name] || name
  const isCn = lang === 'cn'
  const lines = []
  const example = curatedExamples[name] || api.example || ''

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
      lines.push(`| \`#${slot.name}\` | |`)
    }
    lines.push('')
  }

  if (api.exposed?.length) {
    lines.push(isCn ? '#### 实例方法' : '#### Exposed')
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

  lines.push(isCn ? '---' : '---')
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
