# Vue Fluent Widgets Component Reference

Complete API reference for the Vue 3 Fluent Design component library. Includes Props, Events, Slots, and examples for all public components.

**Install:** `npm i vue-fluent-widgets`

**Styles:** `import 'vue-fluent-widgets/style.css'`

## WinUI 3 coverage

This library adapts interactions from the [WinUI Gallery](https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/SampleSupport/Data/ControlInfoData.json) for Vue in the browser. The gallery also includes platform features and design guidance, so not every sample maps to a component.

- **Common controls**: Use `FluentRating` for RatingControl and `FluentPullToRefresh` for pull-to-refresh. Choose `FluentScrollView` for zooming or `FluentScrollViewer` for basic scrolling.
- **[Experimental controls](https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=experimental)**: The web versions of PagerControl, TableView, Chart, WrapPanel, InkCanvas and InkToolbar cover common interactions. See each component’s API below for supported features.
- **Media**: `FluentAnimatedVisualPlayer` animates a scoped slot or a sequence of images. `FluentMapControl` displays local GeoJSON, routes and markers without an online map service.
- **Commands**: Use `createStandardCommand` for StandardUICommand and `createCommand` for XamlUICommand. Supply the action as a callback; see [FluentCommandBar](#fluentcommandbar).
- **Shapes**: Use the shape type and fill options on [FluentShape](#fluentshape) for Shape, Line and RadialGradientBrush.
- **Motion**: Use [FluentPageTransition](#fluentpagetransition) for page navigation, [FluentConnectedAnimation](#fluentconnectedanimation) for shared elements and [FluentParallaxView](#fluentparallaxview) for scroll parallax.
- **File selection**: [FluentFilePicker](#fluentfilepicker) returns an array of local files filtered by `accept` after picking or dropping files or folders.
- **Extensions**: Use `FluentVirtualList` for long lists, `FluentRangeSlider` for ranges, `FluentTagInput` for tags and `FluentSearchBox` for search. `FluentCaptureElement` uses browser MediaStreams for camera previews and snapshots.
- **Native host**: Window, AppWindow, JumpList and WebView2 require a Windows host. This library does not expose those system APIs.

---

## Table of Contents

- **Basic Input**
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
- **Layout & Content**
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
- **Feedback & Status**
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
- **Navigation**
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
- **Collections & Data**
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
- **Media & System**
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
- **Other**
  - [FluentControlExample](#fluentcontrolexample)
  - [FluentAppBarButton](#fluentappbarbutton)
  - [FluentAppBarSeparator](#fluentappbarseparator)
  - [FluentAppBarToggleButton](#fluentappbartogglebutton)
  - [FluentSplitView](#fluentsplitview)
  - [SecondarySidebarMenu](#secondarysidebarmenu)

---

## Basic Input

### FluentAutoSuggestBox

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@select` | |
| `@search` | |
| `@focus` | |
| `@blur` | |

#### Slots

| Slot | Description |
|---|---|
| `#suggestion` | `{ suggestion }` |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `variant` | String |  | `'primary'` | Options: `primary`, `secondary`, `subtle`, `danger` |
| `size` | String |  | `'md'` | Options: `sm`, `md`, `lg` |
| `icon-only` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentButton variant="primary">Save</FluentButton>
```

### FluentCalendarDatePicker

Selecting a day in the popup commits the date. Select the same day again to clear the value to `''`. Click the heading or press Ctrl + ↑ to browse months, then years. Press Ctrl + ↓ to zoom back in.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String |  | `''` | Date format: `YYYY-MM-DD` |
| `label` | String |  | `''` | Field label |
| `placeholder` | String |  | — | Prompt when no date is selected |
| `disabled` | Boolean |  | `false` | Disable the control |
| `min` | String |  | `''` | First selectable date, inclusive |
| `max` | String |  | `''` | Last selectable date, inclusive |
| `error` | String |  | `''` | Validation error |
| `description` | String |  | `''` | Supporting text below the field |
| `locale` | String |  | `''` | Defaults to the locale from `FluentTheme` |
| `first-day-of-week` | Number |  | `0` | 0 for Sunday through 6 for Saturday |
| `is-today-highlighted` | Boolean |  | `true` | Highlight today on the calendar |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Update the model on selection or clearing |
| `@change` | The selected date, or `''` when cleared |

#### Example

```vue
<FluentCalendarDatePicker v-model="date" :first-day-of-week="1" />
```

### FluentCalendarView

An inline calendar. Bind a date string in single mode and select the same day again to clear the value to `''`. Multiple and range modes use an array of strings. A range starts with one date and becomes two chronologically ordered endpoints on the next selection.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String \| Array |  | `''` | A `YYYY-MM-DD` string for single selection, or an array of date strings for multiple dates or a range. |
| `selection-mode` | String |  | `'single'` | In `none` mode, you can browse pages without changing the bound value. Options: `none`, `single`, `multiple`, `range` |
| `disabled` | Boolean |  | `false` | Disable the control |
| `min` | String |  | `''` | First selectable date, inclusive |
| `max` | String |  | `''` | Last selectable date, inclusive |
| `locale` | String |  | `''` | Defaults to the locale from `FluentTheme` |
| `first-day-of-week` | Number |  | `0` | 0 for Sunday through 6 for Saturday |
| `is-today-highlighted` | Boolean |  | `true` | Highlight today on the calendar |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Update the selection unless the mode is `none` |
| `@change` | The new date string or array, including the first endpoint of a pending range |

#### Example

```vue
<FluentCalendarView v-model="range" selection-mode="range" :first-day-of-week="1" />
```

### FluentCheckBox

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean \| NullLiteral |  | `undefined` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `indeterminate` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String |  | `'#0078d4'` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `show-presets` | Boolean |  | `true` |  |
| `error` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#item` | `{ item }` |

#### Example

```vue
<FluentComboBox :items="items" model-value="design" label="Team" />
```

### FluentDatePicker

Use Left and Right to switch wheels and Up and Down to adjust the date. Press Enter or select the check mark to commit, or Esc to cancel. The model retains a full date even when a column is hidden.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String |  | `''` | Date format: `YYYY-MM-DD` |
| `label` | String |  | `''` | Field label |
| `placeholder` | String |  | `''` | Prompt when no date is selected |
| `min` | String |  | `''` | First selectable date, inclusive |
| `max` | String |  | `''` | Last selectable date, inclusive |
| `disabled` | Boolean |  | `false` | Disable the control |
| `error` | String |  | `''` | Validation error |
| `description` | String |  | `''` | Supporting text below the field |
| `locale` | String |  | `''` | Defaults to the locale from `FluentTheme` |
| `year-visible` | Boolean |  | `true` | Show the year column |
| `month-visible` | Boolean |  | `true` | Show the month column |
| `day-visible` | Boolean |  | `true` | Show the day column |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Update the model when a new date is confirmed |
| `@change` | Emitted on a new confirmed date, never on scrolling or cancellation. |

#### Example

```vue
<FluentDatePicker v-model="date" min="2024-01-01" :day-visible="false" />
```

### FluentTimePicker

The custom time picker panel is teleported to the document body to avoid clipping by parent containers.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String |  | `''` | `HH:mm`, or `HH:mm:ss` with seconds enabled |
| `label` | String |  | `''` | Label |
| `placeholder` | String |  | `'选择时间'` | Placeholder for an empty value |
| `disabled` | Boolean |  | `false` | Disable the picker |
| `show-seconds` | Boolean |  | `false` | Show the seconds column |
| `minute-step` | Number |  | `1` | Minute increment |
| `error` | String |  | `''` | Error message |
| `description` | String |  | `''` | Supporting text |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Update the bound time |
| `@change` | Commit the time on confirmation |

#### Example

```vue
<FluentTimePicker v-model="time" :minute-step="5" />
```

### FluentDropDownButton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@select` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

Bind `v-model` to a `File[]`. The picker applies `accept` to both chosen and dropped files. Single selection takes the first match; `multiple` or `directory` keeps all matches. Matches replace the previous list. If none match, the picker shows a message, keeps the previous selection and does not emit `change`.

Folder mode requires `directory` and browser support for `webkitdirectory`. The picker scans subfolders only when the browser supplies a directory entry through `webkitGetAsEntry()` on drop. It also accepts dropped files with a `webkitRelativePath` and ignores loose files without one. Empty folders and read errors leave the previous selection intact. Without `webkitdirectory`, the picker falls back to multiple file selection.

Call `open()` from a click handler to show the picker and `clear()` to reset the selection. The component does not upload files.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` | Selected files as a `File[]`, or `[]` when empty |
| `multiple` | Boolean |  | `false` | Allow multiple files per selection or drop |
| `directory` | Boolean |  | `false` | Select or drop a folder without setting `multiple`. Read each relative path from `file.webkitRelativePath`. |
| `disabled` | Boolean |  | `false` | Disable picking, dropping and clearing files |
| `accept` | String |  | `''` | Comma-separated extensions, MIME types or wildcards, e.g. `.txt,application/pdf,image/*`. Any case-insensitive match is accepted. |
| `label` | String |  | `''` | Picker label |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Update the bound file array after picking or clearing files |
| `@change` | The new `File[]` selection, or `[]` when cleared |
| `@cancel` | The browser reports cancellation. The previous selection is preserved. |

#### Exposed

- `open`
- `clear`

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `href` | String |  | `''` |  |
| `target` | String |  | `'_self'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentHyperlinkButton href="https://vuejs.org/" label="Vue" target="_blank" />
```

### FluentInput

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@enter` | |

#### Slots

| Slot | Description |
|---|---|
| `#prefix` |  |
| `#suffix` |  |

#### Exposed

- `focus`

#### Example

```vue
<FluentInput v-model="value" label="Name"><template #prefix>🔎</template></FluentInput>
```

### FluentListBox

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Object \| String \| Number \| Boolean \| Array |  | `null` |  |
| `selected-index` | Number |  | `-1` |  |
| `multiple` | Boolean |  | `false` |  |
| `label-key` | String |  | `'label'` |  |
| `value-key` | String |  | `'value'` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@update:selected-index` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#item` | `{ item, index }` |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String \| Number \| Boolean \| Object |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `selected-index` | Number |  | `undefined` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@update:selected-index` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String \| Number \| Object |  | `null` |  |
| `items` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `label-key` | String |  | `'label'` |  |
| `value-key` | String |  | `'value'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

```vue
<FluentRadioButtons v-model="value" :items="options" />
```

### FluentRangeSlider

Bind both thumbs to a `[lower, upper]` pair. Set the bounds and increment with `min`, `max` and `step`.

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

```vue
<FluentRangeSlider v-model="priceRange" :min="0" :max="500" :step="5" show-value />
```

### FluentRepeatButton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `delay` | Number |  | `500` |  |
| `interval` | Number |  | `100` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |

#### Example

```vue
<FluentRichEditBox v-model="content" label="Content" />
```

### FluentSearchBox

Press Enter or the submit button to emit `submit`, or Escape to clear. IME composition does not submit. Use `loading` to block repeated submissions and `show-empty` for no results.

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@input` | |
| `@submit` | |
| `@clear` | |
| `@focus` | |
| `@blur` | |

#### Slots

| Slot | Description |
|---|---|
| `#leading` |  |
| `#trailing` |  |
| `#empty` |  |

#### Exposed

- `focus`
- `blur`
- `submit`
- `clear`

#### Example

```vue
<FluentSearchBox v-model="query" show-submit :loading="loading" @submit="search" />
```

### FluentSegmented

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | String \| Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String \| Number |  | `''` |  |
| `options` | Array |  | `() => []` |  |
| `placeholder` | String |  | `'请选择'` |  |
| `disabled` | Boolean |  | `false` |  |
| `width` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `error` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#option` | `{ option }` |

#### Example

```vue
<FluentSelect v-model="value" :options="options" label="City" />
```

### FluentSlider

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |
| `@select` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

Bind tags to an array of strings. Press Enter to add a tag. Use `max-tags` to cap the number of tags, or 0 for no limit.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` |  |
| `max-tags` | Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `placeholder` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@add` | |
| `@remove` | |

#### Example

```vue
<FluentTagInput v-model="tags" :max-tags="6" label="Tags" />
```

### FluentTextBox

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@focus` | |
| `@blur` | |
| `@keydown` | |
| `@clear` | |

#### Slots

| Slot | Description |
|---|---|
| `#prefix` |  |
| `#suffix` |  |

#### Exposed

- `focus`
- `blur`

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `checked` | Boolean |  | `undefined` |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `variant` | String |  | `'secondary'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@update:checked` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#icon` |  |
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `items` | Array |  | `() => []` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@select` | |

#### Example

```vue
<FluentToggleSplitButton v-model="checked" label="Bold" :items="items" />
```

### FluentRating

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

```vue
<script setup>
import { reactive } from 'vue'
const state = reactive({"stars":4})
</script>

<template>
  <FluentRating v-model="state.stars" caption="Rate this article" />
</template>
```

## Layout & Content

### FluentBorder

Frame content with a border and background, clipping it to rounded corners. Use numbers in pixels or CSS lengths for thickness, radius and padding.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `background` | String |  | `'transparent'` |  |
| `border-brush` | String |  | `'var(--border-strong)'` |  |
| `border-thickness` | Number \| String |  | `1` |  |
| `corner-radius` | Number \| String |  | `0` |  |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentBorder :corner-radius="8" :padding="16" border-brush="var(--accent)">{{ title }}</FluentBorder>
```

### FluentCard

Cards inherit the material from FluentTheme. Override the background with a material name or a MaterialConfig object.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `hoverable` | Boolean |  | `false` |  |
| `material` | String \| Object |  | — | `solid`, `none`, `acrylic`, `mica`, `mica-alt`, `liquid-glass` or a `MaterialConfig` object |
| `wallpaper` | String |  | `''` | Image URL or CSS gradient for mica |

#### Events

| Event | Description |
|---|---|
| `@click` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentCard :material="{ type: 'acrylic', blurAmount: 18, tintOpacity: 0.6 }">{{ title }}</FluentCard>
```

### FluentCol

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `span` | Number |  | `24` |  |
| `offset` | Number |  | `0` |  |
| `push` | Number |  | `0` |  |
| `pull` | Number |  | `0` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentRow :gutter="12">
  <FluentCol :span="8">Files</FluentCol>
  <FluentCol :span="16">Preview</FluentCol>
</FluentRow>
```

### FluentDivider

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `orientation` | String |  | `'horizontal'` |  |
| `inset` | Boolean |  | `false` |  |

#### Example

```vue
<FluentStackPanel>Today<FluentDivider />Yesterday</FluentStackPanel>
```

### FluentExpander

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `header` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `expand-up` | Boolean |  | `false` |  |
| `model-value` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@expand` | |
| `@collapse` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `columns` | Number \| String |  | `1` |  |
| `rows` | Number \| String |  | `'auto'` |  |
| `column-spacing` | Number |  | `0` |  |
| `row-spacing` | Number |  | `0` |  |
| `padding` | String \| Number |  | `0` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentGrid :columns="2" :column-spacing="12">
  <FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton>
</FluentGrid>
```

### FluentLayoutPanel

Pass a style object to `layout`, or a function that returns styles based on the panel’s `{ width, height }`. The default slot also receives these dimensions.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `layout` | Object \| Function |  | `() => ({})` |  |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ width, height }` |

#### Example

```vue
<FluentLayoutPanel :layout="({ width }) => ({ gridTemplateColumns: width > 480 ? '1fr 1fr' : '1fr' })">
  <span v-for="name in names" :key="name">{{ name }}</span>
</FluentLayoutPanel>
```

### FluentPageHeader

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |

#### Slots

| Slot | Description |
|---|---|
| `#actions` |  |

#### Example

```vue
<FluentPageHeader title="Downloads" description="Recently saved files" />
```

### FluentRelativePanel

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `padding` | String \| Number |  | `0` |  |
| `background` | String |  | `'transparent'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentRelativePanel :padding="24" background="var(--bg-hover)">
  Notes.txt
  <FluentInfoBadge :value="2" style="position:absolute;right:0;top:0" />
</FluentRelativePanel>
```

### FluentRow

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `gutter` | Number \| Array |  | `0` |  |
| `justify` | String |  | `'start'` |  |
| `align` | String |  | `'top'` |  |
| `wrap` | Boolean |  | `true` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentRow :gutter="12">
  <FluentCol :span="8">Files</FluentCol>
  <FluentCol :span="16">Preview</FluentCol>
</FluentRow>
```

### FluentSettingsCard

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | String | ✓ | — |  |
| `description` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `clickable` | Boolean |  | `false` |  |

#### Slots

| Slot | Description |
|---|---|
| `#action` |  |
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `direction` | String |  | `'horizontal'` |  |
| `size` | Number \| String \| Array |  | `8` |  |
| `align` | String |  | `'start'` |  |
| `wrap` | Boolean |  | `false` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentSpace :size="12"><FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton></FluentSpace>
```

### FluentStackPanel

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `orientation` | String |  | `'vertical'` |  |
| `spacing` | Number |  | `0` |  |
| `padding` | String \| Number |  | `0` |  |
| `horizontal-alignment` | String |  | `'stretch'` |  |
| `vertical-alignment` | String |  | `'top'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentStackPanel :spacing="12"><span>One</span><span>Two</span></FluentStackPanel>
```

### FluentTextBlock

#### Props

| Prop | Type | Required | Default | Description |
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

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentTextBlock>{{ title }}</FluentTextBlock>
```

### FluentTabs

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | String \| Number | ✓ | — |  |
| `options` | Array |  | `() => []` |  |
| `tabs` | Array |  | `() => []` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |

#### Slots

| Slot | Description |
|---|---|
| `#dynamic: modelValue` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#dynamic: tab-${selectedIndex}` | `{ item, index }` |
| `#default` | `{ item, index }` |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `item-key` | String \| Number | ✓ | — |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

Arrange two panes side by side or vertically based on the container size. When space is limited, only the pane chosen by `pane-priority` is visible. Set pane lengths in pixels, CSS lengths or proportions such as `2*`.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `min-wide-mode-width` | Number |  | `641` |  |
| `min-tall-mode-height` | Number |  | `641` |  |
| `pane-priority` | String |  | `'pane1'` | Options: `pane1`, `pane2` |
| `wide-mode-configuration` | String |  | `'left-right'` | Options: `left-right`, `right-left`, `single-pane` |
| `tall-mode-configuration` | String |  | `'top-bottom'` | Options: `top-bottom`, `bottom-top`, `single-pane` |
| `pane1-length` | Number \| String |  | `'auto'` |  |
| `pane2-length` | Number \| String |  | `'*'` |  |
| `spacing` | Number |  | `0` |  |

#### Events

| Event | Description |
|---|---|
| `@mode-changed` | |

#### Slots

| Slot | Description |
|---|---|
| `#pane1` | `{ mode }` |
| `#pane2` | `{ mode }` |

#### Exposed

- `mode`

#### Example

```vue
<FluentTwoPaneView :pane1-length="220" :spacing="12" pane-priority="pane2">
  <template #pane1>{{ listTitle }}</template>
  <template #pane2>{{ details }}</template>
</FluentTwoPaneView>
```

### FluentWrapPanel

Wrap items when space runs out. For vertical layouts, constrain the height to wrap into new columns. Set `stretch-child="last"` to let the final item fill the remaining space.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `orientation` | String |  | `'horizontal'` | Options: `horizontal`, `vertical` |
| `item-spacing` | Number |  | `0` |  |
| `line-spacing` | Number |  | `0` |  |
| `stretch-child` | String |  | `'none'` | Options: `none`, `last` |
| `padding` | Number \| String |  | `0` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentWrapPanel :item-spacing="8" :line-spacing="12">
  <FluentButton v-for="tag in tags" :key="tag">{{ tag }}</FluentButton>
</FluentWrapPanel>
```

## Feedback & Status

### FluentContentDialog

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@close` | |
| `@primary-click` | |
| `@secondary-click` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |
| `#footer` |  |

#### Example

```vue
<FluentContentDialog v-model="open" title="Confirm action">Dialog content goes here.</FluentContentDialog>
```

### FluentEmptyState

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Slots

| Slot | Description |
|---|---|
| `#action` |  |

#### Example

```vue
<FluentEmptyState title="No files" description="Drop a file here to get started." />
```

### FluentInfoBadge

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | Number \| String |  | `null` |  |
| `severity` | String |  | `'attention'` |  |

#### Example

```vue
<FluentInfoBadge :value="12" severity="attention" />
```

### FluentInfoBar

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | String |  | `''` |  |
| `message` | String |  | `''` |  |
| `severity` | String |  | `'info'` |  |
| `closable` | Boolean |  | `true` |  |
| `action` | String |  | `''` |  |
| `model-value` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@close` | |
| `@action` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentInfoBar severity="info" title="Tip">Add a helpful message here.</FluentInfoBar>
```

### FluentModal

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `max-width` | String |  | `'520px'` |  |
| `persistent` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#icon` |  |
| `#default` |  |
| `#footer` |  |

#### Example

```vue
<FluentModal v-model="open" title="Confirm action"><template #footer><FluentButton>Confirm</FluentButton></template></FluentModal>
```

### FluentPopup

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `placement` | String |  | `'bottom'` |  |
| `target` | Object \| String |  | `null` |  |
| `offset` | Number |  | `8` |  |
| `close-on-overlay` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | Number |  | `0` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `indeterminate` | Boolean |  | `false` |  |
| `error` | Boolean |  | `false` |  |
| `paused` | Boolean |  | `false` |  |

#### Example

```vue
<FluentProgressBar :value="68" style="width:240px" />
```

### FluentProgressRing

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | Number |  | `0` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `100` |  |
| `indeterminate` | Boolean |  | `true` |  |
| `error` | Boolean |  | `false` |  |
| `paused` | Boolean |  | `false` |  |
| `size` | Number \| String |  | `32` |  |

#### Example

```vue
<FluentProgressRing :indeterminate="false" :value="68" :size="48" />
```

### FluentResult

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `status` | String |  | `'info'` |  |
| `title` | String |  | `''` |  |
| `description` | String |  | `''` |  |

#### Slots

| Slot | Description |
|---|---|
| `#action` |  |

#### Example

```vue
<FluentResult status="success" title="Upload complete" description="3 files added." />
```

### FluentSkeleton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `width` | String \| Number |  | `'100%'` |  |
| `height` | String \| Number |  | `'16px'` |  |
| `shape` | String |  | `'rect'` |  |
| `animated` | Boolean |  | `true` |  |

#### Example

```vue
<FluentSkeleton width="180px" height="20px" animated />
```

### FluentTeachingTip

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |
| `#actions` |  |

#### Example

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

#### Exposed

- `add`
- `remove`

#### Example

```vue
<FluentToast ref="toast" />
<FluentButton @click="toast.add({ title: 'Saved', message: 'Notes.txt' })">Save</FluentButton>
```

### FluentTooltip

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `content` | String |  | `''` |  |
| `placement` | String |  | `'top'` |  |
| `disabled` | Boolean |  | `false` |  |
| `delay` | Number |  | `300` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |
| `#content` |  |

#### Example

```vue
<FluentTooltip content="Ctrl+S"><FluentButton>Save</FluentButton></FluentTooltip>
```

### FluentFlyout

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `title` | String |  | `''` |  |
| `placement` | String |  | `'bottom'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#trigger` |  |
| `#default` |  |
| `#footer` |  |

#### Example

```vue
<FluentFlyout title="File info">
  <template #trigger><FluentButton>Details</FluentButton></template>
  Notes.txt · 4 KB
</FluentFlyout>
```

### FluentContextMenu

Right-click the content or press Shift + F10 to open the menu. Nest submenus with `children` and bind `v-model:items` to track checkbox and radio states.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@update:items` | |
| `@select` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentContextMenu v-model:items="commands" @select="onSelect"><span>{{ filename }}</span></FluentContextMenu>
```

### FluentMenuFlyout

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `undefined` |  |
| `items` | Array | ✓ | — |  |
| `placement` | String |  | `'bottom-start'` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@update:items` | |
| `@select` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#trigger` | `{ expanded, controls }` |

#### Example

```vue
<FluentMenuFlyout :items="items" @select="onSelect"><template #trigger><FluentButton>Menu</FluentButton></template></FluentMenuFlyout>
```

### FluentCommandBarFlyout

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `commands` | Array | ✓ | — |  |
| `placement` | String |  | `'bottom-end'` |  |

#### Events

| Event | Description |
|---|---|
| `@command` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#trigger` | `{ expanded, controls }` |

#### Example

```vue
<FluentCommandBarFlyout :commands="commands" @command="onCommand"><template #trigger><FluentButton>Commands</FluentButton></template></FluentCommandBarFlyout>
```

## Navigation

### FluentBreadcrumbBar

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@item-click` | |

#### Example

```vue
<FluentBreadcrumbBar :items="[{ label: 'Files' }, { label: 'Downloads' }]" />
```

### FluentCommandBar

Extra primary commands and secondary commands move into More. Use `children` for submenus and `v-model:primary-commands` or `v-model:secondary-commands` to synchronize checked states. Share a `createStandardCommand(kind, options)` or `createCommand({ label, shortcut, canExecute, execute })` between a toolbar and a context menu. Bind `executeShortcut` to the desired keyboard scope.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `primary-commands` | Array |  | `() => []` |  |
| `secondary-commands` | Array |  | `() => []` |  |
| `show-labels` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@command-click` | |
| `@update:primary-commands` | |
| `@update:secondary-commands` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `placement` | String |  | `'right'` |  |
| `size` | String |  | `'medium'` |  |
| `closable` | Boolean |  | `true` |  |
| `close-on-overlay` | Boolean |  | `true` |  |
| `close-on-escape` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@open` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#header` |  |
| `#default` |  |
| `#footer` |  |

#### Example

```vue
<FluentDrawer v-model="open" title="Side panel">Drawer content goes here.</FluentDrawer>
```

### FluentMenuBar

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |

#### Events

| Event | Description |
|---|---|
| `@item-click` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `menu-items` | Array | ✓ | — |  |
| `pane-title` | String |  | `''` |  |
| `show-toggle-button` | Boolean |  | `true` |  |
| `show-search-box` | Boolean |  | `false` |  |
| `default-selected-item` | String |  | `''` |  |
| `compact-mode` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@item-selected` | |
| `@pane-toggle` | |

#### Slots

| Slot | Description |
|---|---|
| `#footer` |  |
| `#default` |  |

#### Example

```vue
<FluentNavigationView :menu-items="[{ id: 'home', label: 'Home', to: '/' }]" style="height:200px">
  Dashboard
</FluentNavigationView>
```

### FluentPageTransition

Give the single page root in the default slot a distinct `key` for each page. The old page leaves before the next enters. Choose entrance, drill-in, slide, fade or none. Set `reverse` for back navigation and `appear` to animate the initial render. Respects reduced motion.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `effect` | String |  | `'entrance'` | Options: `entrance`, `drill-in`, `slide`, `fade`, `none` |
| `reverse` | Boolean |  | — |  |
| `appear` | Boolean |  | — |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

Keep the component mounted and change `transition-key` when switching layouts. Give matching elements the same `data-connected` value (e.g. `cover`), unique within each layout. The component animates their position and size. Call `cancel()` to finish immediately. Reduced motion skips the animation.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `transition-key` | String \| Number \| Boolean | ✓ | — | Change this value to match shared elements before and after a layout update |
| `duration` | Number |  | `300` | Duration in milliseconds; set to 0 to skip the animation |
| `disabled` | Boolean |  | — | Cancel active animations and disable transitions while set |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Exposed

- `cancel`

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array |  | `() => []` |  |
| `model-value` | Number \| String |  | `0` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `item-key` | String \| Number | ✓ | — |  |
| `label` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `level` | Number |  | `0` |  |
| `selected-id` | String \| Number |  | `null` |  |
| `expanded-ids` | Array |  | `() => []` |  |

#### Events

| Event | Description |
|---|---|
| `@select` | |
| `@expand` | |
| `@collapse` | |

#### Example

```vue
<FluentTreeView :items="tree" @select="onSelect" />
```

## Collections & Data

### FluentChart

Plot `{ label, value }` items as a line, bar or area chart. Bind the selected point index with `v-model`.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `type` | String |  | `'line'` | Options: `line`, `area`, `bar` |
| `model-value` | Number |  | `-1` |  |
| `height` | Number |  | `220` |  |
| `color` | String |  | `'var(--accent)'` |  |
| `label` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#empty` |  |

#### Example

```vue
<FluentChart v-model="point" type="bar" label="Sales"
  :items="[{ label: 'Q1', value: 24 }, { label: 'Q2', value: 42 }]" />
```

### FluentDataGrid

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | Array | ✓ | — |  |
| `columns` | Array | ✓ | — |  |
| `selectable` | Boolean |  | `false` |  |
| `selected-rows` | Array |  | `() => []` |  |
| `loading` | Boolean |  | `false` |  |
| `paginated` | Boolean |  | `false` |  |
| `page-size` | Number |  | `10` |  |

#### Events

| Event | Description |
|---|---|
| `@update:selected-rows` | |
| `@row-click` | |
| `@row-dblclick` | |
| `@sort` | |

#### Slots

| Slot | Description |
|---|---|
| `#toolbar` |  |
| `#dynamic: cell-${column.key}` | `{ row, value }` |
| `#actions` | `{ row }` |

#### Example

```vue
<FluentDataGrid :data="rows" :columns="columns" selectable />
```

### FluentDescriptions

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | String |  | `''` |  |
| `items` | Array | ✓ | — |  |
| `column` | Number |  | `3` |  |
| `layout` | String |  | `'horizontal'` |  |
| `size` | String |  | `'medium'` |  |
| `bordered` | Boolean |  | `false` |  |

#### Slots

| Slot | Description |
|---|---|
| `#dynamic: item.key \|\| item-${index}` | `{ item }` |

#### Example

```vue
<FluentDescriptions title="File" :items="[{ label: 'Name', value: 'Notes.txt' }, { label: 'Size', value: '4 KB' }]" />
```

### FluentFlipView

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `vertical` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ item, index }` |

#### Example

```vue
<FluentFlipView v-model="index" :items="items" style="height: 300px;"><template #default="{ item }">{{ item.title }}</template></FluentFlipView>
```

### FluentGridView

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |
| `@reorder` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ item, index }` |

#### Example

```vue
<FluentGridView :items="items" selection-mode="multiple" v-model:selected-items="selected"><template #default="{ item }"><YourCard :item="item" /></template></FluentGridView>
```

### FluentHorizontalScrollContainer

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `scroll-amount` | Number |  | `200` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentHorizontalScrollContainer style="width:260px">
  <FluentButton v-for="n in 12" :key="n">File {{ n }}</FluentButton>
</FluentHorizontalScrollContainer>
```

### FluentItemContainer

Click or press Enter or Space to trigger `invoke` and toggle selection. Set `:selectable="false"` to invoke without changing selection.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `selectable` | Boolean |  | `true` |  |
| `show-check` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@invoke` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ selected }` |

#### Example

```vue
<FluentItemContainer v-model="selected" show-check>{{ item.name }}</FluentItemContainer>
```

### FluentItemsRepeater

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `item-key` | String |  | `'id'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ item, index }` |

#### Example

```vue
<FluentItemsRepeater :items="['Inbox', 'Sent', 'Archive']">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item }}</template>
</FluentItemsRepeater>
```

### FluentItemsView

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `layout` | String |  | `'stack'` |  |
| `columns` | Number |  | `4` |  |
| `selection-mode` | String |  | `'none'` |  |
| `selected-items` | Array |  | `() => []` |  |
| `item-invoked-enabled` | Boolean |  | `false` |  |
| `item-key` | String |  | `'id'` |  |

#### Events

| Event | Description |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ item, index }` |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@select` | |
| `@invoke` | |
| `@update:selected-items` | |

#### Slots

| Slot | Description |
|---|---|
| `#header` |  |
| `#group-header` | `{ group }` |
| `#default` | `{ item, index }` |

#### Example

```vue
<FluentListView :items="items"><template #default="{ item }"><YourRow :item="item" /></template></FluentListView>
```

### FluentPagerControl

Page numbers start at 1, while `v-model` and `change` use zero-based indices. Auto mode chooses buttons, a combo box or a number field based on page count and available width.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `total-pages` | Number | ✓ | — |  |
| `display-mode` | String |  | `'auto'` | Options: `auto`, `buttons`, `combo-box`, `number-box` |
| `show-first-last` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

```vue
<FluentPagerControl v-model="pageIndex" :total-pages="12" display-mode="buttons" show-first-last />
```

### FluentPipsPager

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Number |  | `0` |  |
| `total-pages` | Number | ✓ | — |  |
| `max-visible-pips` | Number |  | `7` |  |
| `show-navigation` | Boolean |  | `true` |  |
| `vertical` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `true` |  |
| `show-zoom-out-button` | Boolean |  | `true` |  |
| `can-change-views` | Boolean |  | `true` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@view-change-started` | |
| `@view-change-completed` | |

#### Slots

| Slot | Description |
|---|---|
| `#zoomed-in` |  |
| `#zoomed-out` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

#### Example

```vue
<FluentStatistics title="Downloads" :value="1284" trend="up" trend-value="12%" />
```

### FluentTableView

Bind the selected row key with `v-model` and edited rows with `v-model:items`. Use `#cell-name` to customize the `name` column. Double-click an editable cell or press Enter to edit. Press Enter or move focus away to commit, or press Esc to cancel.

When inserting rows during an edit, keep the original row object and its stable `item-key`. The draft follows that row and commits automatically if it moves outside the virtual list’s rendered range. Removing the row or replacing it with a new object discards the draft, even if the key is reused.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `columns` | Array | ✓ | — | Set `key` and `label` for each column. Enable `sortable`, `editable` or `resizable` as needed. Resizable columns default to a `width` of 160 px. Drag the divider or use the left and right arrows to resize (64–4096 px). |
| `item-key` | String |  | `'id'` |  |
| `model-value` | String \| Number |  | `null` |  |
| `height` | Number \| String |  | `320` |  |
| `row-height` | Number |  | `40` |  |
| `filterable` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | Key of the selected row |
| `@update:items` | New array of rows in source order after a change is committed |
| `@cell-edit` | Emits `{ index, key, value, row }` on a committed change. `key` identifies the column and `index` is the zero-based row index in `items` at commit time. |
| `@sort` | Column `key` and sort `direction` (`asc` or `desc`) |
| `@column-resize` | Emits `{ key, width }` in pixels after resizing without mutating the column definitions. Press Esc to cancel a drag. |

#### Slots

| Slot | Description |
|---|---|
| `#dynamic: 'cell-' + col.key` | `{ row, value, index }` |
| `#empty` |  |

#### Example

```vue
<FluentTableView v-model="selectedId" v-model:items="rows" item-key="id" filterable
  :columns="[{ key: 'name', label: 'Name', sortable: true, editable: true, resizable: true }]" />
```

### FluentTimeline

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `position` | String |  | `'left'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#dynamic: item-${index}` | `{ item }` |

#### Example

```vue
<FluentTimeline :items="[{ title: 'Created', time: '09:00' }, { title: 'Saved', time: '09:30' }]" />
```

### FluentVirtualList

Render only visible fixed-height rows and a buffer on either side. The default slot receives the item and its original index. Call `scrollToIndex(index, "center")` to center a row in the viewport.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | Array | ✓ | — |  |
| `item-height` | Number |  | `40` |  |
| `height` | String \| Number |  | `320` |  |
| `item-key` | String \| Function |  | `'id'` |  |
| `overscan` | Number |  | `4` |  |
| `label` | String |  | `''` |  |
| `row-group` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@range-change` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ item, index }` |
| `#empty` |  |

#### Exposed

- `scrollToIndex`

#### Example

```vue
<FluentVirtualList :items="rows" item-key="id" :item-height="36" :height="360">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item.name }}</template>
</FluentVirtualList>
```

## Media & System

### FluentAnimatedIcon

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `animation` | String |  | `'bounce'` |  |
| `duration` | Number |  | `300` |  |
| `trigger` | String |  | `'hover'` |  |

#### Events

| Event | Description |
|---|---|
| `@animation-start` | |
| `@animation-end` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentAnimatedIcon trigger="hover"><FluentIcon icon="heart-20-regular" /></FluentAnimatedIcon>
```

### FluentAnimatedVisualPlayer

Render a slot from the current progress or display a sequence of images. Call `play(from, to, loop)` with endpoints from 0 to 1, e.g. `play(1, 0)` to reverse. Use `setProgress(value)` to pause and seek.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `frames` | Array |  | `() => []` |  |
| `duration` | Number |  | `1000` |  |
| `auto-play` | Boolean |  | `false` |  |
| `loop` | Boolean |  | `false` |  |
| `playback-rate` | Number |  | `1` |  |
| `alt` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@progress` | |
| `@playing-change` | |
| `@ended` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ progress, isPlaying, frameIndex }` |

#### Exposed

- `play`
- `pause`
- `resume`
- `stop`
- `setProgress`
- `progress`
- `isPlaying`

#### Example

```vue
<FluentAnimatedVisualPlayer :duration="2000" auto-play loop v-slot="{ progress }">
  <svg width="160" height="160" viewBox="0 0 160 160">
    <circle cx="80" cy="22" r="10" fill="currentColor"
      :transform="'rotate(' + progress * 360 + ' 80 80)'" />
  </svg>
</FluentAnimatedVisualPlayer>
```

### FluentBackToTop

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `target` | String |  | `''` |  |
| `visibility-height` | Number |  | `300` |  |
| `right` | Number |  | `40` |  |
| `bottom` | Number |  | `40` |  |

#### Example

```vue
<div id="chapters" style="height:160px;overflow:auto">
  <p v-for="n in 30" :key="n">Chapter {{ n }}</p>
</div>
<FluentBackToTop target="#chapters" :visibility-height="80" />
```

### FluentCanvas

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `background` | String |  | `'transparent'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentCanvas :width="220" :height="100" background="var(--bg-hover)">
  <FluentButton style="position:absolute;left:24px;top:16px">Save</FluentButton>
</FluentCanvas>
```

### FluentCaptureElement

On HTTPS or localhost, call `start()` from a button to request camera access. It resolves to a stream or `null` on failure. Call `capture()` for a PNG data URL. Stopping or unmounting releases only tracks acquired by the component.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `source` | Object |  | `null` |  |
| `constraints` | Object |  | `() => ({ video: true, audio: false })` |  |
| `mirror` | Boolean |  | `false` |  |
| `stretch` | String |  | `'uniform'` | Options: `uniform`, `uniformToFill`, `fill`, `none` |
| `muted` | Boolean |  | `true` |  |
| `label` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@started` | |
| `@stopped` | |
| `@error` | |
| `@captured` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Exposed

- `start`
- `stop`
- `capture`

#### Example

```vue
<FluentCaptureElement ref="camera" mirror @captured="photo = $event" @error="onError" />
<FluentButton @click="camera.start()">Start</FluentButton>
<FluentButton @click="camera.capture()">Capture</FluentButton>
<FluentButton @click="camera.stop()">Stop</FluentButton>
```

### FluentFloatButton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `icon` | String |  | `'add-20-regular'` |  |
| `position` | String |  | `'bottom-right'` |  |
| `menu-items` | Array |  | `() => []` |  |
| `aria-label` | String |  | `'浮动操作按钮'` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |
| `@menu-click` | |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `icon` | String | ✓ | — |  |
| `width` | Number \| String |  | `20` |  |
| `height` | Number \| String |  | `undefined` |  |
| `class-name` | String |  | `''` |  |

#### Example

```vue
<FluentIcon icon="home-20-regular" :width="24" />
```

### FluentImage

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `alt` | String |  | `''` |  |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `fit` | String |  | `'contain'` |  |

#### Example

```vue
<FluentImage src="/images/Cyrene01.webp" alt="Cyrene" :width="240" />
```

### FluentImageViewer

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `alt` | String |  | `''` |  |
| `caption` | String |  | `''` |  |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |
| `fit` | String |  | `'contain'` |  |
| `clickable` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |
| `@load` | |
| `@error` | |

#### Example

```vue
<FluentImageViewer src="/images/Cyrene01.webp" alt="Cyrene" :width="240" clickable />
```

### FluentInkCanvas

Draw with a mouse, touch or a pressure-sensitive pen. The model stores strokes with points relative to the canvas size. Call `toDataURL()` to export a PNG data URL.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Array |  | `() => []` |  |
| `tool` | String |  | `'pen'` | Options: `pen`, `highlighter`, `eraser` |
| `color` | String |  | `'#0067c0'` |  |
| `size` | Number |  | `4` |  |
| `disabled` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `locale` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@history-change` | |

#### Exposed

- `undo`
- `redo`
- `clear`
- `toDataURL`

#### Example

```vue
<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size" />
```

### FluentInkToolbar

Share the tool, color and size with the canvas. Use its `history-change` event for undo and redo availability, and set `can-clear` from the stroke count.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `tool` | String |  | `'pen'` | Options: `pen`, `highlighter`, `eraser` |
| `color` | String |  | `'#0067c0'` |  |
| `size` | Number |  | `4` |  |
| `can-undo` | Boolean |  | `false` |  |
| `can-redo` | Boolean |  | `false` |  |
| `can-clear` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `locale` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:tool` | |
| `@update:color` | |
| `@update:size` | |
| `@undo` | |
| `@redo` | |
| `@clear` | |

#### Example

```vue
<FluentInkToolbar v-model:tool="tool" v-model:color="color" v-model:size="size"
  :can-undo="history.canUndo" :can-redo="history.canRedo" :can-clear="strokes.length > 0"
  @undo="canvas.undo()" @redo="canvas.redo()" @clear="canvas.clear()" />
<FluentInkCanvas ref="canvas" v-model="strokes" :tool="tool" :color="color" :size="size"
  @history-change="history = $event" />
```

### FluentAcrylic

For flyouts and menus. Blurs the live backdrop, then adds luminosity, tint and grain. Falls back to a solid color for reduced transparency or missing backdrop filters.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `theme` | String |  | — | Inherit the theme or set system, light or dark |
| `blur-amount` | Number |  | — | Backdrop blur radius in CSS pixels, default 30 |
| `saturate` | Number |  | — | Saturation multiplier; 1 preserves original colors |
| `tint-color` | String |  | — | Tint color, derived from the theme by default |
| `tint-opacity` | Number |  | — | Tint opacity, from 0 to 1 |
| `luminosity-color` | String |  | — | Luminosity color, derived from the theme by default |
| `luminosity-opacity` | Number |  | — | Luminosity strength from 0 to 1, default 0.35 |
| `noise-opacity` | Number |  | — | Grain opacity, default 0.06; set to 0 to disable |
| `fallback-color` | String |  | — | Opaque fallback color |
| `radius` | String |  | — | CSS border radius |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentAcrylic :blur-amount="24" :tint-opacity="0.55" radius="8px">{{ title }}</FluentAcrylic>
```

### FluentMica

An opaque window base that blurs only the app wallpaper, never the controls behind it. It turns solid when the window loses focus.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `variant` | String |  | `'base'` | Standard Mica or higher-contrast Mica Alt Options: `base`, `alt` |
| `theme` | String |  | — | Inherit the theme or set system, light or dark |
| `wallpaper` | String |  | — | Image URL or CSS gradient for mica |
| `active` | Boolean |  | `undefined` | Window activation; follows focus when omitted |
| `blur-amount` | Number |  | — | Wallpaper blur radius in CSS pixels, default 32 |
| `saturate` | Number |  | — | Saturation multiplier; 1 preserves original colors |
| `tint-color` | String |  | — | Tint color, derived from the theme by default |
| `tint-opacity` | Number |  | — | Tint opacity, from 0 to 1 |
| `fallback-color` | String |  | — | Opaque fallback color |
| `radius` | String |  | — | CSS border radius |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentMica variant="alt" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMica>
```

### FluentLiquidGlass

Refraction affects the backdrop, leaving the content sharp. Browsers with backdrop blur but no SVG displacement retain the blur. Reduced transparency uses a solid background.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `variant` | String |  | `'light'` | Glass tint preset Options: `light`, `dark`, `colored`, `accent`, `clear` |
| `blur` | Number |  | `3` | Backdrop blur radius in CSS pixels |
| `opacity` | Number |  | — | Tint opacity; defaults to the selected variant |
| `animated` | Boolean |  | `true` | Animate hover and press states |
| `accent-color` | String |  | `'var(--accent, #0078d4)'` | Color used by the `accent` variant |
| `noise` | Boolean |  | `true` | Overlay fine grain |
| `dispersion` | Boolean |  | `true` | Separate color channels during refraction |
| `refraction` | Boolean |  | `true` | Refract the backdrop at the edges |
| `refraction-strength` | Number |  | `16` | Maximum edge displacement in CSS pixels |
| `dispersion-strength` | Number |  | `0.5` | Color dispersion during refraction, from 0 to 1 |
| `pointer-tracking` | Boolean |  | `true` | Move the highlight with the pointer |
| `radius` | String |  | `''` | CSS border radius |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentLiquidGlass variant="clear" radius="24px" :blur="2" :refraction-strength="16" :dispersion-strength="0.5">{{ title }}</FluentLiquidGlass>
```

### FluentMaterialBackdrop

Inherits the theme and material from FluentTheme. Mica uses an app-supplied image or CSS gradient. Acrylic and liquid glass sample the content behind the component.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `material` | String \| Object |  | — | `solid`, `none`, `acrylic`, `mica`, `mica-alt`, `liquid-glass` or a `MaterialConfig` object |
| `theme` | String |  | `''` | Inherit the theme or set system, light or dark |
| `wallpaper` | String |  | `''` | Image URL or CSS gradient for mica |
| `radius` | String |  | `''` | CSS border radius |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentMaterialBackdrop material="mica" wallpaper="/images/wallpaper.webp" radius="12px">{{ title }}</FluentMaterialBackdrop>
```

### FluentMapControl

Render local GeoJSON without a map service or API key. Positions use `[longitude, latitude]`, e.g. initialize `center = [120, 30]` and `zoom = 11`. Drag or press arrow keys to pan. Zoom with +, − or Ctrl + wheel.

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@update:center` | |
| `@update:zoom` | |
| `@marker-click` | |
| `@map-click` | |

#### Exposed

- `setView`
- `zoomIn`
- `zoomOut`

#### Example

```vue
<FluentMapControl v-model:center="center" v-model:zoom="zoom" :geo-json="land"
  :markers="[{ position: [120, 30], label: 'Pier' }]"
  :route="[[120, 30], [120.05, 30.02]]" @marker-click="center = $event.position" />
```

### FluentMediaPlayer

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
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

#### Exposed

- `el`
- `contentEl`
- `play`
- `pause`
- `seek`
- `minimize`
- `pauseInternalAnimation`
- `resumeInternalAnimation`

#### Example

```vue
<FluentMediaPlayer src="/media.mp4" poster="/cover.webp" type="video" show-minimize @minimize="onMinimize" />
```

### FluentMediaPlayerElement

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `src` | String | ✓ | — |  |
| `poster` | String |  | `''` |  |
| `autoplay` | Boolean |  | `false` |  |
| `loop` | Boolean |  | `false` |  |
| `muted` | Boolean |  | `false` |  |

#### Example

```vue
<FluentMediaPlayerElement src="/loop.mp4" poster="/images/Cyrene01.webp" muted />
```

### FluentParallaxView

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `speed` | Number |  | `0.5` |  |
| `direction` | String |  | `'vertical'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentParallaxView :speed="0.35"><h2>Gallery</h2></FluentParallaxView>
```

### FluentPersonPicture

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `src` | String |  | `''` |  |
| `display-name` | String |  | `''` |  |
| `initials` | String |  | `''` |  |
| `size` | Number |  | `32` |  |
| `shape` | String |  | `'circle'` |  |

#### Example

```vue
<FluentPersonPicture display-name="Ada Lovelace" :size="56" />
```

### FluentRichTextBlock

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | String |  | `''` |  |
| `selectable` | Boolean |  | `false` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentRichTextBlock selectable>Saved as <strong>Notes.txt</strong></FluentRichTextBlock>
```

### FluentShape

Draw SVG shapes. Lines use x1, y1, x2 and y2; polygons and polylines use `points`; paths use `data`. Fill with a CSS color or a radial gradient object with `stops`. Give meaningful shapes a `label`.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `type` | String |  | `'rectangle'` | Options: `rectangle`, `ellipse`, `line`, `polygon`, `polyline`, `path` |
| `width` | Number \| String |  | `100` |  |
| `height` | Number \| String |  | `100` |  |
| `view-box` | String |  | `'0 0 100 100'` |  |
| `stretch` | String |  | `'uniform'` | Options: `fill`, `uniform`, `uniformToFill` |
| `fill` | String \| Object |  | `'none'` |  |
| `stroke` | String |  | `'currentColor'` |  |
| `stroke-thickness` | Number |  | `2` |  |
| `dash-array` | Array |  | `() => []` |  |
| `line-cap` | String |  | `'round'` | Options: `butt`, `round`, `square` |
| `radius` | Number |  | `0` |  |
| `x1` | Number |  | `0` |  |
| `y1` | Number |  | `50` |  |
| `x2` | Number |  | `100` |  |
| `y2` | Number |  | `50` |  |
| `points` | String |  | `''` |  |
| `data` | String |  | `''` |  |
| `label` | String |  | `''` |  |

#### Example

```vue
<FluentShape type="ellipse" :width="96" :height="96" stroke="none"
  :fill="{ stops: [{ offset: 0, color: '#ffe6ac' }, { offset: 1, color: '#885dd6' }] }" />
<FluentShape type="line" :x1="5" :y1="85" :x2="95" :y2="15" :dash-array="[6, 3]" />
```

### FluentScrollViewer

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `horizontal` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@scroll` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentScrollViewer style="height:150px">
  <p v-for="n in 30" :key="n">Line {{ n }}</p>
</FluentScrollViewer>
```

### FluentScrollView

Constrain the viewport height to scroll overflowing content. With zoom enabled, use Ctrl + wheel to zoom around the pointer. When focused, press +, − or 0 to zoom in, out or reset.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `horizontal-scroll-mode` | String |  | `'auto'` | Options: `auto`, `enabled`, `disabled` |
| `vertical-scroll-mode` | String |  | `'auto'` | Options: `auto`, `enabled`, `disabled` |
| `zoom-mode` | String |  | `'disabled'` | Options: `enabled`, `disabled` |
| `zoom-factor` | Number |  | `1` |  |
| `min-zoom-factor` | Number |  | `0.25` |  |
| `max-zoom-factor` | Number |  | `4` |  |
| `label` | String |  | `''` |  |

#### Events

| Event | Description |
|---|---|
| `@update:zoom-factor` | |
| `@view-changed` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Exposed

- `viewport`
- `scrollTo`
- `scrollBy`
- `zoomTo`
- `zoomBy`

#### Example

```vue
<FluentScrollView v-model:zoom-factor="zoom" zoom-mode="enabled" style="height: 240px"><img :src="src" :alt="title" /></FluentScrollView>
```

### FluentScrollBar

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `orientation` | String |  | `'vertical'` |  |
| `value` | Number |  | `0` |  |
| `minimum` | Number |  | `0` |  |
| `maximum` | Number |  | `100` |  |
| `viewport-size` | Number |  | `0` |  |

#### Events

| Event | Description |
|---|---|
| `@update:value` | |
| `@scroll` | |

#### Example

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

Mark sections with `{ label, offset }` in pixels. Click a label to jump or hover over the track to preview a section. Target a CSS selector, scrolling element or FluentScrollView instance.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `target` | String \| Object |  | `null` |  |
| `labels` | Array | ✓ | — |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `small-change` | Number |  | `40` |  |

#### Events

| Event | Description |
|---|---|
| `@scroll` | |
| `@label-click` | |

#### Slots

| Slot | Description |
|---|---|
| `#detail` | `{ offset, label }` |

#### Example

```vue
<FluentAnnotatedScrollBar target="#chapters" style="height: 240px"
  :labels="[{ label: 'A', offset: 0 }, { label: 'B', offset: 480 }]" />
```

### FluentSwipeControl

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `left-actions` | Array |  | `() => []` |  |
| `right-actions` | Array |  | `() => []` |  |
| `threshold` | Number |  | `80` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@action` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `threshold` | Number |  | `80` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@refresh` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `tabs` | Array | ✓ | — |  |
| `model-value` | Number |  | `0` |  |
| `vertical` | Boolean |  | `false` |  |
| `closable` | Boolean |  | `false` |  |
| `scrollable` | Boolean |  | `true` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` | `{ activeIndex }` |

#### Example

```vue
<FluentTabView v-model="active" :tabs="tabs">
  <template #default="{ activeIndex }">{{ tabs[activeIndex].label }}</template>
</FluentTabView>
```

### FluentTitleBar

Set `show-window-controls` to show minimize, maximize and close buttons. They emit events for a desktop host to handle. Set `:draggable="false"` to opt out of the host drag region in a web preview.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `draggable` | Boolean |  | `true` |  |
| `show-window-controls` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@minimize` | |
| `@maximize` | |
| `@close` | |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |

#### Slots

| Slot | Description |
|---|---|
| `#label` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `item-width` | Number |  | `100` |  |
| `item-height` | Number |  | `100` |  |
| `orientation` | String |  | `'horizontal'` | Options: `horizontal`, `vertical` |
| `horizontal-children-alignment` | String |  | `'left'` |  |
| `vertical-children-alignment` | String |  | `'top'` |  |
| `padding` | String \| Number |  | `0` |  |
| `maximum-rows-or-columns` | Number |  | `0` |  |
| `spacing` | Number |  | `8` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentVariableSizedWrapGrid :item-width="80" :item-height="44" :spacing="8">
  <FluentButton v-for="n in 6" :key="n">{{ n }}</FluentButton>
</FluentVariableSizedWrapGrid>
```

### FluentViewbox

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `stretch` | String |  | `'uniform'` | Options: `none`, `fill`, `uniform`, `uniformToFill`, `uniform-to-fill` |
| `width` | Number \| String |  | `'auto'` |  |
| `height` | Number \| String |  | `'auto'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentViewbox :width="160" :height="90" stretch="uniform"><span>Fluent</span></FluentViewbox>
```

### FluentWatermark

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | String |  | `''` |  |
| `font` | String |  | `'16px Segoe UI'` |  |
| `color` | String |  | `'rgba(0, 0, 0, 0.1)'` |  |
| `rotate` | Number |  | `-22` |  |
| `gap` | Array |  | `() => [100, 100]` |  |
| `offset` | Array |  | `() => [0, 0]` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentWatermark text="Draft"><div style="width:250px;height:160px">Project notes</div></FluentWatermark>
```

### FullscreenToggle

#### Example

```vue
<FullscreenToggle />
```

### SplashScreen

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `model-value` | Boolean |  | `false` |  |
| `logo` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `show-progress` | Boolean |  | `true` |  |
| `duration` | Number |  | `0` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@done` | |

#### Example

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

Provides the theme, material and date locale to descendants. Set the theme to system, light or dark.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `theme` | String |  | `'system'` | Inherit the theme or set system, light or dark |
| `material` | String \| Object |  | `'acrylic'` | `solid`, `none`, `acrylic`, `mica`, `mica-alt`, `liquid-glass` or a `MaterialConfig` object |
| `wallpaper` | String |  | `''` | Image URL or CSS gradient for mica |
| `accent-color` | String |  | `''` |  |
| `locale` | String |  | `'zh-CN'` |  |

#### Events

| Event | Description |
|---|---|
| `@theme-change` | Resolved theme: `light` or `dark` |
| `@material-change` | New material name or configuration object |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentTheme theme="system" material="acrylic" locale="en-US"><App /></FluentTheme>
```

### FluentThemeWrapper

Scope the theme and accent to content and its menus without adding a background material. Follows the system color scheme by default. Use `FluentTheme` to configure material or locale.

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `theme` | String |  | `'system'` | Options: `light`, `dark`, `system` |
| `accent-color` | String |  | `''` |  |
| `font-family` | String |  | `''` |  |

#### Slots

| Slot | Description |
|---|---|
| `#default` |  |

#### Example

```vue
<FluentThemeWrapper theme="dark" accent-color="#7952b3"><FluentButton>Save</FluentButton></FluentThemeWrapper>
```

## Other

### FluentControlExample

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `header-text` | String |  | `''` |  |
| `theme` | String |  | `'light'` |  |
| `source-code` | String |  | `''` |  |
| `show-source-code` | Boolean |  | `true` |  |

#### Slots

| Slot | Description |
|---|---|
| `#example` |  |
| `#default` |  |
| `#options` |  |

#### Example

```vue
<FluentControlExample header-text="Button">
  <template #example><FluentButton>Save</FluentButton></template>
</FluentControlExample>
```

### FluentAppBarButton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  | `false` |  |
| `compact` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@click` | |

#### Slots

| Slot | Description |
|---|---|
| `#icon` |  |

#### Example

```vue
<FluentAppBarButton icon="save-20-regular" label="Save" />
```

### FluentAppBarSeparator

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `compact` | Boolean |  | `false` |  |

#### Example

```vue
<FluentSpace>
  <FluentAppBarButton label="Save" />
  <FluentAppBarSeparator />
  <FluentAppBarButton label="Print" />
</FluentSpace>
```

### FluentAppBarToggleButton

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `icon` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `model-value` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |
| `compact` | Boolean |  | `false` |  |

#### Events

| Event | Description |
|---|---|
| `@update:model-value` | |
| `@change` | |

#### Slots

| Slot | Description |
|---|---|
| `#icon` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `pane-width` | Number \| String |  | `250` |  |
| `is-pane-open` | Boolean |  | `true` |  |
| `pane-placement` | String |  | `'left'` |  |

#### Slots

| Slot | Description |
|---|---|
| `#pane` |  |
| `#default` |  |

#### Example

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

#### Props

| Prop | Type | Required | Default | Description |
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

| Event | Description |
|---|---|
| `@back` | |
| `@toggle-collapse` | |
| `@navigate` | |

#### Example

```vue
<SecondarySidebarMenu open :items="[{ id: 'home', label: 'Home', to: '/' }]" />
```
