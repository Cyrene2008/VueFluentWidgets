# Vue Fluent Widgets 组件文档

Vue 3 Fluent Design 组件库完整 API 文档。包含所有公开组件的 Props、Events、Slots 和示例代码。

**安装：** `npm i vue-fluent-widgets`

**样式：** `import 'vue-fluent-widgets/style.css'`

## 与 WinUI 3 的对应关系

本库参考 [WinUI Gallery](https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/SampleSupport/Data/ControlInfoData.json) 的交互，为浏览器提供 Vue 组件。示例目录还包含平台能力和设计指南，并非每一项都对应独立组件。

- **常用控件**：RatingControl 对应 `FluentRating`，下拉刷新对应 `FluentPullToRefresh`。需要缩放时用 `FluentScrollView`，仅需滚动时可用 `FluentScrollViewer`。
- **[实验性控件](https://learn.microsoft.com/zh-cn/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=experimental)**：PagerControl、TableView、Chart、WrapPanel、InkCanvas 和 InkToolbar 提供 Web 版常用交互，具体功能以本页 API 为准。
- **媒体**：`FluentAnimatedVisualPlayer` 用进度插槽或图片序列播放动画；`FluentMapControl` 用本地 GeoJSON 展示图形、路线和标记，不包含在线地图服务。
- **命令**：StandardUICommand 与 XamlUICommand 分别对应 `createStandardCommand` 和 `createCommand`。应用提供执行回调，示例见 [FluentCommandBar](#fluentcommandbar)。
- **形状**：Shape、Line 与 RadialGradientBrush 使用 [FluentShape](#fluentshape) 的图形类型和填充配置。
- **动效**：页面切换使用 [FluentPageTransition](#fluentpagetransition)，共享元素转场使用 [FluentConnectedAnimation](#fluentconnectedanimation)，滚动视差使用 [FluentParallaxView](#fluentparallaxview)。
- **文件选择**：[FluentFilePicker](#fluentfilepicker) 支持选择或拖入本地文件和文件夹，按 `accept` 过滤后返回文件数组。
- **实用扩展**：`FluentVirtualList`、`FluentRangeSlider`、`FluentTagInput` 和 `FluentSearchBox` 分别用于长列表、区间选择、标签输入和搜索。`FluentCaptureElement` 使用浏览器的 MediaStream 预览和拍照。
- **原生宿主**：Window、AppWindow、JumpList、WebView2 等需要 Windows 宿主，本库不提供这些系统接口。

---

## 目录

- **基础输入**
  - [FluentAutoSuggestBox](#fluentautosuggestbox)
  - [FluentButton](#fluentbutton)
  - [FluentCalendarDatePicker](#fluentcalendardatepicker)
  - [FluentCalendarView](#fluentcalendarview)
  - [FluentCheckBox](#fluentcheckbox)
  - [FluentColorPicker](#fluentcolorpicker)
  - [FluentComboBox](#fluentcombobox)
  - [FluentDatePicker](#fluentdatepicker)
  - [FluentTimePicker](#fluenttimepicker)
  - [FluentDropDownButton](#fluentdropdownbutton)
  - [FluentFilePicker](#fluentfilepicker)
  - [FluentHyperlinkButton](#fluenthyperlinkbutton)
  - [FluentInput](#fluentinput)
  - [FluentListBox](#fluentlistbox)
  - [FluentNumberBox](#fluentnumberbox)
  - [FluentPasswordBox](#fluentpasswordbox)
  - [FluentRadioButton](#fluentradiobutton)
  - [FluentRadioButtons](#fluentradiobuttons)
  - [FluentRangeSlider](#fluentrangeslider)
  - [FluentRepeatButton](#fluentrepeatbutton)
  - [FluentRichEditBox](#fluentricheditbox)
  - [FluentSearchBox](#fluentsearchbox)
  - [FluentSegmented](#fluentsegmented)
  - [FluentSelect](#fluentselect)
  - [FluentSlider](#fluentslider)
  - [FluentSplitButton](#fluentsplitbutton)
  - [FluentTagInput](#fluenttaginput)
  - [FluentTextBox](#fluenttextbox)
  - [FluentToggleButton](#fluenttogglebutton)
  - [FluentToggleSwitch](#fluenttoggleswitch)
  - [FluentToggleSplitButton](#fluenttogglesplitbutton)
  - [FluentRating](#fluentrating)
- **布局与内容**
  - [FluentBorder](#fluentborder)
  - [FluentCard](#fluentcard)
  - [FluentCol](#fluentcol)
  - [FluentDivider](#fluentdivider)
  - [FluentExpander](#fluentexpander)
  - [FluentGrid](#fluentgrid)
  - [FluentLayoutPanel](#fluentlayoutpanel)
  - [FluentPageHeader](#fluentpageheader)
  - [FluentRelativePanel](#fluentrelativepanel)
  - [FluentRow](#fluentrow)
  - [FluentSettingsCard](#fluentsettingscard)
  - [FluentSpace](#fluentspace)
  - [FluentStackPanel](#fluentstackpanel)
  - [FluentTextBlock](#fluenttextblock)
  - [FluentTabs](#fluenttabs)
  - [FluentPivot](#fluentpivot)
  - [FluentPivotItem](#fluentpivotitem)
  - [FluentTwoPaneView](#fluenttwopaneview)
  - [FluentWrapPanel](#fluentwrappanel)
- **反馈与状态**
  - [FluentContentDialog](#fluentcontentdialog)
  - [FluentEmptyState](#fluentemptystate)
  - [FluentInfoBadge](#fluentinfobadge)
  - [FluentInfoBar](#fluentinfobar)
  - [FluentModal](#fluentmodal)
  - [FluentPopup](#fluentpopup)
  - [FluentProgressBar](#fluentprogressbar)
  - [FluentProgressRing](#fluentprogressring)
  - [FluentResult](#fluentresult)
  - [FluentSkeleton](#fluentskeleton)
  - [FluentTeachingTip](#fluentteachingtip)
  - [FluentToast](#fluenttoast)
  - [FluentTooltip](#fluenttooltip)
  - [FluentFlyout](#fluentflyout)
  - [FluentContextMenu](#fluentcontextmenu)
  - [FluentMenuFlyout](#fluentmenuflyout)
  - [FluentCommandBarFlyout](#fluentcommandbarflyout)
- **导航**
  - [FluentBreadcrumbBar](#fluentbreadcrumbbar)
  - [FluentCommandBar](#fluentcommandbar)
  - [FluentDrawer](#fluentdrawer)
  - [FluentMenuBar](#fluentmenubar)
  - [FluentNavigationView](#fluentnavigationview)
  - [FluentPageTransition](#fluentpagetransition)
  - [FluentConnectedAnimation](#fluentconnectedanimation)
  - [FluentSelectorBar](#fluentselectorbar)
  - [FluentSelectorBarItem](#fluentselectorbaritem)
  - [FluentTreeView](#fluenttreeview)
- **集合与数据**
  - [FluentChart](#fluentchart)
  - [FluentDataGrid](#fluentdatagrid)
  - [FluentDescriptions](#fluentdescriptions)
  - [FluentFlipView](#fluentflipview)
  - [FluentGridView](#fluentgridview)
  - [FluentHorizontalScrollContainer](#fluenthorizontalscrollcontainer)
  - [FluentItemContainer](#fluentitemcontainer)
  - [FluentItemsRepeater](#fluentitemsrepeater)
  - [FluentItemsView](#fluentitemsview)
  - [FluentListView](#fluentlistview)
  - [FluentPagerControl](#fluentpagercontrol)
  - [FluentPipsPager](#fluentpipspager)
  - [FluentSemanticZoom](#fluentsemanticzoom)
  - [FluentStatistics](#fluentstatistics)
  - [FluentTableView](#fluenttableview)
  - [FluentTimeline](#fluenttimeline)
  - [FluentVirtualList](#fluentvirtuallist)
- **媒体与系统**
  - [FluentAnimatedIcon](#fluentanimatedicon)
  - [FluentAnimatedVisualPlayer](#fluentanimatedvisualplayer)
  - [FluentBackToTop](#fluentbacktotop)
  - [FluentCanvas](#fluentcanvas)
  - [FluentCaptureElement](#fluentcaptureelement)
  - [FluentFloatButton](#fluentfloatbutton)
  - [FluentIcon](#fluenticon)
  - [FluentImage](#fluentimage)
  - [FluentImageViewer](#fluentimageviewer)
  - [FluentInkCanvas](#fluentinkcanvas)
  - [FluentInkToolbar](#fluentinktoolbar)
  - [FluentAcrylic](#fluentacrylic)
  - [FluentMica](#fluentmica)
  - [FluentLiquidGlass](#fluentliquidglass)
  - [FluentMaterialBackdrop](#fluentmaterialbackdrop)
  - [FluentMapControl](#fluentmapcontrol)
  - [FluentMediaPlayer](#fluentmediaplayer)
  - [FluentMediaPlayerElement](#fluentmediaplayerelement)
  - [FluentParallaxView](#fluentparallaxview)
  - [FluentPersonPicture](#fluentpersonpicture)
  - [FluentRichTextBlock](#fluentrichtextblock)
  - [FluentShape](#fluentshape)
  - [FluentScrollViewer](#fluentscrollviewer)
  - [FluentScrollView](#fluentscrollview)
  - [FluentScrollBar](#fluentscrollbar)
  - [FluentAnnotatedScrollBar](#fluentannotatedscrollbar)
  - [FluentSwipeControl](#fluentswipecontrol)
  - [FluentPullToRefresh](#fluentpulltorefresh)
  - [FluentTabView](#fluenttabview)
  - [FluentTitleBar](#fluenttitlebar)
  - [FluentToggle](#fluenttoggle)
  - [FluentVariableSizedWrapGrid](#fluentvariablesizedwrapgrid)
  - [FluentViewbox](#fluentviewbox)
  - [FluentWatermark](#fluentwatermark)
  - [FullscreenToggle](#fullscreentoggle)
  - [SplashScreen](#splashscreen)
  - [FluentTheme](#fluenttheme)
  - [FluentThemeWrapper](#fluentthemewrapper)
- **其他**
  - [FluentControlExample](#fluentcontrolexample)
  - [FluentAppBarButton](#fluentappbarbutton)
  - [FluentAppBarSeparator](#fluentappbarseparator)
  - [FluentAppBarToggleButton](#fluentappbartogglebutton)
  - [FluentSplitView](#fluentsplitview)
  - [SecondarySidebarMenu](#secondarysidebarmenu)

---

## 基础输入

### FluentAutoSuggestBox
**自动建议框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` |  |
| `suggestions` | Array |  | `() => []` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `clearable` | Boolean |  | `true` |  |
| `value-key` | String |  | `''` |  |
| `filter-method` | Function |  | `null` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@select` | |
| `@search` | |
| `@focus` | |
| `@blur` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#suggestion` | `{ suggestion }` |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"city":""})
</script>

<template>
  <FluentAutoSuggestBox v-model="state.city" label="City" :suggestions="['Paris', 'Parma', 'Prague']" />
</template>
```

### FluentButton
**按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `variant` | String |  | `'primary'` | 可选值: `primary`, `secondary`, `subtle`, `danger` |
| `size` | String |  | `'md'` | 可选值: `sm`, `md`, `lg` |
| `icon-only` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentButton variant="primary">保存</FluentButton>
```

### FluentCalendarDatePicker
**日历日期选择器**

在弹出日历中选中日期即提交。再次点击已选日期会清空选择，绑定值变为 `''`。点击标题或按 Ctrl + ↑ 依次切换到月份、年份视图，按 Ctrl + ↓ 返回下一级。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` | 日期格式：`YYYY-MM-DD` |
| `label` | String |  | `''` | 字段标签 |
| `placeholder` | String |  | — | 未选择日期时的提示 |
| `disabled` | Boolean |  | `false` | 禁用控件 |
| `min` | String |  | `''` | 最早可选日期，含当天 |
| `max` | String |  | `''` | 最晚可选日期，含当天 |
| `error` | String |  | `''` | 错误信息 |
| `description` | String |  | `''` | 字段下方的辅助说明 |
| `locale` | String |  | `''` | 默认继承 `FluentTheme` 的语言 |
| `first-day-of-week` | Number |  | `0` | 星期日为 0，星期六为 6 |
| `is-today-highlighted` | Boolean |  | `true` | 是否高亮今天 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 选择或清空日期后更新绑定值 |
| `@change` | 返回所选日期，清空时返回 `''` |

#### 示例

```vue
<FluentCalendarDatePicker v-model="date" :first-day-of-week="1" />
```

### FluentCalendarView
**日历视图**

常驻日历。单选绑定日期字符串，再次点击已选日期会清空为 `''`。多选和区间绑定字符串数组。区间第一次选择返回一个起点，第二次返回按日期排序的两个端点。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Array |  | `''` | 单选使用 `YYYY-MM-DD` 字符串，多选或区间使用日期字符串数组。 |
| `selection-mode` | String |  | `'single'` | `none` 仅供浏览，仍可翻页，不会修改绑定值。 可选值: `none`, `single`, `multiple`, `range` |
| `disabled` | Boolean |  | `false` | 禁用控件 |
| `min` | String |  | `''` | 最早可选日期，含当天 |
| `max` | String |  | `''` | 最晚可选日期，含当天 |
| `locale` | String |  | `''` | 默认继承 `FluentTheme` 的语言 |
| `first-day-of-week` | Number |  | `0` | 星期日为 0，星期六为 6 |
| `is-today-highlighted` | Boolean |  | `true` | 是否高亮今天 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 按选择模式更新绑定值，浏览模式不触发 |
| `@change` | 返回新的日期字符串或数组，包含未完成区间的起点 |

#### 示例

```vue
<FluentCalendarView v-model="range" selection-mode="range" :first-day-of-week="1" />
```

### FluentCheckBox
**复选框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean \| NullLiteral |  | `undefined` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `indeterminate` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"checked":true})
</script>

<template>
  <FluentCheckBox v-model="state.checked" label="Remember this device" />
</template>
```

### FluentColorPicker
**颜色选择器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `'#0078d4'` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `show-presets` | Boolean |  | `true` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"color":"#8661c5"})
</script>

<template>
  <FluentColorPicker v-model="state.color" label="Accent" />
</template>
```

### FluentComboBox
**组合框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number \| Object |  | `null` |  |
| `items` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `'请选择'` |  |
| `label-key` | String |  | `'label'` |  |
| `value-key` | String |  | `'value'` |  |
| `disabled` | Boolean |  | `false` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#item` | `{ item }` |

#### 示例

```vue
<FluentComboBox :items="items" model-value="design" label="团队" />
```

### FluentDatePicker
**日期选择器**

左右键切换滚轮，上下键调整日期。按 Enter 或点击对勾提交，按 Esc 取消。隐藏年月日中的某一列不会改变绑定值的完整日期格式。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` | 日期格式：`YYYY-MM-DD` |
| `label` | String |  | `''` | 字段标签 |
| `placeholder` | String |  | `''` | 未选择日期时的提示 |
| `min` | String |  | `''` | 最早可选日期，含当天 |
| `max` | String |  | `''` | 最晚可选日期，含当天 |
| `disabled` | Boolean |  | `false` | 禁用控件 |
| `error` | String |  | `''` | 错误信息 |
| `description` | String |  | `''` | 字段下方的辅助说明 |
| `locale` | String |  | `''` | 默认继承 `FluentTheme` 的语言 |
| `year-visible` | Boolean |  | `true` | 显示年份列 |
| `month-visible` | Boolean |  | `true` | 显示月份列 |
| `day-visible` | Boolean |  | `true` | 显示日期列 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 确认新日期后更新绑定值 |
| `@change` | 提交新日期时触发。滚动和取消不会触发。 |

#### 示例

```vue
<FluentDatePicker v-model="date" min="2024-01-01" :day-visible="false" />
```

### FluentTimePicker
**时间选择器**

控件使用 Teleport 将自绘面板挂载到 `body`，不依赖浏览器原生时间选择器，也不会被父级 `overflow` 裁剪。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` | `HH:mm`，启用秒时为 `HH:mm:ss` |
| `label` | String |  | `''` | 标签 |
| `placeholder` | String |  | `'选择时间'` | 空值提示 |
| `disabled` | Boolean |  | `false` | 禁用控件 |
| `show-seconds` | Boolean |  | `false` | 显示秒列 |
| `minute-step` | Number |  | `1` | 分钟步长 |
| `error` | String |  | `''` | 错误信息 |
| `description` | String |  | `''` | 辅助说明 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 时间值改变 |
| `@change` | 点击“完成”后提交 |

#### 示例

```vue
<FluentTimePicker v-model="time" :minute-step="5" />
```

### FluentDropDownButton
**下拉按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@select` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"format":"Export"})
</script>

<template>
  <FluentDropDownButton :label="state.format" :items="[{ label: 'PDF' }, { label: 'PNG' }]"
    @select="state.format = $event.label" />
</template>
```

### FluentFilePicker
**文件选择器**

用 `v-model` 绑定 `File[]`。选择或拖入文件时，组件先按 `accept` 过滤。单选只取第一个匹配文件，`multiple` 或 `directory` 模式保留全部匹配文件。匹配结果会替换原列表；没有匹配项时显示提示，保留原选择且不触发 `change`。

启用 `directory` 且浏览器支持 `webkitdirectory` 时，组件进入文件夹模式。拖放时，只有浏览器通过 `webkitGetAsEntry()` 提供文件夹条目，组件才会递归读取子目录。此模式也接受带 `webkitRelativePath` 的文件，忽略没有相对路径的单独文件。空文件夹或读取失败不会覆盖原选择。浏览器不支持 `webkitdirectory` 时回退到普通文件多选。

在点击事件中调用 `open()` 可打开选择器，调用 `clear()` 可清空选择。组件不会自动上传文件。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` | 已选文件数组，未选择时为 `[]` |
| `multiple` | Boolean |  | `false` | 允许一次选择或拖入多个文件 |
| `directory` | Boolean |  | `false` | 选择或拖入文件夹，无需另设 `multiple`。通过 `file.webkitRelativePath` 读取相对路径。 |
| `disabled` | Boolean |  | `false` | 禁用选择、拖放和清空操作 |
| `accept` | String |  | `''` | 用逗号分隔扩展名、MIME 类型或类型通配符，如 `.txt,application/pdf,image/*`。匹配任一项即可，不区分大小写。 |
| `label` | String |  | `''` | 选择器标签 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 选择或清空后更新绑定的文件数组 |
| `@change` | 返回本次选择的 `File[]`，清空时返回 `[]` |
| `@cancel` | 浏览器报告取消选择时触发，保留原选择 |

#### 实例成员

- `open`
- `clear`

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"files":[]})
</script>

<template>
  <FluentFilePicker v-model="state.files" label="Attachments" multiple />
  <output>{{ state.files.length }} selected</output>
</template>
```

### FluentHyperlinkButton
**超链接按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `href` | String |  | `''` |  |
| `target` | String |  | `'_self'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentHyperlinkButton href="https://vuejs.org/" label="Vue" target="_blank" />
```

### FluentInput
**输入框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number |  | `''` |  |
| `type` | String |  | `'text'` |  |
| `placeholder` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `min` | Number \| String |  | `undefined` |  |
| `max` | Number \| String |  | `undefined` |  |
| `step` | Number \| String |  | `undefined` |  |
| `label` | String |  | `''` |  |
| `readonly` | Boolean |  | `false` |  |
| `error` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@enter` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#prefix` |  |
| `#suffix` |  |

#### 实例成员

- `focus`

#### 示例

```vue
<FluentInput v-model="value" label="名称"><template #prefix>🔎</template></FluentInput>
```

### FluentListBox
**列表框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Object \| String \| Number \| Boolean \| Array |  | `null` |  |
| `selected-index` | Number |  | `-1` |  |
| `multiple` | Boolean |  | `false` |  |
| `label-key` | String |  | `'label'` |  |
| `value-key` | String |  | `'value'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@update:selected-index` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#item` | `{ item, index }` |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"format":"PNG"})
</script>

<template>
  <FluentListBox v-model="state.format" :items="['PNG', 'JPEG', 'WebP']" />
</template>
```

### FluentNumberBox
**数字输入框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `min` | Number |  | `-Infinity` |  |
| `max` | Number |  | `Infinity` |  |
| `step` | Number |  | `1` |  |
| `show-spin-buttons` | Boolean |  | `true` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"copies":2})
</script>

<template>
  <FluentNumberBox v-model="state.copies" label="Copies" :min="1" :max="99" />
</template>
```

### FluentPasswordBox
**密码框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `'输入密码'` |  |
| `disabled` | Boolean |  | `false` |  |
| `max-length` | Number |  | `0` |  |
| `show-reveal-button` | Boolean |  | `true` |  |
| `reveal-mode` | String |  | `'peek'` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"password":""})
</script>

<template>
  <FluentPasswordBox v-model="state.password" label="Password" show-reveal-button />
</template>
```

### FluentRadioButton
**单选按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number \| Boolean \| Object |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `selected-index` | Number |  | `undefined` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@update:selected-index` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"unit":"px"})
</script>

<template>
  <FluentRadioButton v-model="state.unit" :items="['px', 'rem']" label="Unit" />
</template>
```

### FluentRadioButtons
**单选按钮组**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number \| Object |  | `null` |  |
| `items` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `label-key` | String |  | `'label'` |  |
| `value-key` | String |  | `'value'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<FluentRadioButtons v-model="value" :items="options" />
```

### FluentRangeSlider
**区间滑块**

用 `[下限, 上限]` 数组绑定两个滑块。通过 `min`、`max` 和 `step` 设置可选范围及步长。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `step` | Number |  | `1` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `show-value` | Boolean |  | `true` |  |
| `locale` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<FluentRangeSlider v-model="priceRange" :min="0" :max="500" :step="5" show-value />
```

### FluentRepeatButton
**重复按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `delay` | Number |  | `500` |  |
| `interval` | Number |  | `100` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"count":0})
</script>

<template>
  <FluentRepeatButton @click="state.count++">Hold to add · {{ state.count }}</FluentRepeatButton>
</template>
```

### FluentRichEditBox
**富文本编辑框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `'输入内容...'` |  |
| `disabled` | Boolean |  | `false` |  |
| `show-toolbar` | Boolean |  | `true` |  |
| `max-length` | Number |  | `0` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### 示例

```vue
<FluentRichEditBox v-model="content" label="内容" />
```

### FluentSearchBox
**搜索框**

按 Enter 或点击提交按钮触发 `submit`，按 Esc 清空。输入法选词期间不会提交。用 `loading` 阻止重复提交，用 `show-empty` 显示无结果提示。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `locale` | String |  | `''` |  |
| `aria-label` | String |  | `''` |  |
| `search-icon` | String |  | `'search-20-regular'` |  |
| `submit-icon` | String |  | `'arrow-right-20-regular'` |  |
| `submit-label` | String |  | `''` |  |
| `no-results-text` | String |  | `''` |  |
| `description` | String |  | `''` |  |
| `error` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `readonly` | Boolean |  | `false` |  |
| `loading` | Boolean |  | `false` |  |
| `clearable` | Boolean |  | `true` |  |
| `show-submit` | Boolean |  | `false` |  |
| `show-empty` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@input` | |
| `@submit` | |
| `@clear` | |
| `@focus` | |
| `@blur` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#leading` |  |
| `#trailing` |  |
| `#empty` |  |

#### 实例成员

- `focus`
- `blur`
- `submit`
- `clear`

#### 示例

```vue
<FluentSearchBox v-model="query" show-submit :loading="loading" @submit="search" />
```

### FluentSegmented
**分段选择器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | String \| Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"index":0})
</script>

<template>
  <FluentSegmented v-model="state.index" :items="[{ label: 'List' }, { label: 'Grid' }]" />
</template>
```

### FluentSelect
**选择器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number |  | `''` |  |
| `options` | Array |  | `() => []` |  |
| `placeholder` | String |  | `'请选择'` |  |
| `disabled` | Boolean |  | `false` |  |
| `width` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `error` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#option` | `{ option }` |

#### 示例

```vue
<FluentSelect v-model="value" :options="options" label="城市" />
```

### FluentSlider
**滑块**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `step` | Number |  | `1` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `vertical` | Boolean |  | `false` |  |
| `show-value` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"volume":60})
</script>

<template>
  <FluentSlider v-model="state.volume" label="Volume" style="width:240px" />
</template>
```

### FluentSplitButton
**分割按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |
| `@select` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"action":""})
</script>

<template>
  <FluentSplitButton label="Save" :items="[{ label: 'Save as' }, { label: 'Save a copy' }]"
    @click="state.action = 'Save'" @select="state.action = $event.label" />
  <output>{{ state.action }}</output>
</template>
```

### FluentTagInput
**标签输入框**

用字符串数组绑定标签。按 Enter 添加标签，设置 `max-tags` 可限制数量，0 表示不限制。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` |  |
| `max-tags` | Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@add` | |
| `@remove` | |

#### 示例

```vue
<FluentTagInput v-model="tags" :max-tags="6" label="标签" />
```

### FluentTextBox
**文本框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number |  | `''` |  |
| `type` | String |  | `'text'` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `prefix` | String |  | `''` |  |
| `suffix` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `readonly` | Boolean |  | `false` |  |
| `clearable` | Boolean |  | `false` |  |
| `max-length` | Number |  | `undefined` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |
| `@keydown` | |
| `@clear` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#prefix` |  |
| `#suffix` |  |

#### 实例成员

- `focus`
- `blur`

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"title":"Notes"})
</script>

<template>
  <FluentTextBox v-model="state.title" label="Title" clearable />
</template>
```

### FluentToggleButton
**切换按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `checked` | Boolean |  | `undefined` |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `variant` | String |  | `'secondary'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@update:checked` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#icon` |  |
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"pinned":false})
</script>

<template>
  <FluentToggleButton v-model="state.pinned" label="Pin" />
</template>
```

### FluentToggleSwitch
**切换开关**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"enabled":true})
</script>

<template>
  <FluentToggleSwitch v-model="state.enabled" label="Notifications" />
</template>
```

### FluentToggleSplitButton
**切换分割按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@select` | |

#### 示例

```vue
<FluentToggleSplitButton v-model="checked" label="加粗" :items="items" />
```

### FluentRating
**评分**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Number |  | `-1` |  |
| `max-rating` | Number |  | `5` |  |
| `placeholder-value` | Number |  | `-1` |  |
| `caption` | String |  | `''` |  |
| `icon-size` | Number |  | `20` |  |
| `initial-value` | Number |  | `1` |  |
| `clear-enabled` | Boolean |  | `true` |  |
| `readonly` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"stars":4})
</script>

<template>
  <FluentRating v-model="state.stars" caption="Rate this article" />
</template>
```

## 布局与内容

### FluentBorder
**边框**

给内容添加边框和背景，超出圆角的部分会被裁剪。边框粗细、圆角和内边距可用像素数值或 CSS 长度。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `background` | String |  | `'transparent'` |  |
| `border-brush` | String |  | `'var(--border-strong)'` |  |
| `border-thickness` | Number \| String |  | `1` |  |
| `corner-radius` | Number \| String |  | `0` |  |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentBorder :corner-radius="8" :padding="16" border-brush="var(--accent)">{{ title }}</FluentBorder>
```

### FluentCard
**卡片**

默认继承 FluentTheme 的材质。可用材质名称或 MaterialConfig 对象单独设置卡片背景。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `hoverable` | Boolean |  | `false` |  |
| `material` | String \| Object |  | — | `solid`、`none`、`acrylic`、`mica`、`mica-alt`、`liquid-glass` 或 `MaterialConfig` 对象 |
| `wallpaper` | String |  | `''` | 云母背景图片地址或 CSS 渐变 |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentCard :material="{ type: 'acrylic', blurAmount: 18, tintOpacity: 0.6 }">{{ title }}</FluentCard>
```

### FluentCol
**列布局**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `span` | Number |  | `24` |  |
| `offset` | Number |  | `0` |  |
| `push` | Number |  | `0` |  |
| `pull` | Number |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentRow :gutter="12">
  <FluentCol :span="8">Files</FluentCol>
  <FluentCol :span="16">Preview</FluentCol>
</FluentRow>
```

### FluentDivider
**分隔线**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `orientation` | String |  | `'horizontal'` |  |
| `inset` | Boolean |  | `false` |  |

#### 示例

```vue
<FluentStackPanel>Today<FluentDivider />Yesterday</FluentStackPanel>
```

### FluentExpander
**折叠面板**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `header` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `expand-up` | Boolean |  | `false` |  |
| `model-value` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@expand` | |
| `@collapse` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"open":false})
</script>

<template>
  <FluentExpander v-model="state.open" header="Details">Last saved at 09:30</FluentExpander>
</template>
```

### FluentGrid
**网格布局**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `columns` | Number \| String |  | `1` |  |
| `rows` | Number \| String |  | `'auto'` |  |
| `column-spacing` | Number |  | `0` |  |
| `row-spacing` | Number |  | `0` |  |
| `padding` | String \| Number |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentGrid :columns="2" :column-spacing="12">
  <FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton>
</FluentGrid>
```

### FluentLayoutPanel
**布局面板**

向 `layout` 传入样式对象，或传入根据容器 `{ width, height }` 返回样式的函数。默认插槽也提供这两个尺寸。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `layout` | Object \| Function |  | `() => ({})` |  |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ width, height }` |

#### 示例

```vue
<FluentLayoutPanel :layout="({ width }) => ({ gridTemplateColumns: width > 480 ? '1fr 1fr' : '1fr' })">
  <span v-for="name in names" :key="name">{{ name }}</span>
</FluentLayoutPanel>
```

### FluentPageHeader
**页面标题**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `title` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#actions` |  |

#### 示例

```vue
<FluentPageHeader title="Downloads" description="Recently saved files" />
```

### FluentRelativePanel
**相对面板**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `padding` | String \| Number |  | `0` |  |
| `background` | String |  | `'transparent'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentRelativePanel :padding="24" background="var(--bg-hover)">
  Notes.txt
  <FluentInfoBadge :value="2" style="position:absolute;right:0;top:0" />
</FluentRelativePanel>
```

### FluentRow
**行布局**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `gutter` | Number \| Array |  | `0` |  |
| `justify` | String |  | `'start'` |  |
| `align` | String |  | `'top'` |  |
| `wrap` | Boolean |  | `true` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentRow :gutter="12">
  <FluentCol :span="8">Files</FluentCol>
  <FluentCol :span="16">Preview</FluentCol>
</FluentRow>
```

### FluentSettingsCard
**设置卡片**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `title` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `clickable` | Boolean |  | `false` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#action` |  |
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"enabled":true})
</script>

<template>
  <FluentSettingsCard title="Notifications">
    <template #action><FluentToggleSwitch v-model="state.enabled" label="Email" /></template>
  </FluentSettingsCard>
</template>
```

### FluentSpace
**间距**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `direction` | String |  | `'horizontal'` |  |
| `size` | Number \| String \| Array |  | `8` |  |
| `align` | String |  | `'start'` |  |
| `wrap` | Boolean |  | `false` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentSpace :size="12"><FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton></FluentSpace>
```

### FluentStackPanel
**堆叠面板**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `orientation` | String |  | `'vertical'` |  |
| `spacing` | Number |  | `0` |  |
| `padding` | String \| Number |  | `0` |  |
| `horizontal-alignment` | String |  | `'stretch'` |  |
| `vertical-alignment` | String |  | `'top'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentStackPanel :spacing="12"><span>One</span><span>Two</span></FluentStackPanel>
```

### FluentTextBlock
**文本块**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `text` | String \| Number |  | `''` |  |
| `size` | String |  | `'body'` |  |
| `weight` | String |  | `'regular'` |  |
| `color` | String |  | `''` |  |
| `align` | String |  | `'left'` |  |
| `wrap` | Boolean |  | `false` |  |
| `selectable` | Boolean |  | `false` |  |
| `max-lines` | Number |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentTextBlock>{{ title }}</FluentTextBlock>
```

### FluentTabs
**标签页**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | String \| Number | ✓ | — |  |
| `options` | Array |  | `() => []` |  |
| `tabs` | Array |  | `() => []` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#dynamic: modelValue` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"tab":"inbox"})
</script>

<template>
  <FluentTabs v-model="state.tab" :tabs="[{ label: 'Inbox', value: 'inbox' }, { label: 'Sent', value: 'sent' }]">
    <template #inbox>Received messages</template>
    <template #sent>Sent messages</template>
  </FluentTabs>
</template>
```

### FluentPivot
**枢轴**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#dynamic: tab-${selectedIndex}` | `{ item, index }` |
| `#default` | `{ item, index }` |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"index":0})
</script>

<template>
  <FluentPivot v-model="state.index" :items="[{ label: 'Files' }, { label: 'History' }]">
    <template #tab-0>Notes.txt</template>
    <template #tab-1>Saved at 09:30</template>
  </FluentPivot>
</template>
```

### FluentPivotItem
**枢轴项目**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `item-key` | String \| Number | ✓ | — |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"index":0})
</script>

<template>
  <FluentPivot v-model="state.index" :items="[{ key: 'day', label: 'Day' }, { key: 'week', label: 'Week' }]">
    <FluentPivotItem item-key="day">Today</FluentPivotItem>
    <FluentPivotItem item-key="week">This week</FluentPivotItem>
  </FluentPivot>
</template>
```

### FluentTwoPaneView
**双窗格视图**

根据容器宽高并排或上下排列两个窗格。空间不足时，仅显示 `pane-priority` 指定的窗格。窗格长度支持像素数值、CSS 长度和 `2*` 等比例值。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `min-wide-mode-width` | Number |  | `641` |  |
| `min-tall-mode-height` | Number |  | `641` |  |
| `pane-priority` | String |  | `'pane1'` | 可选值: `pane1`, `pane2` |
| `wide-mode-configuration` | String |  | `'left-right'` | 可选值: `left-right`, `right-left`, `single-pane` |
| `tall-mode-configuration` | String |  | `'top-bottom'` | 可选值: `top-bottom`, `bottom-top`, `single-pane` |
| `pane1-length` | Number \| String |  | `'auto'` |  |
| `pane2-length` | Number \| String |  | `'*'` |  |
| `spacing` | Number |  | `0` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@mode-changed` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#pane1` | `{ mode }` |
| `#pane2` | `{ mode }` |

#### 实例成员

- `mode`

#### 示例

```vue
<FluentTwoPaneView :pane1-length="220" :spacing="12" pane-priority="pane2">
  <template #pane1>{{ listTitle }}</template>
  <template #pane2>{{ details }}</template>
</FluentTwoPaneView>
```

### FluentWrapPanel
**换行面板**

空间不足时自动换行。垂直排列时需限制容器高度才能换列。用 `stretch-child="last"` 让最后一项填满剩余空间。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `orientation` | String |  | `'horizontal'` | 可选值: `horizontal`, `vertical` |
| `item-spacing` | Number |  | `0` |  |
| `line-spacing` | Number |  | `0` |  |
| `stretch-child` | String |  | `'none'` | 可选值: `none`, `last` |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentWrapPanel :item-spacing="8" :line-spacing="12">
  <FluentButton v-for="tag in tags" :key="tag">{{ tag }}</FluentButton>
</FluentWrapPanel>
```

## 反馈与状态

### FluentContentDialog
**内容对话框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `size` | String |  | `'standard'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |
| `primary-button-text` | String |  | `''` |  |
| `secondary-button-text` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@close` | |
| `@primary-click` | |
| `@secondary-click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |
| `#footer` |  |

#### 示例

```vue
<FluentContentDialog v-model="open" title="确认操作">这里是对话框内容。</FluentContentDialog>
```

### FluentEmptyState
**空状态**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#action` |  |

#### 示例

```vue
<FluentEmptyState title="No files" description="Drop a file here to get started." />
```

### FluentInfoBadge
**信息徽章**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `value` | Number \| String |  | `null` |  |
| `severity` | String |  | `'attention'` |  |

#### 示例

```vue
<FluentInfoBadge :value="12" severity="attention" />
```

### FluentInfoBar
**信息栏**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `title` | String |  | `''` |  |
| `message` | String |  | `''` |  |
| `severity` | String |  | `'info'` |  |
| `closable` | Boolean |  | `true` |  |
| `action` | String |  | `''` |  |
| `model-value` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@close` | |
| `@action` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentInfoBar severity="info" title="提示">可以放任意说明内容。</FluentInfoBar>
```

### FluentModal
**模态框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `max-width` | String |  | `'520px'` |  |
| `persistent` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#icon` |  |
| `#default` |  |
| `#footer` |  |

#### 示例

```vue
<FluentModal v-model="open" title="确认操作"><template #footer><FluentButton>确认</FluentButton></template></FluentModal>
```

### FluentPopup
**弹出层**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `placement` | String |  | `'bottom'` |  |
| `target` | Object \| String |  | `null` |  |
| `offset` | Number |  | `8` |  |
| `close-on-overlay` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"open":false})
</script>

<template>
  <FluentButton id="popup-trigger" @click="state.open = true">Details</FluentButton>
  <FluentPopup v-model="state.open" target="#popup-trigger">Notes.txt · 4 KB</FluentPopup>
</template>
```

### FluentProgressBar
**进度条**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `value` | Number |  | `0` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `indeterminate` | Boolean |  | `false` |  |
| `error` | Boolean |  | `false` |  |
| `paused` | Boolean |  | `false` |  |

#### 示例

```vue
<FluentProgressBar :value="68" style="width:240px" />
```

### FluentProgressRing
**进度环**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `value` | Number |  | `0` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `indeterminate` | Boolean |  | `true` |  |
| `error` | Boolean |  | `false` |  |
| `paused` | Boolean |  | `false` |  |
| `size` | Number \| String |  | `32` |  |

#### 示例

```vue
<FluentProgressRing :indeterminate="false" :value="68" :size="48" />
```

### FluentResult
**结果**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `status` | String |  | `'info'` |  |
| `title` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#action` |  |

#### 示例

```vue
<FluentResult status="success" title="Upload complete" description="3 files added." />
```

### FluentSkeleton
**骨架屏**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `width` | String \| Number |  | `'100%'` |  |
| `height` | String \| Number |  | `'16px'` |  |
| `shape` | String |  | `'rect'` |  |
| `animated` | Boolean |  | `true` |  |

#### 示例

```vue
<FluentSkeleton width="180px" height="20px" animated />
```

### FluentTeachingTip
**教学提示**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `target` | String \| Object |  | `null` |  |
| `placement` | String |  | `'bottom'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |
| `#actions` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"open":false})
</script>

<template>
  <FluentButton id="save-tip" @click="state.open = true">Shortcut</FluentButton>
  <FluentTeachingTip v-model="state.open" target="#save-tip" title="Save">Press Ctrl+S.</FluentTeachingTip>
</template>
```

### FluentToast
**消息提示**

#### 实例成员

- `add`
- `remove`

#### 示例

```vue
<FluentToast ref="toast" />
<FluentButton @click="toast.add({ title: '已保存', message: 'Notes.txt' })">保存</FluentButton>
```

### FluentTooltip
**工具提示**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `content` | String |  | `''` |  |
| `placement` | String |  | `'top'` |  |
| `disabled` | Boolean |  | `false` |  |
| `delay` | Number |  | `300` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |
| `#content` |  |

#### 示例

```vue
<FluentTooltip content="Ctrl+S"><FluentButton>Save</FluentButton></FluentTooltip>
```

### FluentFlyout
**弹出面板**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `title` | String |  | `''` |  |
| `placement` | String |  | `'bottom'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#trigger` |  |
| `#default` |  |
| `#footer` |  |

#### 示例

```vue
<FluentFlyout title="File info">
  <template #trigger><FluentButton>Details</FluentButton></template>
  Notes.txt · 4 KB
</FluentFlyout>
```

### FluentContextMenu
**右键菜单**

右键点击内容或按 Shift + F10 打开菜单。用 `children` 嵌套子菜单，用 `v-model:items` 接收复选和单选项的状态变化。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@update:items` | |
| `@select` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentContextMenu v-model:items="commands" @select="onSelect"><span>{{ filename }}</span></FluentContextMenu>
```

### FluentMenuFlyout
**弹出菜单**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `placement` | String |  | `'bottom-start'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@update:items` | |
| `@select` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#trigger` | `{ expanded, controls }` |

#### 示例

```vue
<FluentMenuFlyout :items="items" @select="onSelect"><template #trigger><FluentButton>菜单</FluentButton></template></FluentMenuFlyout>
```

### FluentCommandBarFlyout
**命令栏弹出面板**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `commands` | Array | ✓ | — |  |
| `placement` | String |  | `'bottom-end'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@command` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#trigger` | `{ expanded, controls }` |

#### 示例

```vue
<FluentCommandBarFlyout :commands="commands" @command="onCommand"><template #trigger><FluentButton>命令</FluentButton></template></FluentCommandBarFlyout>
```

## 导航

### FluentBreadcrumbBar
**面包屑导航**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@item-click` | |

#### 示例

```vue
<FluentBreadcrumbBar :items="[{ label: 'Files' }, { label: 'Downloads' }]" />
```

### FluentCommandBar
**命令栏**

放不下的主要命令和次要命令会进入“更多”菜单。使用 `children` 创建子菜单，使用 `v-model:primary-commands` 或 `v-model:secondary-commands` 同步勾选状态。用 `createStandardCommand(kind, options)` 创建内置命令，或用 `createCommand({ label, shortcut, canExecute, execute })` 创建自定义命令。同一个对象可传给命令栏和右键菜单。仅在需要响应快捷键的区域绑定 `executeShortcut`。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `primary-commands` | Array |  | `() => []` |  |
| `secondary-commands` | Array |  | `() => []` |  |
| `show-labels` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@command-click` | |
| `@update:primary-commands` | |
| `@update:secondary-commands` | |

#### 示例

```vue
<script setup>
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
</template>
```

### FluentDrawer
**抽屉**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `placement` | String |  | `'right'` |  |
| `size` | String |  | `'medium'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#header` |  |
| `#default` |  |
| `#footer` |  |

#### 示例

```vue
<FluentDrawer v-model="open" title="侧边抽屉">这里是抽屉内容。</FluentDrawer>
```

### FluentMenuBar
**菜单栏**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@item-click` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"command":""})
</script>

<template>
  <FluentMenuBar :items="[{ label: 'File', children: [{ label: 'Save' }, { label: 'Print' }] }]"
    @item-click="state.command = $event.label" />
  <output>{{ state.command }}</output>
</template>
```

### FluentNavigationView
**导航视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `menu-items` | Array | ✓ | — |  |
| `pane-title` | String |  | `''` |  |
| `show-toggle-button` | Boolean |  | `true` |  |
| `show-search-box` | Boolean |  | `false` |  |
| `default-selected-item` | String |  | `''` |  |
| `compact-mode` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@item-selected` | |
| `@pane-toggle` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#footer` |  |
| `#default` |  |

#### 示例

```vue
<FluentNavigationView :menu-items="[{ id: 'home', label: 'Home', to: '/' }]" style="height:200px">
  Dashboard
</FluentNavigationView>
```

### FluentPageTransition
**页面转场**

给默认插槽中的单个页面根元素设置不同的 `key`，切换时旧页先退出，新页再进入。可选进入、前钻、滑动、淡入淡出或无动画。返回时设置 `reverse`，首次渲染时可用 `appear`。自动遵循系统的减少动态效果设置。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `effect` | String |  | `'entrance'` | 可选值: `entrance`, `drill-in`, `slide`, `fade`, `none` |
| `reverse` | Boolean |  | — |  |
| `appear` | Boolean |  | — |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"details":false})
</script>

<template>
  <FluentButton @click="state.details = !state.details">Switch page</FluentButton>
  <FluentPageTransition effect="slide" :reverse="!state.details">
    <section :key="state.details ? 'details' : 'list'">{{ state.details ? 'Details' : 'List' }}</section>
  </FluentPageTransition>
</template>
```

### FluentConnectedAnimation
**共享元素转场**

保持组件挂载，切换布局时同步更新 `transition-key`。在两种布局中给对应元素设置相同的 `data-connected` 值（如 `cover`），每个值在同一布局内应唯一。组件会平滑过渡元素的位置和尺寸。调用 `cancel()` 可立即结束转场；系统启用减少动态效果时会跳过动画。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `transition-key` | String \| Number \| Boolean | ✓ | — | 值变化时匹配布局更新前后的共享元素 |
| `duration` | Number |  | `300` | 转场时长（毫秒），设为 0 跳过动画 |
| `disabled` | Boolean |  | — | 停止当前动画并禁用后续转场 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 实例成员

- `cancel`

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"expanded":false})
</script>

<template>
  <FluentConnectedAnimation :transition-key="state.expanded" style="width:100%">
    <div data-connected="cover" :style="{
      width: state.expanded ? '100%' : '72px', height: state.expanded ? '144px' : '54px',
      background: 'linear-gradient(135deg, #75c4c1, #38477d)', borderRadius: '8px'
    }"></div>
  </FluentConnectedAnimation>
  <FluentButton type="button" @click="state.expanded = !state.expanded">{{ state.expanded ? 'Back' : 'Expand' }}</FluentButton>
</template>
```

### FluentSelectorBar
**选择器栏**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array |  | `() => []` |  |
| `model-value` | Number \| String |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"index":0})
</script>

<template>
  <FluentSelectorBar v-model="state.index" :items="[{ label: 'All' }, { label: 'Favorites' }]" />
</template>
```

### FluentSelectorBarItem
**选择器栏项目**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `item-key` | String \| Number | ✓ | — |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"view":"all"})
</script>

<template>
  <FluentSelectorBar v-model="state.view">
    <FluentSelectorBarItem item-key="all" label="All" />
    <FluentSelectorBarItem item-key="favorites" label="Favorites" />
  </FluentSelectorBar>
</template>
```

### FluentTreeView
**树形视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `level` | Number |  | `0` |  |
| `selected-id` | String \| Number |  | `null` |  |
| `expanded-ids` | Array |  | `() => []` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@select` | |
| `@expand` | |
| `@collapse` | |

#### 示例

```vue
<FluentTreeView :items="tree" @select="onSelect" />
```

## 集合与数据

### FluentChart
**图表**

将 `{ label, value }` 数据绘制为折线图、柱状图或面积图。用 `v-model` 绑定选中数据点的索引。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `type` | String |  | `'line'` | 可选值: `line`, `area`, `bar` |
| `model-value` | Number |  | `-1` |  |
| `height` | Number |  | `220` |  |
| `color` | String |  | `'var(--accent)'` |  |
| `label` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#empty` |  |

#### 示例

```vue
<FluentChart v-model="point" type="bar" label="销售额"
  :items="[{ label: 'Q1', value: 24 }, { label: 'Q2', value: 42 }]" />
```

### FluentDataGrid
**数据表格**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `data` | Array | ✓ | — |  |
| `columns` | Array | ✓ | — |  |
| `selectable` | Boolean |  | `false` |  |
| `selected-rows` | Array |  | `() => []` |  |
| `loading` | Boolean |  | `false` |  |
| `paginated` | Boolean |  | `false` |  |
| `page-size` | Number |  | `10` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:selected-rows` | |
| `@row-click` | |
| `@row-dblclick` | |
| `@sort` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#toolbar` |  |
| `#dynamic: cell-${column.key}` | `{ row, value }` |
| `#actions` | `{ row }` |

#### 示例

```vue
<FluentDataGrid :data="rows" :columns="columns" selectable />
```

### FluentDescriptions
**描述列表**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `title` | String |  | `''` |  |
| `items` | Array | ✓ | — |  |
| `column` | Number |  | `3` |  |
| `layout` | String |  | `'horizontal'` |  |
| `size` | String |  | `'medium'` |  |
| `bordered` | Boolean |  | `false` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#dynamic: item.key \|\| item-${index}` | `{ item }` |

#### 示例

```vue
<FluentDescriptions title="File" :items="[{ label: 'Name', value: 'Notes.txt' }, { label: 'Size', value: '4 KB' }]" />
```

### FluentFlipView
**翻转视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `vertical` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ item, index }` |

#### 示例

```vue
<FluentFlipView v-model="index" :items="items" style="height: 300px;"><template #default="{ item }">{{ item.title }}</template></FluentFlipView>
```

### FluentGridView
**网格视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `columns` | Number |  | `4` |  |
| `selection-mode` | String |  | `'none'` |  |
| `selected-items` | Array |  | `() => []` |  |
| `can-drag` | Boolean |  | `false` |  |
| `can-reorder` | Boolean |  | `false` |  |
| `item-key` | String |  | `'id'` |  |
| `item-width` | String \| Number |  | `'auto'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |
| `@reorder` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ item, index }` |

#### 示例

```vue
<FluentGridView :items="items" selection-mode="multiple" v-model:selected-items="selected"><template #default="{ item }"><YourCard :item="item" /></template></FluentGridView>
```

### FluentHorizontalScrollContainer
**横向滚动容器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `scroll-amount` | Number |  | `200` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentHorizontalScrollContainer style="width:260px">
  <FluentButton v-for="n in 12" :key="n">File {{ n }}</FluentButton>
</FluentHorizontalScrollContainer>
```

### FluentItemContainer
**项目容器**

点击、按 Enter 或空格键均可触发 `invoke`。默认同时切换选中状态，设置 `:selectable="false"` 可仅触发操作。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `selectable` | Boolean |  | `true` |  |
| `show-check` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@invoke` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ selected }` |

#### 示例

```vue
<FluentItemContainer v-model="selected" show-check>{{ item.name }}</FluentItemContainer>
```

### FluentItemsRepeater
**项目重复器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `item-key` | String |  | `'id'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ item, index }` |

#### 示例

```vue
<FluentItemsRepeater :items="['Inbox', 'Sent', 'Archive']">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item }}</template>
</FluentItemsRepeater>
```

### FluentItemsView
**项目视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `layout` | String |  | `'stack'` |  |
| `columns` | Number |  | `4` |  |
| `selection-mode` | String |  | `'none'` |  |
| `selected-items` | Array |  | `() => []` |  |
| `item-invoked-enabled` | Boolean |  | `false` |  |
| `item-key` | String |  | `'id'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ item, index }` |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"selected":[]})
</script>

<template>
  <FluentItemsView v-model:selected-items="state.selected" selection-mode="multiple"
    :items="[{ id: 1, label: 'Drafts' }, { id: 2, label: 'Sent' }]" />
</template>
```

### FluentListView
**列表视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `header` | String |  | `''` |  |
| `selection-mode` | String |  | `'none'` |  |
| `selected-items` | Array |  | `() => []` |  |
| `is-grouped` | Boolean |  | `false` |  |
| `show-group-headers` | Boolean |  | `true` |  |
| `sticky-headers` | Boolean |  | `false` |  |
| `item-key` | String |  | `'id'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#header` |  |
| `#group-header` | `{ group }` |
| `#default` | `{ item, index }` |

#### 示例

```vue
<FluentListView :items="items"><template #default="{ item }"><YourRow :item="item" /></template></FluentListView>
```

### FluentPagerControl
**数字分页**

页码从 1 显示，`v-model` 和 `change` 使用从 0 开始的索引。自动模式根据总页数和可用宽度选择按钮、下拉框或数字输入框。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `total-pages` | Number | ✓ | — |  |
| `display-mode` | String |  | `'auto'` | 可选值: `auto`, `buttons`, `combo-box`, `number-box` |
| `show-first-last` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<FluentPagerControl v-model="pageIndex" :total-pages="12" display-mode="buttons" show-first-last />
```

### FluentPipsPager
**分页指示器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `total-pages` | Number | ✓ | — |  |
| `max-visible-pips` | Number |  | `7` |  |
| `show-navigation` | Boolean |  | `true` |  |
| `vertical` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"index":1})
</script>

<template>
  <FluentPipsPager v-model="state.index" :total-pages="8" />
</template>
```

### FluentSemanticZoom
**语义缩放**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `true` |  |
| `show-zoom-out-button` | Boolean |  | `true` |  |
| `can-change-views` | Boolean |  | `true` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@view-change-started` | |
| `@view-change-completed` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#zoomed-in` |  |
| `#zoomed-out` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"detail":true})
</script>

<template>
  <FluentSemanticZoom v-model="state.detail" style="height:160px;width:100%">
    <template #zoomed-in>Ada · Alan · Anna</template>
    <template #zoomed-out>A–Z</template>
  </FluentSemanticZoom>
</template>
```

### FluentStatistics
**统计**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `value` | Number \| String | ✓ | — |  |
| `title` | String |  | `''` |  |
| `prefix` | String |  | `''` |  |
| `suffix` | String |  | `''` |  |
| `description` | String |  | `''` |  |
| `trend` | String |  | `''` |  |
| `trend-value` | String |  | `''` |  |
| `precision` | Number |  | `0` |  |
| `loading` | Boolean |  | `false` |  |

#### 示例

```vue
<FluentStatistics title="Downloads" :value="1284" trend="up" trend-value="12%" />
```

### FluentTableView
**表格视图**

用 `v-model` 绑定所选行的键，用 `v-model:items` 接收编辑后的数据。用 `#cell-name` 自定义 `name` 列。双击可编辑单元格或按 Enter 开始编辑，按 Enter 或失焦时提交，按 Esc 取消。

编辑期间插入新行时，请保留原行对象及其稳定的 `item-key`。草稿会跟随原行移动；如果原行移出虚拟列表的渲染范围，组件会自动提交。删除原行或用新对象替换它时，即使键相同，组件也会丢弃草稿。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `columns` | Array | ✓ | — | 每列指定 `key` 和 `label`，按需启用 `sortable`、`editable` 或 `resizable`。可调列的 `width` 默认为 160 px，支持拖动分隔线或用左右方向键调宽（64–4096 px）。 |
| `item-key` | String |  | `'id'` |  |
| `model-value` | String \| Number |  | `null` |  |
| `height` | Number \| String |  | `320` |  |
| `row-height` | Number |  | `40` |  |
| `filterable` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | 选中行的键 |
| `@update:items` | 提交修改后的新行数组，保持源数据顺序 |
| `@cell-edit` | 提交修改时返回 `{ index, key, value, row }`。`key` 是列键，`index` 是提交时该行在 `items` 中的索引，从 0 开始。 |
| `@sort` | 返回列键 `key` 和排序方向 `direction`（`asc` 或 `desc`） |
| `@column-resize` | 列宽调整完成后返回 `{ key, width }`（像素），不修改传入的列配置。拖动时按 Esc 取消。 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#dynamic: 'cell-' + col.key` | `{ row, value, index }` |
| `#empty` |  |

#### 示例

```vue
<FluentTableView v-model="selectedId" v-model:items="rows" item-key="id" filterable
  :columns="[{ key: 'name', label: '名称', sortable: true, editable: true, resizable: true }]" />
```

### FluentTimeline
**时间线**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `position` | String |  | `'left'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#dynamic: item-${index}` | `{ item }` |

#### 示例

```vue
<FluentTimeline :items="[{ title: 'Created', time: '09:00' }, { title: 'Saved', time: '09:30' }]" />
```

### FluentVirtualList
**虚拟列表**

只渲染可见的固定高度行及两侧缓冲行。默认插槽提供数据项和原始索引；调用 `scrollToIndex(index, "center")` 可将指定行滚动到视口中央。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `item-height` | Number |  | `40` |  |
| `height` | String \| Number |  | `320` |  |
| `item-key` | String \| Function |  | `'id'` |  |
| `overscan` | Number |  | `4` |  |
| `label` | String |  | `''` |  |
| `row-group` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@range-change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ item, index }` |
| `#empty` |  |

#### 实例成员

- `scrollToIndex`

#### 示例

```vue
<FluentVirtualList :items="rows" item-key="id" :item-height="36" :height="360">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item.name }}</template>
</FluentVirtualList>
```

## 媒体与系统

### FluentAnimatedIcon
**动画图标**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `animation` | String |  | `'bounce'` |  |
| `duration` | Number |  | `300` |  |
| `trigger` | String |  | `'hover'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@animation-start` | |
| `@animation-end` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentAnimatedIcon trigger="hover"><FluentIcon icon="heart-20-regular" /></FluentAnimatedIcon>
```

### FluentAnimatedVisualPlayer
**动画播放器**

按进度绘制插槽内容，或依次显示图片帧。用实例方法 `play(from, to, loop)` 播放 0–1 范围内的片段，例如 `play(1, 0)` 倒放。调用 `setProgress(value)` 会暂停并定位。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `frames` | Array |  | `() => []` |  |
| `duration` | Number |  | `1000` |  |
| `auto-play` | Boolean |  | `false` |  |
| `loop` | Boolean |  | `false` |  |
| `playback-rate` | Number |  | `1` |  |
| `alt` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@progress` | |
| `@playing-change` | |
| `@ended` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ progress, isPlaying, frameIndex }` |

#### 实例成员

- `play`
- `pause`
- `resume`
- `stop`
- `setProgress`
- `progress`
- `isPlaying`

#### 示例

```vue
<FluentAnimatedVisualPlayer :duration="2000" auto-play loop v-slot="{ progress }">
  <svg width="160" height="160" viewBox="0 0 160 160">
    <circle cx="80" cy="22" r="10" fill="currentColor"
      :transform="'rotate(' + progress * 360 + ' 80 80)'" />
  </svg>
</FluentAnimatedVisualPlayer>
```

### FluentBackToTop
**返回顶部**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `target` | String |  | `''` |  |
| `visibility-height` | Number |  | `300` |  |
| `right` | Number |  | `40` |  |
| `bottom` | Number |  | `40` |  |

#### 示例

```vue
<div id="chapters" style="height:160px;overflow:auto">
  <p v-for="n in 30" :key="n">Chapter {{ n }}</p>
</div>
<FluentBackToTop target="#chapters" :visibility-height="80" />
```

### FluentCanvas
**画布**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `background` | String |  | `'transparent'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentCanvas :width="220" :height="100" background="var(--bg-hover)">
  <FluentButton style="position:absolute;left:24px;top:16px">Save</FluentButton>
</FluentCanvas>
```

### FluentCaptureElement
**相机预览**

在 HTTPS 或 localhost 下，由按钮调用 `start()` 请求相机，成功后返回视频流，失败返回 `null`。调用 `capture()` 获取 PNG 数据地址。停止或卸载时只关闭组件自行申请的轨道。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `source` | Object |  | `null` |  |
| `constraints` | Object |  | `() => ({ video: true, audio: false })` |  |
| `mirror` | Boolean |  | `false` |  |
| `stretch` | String |  | `'uniform'` | 可选值: `uniform`, `uniformToFill`, `fill`, `none` |
| `muted` | Boolean |  | `true` |  |
| `label` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@started` | |
| `@stopped` | |
| `@error` | |
| `@captured` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 实例成员

- `start`
- `stop`
- `capture`

#### 示例

```vue
<FluentCaptureElement ref="camera" mirror @captured="photo = $event" @error="onError" />
<FluentButton @click="camera.start()">启动相机</FluentButton>
<FluentButton @click="camera.capture()">拍照</FluentButton>
<FluentButton @click="camera.stop()">停止</FluentButton>
```

### FluentFloatButton
**浮动按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String |  | `'add-20-regular'` |  |
| `position` | String |  | `'bottom-right'` |  |
| `menu-items` | Array |  | `() => []` |  |
| `aria-label` | String |  | `'浮动操作按钮'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |
| `@menu-click` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"kind":"Create…"})
</script>

<template>
  <FluentFloatButton aria-label="Create" :menu-items="[{ label: 'Folder' }, { label: 'File' }]"
    @menu-click="state.kind = $event.label" />
  <output>{{ state.kind }}</output>
</template>
```

### FluentIcon
**图标**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String | ✓ | — |  |
| `width` | Number \| String |  | `20` |  |
| `height` | Number \| String |  | `undefined` |  |
| `class-name` | String |  | `''` |  |

#### 示例

```vue
<FluentIcon icon="home-20-regular" :width="24" />
```

### FluentImage
**图片**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `alt` | String |  | `''` |  |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `fit` | String |  | `'contain'` |  |

#### 示例

```vue
<FluentImage src="/images/Cyrene01.webp" alt="Cyrene" :width="240" />
```

### FluentImageViewer
**图片查看器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `alt` | String |  | `''` |  |
| `caption` | String |  | `''` |  |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `fit` | String |  | `'contain'` |  |
| `clickable` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |
| `@load` | |
| `@error` | |

#### 示例

```vue
<FluentImageViewer src="/images/Cyrene01.webp" alt="Cyrene" :width="240" clickable />
```

### FluentInkCanvas
**手写画布**

使用鼠标、触控或压感笔书写。绑定值是笔画数组，点坐标相对于画布尺寸保存。调用 `toDataURL()` 可导出 PNG 数据地址。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` |  |
| `tool` | String |  | `'pen'` | 可选值: `pen`, `highlighter`, `eraser` |
| `color` | String |  | `'#0067c0'` |  |
| `size` | Number |  | `4` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@history-change` | |

#### 实例成员

- `undo`
- `redo`
- `clear`
- `toDataURL`

#### 示例

```vue
<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size" />
```

### FluentInkToolbar
**手写工具栏**

与画布共享画笔、颜色和粗细。画布的 `history-change` 事件提供撤销、重做状态；根据笔画数量单独设置 `can-clear`。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `tool` | String |  | `'pen'` | 可选值: `pen`, `highlighter`, `eraser` |
| `color` | String |  | `'#0067c0'` |  |
| `size` | Number |  | `4` |  |
| `can-undo` | Boolean |  | `false` |  |
| `can-redo` | Boolean |  | `false` |  |
| `can-clear` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `locale` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:tool` | |
| `@update:color` | |
| `@update:size` | |
| `@undo` | |
| `@redo` | |
| `@clear` | |

#### 示例

```vue
<FluentInkToolbar v-model:tool="tool" v-model:color="color" v-model:size="size"
  :can-undo="history.canUndo" :can-redo="history.canRedo" :can-clear="strokes.length > 0"
  @undo="canvas.undo()" @redo="canvas.redo()" @clear="canvas.clear()" />
<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size"
  @history-change="history = $event" />
```

### FluentAcrylic
**亚克力**

适合浮层和菜单。实时模糊背后的内容，再调整亮度、叠加着色与细微噪点。系统要求减少透明度或不支持背景滤镜时改用纯色。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `theme` | String |  | — | 继承主题，或指定 system、light、dark |
| `blur-amount` | Number |  | — | 背景模糊半径，默认 30px |
| `saturate` | Number |  | — | 饱和度倍率，1 为原色 |
| `tint-color` | String |  | — | 着色层颜色，默认随主题变化 |
| `tint-opacity` | Number |  | — | 着色不透明度，范围 0–1 |
| `luminosity-color` | String |  | — | 亮度层颜色，默认随主题变化 |
| `luminosity-opacity` | Number |  | — | 亮度层强度，范围 0–1，默认 0.35 |
| `noise-opacity` | Number |  | — | 噪点强度，默认 0.06，设为 0 关闭 |
| `fallback-color` | String |  | — | 回退时使用的不透明颜色 |
| `radius` | String |  | — | CSS 圆角半径 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentAcrylic :blur-amount="24" :tint-opacity="0.55" radius="8px">{{ title }}</FluentAcrylic>
```

### FluentMica
**云母**

用于应用窗口的不透明底层。只模糊应用壁纸，不采样后方控件。默认跟随窗口焦点，失焦时改用纯色。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `variant` | String |  | `'base'` | 标准云母或对比度更高的云母 Alt 可选值: `base`, `alt` |
| `theme` | String |  | — | 继承主题，或指定 system、light、dark |
| `wallpaper` | String |  | — | 云母背景图片地址或 CSS 渐变 |
| `active` | Boolean |  | `undefined` | 窗口是否激活；省略时自动跟随焦点 |
| `blur-amount` | Number |  | — | 壁纸模糊半径，默认 32px |
| `saturate` | Number |  | — | 饱和度倍率，1 为原色 |
| `tint-color` | String |  | — | 着色层颜色，默认随主题变化 |
| `tint-opacity` | Number |  | — | 着色不透明度，范围 0–1 |
| `fallback-color` | String |  | — | 回退时使用的不透明颜色 |
| `radius` | String |  | — | CSS 圆角半径 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentMica variant="alt" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMica>
```

### FluentLiquidGlass
**液态玻璃**

折射只作用于背景，前景内容保持清晰。浏览器支持背景模糊但不支持 SVG 位移时保留模糊；系统要求减少透明度时改用纯色。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `variant` | String |  | `'light'` | 玻璃着色样式 可选值: `light`, `dark`, `colored`, `accent`, `clear` |
| `blur` | Number |  | `3` | 背景模糊半径，单位为 px |
| `opacity` | Number |  | — | 着色不透明度，默认由 variant 决定 |
| `animated` | Boolean |  | `true` | 启用悬停和按下动画 |
| `accent-color` | String |  | `'var(--accent, #0078d4)'` | `accent` 变体使用的颜色 |
| `noise` | Boolean |  | `true` | 叠加细微颗粒 |
| `dispersion` | Boolean |  | `true` | 折射时分离颜色通道 |
| `refraction` | Boolean |  | `true` | 启用背景边缘折射 |
| `refraction-strength` | Number |  | `16` | 边缘最大位移，单位为 px |
| `dispersion-strength` | Number |  | `0.5` | 折射时的色散强度，范围为 0–1 |
| `pointer-tracking` | Boolean |  | `true` | 高光跟随指针 |
| `radius` | String |  | `''` | CSS 圆角半径 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentLiquidGlass variant="clear" radius="24px" :blur="2" :refraction-strength="16" :dispersion-strength="0.5">{{ title }}</FluentLiquidGlass>
```

### FluentMaterialBackdrop
**材质背景**

默认继承 FluentTheme 的主题和材质。云母使用应用提供的图片或 CSS 渐变；亚克力和液态玻璃采样背后的内容。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `material` | String \| Object |  | — | `solid`、`none`、`acrylic`、`mica`、`mica-alt`、`liquid-glass` 或 `MaterialConfig` 对象 |
| `theme` | String |  | `''` | 继承主题，或指定 system、light、dark |
| `wallpaper` | String |  | `''` | 云母背景图片地址或 CSS 渐变 |
| `radius` | String |  | `''` | CSS 圆角半径 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentMaterialBackdrop material="mica" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMaterialBackdrop>
```

### FluentMapControl
**地图**

使用本地 GeoJSON 绘制地图，无需密钥或在线底图。坐标按 `[经度, 纬度]` 排列，例如初始化 `center = [120, 30]`、`zoom = 11`。拖动或按方向键平移，按 +、− 或 Ctrl 加滚轮缩放。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `center` | Array |  | `() => [0, 0]` |  |
| `zoom` | Number |  | `2` |  |
| `min-zoom` | Number |  | `0` |  |
| `max-zoom` | Number |  | `20` |  |
| `geo-json` | Object |  | `null` |  |
| `markers` | Array |  | `() => []` |  |
| `route` | Array |  | `() => []` |  |
| `height` | Number \| String |  | `320` |  |
| `show-controls` | Boolean |  | `true` |  |
| `interactive` | Boolean |  | `true` |  |
| `aria-label` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:center` | |
| `@update:zoom` | |
| `@marker-click` | |
| `@map-click` | |

#### 实例成员

- `setView`
- `zoomIn`
- `zoomOut`

#### 示例

```vue
<FluentMapControl v-model:center="center" v-model:zoom="zoom" :geo-json="land"
  :markers="[{ position: [120, 30], label: '码头' }]"
  :route="[[120, 30], [120.05, 30.02]]" @marker-click="center = $event.position" />
```

### FluentMediaPlayer
**媒体播放器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `poster` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `artist` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `type` | String |  | `'auto'` |  |
| `fit` | String |  | `'contain'` |  |
| `width` | String \| Number |  | `'100%'` |  |
| `height` | String \| Number |  | `'auto'` |  |
| `max-width` | String \| Number |  | `'100%'` |  |
| `max-height` | String \| Number |  | `'75vh'` |  |
| `disable-animations` | Boolean |  | `false` |  |
| `autoplay` | Boolean |  | `false` |  |
| `loop` | Boolean |  | `false` |  |
| `muted` | Boolean |  | `false` |  |
| `volume` | Number |  | `1` |  |
| `playback-rate` | Number |  | `1` |  |
| `show-loop` | Boolean |  | `true` |  |
| `show-playback-rate` | Boolean |  | `true` |  |
| `show-picture-in-picture` | Boolean |  | `true` |  |
| `show-minimize` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@play` | |
| `@pause` | |
| `@ended` | |
| `@timeupdate` | |
| `@loadedmetadata` | |
| `@volumechange` | |
| `@ratechange` | |
| `@autoplayblocked` | |
| `@minimize` | |

#### 实例成员

- `el`
- `contentEl`
- `play`
- `pause`
- `seek`
- `minimize`
- `pauseInternalAnimation`
- `resumeInternalAnimation`

#### 示例

```vue
<FluentMediaPlayer src="/media.mp4" poster="/cover.webp" type="video" show-minimize @minimize="onMinimize" />
```

### FluentMediaPlayerElement
**媒体播放器元素**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `poster` | String |  | `''` |  |
| `autoplay` | Boolean |  | `false` |  |
| `loop` | Boolean |  | `false` |  |
| `muted` | Boolean |  | `false` |  |

#### 示例

```vue
<FluentMediaPlayerElement src="/loop.mp4" poster="/images/Cyrene01.webp" muted />
```

### FluentParallaxView
**视差视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `speed` | Number |  | `0.5` |  |
| `direction` | String |  | `'vertical'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentParallaxView :speed="0.35"><h2>Gallery</h2></FluentParallaxView>
```

### FluentPersonPicture
**人物图片**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `src` | String |  | `''` |  |
| `display-name` | String |  | `''` |  |
| `initials` | String |  | `''` |  |
| `size` | Number |  | `32` |  |
| `shape` | String |  | `'circle'` |  |

#### 示例

```vue
<FluentPersonPicture display-name="Ada Lovelace" :size="56" />
```

### FluentRichTextBlock
**富文本块**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `text` | String |  | `''` |  |
| `selectable` | Boolean |  | `false` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentRichTextBlock selectable>Saved as <strong>Notes.txt</strong></FluentRichTextBlock>
```

### FluentShape
**形状与线条**

使用 SVG 绘制图形。线段使用 x1、y1、x2、y2，多边形与折线使用 `points`，路径使用 `data`。填充可用 CSS 颜色或包含 `stops` 的径向渐变对象。图形传达信息时请设置 `label`。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `type` | String |  | `'rectangle'` | 可选值: `rectangle`, `ellipse`, `line`, `polygon`, `polyline`, `path` |
| `width` | Number \| String |  | `100` |  |
| `height` | Number \| String |  | `100` |  |
| `view-box` | String |  | `'0 0 100 100'` |  |
| `stretch` | String |  | `'uniform'` | 可选值: `fill`, `uniform`, `uniformToFill` |
| `fill` | String \| Object |  | `'none'` |  |
| `stroke` | String |  | `'currentColor'` |  |
| `stroke-thickness` | Number |  | `2` |  |
| `dash-array` | Array |  | `() => []` |  |
| `line-cap` | String |  | `'round'` | 可选值: `butt`, `round`, `square` |
| `radius` | Number |  | `0` |  |
| `x1` | Number |  | `0` |  |
| `y1` | Number |  | `50` |  |
| `x2` | Number |  | `100` |  |
| `y2` | Number |  | `50` |  |
| `points` | String |  | `''` |  |
| `data` | String |  | `''` |  |
| `label` | String |  | `''` |  |

#### 示例

```vue
<FluentShape type="ellipse" :width="96" :height="96" stroke="none"
  :fill="{ stops: [{ offset: 0, color: '#ffe6ac' }, { offset: 1, color: '#885dd6' }] }" />
<FluentShape type="line" :x1="5" :y1="85" :x2="95" :y2="15" :dash-array="[6, 3]" />
```

### FluentScrollViewer
**滚动查看器**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `horizontal` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@scroll` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentScrollViewer style="height:150px">
  <p v-for="n in 30" :key="n">Line {{ n }}</p>
</FluentScrollViewer>
```

### FluentScrollView
**缩放滚动视图**

为视口设置高度，使超出的内容可滚动。启用缩放后，按住 Ctrl 滚动鼠标滚轮可围绕指针缩放；视口聚焦时按 +、− 或 0 可放大、缩小或重置。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `horizontal-scroll-mode` | String |  | `'auto'` | 可选值: `auto`, `enabled`, `disabled` |
| `vertical-scroll-mode` | String |  | `'auto'` | 可选值: `auto`, `enabled`, `disabled` |
| `zoom-mode` | String |  | `'disabled'` | 可选值: `enabled`, `disabled` |
| `zoom-factor` | Number |  | `1` |  |
| `min-zoom-factor` | Number |  | `0.25` |  |
| `max-zoom-factor` | Number |  | `4` |  |
| `label` | String |  | `''` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:zoom-factor` | |
| `@view-changed` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 实例成员

- `viewport`
- `scrollTo`
- `scrollBy`
- `zoomTo`
- `zoomBy`

#### 示例

```vue
<FluentScrollView v-model:zoom-factor="zoom" zoom-mode="enabled" style="height: 240px"><img :src="src" :alt="title" /></FluentScrollView>
```

### FluentScrollBar
**滚动条**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `orientation` | String |  | `'vertical'` |  |
| `value` | Number |  | `0` |  |
| `minimum` | Number |  | `0` |  |
| `maximum` | Number |  | `100` |  |
| `viewport-size` | Number |  | `0` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:value` | |
| `@scroll` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"offset":20})
</script>

<template>
  <FluentScrollBar v-model:value="state.offset" orientation="horizontal" :viewport-size="25" style="width:240px" />
  <output>{{ Math.round(state.offset) }}</output>
</template>
```

### FluentAnnotatedScrollBar
**分区滚动条**

用 `{ label, offset }` 标记分区，偏移量以像素为单位。点击标签可跳转，悬停在轨道上可预览分区。目标可以是 CSS 选择器、滚动元素或 FluentScrollView 实例。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `target` | String \| Object |  | `null` |  |
| `labels` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `small-change` | Number |  | `40` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@scroll` | |
| `@label-click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#detail` | `{ offset, label }` |

#### 示例

```vue
<FluentAnnotatedScrollBar target="#chapters" style="height: 240px"
  :labels="[{ label: 'A', offset: 0 }, { label: 'B', offset: 480 }]" />
```

### FluentSwipeControl
**滑动控制**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `left-actions` | Array |  | `() => []` |  |
| `right-actions` | Array |  | `() => []` |  |
| `threshold` | Number |  | `80` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@action` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"archived":false})
</script>

<template>
  <FluentSwipeControl :right-actions="[{ id: 'archive', label: 'Archive' }]" @action="state.archived = true">
    {{ state.archived ? 'Archived' : 'Swipe left' }}
  </FluentSwipeControl>
</template>
```

### FluentPullToRefresh
**下拉刷新**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `threshold` | Number |  | `80` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@refresh` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"count":0})
</script>

<template>
  <FluentPullToRefresh @refresh="done => { state.count++; done() }">
    Pull down to refresh · {{ state.count }}
  </FluentPullToRefresh>
</template>
```

### FluentTabView
**标签视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `tabs` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `vertical` | Boolean |  | `false` |  |
| `closable` | Boolean |  | `false` |  |
| `scrollable` | Boolean |  | `true` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | `{ activeIndex }` |

#### 示例

```vue
<FluentTabView v-model="active" :tabs="tabs">
  <template #default="{ activeIndex }">{{ tabs[activeIndex].label }}</template>
</FluentTabView>
```

### FluentTitleBar
**标题栏**

设置 `show-window-controls` 可显示最小化、最大化和关闭按钮。按钮只发出事件，由桌面宿主执行窗口操作。网页预览可设置 `:draggable="false"` 关闭宿主拖动区域。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `draggable` | Boolean |  | `true` |  |
| `show-window-controls` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@minimize` | |
| `@maximize` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"action":""})
</script>

<template>
  <FluentTitleBar :draggable="false" show-window-controls style="width:100%"
    @minimize="state.action = 'minimize'" @maximize="state.action = 'maximize'" @close="state.action = 'close'">
    Notes.txt
  </FluentTitleBar>
  <output aria-live="polite">{{ state.action }}</output>
</template>
```

### FluentToggle
**切换**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#label` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"enabled":false})
</script>

<template>
  <FluentToggle v-model="state.enabled" label="Sync" />
</template>
```

### FluentVariableSizedWrapGrid
**可变尺寸网格**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `item-width` | Number |  | `100` |  |
| `item-height` | Number |  | `100` |  |
| `orientation` | String |  | `'horizontal'` | 可选值: `horizontal`, `vertical` |
| `horizontal-children-alignment` | String |  | `'left'` |  |
| `vertical-children-alignment` | String |  | `'top'` |  |
| `padding` | String \| Number |  | `0` |  |
| `maximum-rows-or-columns` | Number |  | `0` |  |
| `spacing` | Number |  | `8` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentVariableSizedWrapGrid :item-width="80" :item-height="44" :spacing="8">
  <FluentButton v-for="n in 6" :key="n">{{ n }}</FluentButton>
</FluentVariableSizedWrapGrid>
```

### FluentViewbox
**视图框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `stretch` | String |  | `'uniform'` | 可选值: `none`, `fill`, `uniform`, `uniformToFill`, `uniform-to-fill` |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentViewbox :width="160" :height="90" stretch="uniform"><span>Fluent</span></FluentViewbox>
```

### FluentWatermark
**水印**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `text` | String |  | `''` |  |
| `font` | String |  | `'16px Segoe UI'` |  |
| `color` | String |  | `'rgba(0, 0, 0, 0.1)'` |  |
| `rotate` | Number |  | `-22` |  |
| `gap` | Array |  | `() => [100, 100]` |  |
| `offset` | Array |  | `() => [0, 0]` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentWatermark text="Draft"><div style="width:250px;height:160px">Project notes</div></FluentWatermark>
```

### FullscreenToggle
**全屏切换**

#### 示例

```vue
<FullscreenToggle />
```

### SplashScreen
**启动画面**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `logo` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `show-progress` | Boolean |  | `true` |  |
| `duration` | Number |  | `0` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@done` | |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"open":false})
</script>

<template>
  <FluentButton @click="state.open = true">Launch</FluentButton>
  <SplashScreen v-model="state.open" title="Notes" :duration="1500" />
</template>
```

### FluentTheme
**主题**

为后代组件提供主题、材质和日期显示语言。主题可设为 system、light 或 dark。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `theme` | String |  | `'system'` | 继承主题，或指定 system、light、dark |
| `material` | String \| Object |  | `'acrylic'` | `solid`、`none`、`acrylic`、`mica`、`mica-alt`、`liquid-glass` 或 `MaterialConfig` 对象 |
| `wallpaper` | String |  | `''` | 云母背景图片地址或 CSS 渐变 |
| `accent-color` | String |  | `''` |  |
| `locale` | String |  | `'zh-CN'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@theme-change` | 当前生效的主题：`light` 或 `dark` |
| `@material-change` | 新的材质名称或配置对象 |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentTheme theme="system" material="acrylic" locale="zh-CN"><App /></FluentTheme>
```

### FluentThemeWrapper
**局部主题**

为局部内容和关联的弹出菜单设置主题与强调色，不添加背景材质。默认跟随系统深浅色。需要材质或语言配置时使用 `FluentTheme`。

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `theme` | String |  | `'system'` | 可选值: `light`, `dark`, `system` |
| `accent-color` | String |  | `''` |  |
| `font-family` | String |  | `''` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` |  |

#### 示例

```vue
<FluentThemeWrapper theme="dark" accent-color="#7952b3"><FluentButton>保存</FluentButton></FluentThemeWrapper>
```

## 其他

### FluentControlExample
**控件示例**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `header-text` | String |  | `''` |  |
| `theme` | String |  | `'light'` |  |
| `source-code` | String |  | `''` |  |
| `show-source-code` | Boolean |  | `true` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#example` |  |
| `#default` |  |
| `#options` |  |

#### 示例

```vue
<FluentControlExample header-text="Button">
  <template #example><FluentButton>Save</FluentButton></template>
</FluentControlExample>
```

### FluentAppBarButton
**应用栏按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `compact` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@click` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#icon` |  |

#### 示例

```vue
<FluentAppBarButton icon="save-20-regular" label="Save" />
```

### FluentAppBarSeparator
**应用栏分隔符**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `compact` | Boolean |  | `false` |  |

#### 示例

```vue
<FluentSpace>
  <FluentAppBarButton label="Save" />
  <FluentAppBarSeparator />
  <FluentAppBarButton label="Print" />
</FluentSpace>
```

### FluentAppBarToggleButton
**应用栏切换按钮**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `model-value` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `compact` | Boolean |  | `false` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#icon` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"pinned":false})
</script>

<template>
  <FluentAppBarToggleButton v-model="state.pinned" icon="pin-20-regular" label="Pin" />
</template>
```

### FluentSplitView
**分割视图**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `pane-width` | Number \| String |  | `250` |  |
| `is-pane-open` | Boolean |  | `true` |  |
| `pane-placement` | String |  | `'left'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#pane` |  |
| `#default` |  |

#### 示例

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"open":true})
</script>

<template>
  <FluentSplitView :pane-width="112" :is-pane-open="state.open" style="height:160px;width:100%">
    <template #pane>Folders</template>
    <FluentButton @click="state.open = !state.open">Toggle pane</FluentButton>
  </FluentSplitView>
</template>
```

### SecondarySidebarMenu
**侧边栏菜单**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `open` | Boolean |  | `false` |  |
| `collapsed` | Boolean |  | `false` |  |
| `items` | Array | ✓ | — |  |
| `back-label` | String |  | `'Back'` |  |
| `initial-route` | String \| Object |  | `null` |  |
| `navigate-on-open` | Boolean |  | `false` |  |
| `logo-src` | String |  | `''` |  |
| `brand-title` | String |  | `'Vue Fluent Widgets'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@back` | |
| `@toggle-collapse` | |
| `@navigate` | |

#### 示例

```vue
<SecondarySidebarMenu open :items="[{ id: 'home', label: 'Home', to: '/' }]" />
```
