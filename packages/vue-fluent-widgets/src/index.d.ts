import type { App, CSSProperties, DefineComponent, EmitsOptions, Plugin, PublicProps, TransitionProps } from 'vue'

export type FluentWidget = DefineComponent

// Vue also resolves kebab-case emits to camelCase listener props in JSX and h().
type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}` : S
type CamelListeners<Events> = {
  [K in keyof Events as K extends `${string}-${string}` ? `on${Capitalize<CamelCase<K>>}` : never]?: Events[K]
}
type WidgetWithEvents<Props, Events extends EmitsOptions, Exposed = {}> =
  DefineComponent<Props & CamelListeners<Events>, Exposed, {}, {}, {}, {}, {}, Events>
type ModelEvents<T> = { 'update:modelValue': (value: T) => void; change: (value: T) => void }

export type MaterialType = 'solid' | 'acrylic' | 'mica' | 'mica-alt' | 'liquid-glass' | 'none'

export interface MaterialConfig {
  type: MaterialType
  tintColor?: string
  tintOpacity?: number
  luminosityColor?: string
  luminosityOpacity?: number
  blurAmount?: number
  saturate?: number
  noiseOpacity?: number
  wallpaper?: string
  active?: boolean
  fallbackColor?: string
  refraction?: boolean
  /** Maximum displacement at the edge, in CSS pixels. */
  refractionStrength?: number
  dispersion?: boolean
  dispersionStrength?: number
  pointerTracking?: boolean
}

export interface FluentMaterialBackdropProps {
  material?: MaterialType | MaterialConfig
  theme?: 'system' | 'light' | 'dark'
  wallpaper?: string
  radius?: string
}

interface MaterialSurfaceProps extends Pick<FluentMaterialBackdropProps, 'theme' | 'radius'>,
  Pick<MaterialConfig, 'blurAmount' | 'saturate' | 'tintColor' | 'tintOpacity' | 'fallbackColor'> {}

export interface FluentMicaProps extends MaterialSurfaceProps, Pick<MaterialConfig, 'wallpaper' | 'active'> {
  variant?: 'base' | 'alt'
}

export interface FluentAcrylicProps extends MaterialSurfaceProps,
  Pick<MaterialConfig, 'luminosityColor' | 'luminosityOpacity' | 'noiseOpacity'> {}

export interface FluentLiquidGlassProps extends Pick<MaterialConfig,
  'refraction' | 'refractionStrength' | 'dispersion' | 'dispersionStrength' | 'pointerTracking'> {
  variant?: 'light' | 'dark' | 'clear' | 'colored' | 'accent'
  blur?: number
  opacity?: number
  animated?: boolean
  accentColor?: string
  noise?: boolean
  radius?: string
}

interface DateConstraints {
  /** Inclusive bounds and model values use YYYY-MM-DD, without a time zone. */
  min?: string
  max?: string
  disabled?: boolean
  locale?: string
}

interface DateFieldProps extends DateConstraints {
  modelValue?: string
  label?: string
  placeholder?: string
  description?: string
  error?: string
}

export interface FluentDatePickerProps extends DateFieldProps {
  yearVisible?: boolean
  monthVisible?: boolean
  dayVisible?: boolean
}

export interface FluentCalendarDatePickerProps extends DateFieldProps {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday. */
  firstDayOfWeek?: number
  isTodayHighlighted?: boolean
}

export interface FluentCalendarViewProps extends DateConstraints {
  modelValue?: string | string[]
  selectionMode?: 'none' | 'single' | 'multiple' | 'range'
  firstDayOfWeek?: number
  isTodayHighlighted?: boolean
}

type CalendarListeners<T> = {
  onChange?: (value: T) => void
  'onUpdate:modelValue'?: (value: T) => void
}
type CalendarProps = FluentCalendarViewProps & (
  | ({ selectionMode?: 'single' | 'none' } & CalendarListeners<string>)
  | ({ selectionMode: 'multiple' | 'range' } & CalendarListeners<string[]>)
)

export interface MaterialPreset {
  type: MaterialType
  tintColor: string
  tintOpacity: number
  luminosityColor: string
  luminosityOpacity: number
  blurAmount: number
  saturate: number
  noiseOpacity: number
  fallbackColor: string
}

export interface FluentAnimatedVisualPlayerProps {
  frames?: string[]
  duration?: number
  autoPlay?: boolean
  loop?: boolean
  playbackRate?: number
  alt?: string
}
export interface FluentAnimatedVisualPlayerExposed {
  readonly progress: number
  readonly isPlaying: boolean
  play(from?: number, to?: number, loop?: boolean): void
  pause(): void
  resume(): void
  stop(): void
  setProgress(value: number): void
}

export interface FluentFilePickerProps {
  modelValue?: File[]
  multiple?: boolean
  directory?: boolean
  disabled?: boolean
  accept?: string
  label?: string
}

export interface FluentFilePickerExposed {
  open(): void
  clear(): void
}

export interface FluentCaptureElementProps {
  source?: MediaStream | null
  constraints?: MediaStreamConstraints
  mirror?: boolean
  stretch?: 'uniform' | 'uniformToFill' | 'fill' | 'none'
  muted?: boolean
  label?: string
  locale?: string
}
export interface FluentCaptureElementExposed {
  start(): Promise<MediaStream | null>
  stop(): void
  capture(type?: string, quality?: number): string | null
}

/** Longitude, latitude in degrees. */
export type FluentMapPosition = [number, number]
export interface FluentMapMarker {
  id?: string | number
  position: FluentMapPosition
  label: string
  color?: string
}
export interface FluentMapControlProps {
  center?: FluentMapPosition
  zoom?: number
  minZoom?: number
  maxZoom?: number
  /** GeoJSON geometry, feature or feature collection. */
  geoJson?: object | null
  markers?: FluentMapMarker[]
  route?: FluentMapPosition[]
  height?: string | number
  showControls?: boolean
  interactive?: boolean
  ariaLabel?: string
}
export interface FluentMapControlExposed {
  setView(center: FluentMapPosition, zoom?: number): void
  zoomIn(): void
  zoomOut(): void
}

export interface FluentMediaPlayerProps {
  /** Media source URL. */
  src: string
  /** Poster image URL for video playback. */
  poster?: string
  /** Display title for audio playback. */
  title?: string
  /** Display artist for audio playback. */
  artist?: string
  /** Secondary display text for audio playback. */
  subtitle?: string
  /** Media kind, or automatic extension-based detection. */
  type?: 'auto' | 'audio' | 'video' | string
  /** Object-fit mode used by the media element. */
  fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down' | string
  width?: string | number
  height?: string | number
  maxWidth?: string | number
  maxHeight?: string | number
  /** Disable the component's CSS transitions and keyframe animations. */
  disableAnimations?: boolean
  autoplay?: boolean
  loop?: boolean
  muted?: boolean
  volume?: number
  playbackRate?: number
  /** Whether to show the loop control. */
  showLoop?: boolean
  /** Whether to show the playback-rate control. */
  showPlaybackRate?: boolean
  /** Whether to show the browser Picture-in-Picture control. */
  showPictureInPicture?: boolean
  /** Whether to show the cross-route mini-player control. */
  showMinimize?: boolean
}

export interface FluentMediaPlayerState extends FluentMediaPlayerProps {
  currentTime: number
  playing: boolean
  volume: number
  muted: boolean
  playbackRate: number
  loop: boolean
}

export interface FluentMediaPlayerExposed {
  /** Root player element for external animation libraries. */
  el: HTMLElement | null
  /** Media container element for external animation libraries. */
  contentEl: HTMLElement | null
  play(): Promise<boolean>
  pause(): void
  seek(seconds: number): void
  minimize(): void
  pauseInternalAnimation(): void
  resumeInternalAnimation(): void
}

export type FluentMediaPlayerEmits = {
  play: () => void
  pause: () => void
  ended: () => void
  timeupdate: (currentTime: number) => void
  loadedmetadata: (payload: { duration: number }) => void
  volumechange: (payload: { volume: number; muted: boolean }) => void
  ratechange: (rate: number) => void
  autoplayblocked: (error: unknown) => void
  minimize: (state: FluentMediaPlayerState) => void
}

export interface FluentBorderProps {
  background?: string
  borderBrush?: string
  borderThickness?: number | string
  cornerRadius?: number | string
  padding?: number | string
}

export interface FluentLayoutPanelProps {
  layout?: CSSProperties | ((size: { width: number; height: number }) => CSSProperties)
  padding?: number | string
}

export interface FluentWrapPanelProps {
  orientation?: 'horizontal' | 'vertical'
  itemSpacing?: number
  lineSpacing?: number
  stretchChild?: 'none' | 'last'
  padding?: number | string
}

export interface FluentVariableSizedWrapGridProps {
  itemWidth?: number
  itemHeight?: number
  orientation?: 'horizontal' | 'vertical'
  horizontalChildrenAlignment?: 'left' | 'center' | 'right' | 'stretch'
  verticalChildrenAlignment?: 'top' | 'center' | 'bottom' | 'stretch'
  padding?: number | string
  maximumRowsOrColumns?: number
  spacing?: number
}

export interface FluentViewboxProps {
  stretch?: 'none' | 'fill' | 'uniform' | 'uniformToFill' | 'uniform-to-fill'
  width?: number | string
  height?: number | string
}

export type FluentTwoPaneMode = 'single-pane' | 'wide' | 'tall'
export interface FluentTwoPaneViewProps {
  minWideModeWidth?: number
  minTallModeHeight?: number
  panePriority?: 'pane1' | 'pane2'
  wideModeConfiguration?: 'left-right' | 'right-left' | 'single-pane'
  tallModeConfiguration?: 'top-bottom' | 'bottom-top' | 'single-pane'
  pane1Length?: number | string
  pane2Length?: number | string
  spacing?: number
}

export interface FluentTwoPaneViewExposed {
  readonly mode: FluentTwoPaneMode
}

export interface FluentMenuItem {
  type?: 'item' | 'command' | 'separator' | 'header' | 'checkbox' | 'toggle' | 'radio'
  label?: string
  icon?: string
  shortcut?: string
  disabled?: boolean
  danger?: boolean
  checked?: boolean
  group?: string | number
  children?: FluentMenuItem[]
  click?: () => void
  [key: string]: unknown
}

export type StandardCommandKind = 'cut' | 'copy' | 'paste' | 'selectAll' | 'delete' | 'share' |
  'save' | 'open' | 'close' | 'pause' | 'play' | 'stop' | 'forward' | 'backward' | 'undo' | 'redo'
export interface CommandOptions {
  label: string
  icon?: string
  shortcut?: string
  execute: () => void
  canExecute?: () => boolean
}
export interface UICommand extends FluentMenuItem {
  label: string
  readonly disabled: boolean
  click(): void
}
export declare function createCommand(options: CommandOptions): UICommand
export declare function createStandardCommand(kind: StandardCommandKind,
  options: Omit<CommandOptions, 'label'> & { label?: string; locale?: string }): UICommand
export declare function executeShortcut(event: KeyboardEvent, commands: readonly FluentMenuItem[]): boolean

export interface FluentContextMenuProps {
  modelValue?: boolean
  items: FluentMenuItem[]
  disabled?: boolean
}

export interface FluentMenuFlyoutProps extends FluentContextMenuProps {
  placement?: string
}

export interface FluentCommandBarFlyoutProps {
  commands: FluentMenuItem[]
  placement?: string
}

type FlyoutEvents = { open: () => void; close: () => void }
export type FluentMenuEmits = FlyoutEvents & {
  'update:modelValue': (open: boolean) => void
  'update:items': (items: FluentMenuItem[]) => void
  select: (item: FluentMenuItem) => void
}

export interface FluentToggleSplitButtonProps {
  modelValue?: boolean
  label?: string
  icon?: string
  items?: FluentMenuItem[]
  disabled?: boolean
}

export type FluentRadioValue = string | number | object
export interface FluentRadioButtonsProps {
  modelValue?: FluentRadioValue | null
  items: (string | object)[]
  label?: string
  labelKey?: string
  valueKey?: string
  disabled?: boolean
}

export interface RadialGradientBrush {
  cx?: number | string
  cy?: number | string
  r?: number | string
  stops: { offset: number | string; color: string; opacity?: number }[]
}
export interface FluentShapeProps {
  type?: 'rectangle' | 'ellipse' | 'line' | 'polygon' | 'polyline' | 'path'
  width?: number | string
  height?: number | string
  viewBox?: string
  stretch?: 'fill' | 'uniform' | 'uniformToFill'
  fill?: string | RadialGradientBrush
  stroke?: string
  strokeThickness?: number
  dashArray?: number[]
  lineCap?: 'butt' | 'round' | 'square'
  radius?: number
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  points?: string
  data?: string
  label?: string
}

export interface FluentSearchBoxProps {
  modelValue?: string
  label?: string
  placeholder?: string
  ariaLabel?: string
  locale?: string
  searchIcon?: string
  submitIcon?: string
  submitLabel?: string
  noResultsText?: string
  description?: string
  error?: string
  disabled?: boolean
  readonly?: boolean
  loading?: boolean
  clearable?: boolean
  showSubmit?: boolean
  showEmpty?: boolean
}
export interface FluentSearchBoxExposed {
  focus(): void
  blur(): void
  clear(): void
  submit(): void
}

export interface FluentRangeSliderProps {
  modelValue?: number[]
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  label?: string
  showValue?: boolean
  locale?: string
}

export interface FluentTagInputProps {
  modelValue?: string[]
  maxTags?: number
  disabled?: boolean
  label?: string
  placeholder?: string
  locale?: string
}

export type FluentInkTool = 'pen' | 'highlighter' | 'eraser'
export interface FluentInkPoint {
  /** Coordinates relative to canvas width and height. */
  x: number
  y: number
  pressure: number
}

export interface FluentInkStroke {
  tool: FluentInkTool
  color: string
  /** Nib width in CSS pixels. */
  size: number
  points: FluentInkPoint[]
}

interface InkSettings {
  tool?: FluentInkTool
  color?: string
  size?: number
  disabled?: boolean
  locale?: string
}

export interface FluentInkCanvasProps extends InkSettings {
  modelValue?: FluentInkStroke[]
  label?: string
}

export interface FluentInkCanvasExposed {
  undo(): void
  redo(): void
  clear(): void
  toDataURL(): string
}

export interface FluentInkToolbarProps extends InkSettings {
  canUndo?: boolean
  canRedo?: boolean
  canClear?: boolean
}

type ScrollMode = 'auto' | 'enabled' | 'disabled'
export interface FluentScrollViewProps {
  horizontalScrollMode?: ScrollMode
  verticalScrollMode?: ScrollMode
  zoomMode?: 'enabled' | 'disabled'
  zoomFactor?: number
  minZoomFactor?: number
  maxZoomFactor?: number
  label?: string
}

export interface FluentScrollViewState {
  horizontalOffset: number
  verticalOffset: number
  scrollableWidth: number
  scrollableHeight: number
  zoomFactor: number
}

export interface FluentScrollViewExposed {
  readonly viewport: HTMLDivElement | null
  scrollTo(x: number, y: number): void
  scrollBy(x: number, y: number): void
  zoomTo(factor: number): void
  zoomBy(delta: number): void
}

export interface FluentScrollBarLabel {
  offset: number
  label: string
}

export interface FluentAnnotatedScrollBarProps {
  target?: string | HTMLElement | Pick<FluentScrollViewExposed, 'viewport'> | null
  labels: FluentScrollBarLabel[]
  label?: string
  disabled?: boolean
  smallChange?: number
}

export interface FluentItemContainerProps {
  modelValue?: boolean
  selectable?: boolean
  showCheck?: boolean
  disabled?: boolean
}

export interface FluentPagerControlProps {
  /** Zero-based page index. */
  modelValue?: number
  totalPages: number
  displayMode?: 'auto' | 'buttons' | 'combo-box' | 'number-box'
  showFirstLast?: boolean
  disabled?: boolean
  label?: string
}

export interface FluentConnectedAnimationProps {
  transitionKey: string | number | boolean
  duration?: number
  disabled?: boolean
}

export interface FluentPageTransitionProps {
  effect?: 'entrance' | 'drill-in' | 'slide' | 'fade' | 'none'
  reverse?: boolean
  appear?: boolean
}

export interface FluentTabOption {
  key?: string | number
  label: string
  icon?: string
  disabled?: boolean
}

export interface FluentTabItemProps {
  itemKey: string | number
  label?: string
  icon?: string
  disabled?: boolean
}

export interface FluentVirtualListProps<T = unknown> {
  items: T[]
  itemHeight?: number
  height?: number | string
  itemKey?: string | ((item: T, index: number) => PropertyKey)
  overscan?: number
  label?: string
  rowGroup?: boolean
}

export interface FluentVirtualListExposed {
  scrollToIndex(index: number, align?: 'start' | 'center' | 'end'): void
}

export interface FluentTableColumn {
  key: string
  label: string
  width?: number
  /** Enable drag and keyboard resizing. Defaults to 160px when width is omitted. */
  resizable?: boolean
  sortable?: boolean
  editable?: boolean
}

export interface FluentTableViewProps<Row extends object = Record<string, unknown>> {
  items: Row[]
  columns: FluentTableColumn[]
  itemKey?: string
  modelValue?: string | number | null
  height?: number | string
  rowHeight?: number
  filterable?: boolean
  label?: string
}

export type FluentTableViewEmits<Row extends object = Record<string, unknown>> = {
  'update:modelValue': (value: string | number) => void
  'update:items': (items: Row[]) => void
  'cell-edit': (edit: { index: number; key: string; value: string | number; row: Row }) => void
  'column-resize': (column: { key: string; width: number }) => void
  sort: (sort: { key: string; direction: 'asc' | 'desc' }) => void
}

export interface FluentChartItem {
  label?: string | number
  value: number
}

export interface FluentChartProps {
  items: FluentChartItem[]
  type?: 'line' | 'area' | 'bar'
  /** Selected index in the original items array. */
  modelValue?: number
  height?: number
  color?: string
  label?: string
}

export declare const FluentAcrylic: DefineComponent<FluentAcrylicProps>
export declare const FluentAnimatedIcon: FluentWidget
export declare const FluentAnimatedVisualPlayer: WidgetWithEvents<FluentAnimatedVisualPlayerProps, {
  progress: (value: number) => void
  playingChange: (playing: boolean) => void
  ended: (value: number) => void
}, FluentAnimatedVisualPlayerExposed>
export declare const FluentAnnotatedScrollBar: WidgetWithEvents<FluentAnnotatedScrollBarProps, {
  scroll: (offset: number) => void
  'label-click': (item: FluentScrollBarLabel) => void
}>
export declare const FluentAppBarButton: FluentWidget
export declare const FluentAppBarSeparator: FluentWidget
export declare const FluentAppBarToggleButton: FluentWidget
export declare const FluentAutoSuggestBox: FluentWidget
export declare const FluentBackToTop: FluentWidget
export declare const FluentBorder: DefineComponent<FluentBorderProps>
export declare const FluentBreadcrumbBar: FluentWidget
export declare const FluentButton: FluentWidget
export declare const FluentCalendarDatePicker: WidgetWithEvents<FluentCalendarDatePickerProps, ModelEvents<string>>
// Vue's default optional-prop mapping flattens the mode/listener union.
type CalendarBase = WidgetWithEvents<FluentCalendarViewProps, ModelEvents<string | string[]>>
export declare const FluentCalendarView: Pick<CalendarBase, keyof CalendarBase> & {
  new (): Omit<InstanceType<CalendarBase>, '$props'> & { $props: CalendarProps & PublicProps }
}
export declare const FluentCanvas: FluentWidget
export declare const FluentCaptureElement: WidgetWithEvents<FluentCaptureElementProps, {
  started: (stream: MediaStream) => void
  stopped: () => void
  error: (error: Error) => void
  captured: (dataUrl: string) => void
}, FluentCaptureElementExposed>
export declare const FluentCard: DefineComponent<Pick<FluentMaterialBackdropProps, 'material' | 'wallpaper'> & {
  hoverable?: boolean
}, {}, {}, {}, {}, {}, {}, { click: (event: MouseEvent) => void }>
export declare const FluentChart: WidgetWithEvents<FluentChartProps, {
  'update:modelValue': (index: number) => void
  change: (selection: { index: number; item: FluentChartItem }) => void
}>
export declare const FluentCheckBox: FluentWidget
export declare const FluentCol: FluentWidget
export declare const FluentColorPicker: FluentWidget
export declare const FluentComboBox: FluentWidget
export declare const FluentCommandBar: WidgetWithEvents<{
  primaryCommands?: FluentMenuItem[]
  secondaryCommands?: FluentMenuItem[]
  showLabels?: boolean
}, {
  'command-click': (item: FluentMenuItem) => void
  'update:primaryCommands': (commands: FluentMenuItem[]) => void
  'update:secondaryCommands': (commands: FluentMenuItem[]) => void
}>
export declare const FluentCommandBarFlyout: WidgetWithEvents<FluentCommandBarFlyoutProps, FlyoutEvents & {
  command: (item: FluentMenuItem) => void
}>
export declare const FluentConnectedAnimation: DefineComponent<FluentConnectedAnimationProps, { cancel(): void }>
export declare const FluentContentDialog: FluentWidget
export declare const FluentContextMenu: WidgetWithEvents<FluentContextMenuProps, FluentMenuEmits>
export declare const FluentControlExample: DefineComponent<{
  headerText?: string
  theme?: string
  sourceCode?: string
  showSourceCode?: boolean
}>
export declare const FluentDatePicker: WidgetWithEvents<FluentDatePickerProps, ModelEvents<string>>
export declare const FluentDataGrid: FluentWidget
export declare const FluentDescriptions: FluentWidget
export declare const FluentDivider: FluentWidget
export declare const FluentDrawer: FluentWidget
export declare const FluentDropDownButton: FluentWidget
export declare const FluentEmptyState: FluentWidget
export declare const FluentExpander: FluentWidget
export declare const FluentFilePicker: WidgetWithEvents<FluentFilePickerProps,
  ModelEvents<File[]> & { cancel: () => void }, FluentFilePickerExposed>
export declare const FluentFloatButton: FluentWidget
export declare const FluentFlipView: FluentWidget
export declare const FluentFlyout: FluentWidget
export declare const FluentGrid: FluentWidget
export declare const FluentGridView: FluentWidget
export declare const FluentHorizontalScrollContainer: FluentWidget
export declare const FluentHyperlinkButton: FluentWidget
export declare const FluentIcon: FluentWidget
export declare const FluentImage: FluentWidget
export declare const FluentImageViewer: FluentWidget
export declare const FluentInfoBadge: FluentWidget
export declare const FluentInfoBar: FluentWidget
export declare const FluentInkCanvas: WidgetWithEvents<FluentInkCanvasProps, ModelEvents<FluentInkStroke[]> & {
  'history-change': (history: { canUndo: boolean; canRedo: boolean }) => void
}, FluentInkCanvasExposed>
export declare const FluentInkToolbar: WidgetWithEvents<FluentInkToolbarProps, {
  'update:tool': (tool: FluentInkTool) => void
  'update:color': (color: string) => void
  'update:size': (size: number) => void
  undo: () => void
  redo: () => void
  clear: () => void
}>
export declare const FluentInput: FluentWidget
export declare const FluentItemContainer: WidgetWithEvents<FluentItemContainerProps, {
  'update:modelValue': (selected: boolean) => void
  invoke: (event: MouseEvent | KeyboardEvent) => void
}>
export declare const FluentItemsRepeater: FluentWidget
export declare const FluentItemsView: FluentWidget
export declare const FluentLayoutPanel: DefineComponent<FluentLayoutPanelProps>
export declare const FluentListBox: FluentWidget
export declare const FluentLiquidGlass: DefineComponent<FluentLiquidGlassProps>
export declare const FluentListView: FluentWidget
export declare const FluentMapControl: WidgetWithEvents<FluentMapControlProps, {
  'update:center': (center: FluentMapPosition) => void
  'update:zoom': (zoom: number) => void
  'marker-click': (marker: FluentMapMarker, index: number) => void
  'map-click': (position: FluentMapPosition) => void
}, FluentMapControlExposed>
export declare const FluentMaterialBackdrop: DefineComponent<FluentMaterialBackdropProps>
export declare const FluentMediaPlayer: DefineComponent<FluentMediaPlayerProps, {}, {}, {}, {}, {}, {}, FluentMediaPlayerEmits> & {
  new (): FluentMediaPlayerExposed
}
export declare const FluentMediaPlayerElement: FluentWidget
export declare const FluentMenuBar: FluentWidget
export declare const FluentMica: DefineComponent<FluentMicaProps>
export declare const FluentMenuFlyout: WidgetWithEvents<FluentMenuFlyoutProps, FluentMenuEmits>
export declare const FluentModal: FluentWidget
export declare const FluentNavigationView: FluentWidget
export declare const FluentNumberBox: FluentWidget
export declare const FluentPageHeader: FluentWidget
export declare const FluentPageTransition: DefineComponent<FluentPageTransitionProps &
  Pick<TransitionProps, 'onBeforeEnter' | 'onAfterEnter' | 'onBeforeLeave' | 'onAfterLeave'>>
export declare const FluentPagerControl: WidgetWithEvents<FluentPagerControlProps, ModelEvents<number>>
export declare const FluentPasswordBox: FluentWidget
export declare const FluentParallaxView: FluentWidget
export declare const FluentPersonPicture: FluentWidget
export declare const FluentPipsPager: FluentWidget
export declare const FluentPivot: WidgetWithEvents<{
  items: FluentTabOption[]
  modelValue?: number
  disabled?: boolean
}, ModelEvents<number>>
export declare const FluentPivotItem: DefineComponent<FluentTabItemProps>
export declare const FluentPopup: FluentWidget
export declare const FluentProgressBar: FluentWidget
export declare const FluentProgressRing: FluentWidget
export declare const FluentPullToRefresh: FluentWidget
export declare const FluentRadioButton: FluentWidget
export declare const FluentRadioButtons: WidgetWithEvents<FluentRadioButtonsProps, ModelEvents<FluentRadioValue>>
export declare const FluentRangeSlider: WidgetWithEvents<FluentRangeSliderProps, ModelEvents<[number, number]>>
export declare const FluentRating: FluentWidget
export declare const FluentRelativePanel: FluentWidget
export declare const FluentRepeatButton: FluentWidget
export declare const FluentResult: FluentWidget
export declare const FluentRichEditBox: FluentWidget
export declare const FluentRichTextBlock: FluentWidget
export declare const FluentRow: FluentWidget
export declare const FluentScrollBar: FluentWidget
export declare const FluentScrollView: WidgetWithEvents<FluentScrollViewProps, {
  'update:zoomFactor': (factor: number) => void
  'view-changed': (state: FluentScrollViewState) => void
}, FluentScrollViewExposed>
export declare const FluentScrollViewer: FluentWidget
export declare const FluentSearchBox: WidgetWithEvents<FluentSearchBoxProps, {
  'update:modelValue': (value: string) => void
  input: (value: string) => void
  submit: (value: string) => void
  clear: () => void
  focus: (event: FocusEvent) => void
  blur: (event: FocusEvent) => void
}, FluentSearchBoxExposed>
export declare const FluentSegmented: FluentWidget
export declare const FluentSelect: FluentWidget
export declare const FluentSelectorBar: WidgetWithEvents<{
  items?: FluentTabOption[]
  modelValue?: number | string
  disabled?: boolean
}, ModelEvents<number | string>>
export declare const FluentSelectorBarItem: DefineComponent<FluentTabItemProps>
export declare const FluentSemanticZoom: FluentWidget
export declare const FluentSettingsCard: FluentWidget
export declare const FluentShape: DefineComponent<FluentShapeProps>
export declare const FluentSkeleton: FluentWidget
export declare const FluentSlider: FluentWidget
export declare const FluentSpace: FluentWidget
export declare const FluentSplitButton: FluentWidget
export declare const FluentSplitView: FluentWidget
export declare const FluentStackPanel: FluentWidget
export declare const FluentStatistics: FluentWidget
export declare const FluentSwipeControl: FluentWidget
export declare const FluentTabView: FluentWidget
type TableViewComponent<Row extends object> = WidgetWithEvents<FluentTableViewProps<Row>, FluentTableViewEmits<Row>>
export declare const FluentTableView: {
  new <Row extends object = Record<string, unknown>>(): InstanceType<TableViewComponent<Row>>
}
export declare const FluentTabs: FluentWidget
export declare const FluentTagInput: WidgetWithEvents<FluentTagInputProps, ModelEvents<string[]> & {
  add: (tag: string) => void
  remove: (tag: string) => void
}>
export declare const FluentTeachingTip: FluentWidget
export declare const FluentTextBox: FluentWidget
export declare const FluentTextBlock: FluentWidget
export declare const FluentTheme: DefineComponent<Omit<FluentMaterialBackdropProps, 'radius'> & {
  accentColor?: string
  locale?: string
}, {}, {}, {}, {}, {}, {}, {
  'theme-change': (theme: 'light' | 'dark') => void
  'material-change': (material: MaterialType | MaterialConfig) => void
}>
export declare const FluentThemeWrapper: DefineComponent<Pick<FluentMaterialBackdropProps, 'theme'> & {
  accentColor?: string
  fontFamily?: string
}>
export declare const FluentTimePicker: FluentWidget
export declare const FluentTimeline: FluentWidget
export declare const FluentTitleBar: WidgetWithEvents<{
  draggable?: boolean
  showWindowControls?: boolean
}, { minimize: () => void; maximize: () => void; close: () => void }>
export declare const FluentToast: FluentWidget
export declare const FluentToggle: FluentWidget
export declare const FluentToggleButton: FluentWidget
export declare const FluentToggleSwitch: FluentWidget
export declare const FluentToggleSplitButton: WidgetWithEvents<FluentToggleSplitButtonProps, ModelEvents<boolean> & {
  select: (item: FluentMenuItem) => void
}>
export declare const FluentTooltip: FluentWidget
export declare const FluentTreeView: FluentWidget
export declare const FluentTwoPaneView: WidgetWithEvents<FluentTwoPaneViewProps, {
  'mode-changed': (mode: FluentTwoPaneMode) => void
}, FluentTwoPaneViewExposed>
export declare const FluentVariableSizedWrapGrid: DefineComponent<FluentVariableSizedWrapGridProps>
export declare const FluentViewbox: DefineComponent<FluentViewboxProps>
type VirtualListComponent<T> = WidgetWithEvents<FluentVirtualListProps<T>, {
  /** The end index is exclusive. */
  'range-change': (range: { start: number; end: number }) => void
}, FluentVirtualListExposed>
export declare const FluentVirtualList: {
  new <T = unknown>(): InstanceType<VirtualListComponent<T>>
}
export declare const FluentWatermark: FluentWidget
export declare const FluentWrapPanel: DefineComponent<FluentWrapPanelProps>
export declare const FullscreenToggle: FluentWidget
export declare const MaterialPresets: Record<MaterialType, MaterialPreset> & {
  light: Record<string, Partial<MaterialPreset>>
  dark: Record<string, Partial<MaterialPreset>>
}
export declare function getMaterialStyles(
  material: MaterialType | MaterialConfig,
  theme?: 'light' | 'dark',
  backdropSupported?: boolean
): Record<string, string>
export declare function getMaterialClass(material: MaterialType | MaterialConfig): string
export declare function getNoiseDataUri(): string
export declare function supportsBackdropFilter(): boolean
export declare const SecondarySidebarMenu: FluentWidget
export declare const SplashScreen: FluentWidget
export declare const install: (app: App) => void

declare module 'vue' {
  interface GlobalComponents {
    FluentAcrylic: typeof FluentAcrylic
    FluentAnimatedIcon: typeof FluentAnimatedIcon
    FluentAnimatedVisualPlayer: typeof FluentAnimatedVisualPlayer
    FluentAnnotatedScrollBar: typeof FluentAnnotatedScrollBar
    FluentAppBarButton: typeof FluentAppBarButton
    FluentAppBarSeparator: typeof FluentAppBarSeparator
    FluentAppBarToggleButton: typeof FluentAppBarToggleButton
    FluentAutoSuggestBox: typeof FluentAutoSuggestBox
    FluentBackToTop: typeof FluentBackToTop
    FluentBorder: typeof FluentBorder
    FluentBreadcrumbBar: typeof FluentBreadcrumbBar
    FluentButton: typeof FluentButton
    FluentCalendarDatePicker: typeof FluentCalendarDatePicker
    FluentCalendarView: typeof FluentCalendarView
    FluentCanvas: typeof FluentCanvas
    FluentCaptureElement: typeof FluentCaptureElement
    FluentCard: typeof FluentCard
    FluentChart: typeof FluentChart
    FluentCheckBox: typeof FluentCheckBox
    FluentCol: typeof FluentCol
    FluentColorPicker: typeof FluentColorPicker
    FluentComboBox: typeof FluentComboBox
    FluentCommandBar: typeof FluentCommandBar
    FluentCommandBarFlyout: typeof FluentCommandBarFlyout
    FluentConnectedAnimation: typeof FluentConnectedAnimation
    FluentContentDialog: typeof FluentContentDialog
    FluentContextMenu: typeof FluentContextMenu
    FluentControlExample: typeof FluentControlExample
    FluentDatePicker: typeof FluentDatePicker
    FluentDataGrid: typeof FluentDataGrid
    FluentDescriptions: typeof FluentDescriptions
    FluentDivider: typeof FluentDivider
    FluentDrawer: typeof FluentDrawer
    FluentDropDownButton: typeof FluentDropDownButton
    FluentEmptyState: typeof FluentEmptyState
    FluentExpander: typeof FluentExpander
    FluentFilePicker: typeof FluentFilePicker
    FluentFloatButton: typeof FluentFloatButton
    FluentFlipView: typeof FluentFlipView
    FluentFlyout: typeof FluentFlyout
    FluentGrid: typeof FluentGrid
    FluentGridView: typeof FluentGridView
    FluentHorizontalScrollContainer: typeof FluentHorizontalScrollContainer
    FluentHyperlinkButton: typeof FluentHyperlinkButton
    FluentIcon: typeof FluentIcon
    FluentImage: typeof FluentImage
    FluentImageViewer: typeof FluentImageViewer
    FluentInfoBadge: typeof FluentInfoBadge
    FluentInfoBar: typeof FluentInfoBar
    FluentInkCanvas: typeof FluentInkCanvas
    FluentInkToolbar: typeof FluentInkToolbar
    FluentInput: typeof FluentInput
    FluentItemContainer: typeof FluentItemContainer
    FluentItemsRepeater: typeof FluentItemsRepeater
    FluentItemsView: typeof FluentItemsView
    FluentLayoutPanel: typeof FluentLayoutPanel
    FluentListBox: typeof FluentListBox
    FluentLiquidGlass: typeof FluentLiquidGlass
    FluentListView: typeof FluentListView
    FluentMapControl: typeof FluentMapControl
    FluentMaterialBackdrop: typeof FluentMaterialBackdrop
    FluentMediaPlayer: typeof FluentMediaPlayer
    FluentMediaPlayerElement: typeof FluentMediaPlayerElement
    FluentMenuBar: typeof FluentMenuBar
    FluentMica: typeof FluentMica
    FluentMenuFlyout: typeof FluentMenuFlyout
    FluentModal: typeof FluentModal
    FluentNavigationView: typeof FluentNavigationView
    FluentNumberBox: typeof FluentNumberBox
    FluentPageHeader: typeof FluentPageHeader
    FluentPageTransition: typeof FluentPageTransition
    FluentPagerControl: typeof FluentPagerControl
    FluentPasswordBox: typeof FluentPasswordBox
    FluentParallaxView: typeof FluentParallaxView
    FluentPersonPicture: typeof FluentPersonPicture
    FluentPipsPager: typeof FluentPipsPager
    FluentPivot: typeof FluentPivot
    FluentPivotItem: typeof FluentPivotItem
    FluentPopup: typeof FluentPopup
    FluentProgressBar: typeof FluentProgressBar
    FluentProgressRing: typeof FluentProgressRing
    FluentPullToRefresh: typeof FluentPullToRefresh
    FluentRadioButton: typeof FluentRadioButton
    FluentRadioButtons: typeof FluentRadioButtons
    FluentRangeSlider: typeof FluentRangeSlider
    FluentRating: typeof FluentRating
    FluentRelativePanel: typeof FluentRelativePanel
    FluentRepeatButton: typeof FluentRepeatButton
    FluentResult: typeof FluentResult
    FluentRichEditBox: typeof FluentRichEditBox
    FluentRichTextBlock: typeof FluentRichTextBlock
    FluentRow: typeof FluentRow
    FluentScrollBar: typeof FluentScrollBar
    FluentScrollView: typeof FluentScrollView
    FluentScrollViewer: typeof FluentScrollViewer
    FluentSearchBox: typeof FluentSearchBox
    FluentSegmented: typeof FluentSegmented
    FluentSelect: typeof FluentSelect
    FluentSelectorBar: typeof FluentSelectorBar
    FluentSelectorBarItem: typeof FluentSelectorBarItem
    FluentSemanticZoom: typeof FluentSemanticZoom
    FluentSettingsCard: typeof FluentSettingsCard
    FluentShape: typeof FluentShape
    FluentSkeleton: typeof FluentSkeleton
    FluentSlider: typeof FluentSlider
    FluentSpace: typeof FluentSpace
    FluentSplitButton: typeof FluentSplitButton
    FluentSplitView: typeof FluentSplitView
    FluentStackPanel: typeof FluentStackPanel
    FluentStatistics: typeof FluentStatistics
    FluentSwipeControl: typeof FluentSwipeControl
    FluentTabView: typeof FluentTabView
    FluentTableView: typeof FluentTableView
    FluentTabs: typeof FluentTabs
    FluentTagInput: typeof FluentTagInput
    FluentTeachingTip: typeof FluentTeachingTip
    FluentTextBox: typeof FluentTextBox
    FluentTextBlock: typeof FluentTextBlock
    FluentTheme: typeof FluentTheme
    FluentThemeWrapper: typeof FluentThemeWrapper
    FluentTimePicker: typeof FluentTimePicker
    FluentTimeline: typeof FluentTimeline
    FluentTitleBar: typeof FluentTitleBar
    FluentToast: typeof FluentToast
    FluentToggle: typeof FluentToggle
    FluentToggleButton: typeof FluentToggleButton
    FluentToggleSwitch: typeof FluentToggleSwitch
    FluentToggleSplitButton: typeof FluentToggleSplitButton
    FluentTooltip: typeof FluentTooltip
    FluentTreeView: typeof FluentTreeView
    FluentTwoPaneView: typeof FluentTwoPaneView
    FluentVariableSizedWrapGrid: typeof FluentVariableSizedWrapGrid
    FluentViewbox: typeof FluentViewbox
    FluentVirtualList: typeof FluentVirtualList
    FluentWatermark: typeof FluentWatermark
    FluentWrapPanel: typeof FluentWrapPanel
    FullscreenToggle: typeof FullscreenToggle
    SecondarySidebarMenu: typeof SecondarySidebarMenu
    SplashScreen: typeof SplashScreen
  }
}

declare const VueFluentWidgets: Plugin
export default VueFluentWidgets
