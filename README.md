> [!NOTE]
> `昔涟.cn` 正在办理备案、解析暂时关闭，很快就回来～ 这段时间请先用新地址：<https://fluent.昔涟.cn>
>
> `昔涟.cn` is temporarily offline while its ICP filing is in progress — we'll be back soon. Please use <https://fluent.昔涟.cn> in the meantime.

# Vue Fluent Widgets

适用于 Vue 3 的 Fluent Design 组件库

[在线 Demo 演示](https://fluent.xn--8hvv1o.cn) · [更新日志](./CHANGELOG.md)

> [!CAUTION]
> Made with ❤️ by Cyrene2008.
> 
> 希望这个组件库能让你在构建 Windows11 风格应用时，少加一点班，少熬一点夜，少烧一点token，多一点摸鱼的时间♪

## 安装

```bash
npm i vue-fluent-widgets
```

## 使用

```js
import { createApp } from 'vue'
import App from './App.vue'
import VueFluentWidgets from 'vue-fluent-widgets'
import 'vue-fluent-widgets/style.css'

createApp(App).use(VueFluentWidgets).mount('#app')

```

也可以按需导入组件，组件支持标准 Vue 3 模板语法：

```vue
<script setup>
import { FluentButton, FluentMediaPlayer } from 'vue-fluent-widgets'
</script>

<template>
  <FluentButton>保存</FluentButton>
  <FluentMediaPlayer src="/media/intro.mp4" />
</template>
```

组件库包含 TypeScript 类型声明，`vue` 作为 peer dependency 由应用提供；样式通过 `vue-fluent-widgets/style.css` 引入。

## 组件文档

| 语言 | 文档 |
|---|---|
| 中文 | [COMPONENTS.md](./COMPONENTS.md) |
| English | [COMPONENTS_EN.md](./COMPONENTS_EN.md) |

完整组件清单、Props、Events、Slots 和用法示例见上方手册。

## WinUI 3 控件与 Web 扩展

本库参考微软的 [Windows 控件指南](https://learn.microsoft.com/zh-cn/windows/apps/develop/ui/controls/) 和 [WinUI 3 Gallery](https://github.com/microsoft/WinUI-Gallery)，用 Vue 3 实现适合网页的布局和交互，不提供与原生 XAML 一一对应的 API。

- **布局与浏览**：`FluentTwoPaneView` 根据容器大小切换单窗格、左右或上下布局。`FluentAnnotatedScrollBar` 可按标签跳转到长列表中的指定分区。
- **动效与手写**：`FluentConnectedAnimation` 让共享元素在布局切换时平滑过渡。`FluentAnimatedVisualPlayer` 支持图片序列（`frames`）或按进度绘制的插槽，不直接解析 Lottie JSON。手写板可用 `FluentInkCanvas` 和 `FluentInkToolbar` 组合。
- **实用扩展**：用 `FluentRangeSlider` 和 `FluentTagInput` 设置筛选条件，用 `FluentVirtualList` 展示固定行高的长列表。

`FluentFilePicker` 对用户选择或拖入的文件按 `accept` 过滤，返回 `File[]`；文件夹支持取决于浏览器。`FluentMapControl` 可离线绘制应用提供的 GeoJSON、标记和路线，不内置在线底图。

`FluentCaptureElement` 调用摄像头需要安全上下文（如 HTTPS 或 localhost）和用户授权，也可通过 `source` 传入已有的 `MediaStream`。

本库未封装 `WebView2` 和用于 DirectX 渲染的 `SwapChainPanel`。`FluentTitleBar` 的窗口按钮只发出事件，最小化、最大化和关闭窗口需由桌面宿主处理。

## 主题

默认使用 Fluent Design 标准蓝色 `#0078d4` 和中性灰背景，开箱即用：

```vue
<FluentButton variant="primary">按钮</FluentButton>
```

使用蜜桃粉预设主题，需在根元素添加 `.peach` 类：

```vue
<html class="peach">
  <FluentButton variant="primary">按钮</FluentButton>
</html>
```

或通过 FluentTheme 组件：

```vue
<FluentTheme class="peach" theme="system">
  <App />
</FluentTheme>
```

自定义 Accent 色：

```css
:root {
  --fluent-accent: #6b69d6;
}
```

使用系统强调色：

```vue
<FluentTheme accent-color="system">
  <App />
</FluentTheme>
```

`theme` 支持 `system`、`light` 和 `dark`。`FluentTheme` 默认材质为 `acrylic`。只需局部设置明暗主题、强调色或字体时，可用 `FluentThemeWrapper`，它不添加背景材质，也不改变语言。

## 日期选择

三个组件都用 `YYYY-MM-DD` 表示日期，`min`、`max` 包含边界。可以单独设置一侧。日期格式和字段排列取决于 `locale`，默认继承 `FluentTheme`。无效日期或越界值不会自动写回。

```vue
<script setup>
import { ref } from 'vue'
import { FluentDatePicker, FluentCalendarDatePicker, FluentCalendarView } from 'vue-fluent-widgets'

const date = ref('2024-01-31')
const range = ref([])
</script>

<template>
  <FluentDatePicker v-model="date" label="日期" min="2024-01-01" />
  <FluentCalendarDatePicker v-model="date" :first-day-of-week="1" />
  <FluentCalendarView v-model="range" selection-mode="range" />
</template>
```

- `FluentDatePicker` 按列滚动，左右键换列，上下键调整。按 Enter 或点击对勾才提交；Esc、取消或点外部会放弃修改。用 `year-visible`、`month-visible`、`day-visible` 隐藏字段，绑定值仍是完整日期。
- `FluentCalendarDatePicker` 点击日期即提交，再次选择同一天会清空为 `''`。点击日历标题或按 Ctrl + ↑ 切换到月份、年份选择，Ctrl + ↓ 返回下一级。方向键移动，Page Up / Page Down 翻页。
- `FluentCalendarView` 是常驻日历。`selection-mode="none"` 时仅浏览，不修改绑定值；默认的 `single` 模式绑定字符串，再次点击已选日期可清空。`multiple` 和 `range` 绑定字符串数组。区间第一次选择返回一个起点，第二次返回按日期排序的两个端点。
- 两种日历都支持 `first-day-of-week`（星期日为 0，星期六为 6）。设置 `:is-today-highlighted="false"` 可关闭今天的高亮，不影响选择。

## 材质与液态玻璃

```vue
<FluentTheme theme="system" material="none">
  <FluentMica variant="alt" wallpaper="/images/wallpaper.webp" radius="12px">
    窗口背景
  </FluentMica>
  <FluentAcrylic :blur-amount="18" :tint-opacity="0.6" radius="8px">
    浮动工具栏
  </FluentAcrylic>
  <FluentLiquidGlass variant="clear" radius="24px" :blur="2"
    :refraction-strength="16" :dispersion-strength="0.5">
    液态玻璃
  </FluentLiquidGlass>
</FluentTheme>
```

`FluentMica` 是不透明的窗口底层。它只模糊应用提供的图片或 CSS 渐变，不读取桌面壁纸。默认跟随窗口焦点，失焦时显示纯色；也可绑定 `active` 手动控制。将 `variant` 从 `base` 改为 `alt`，壁纸颜色会更明显。

`FluentAcrylic` 实时模糊背后的内容，再叠加亮度、着色和噪点。可分别调整 `luminosity-opacity`、`tint-opacity` 和 `noise-opacity`。日期选择器、Flyout、Popup、菜单和命令栏的弹层已使用亚克力。不支持背景模糊时使用 `fallback-color`。

`FluentCard` 和 `FluentMaterialBackdrop` 默认继承 `FluentTheme` 的材质。可传 `solid`、`none`、`acrylic`、`mica`、`mica-alt`、`liquid-glass` 或 `MaterialConfig` 对象，例如 `<FluentCard :material="{ type: 'acrylic', blurAmount: 18 }" />`。

液态玻璃通过 SVG 位移贴图折射背景，中心保持平直，前景文字不参加滤镜。可分别关闭 `refraction`、`dispersion`、`pointer-tracking`。折射需要浏览器支持 SVG 背景滤镜；缺少位移能力时保留模糊。系统要求减少透明度或强制颜色时使用纯色，减少动态效果时关闭指针高光和悬浮动画。

## 媒体播放器

`FluentMediaPlayer` 根据扩展名自动识别音频和视频，也可以通过 `type="audio|video"` 指定。视频支持循环、倍速、音量、画中画、全屏与触屏操作；音频支持自定义封面、标题和作者。

```vue
<FluentMediaPlayer
  src="/music.mp3"
  type="audio"
  poster="/cover.webp"
  title="Track title"
  artist="Artist"
  loop
  show-minimize
  @minimize="continuePlaying"
/>

```

常用属性包括 `volume`、`playback-rate`、`show-loop`、`show-playback-rate`、`show-picture-in-picture`、`show-minimize` 和 `fit`。示例中的 `continuePlaying` 由应用实现，可根据 `minimize` 事件提供的进度、播放状态、音量和倍速，让常驻播放器接管播放。

组件不内置 GSAP，但为外部动画库提供了 `el`、`contentEl`、`pauseInternalAnimation()` 和 `resumeInternalAnimation()` 实例接口。需要完全由 GSAP 接管时，可使用 `disable-animations` 或调用 `pauseInternalAnimation()`：

```vue
<script setup>
import { onMounted, ref } from 'vue'
import { FluentMediaPlayer } from 'vue-fluent-widgets'
import gsap from 'gsap'

const player = ref()
onMounted(() => {
  player.value.pauseInternalAnimation()
  gsap.from(player.value.contentEl, { opacity: 0, y: 24, duration: 0.6, ease: 'power3.out' })
})
</script>

<template>
  <FluentMediaPlayer ref="player" src="/music.mp3" type="audio" />
</template>
```

## 本地开发

Windows 用户安装 Bun 后，双击 [Demo.cmd](./Demo.cmd) 即可在浏览器中打开本地 Demo。关闭命令窗口即可停止服务。

在项目根目录执行以下命令，即可快速启动 Demo 开发服务器（需先安装 [bun](https://bun.sh)）：

```bash
node scripts/dev.js
```

脚本会自动完成以下步骤：

1. 检查 `packages/vue-fluent-widgets` 依赖是否安装，缺失时自动执行 `bun install`
2. 检查组件库构建产物（`dist`）是否存在，缺失时自动执行构建
3. 检查 `demo` 依赖是否安装，缺失时自动执行 `bun install`
4. 启动 Demo 开发服务器

运行 `bun run test` 检查日期逻辑、玻璃位移贴图、材质降级和服务端渲染。修改组件 API 后，运行 `bun run docs:generate` 同步演示站数据和中英文手册，或用 `bun run docs:check` 检查过期、重复和遗漏的组件。

运行 `bun run test:browser` 构建组件库，核对 ESM 和 CommonJS 的组件注册、编译全部示例模板，并在浏览器中检查组件交互和材质渲染。Windows 默认使用 Edge，其他平台默认使用 Chrome；可设置环境变量 `BROWSER_CHANNEL` 指定已安装的 `msedge` 或 `chrome`。

运行 `bun run test:demo` 检查导航搜索、移动端布局和全部 Playground 预览，运行 `bun run test:appearance` 检查主题、材质和语言切换。这两项检查会自动启动本地 Demo。

## ⚖️ 许可证与署名

本项目基于 [MIT License](./LICENSE) 开源。

**在你的项目中使用本库？** 根据 MIT 协议要求，你**必须**在产品的文档、关于页面或第三方许可声明文件（third-party notices）中保留以下署名信息：

> **VueFluentWidgets**
> Copyright (c) 2026 Cyrene2008
> Licensed under the MIT License
> https://github.com/Cyrene2008/VueFluentWidgets
