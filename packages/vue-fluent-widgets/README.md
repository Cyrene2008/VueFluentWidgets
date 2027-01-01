# Vue Fluent Widgets

Vue 3 Fluent Design 组件库，支持按需导入、全局插件注册和 TypeScript。

**1.2.0** 新增 24 个组件，涵盖可编辑表格、文件选择、手写和共享元素转场等。查看[更新日志及升级说明](https://github.com/Cyrene2008/VueFluentWidgets/blob/Cyrene/CHANGELOG.md)。`FluentCommandBar` 现在会自动执行命令的 `click` 回调，请勿在 `@command-click` 中重复调用。

默认使用 Fluent Design 标准蓝色 `#0078d4` 和中性灰背景。内置蜜桃粉预设，通过 `.peach` 类启用。

## 安装

```bash
npm i vue-fluent-widgets
```

## 使用

全局注册：

```js
import { createApp } from 'vue'
import VueFluentWidgets from 'vue-fluent-widgets'
import 'vue-fluent-widgets/style.css'
import App from './App.vue'

createApp(App)
  .use(VueFluentWidgets)
  .mount('#app')
```

按需导入：

```vue
<script setup>
import { FluentButton, FluentMediaPlayer } from 'vue-fluent-widgets'
</script>

<template>
  <FluentButton>保存</FluentButton>
  <FluentMediaPlayer
    src="/media/intro.mp4"
    poster="/images/intro.webp"
    show-minimize
    @minimize="continuePlaying"
  />
</template>
```

所有组件都支持标准 Vue 3 Props、Events 和 Slots 语法。`vue-fluent-widgets` 提供 TypeScript 类型声明，`vue` 和相关可选 peer dependencies 由宿主应用提供。

完整组件文档见仓库根目录 [COMPONENTS.md](https://github.com/Cyrene2008/VueFluentWidgets/blob/Cyrene/COMPONENTS.md)（[English](https://github.com/Cyrene2008/VueFluentWidgets/blob/Cyrene/COMPONENTS_EN.md)）。

## 表格与文件选择

```vue
<script setup>
import { ref } from 'vue'
import { FluentFilePicker, FluentTableView } from 'vue-fluent-widgets'
import 'vue-fluent-widgets/style.css'

const files = ref([])
const rows = ref([{ id: 1, name: 'Notes', count: 2 }])
const columns = [
  { key: 'name', label: '名称', sortable: true, resizable: true },
  { key: 'count', label: '数量', editable: true }
]
</script>

<template>
  <FluentTableView v-model:items="rows" :columns="columns" filterable />
  <FluentFilePicker v-model="files" label="附件" accept=".pdf,image/*" multiple />
</template>
```

拖动表头分隔线或聚焦后按左右方向键调整列宽。双击数量单元格进入编辑，按 Enter 提交、Esc 取消。文件选择器返回 `File[]`，支持拖放，不会自动上传。若使用 `FluentCaptureElement` 访问摄像头，需要 HTTPS 或 localhost，以及用户授权。

## 主题

默认主题使用 Fluent 蓝色，`FluentTheme` 默认材质为 `acrylic`：

```vue
<FluentTheme theme="system">
  <App />
</FluentTheme>
```

使用蜜桃粉预设：

```html
<html class="peach">
  <FluentButton variant="primary">按钮</FluentButton>
</html>
```

## 日期与材质（1.1.0）

```vue
<script setup>
import { ref } from 'vue'
import { FluentDatePicker, FluentCalendarView, FluentMica, FluentAcrylic } from 'vue-fluent-widgets'

const date = ref('2024-02-29')
const range = ref([])
</script>

<template>
  <FluentMica variant="alt" wallpaper="/wallpaper.webp">
    <FluentDatePicker v-model="date" label="日期" min="2024-01-01" />
    <FluentAcrylic :blur-amount="18">
      <FluentCalendarView v-model="range" selection-mode="range" />
    </FluentAcrylic>
  </FluentMica>
</template>
```

日期使用 `YYYY-MM-DD`，`min` 和 `max` 包含边界。滚轮选择器按 Enter 或点击对勾提交，按 Esc 取消。升级时请注意：`FluentCalendarDatePicker` 和单选的 `FluentCalendarView` 再次点击选中的日期会清空为 `''`。多选和区间模式使用字符串数组。

`FluentMica` 模糊应用提供的壁纸或渐变，`FluentAcrylic` 实时模糊下方内容。`FluentLiquidGlass` 支持边缘折射、色散和指针高光；效果取决于浏览器对 SVG 背景滤镜的支持。系统要求减少透明度或强制颜色时，材质会回退为纯色。

## MediaPlayer

`FluentMediaPlayer` 支持视频和音频、循环、倍速、音量、画中画、全屏以及跨路由播放接管。

`minimize` 事件会返回当前媒体的来源、进度、播放状态、音量、静音、倍速和循环状态，应用可以据此接入自己的常驻播放器。

组件不依赖 GSAP，但提供 `el`、`contentEl`、`pauseInternalAnimation()` 和 `resumeInternalAnimation()` 实例接口，用户可以自行安装 GSAP 后接管动画：

```vue
<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const player = ref()

onMounted(() => {
  player.value.pauseInternalAnimation()
  gsap.from(player.value.contentEl, {
    opacity: 0,
    y: 24,
    duration: 0.6,
    ease: 'power3.out'
  })
})
</script>

<template>
  <FluentMediaPlayer ref="player" src="/music.mp3" type="audio" />
</template>
```

## 许可证

MIT License

VueFluentWidgets Copyright (c) 2026 Cyrene2008

https://github.com/Cyrene2008/VueFluentWidgets
