# 更新日志

## 1.2.0（2027-01-01）

本版新增 24 个组件，并补上已有的 `FluentThemeWrapper` 运行时导出。现在可以按需导入或全局注册共 139 个组件。完整 API 和示例见[中文手册](./COMPONENTS.md)与[英文手册](./COMPONENTS_EN.md)。

### 从 1.1.0 升级

- **命令栏回调**：`FluentCommandBar` 在发出 `command-click` 事件后会自动调用命令的 `click`。如果原来用了 `@command-click="$event.click()"`，请移除这次手动调用，以免操作执行两次。仍可监听事件来记录选中的命令。
- **TypeScript**：补充了组件属性、事件和实例方法的具体类型。原先使用宽泛声明的代码可能会提示参数或事件类型不匹配。
- 安装命令：`npm install vue-fluent-widgets@1.2.0`。样式入口仍为 `vue-fluent-widgets/style.css`。

### 新增组件

| 场景 | 组件 | 用法 |
| --- | --- | --- |
| 布局与图形 | `FluentBorder`、`FluentLayoutPanel`、`FluentWrapPanel`、`FluentTwoPaneView`、`FluentShape` | 组合边框、自动换行和双窗格布局，绘制矢量图形。 |
| 滚动与数据 | `FluentScrollView`、`FluentAnnotatedScrollBar`、`FluentItemContainer`、`FluentPagerControl`、`FluentVirtualList`、`FluentTableView`、`FluentChart` | 按分区跳转，展示固定行高的长列表，筛选、排序和编辑表格，调整列宽并用图表查看数据。 |
| 输入与菜单 | `FluentSearchBox`、`FluentRangeSlider`、`FluentTagInput`、`FluentContextMenu`、`FluentFilePicker` | 组合搜索、区间筛选和标签输入，使用上下文菜单，选择或拖放文件。文件选择返回 `File[]`，不自动上传；文件夹支持取决于浏览器。 |
| 转场与动画 | `FluentPageTransition`、`FluentConnectedAnimation`、`FluentAnimatedVisualPlayer` | 在页面之间切换，让共享元素从缩略图过渡到详情，按进度播放图片序列或渲染插槽。播放器不直接解析 Lottie JSON。 |
| 手写、相机与地图 | `FluentInkCanvas`、`FluentInkToolbar`、`FluentCaptureElement`、`FluentMapControl` | 手写、撤销并导出 PNG，预览相机画面，离线显示自备的 GeoJSON、标记和路线。访问摄像头需要 HTTPS 或 localhost 及用户授权。 |

### 改进与修复

- 新增 `createCommand`、`createStandardCommand` 和 `executeShortcut`，让命令栏、菜单与快捷键复用同一操作和可用状态。命令栏宽度不足时会将命令移到“更多”菜单。
- 改进菜单、选项卡和选择栏的键盘导航，修复自动建议框快速重新聚焦后旧计时器关闭新列表的问题。
- 修复弹出菜单的局部主题色继承，改进液态玻璃在不同尺寸和圆角下的边缘折射。
- Demo 支持切换主题、材质和语言，按组件名直接定位到示例。全部 139 个组件都有 Playground 预览；Windows 安装 Bun 后可双击 [Demo.cmd](./Demo.cmd) 启动。
