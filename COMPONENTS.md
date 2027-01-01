# Vue Fluent Widgets 组件文档

Vue 3 Fluent Design 组件库完整 API 文档。包含所有公开组件的 Props、Events、Slots 和示例代码。

**安装：** `npm i vue-fluent-widgets`

**样式：** `import 'vue-fluent-widgets/style.css'`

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
  - [FluentHyperlinkButton](#fluenthyperlinkbutton)
  - [FluentInput](#fluentinput)
  - [FluentListBox](#fluentlistbox)
  - [FluentNumberBox](#fluentnumberbox)
  - [FluentPasswordBox](#fluentpasswordbox)
  - [FluentRadioButton](#fluentradiobutton)
  - [FluentRadioButtons](#fluentradiobuttons)
  - [FluentRepeatButton](#fluentrepeatbutton)
  - [FluentRichEditBox](#fluentricheditbox)
  - [FluentSegmented](#fluentsegmented)
  - [FluentSelect](#fluentselect)
  - [FluentSlider](#fluentslider)
  - [FluentSplitButton](#fluentsplitbutton)
  - [FluentTextBox](#fluenttextbox)
  - [FluentToggleButton](#fluenttogglebutton)
  - [FluentToggleSwitch](#fluenttoggleswitch)
  - [FluentToggleSplitButton](#fluenttogglesplitbutton)
  - [FluentRating](#fluentrating)
- **布局与内容**
  - [FluentCard](#fluentcard)
  - [FluentCol](#fluentcol)
  - [FluentDivider](#fluentdivider)
  - [FluentExpander](#fluentexpander)
  - [FluentGrid](#fluentgrid)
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
  - [FluentMenuFlyout](#fluentmenuflyout)
  - [FluentCommandBarFlyout](#fluentcommandbarflyout)
- **导航**
  - [FluentBreadcrumbBar](#fluentbreadcrumbbar)
  - [FluentCommandBar](#fluentcommandbar)
  - [FluentDrawer](#fluentdrawer)
  - [FluentMenuBar](#fluentmenubar)
  - [FluentNavigationView](#fluentnavigationview)
  - [FluentSelectorBar](#fluentselectorbar)
  - [FluentSelectorBarItem](#fluentselectorbaritem)
  - [FluentTreeView](#fluenttreeview)
- **集合与数据**
  - [FluentDataGrid](#fluentdatagrid)
  - [FluentDescriptions](#fluentdescriptions)
  - [FluentFlipView](#fluentflipview)
  - [FluentGridView](#fluentgridview)
  - [FluentHorizontalScrollContainer](#fluenthorizontalscrollcontainer)
  - [FluentItemsRepeater](#fluentitemsrepeater)
  - [FluentItemsView](#fluentitemsview)
  - [FluentListView](#fluentlistview)
  - [FluentPipsPager](#fluentpipspager)
  - [FluentSemanticZoom](#fluentsemanticzoom)
  - [FluentStatistics](#fluentstatistics)
  - [FluentTimeline](#fluenttimeline)
- **媒体与系统**
  - [FluentAnimatedIcon](#fluentanimatedicon)
  - [FluentBackToTop](#fluentbacktotop)
  - [FluentCanvas](#fluentcanvas)
  - [FluentFloatButton](#fluentfloatbutton)
  - [FluentIcon](#fluenticon)
  - [FluentImage](#fluentimage)
  - [FluentImageViewer](#fluentimageviewer)
  - [FluentAcrylic](#fluentacrylic)
  - [FluentMica](#fluentmica)
  - [FluentLiquidGlass](#fluentliquidglass)
  - [FluentMaterialBackdrop](#fluentmaterialbackdrop)
  - [FluentMediaPlayer](#fluentmediaplayer)
  - [FluentMediaPlayerElement](#fluentmediaplayerelement)
  - [FluentParallaxView](#fluentparallaxview)
  - [FluentPersonPicture](#fluentpersonpicture)
  - [FluentRichTextBlock](#fluentrichtextblock)
  - [FluentScrollViewer](#fluentscrollviewer)
  - [FluentScrollBar](#fluentscrollbar)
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
| `#suggestion` | |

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
| `#default` | |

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
| `#default` | |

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
| `#item` | |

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
| `#default` | |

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
| `#default` | |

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
| `#prefix` | |
| `#suffix` | |

#### 实例方法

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
| `#item` | |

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
| `#default` | |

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
| `#option` | |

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
| `#default` | |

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
| `#prefix` | |
| `#suffix` | |

#### 实例方法

- `focus`
- `blur`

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
| `#icon` | |
| `#default` | |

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
<FluentToggleSplitButton v-model="checked" label="Bold" :items="items" />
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

## 布局与内容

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
| `#default` | |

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
| `#default` | |

### FluentDivider
**分隔线**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `orientation` | String |  | `'horizontal'` |  |
| `inset` | Boolean |  | `false` |  |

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
| `#default` | |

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
| `#default` | |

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
| `#actions` | |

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
| `#default` | |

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
| `#default` | |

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
| `#action` | |
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#dynamic: modelValue` | |

#### 示例

```vue
<FluentTabs v-model="active" :tabs="tabs"><template #tab-0>面板内容</template></FluentTabs>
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
| `#dynamic: `tab-${selectedIndex}`` | |
| `#default` | |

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
| `#default` | |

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
| `#default` | |
| `#footer` | |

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
| `#action` | |

### FluentInfoBadge
**信息徽章**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `value` | Number \| String |  | `null` |  |
| `severity` | String |  | `'attention'` |  |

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
| `#default` | |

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
| `#icon` | |
| `#default` | |
| `#footer` | |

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
| `#default` | |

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
| `#action` | |

### FluentSkeleton
**骨架屏**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `width` | String \| Number |  | `'100%'` |  |
| `height` | String \| Number |  | `'16px'` |  |
| `shape` | String |  | `'rect'` |  |
| `animated` | Boolean |  | `true` |  |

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
| `#default` | |
| `#actions` | |

### FluentToast
**消息提示**

#### 实例方法

- `add`
- `remove`

#### 示例

```vue
<FluentToast ref="toast" />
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
| `#default` | |
| `#content` | |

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
| `#trigger` | |
| `#default` | |
| `#footer` | |

### FluentMenuFlyout
**弹出菜单**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `placement` | String |  | `'bottom-start'` |  |

#### Events

| 事件名 | 说明 |
|---|---|
| `@update:model-value` | |
| `@select` | |
| `@open` | |
| `@close` | |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#trigger` | |

#### 示例

```vue
<FluentMenuFlyout :items="items" @select="onSelect"><template #trigger><FluentButton>Menu</FluentButton></template></FluentMenuFlyout>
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
| `#trigger` | |

#### 示例

```vue
<FluentCommandBarFlyout :commands="commands" @command="onCommand"><template #trigger><FluentButton>Commands</FluentButton></template></FluentCommandBarFlyout>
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

### FluentCommandBar
**命令栏**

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
| `#header` | |
| `#default` | |
| `#footer` | |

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
| `#footer` | |
| `#default` | |

### FluentSelectorBar
**选择器栏**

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

### FluentSelectorBarItem
**选择器栏项目**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `item-key` | String \| Number | ✓ | — |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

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
| `#toolbar` | |
| `#dynamic: `cell-${column.key}`` | |
| `#actions` | |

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
| `#dynamic: item.key || `item-${index}`` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#header` | |
| `#group-header` | |
| `#default` | |

#### 示例

```vue
<FluentListView :items="items"><template #default="{ item }"><YourRow :item="item" /></template></FluentListView>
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
| `#zoomed-in` | |
| `#zoomed-out` | |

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
| `#dynamic: `item-${index}`` | |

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
| `#default` | |

### FluentBackToTop
**返回顶部**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `target` | String |  | `''` |  |
| `visibility-height` | Number |  | `300` |  |
| `right` | Number |  | `40` |  |
| `bottom` | Number |  | `40` |  |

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
| `#default` | |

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

### FluentIcon
**图标**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `icon` | String | ✓ | — |  |
| `width` | Number \| String |  | `20` |  |
| `height` | Number \| String |  | `undefined` |  |
| `class-name` | String |  | `''` |  |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

#### 示例

```vue
<FluentMaterialBackdrop material="mica" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMaterialBackdrop>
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

#### 实例方法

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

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
| `#default` | |

### FluentTitleBar
**标题栏**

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
| `#default` | |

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
| `#label` | |

### FluentVariableSizedWrapGrid
**可变尺寸网格**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `item-width` | Number |  | `100` |  |
| `item-height` | Number |  | `100` |  |
| `orientation` | String |  | `'horizontal'` |  |
| `horizontal-children-alignment` | String |  | `'left'` |  |
| `vertical-children-alignment` | String |  | `'top'` |  |
| `padding` | String \| Number |  | `0` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | |

### FluentViewbox
**视图框**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `stretch` | String |  | `'uniform'` |  |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |

#### Slots

| 插槽名 | 说明 |
|---|---|
| `#default` | |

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
| `#default` | |

### FullscreenToggle
**全屏切换**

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
| `#default` | |

#### 示例

```vue
<FluentTheme theme="system" material="acrylic" locale="en-US"><App /></FluentTheme>
```

## 其他

### FluentControlExample
**FluentControlExample**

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
| `#example` | |
| `#default` | |
| `#options` | |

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
| `#icon` | |

### FluentAppBarSeparator
**应用栏分隔符**

#### Props

| Prop | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `compact` | Boolean |  | `false` |  |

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
| `#icon` | |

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
| `#pane` | |
| `#default` | |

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
