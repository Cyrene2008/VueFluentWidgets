/**
 * Fluent Material System
 *
 * 对齐 WinUI 3 / Windows 11 材质模型（Mica、Mica Alt、Acrylic、Liquid Glass）：
 * - Acrylic：tint 层 + luminosity 层 + blur + 噪点纹理，不支持 backdrop-filter 时回退为纯色
 * - Mica：用应用壁纸或渐变模拟桌面壁纸，只模糊壁纸本身，不采样背后内容
 * - Liquid Glass：额外的 Web 玻璃材质，使用背景位移、色散和动态高光
 *
 * 使用方式：
 * 1. 全局设置：在 App.vue 中使用 <FluentTheme material="acrylic">
 * 2. 局部覆盖：在组件上使用 <FluentCard material="acrylic">
 * 3. CSS 变量：直接使用 var(--bg-material) / var(--material-noise)
 */

// 材质类型
export type MaterialType = 'solid' | 'acrylic' | 'mica' | 'mica-alt' | 'liquid-glass' | 'none'

// 材质配置
export interface MaterialConfig {
  type: MaterialType
  /** 色彩层颜色（Acrylic 的 tint、Mica 的着色层） */
  tintColor?: string
  tintOpacity?: number
  /** 亮度层颜色（Acrylic 的 luminosity layer） */
  luminosityColor?: string
  luminosityOpacity?: number
  /** 背景模糊强度 */
  blurAmount?: number
  /** 饱和度增强 */
  saturate?: number
  /** 噪点纹理强度 (0~1) */
  noiseOpacity?: number
  /** 壁纸地址（Mica 用；不传则使用全局 --mica-wallpaper 或渐变模拟） */
  wallpaper?: string
  /** Mica 窗口激活状态；省略时跟随窗口焦点 */
  active?: boolean
  /** backdrop-filter 不可用时的回退纯色（默认取主题背景） */
  fallbackColor?: string
  refraction?: boolean
  /** 最大边缘偏移，单位为 CSS 像素 */
  refractionStrength?: number
  dispersion?: boolean
  dispersionStrength?: number
  pointerTracking?: boolean
}

// 内置噪点纹理（SVG feTurbulence，WinUI Acrylic 的 grain 噪声等效物）
let noiseDataUriCache: string | null = null

export function getNoiseDataUri(): string {
  if (noiseDataUriCache) return noiseDataUriCache
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="160" height="160" filter="url(#n)" opacity="0.55"/></svg>`
  noiseDataUriCache = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
  return noiseDataUriCache
}

// 检测当前环境是否支持 backdrop-filter（用于降级回退）
let backdropSupportCache: boolean | null = null

export function supportsBackdropFilter(): boolean {
  if (backdropSupportCache !== null) return backdropSupportCache
  if (typeof window === 'undefined') return false
  backdropSupportCache = !!(window.CSS?.supports('backdrop-filter', 'blur(1px)') ||
    window.CSS?.supports('-webkit-backdrop-filter', 'blur(1px)'))
  return backdropSupportCache
}

// Web 材质预设；降低叠色强度，为壁纸和实时背景保留色彩。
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

export const MaterialPresets: Record<MaterialType, MaterialPreset> & {
  light: Record<string, Partial<MaterialPreset>>
  dark: Record<string, Partial<MaterialPreset>>
} = {
  solid: {
    type: 'solid',
    tintColor: 'var(--bg-card-solid, #fff)',
    tintOpacity: 1,
    luminosityColor: 'transparent',
    luminosityOpacity: 0,
    blurAmount: 0,
    saturate: 1,
    noiseOpacity: 0,
    fallbackColor: '#ffffff'
  },
  acrylic: {
    type: 'acrylic',
    tintColor: '#fcfcfc',
    tintOpacity: 0.6,
    luminosityColor: '#fcfcfc',
    luminosityOpacity: 0.35,
    blurAmount: 30,
    saturate: 1.4,
    noiseOpacity: 0.06,
    fallbackColor: '#f7f7f7'
  },
  mica: {
    type: 'mica',
    tintColor: '#f3f3f3',
    tintOpacity: 0.84,
    luminosityColor: 'transparent',
    luminosityOpacity: 0,
    blurAmount: 32,
    saturate: 1.2,
    noiseOpacity: 0,
    fallbackColor: '#f3f3f3'
  },
  'mica-alt': {
    type: 'mica-alt',
    tintColor: '#ececec',
    tintOpacity: 0.72,
    luminosityColor: 'transparent',
    luminosityOpacity: 0,
    blurAmount: 32,
    saturate: 1.2,
    noiseOpacity: 0,
    fallbackColor: '#ececec'
  },
  'liquid-glass': {
    type: 'liquid-glass',
    tintColor: '#ffffff',
    tintOpacity: 0.24,
    luminosityColor: '#ffffff',
    luminosityOpacity: 0.08,
    blurAmount: 3,
    saturate: 1.35,
    noiseOpacity: 0.05,
    fallbackColor: '#fafafa'
  },
  none: {
    type: 'none',
    tintColor: 'transparent',
    tintOpacity: 0,
    luminosityColor: 'transparent',
    luminosityOpacity: 0,
    blurAmount: 0,
    saturate: 1,
    noiseOpacity: 0,
    fallbackColor: 'transparent'
  },
  // 主题覆写（深色下 WinUI 使用更暗的 tint）
  light: {
    acrylic: {
      tintColor: '#fcfcfc',
      luminosityColor: '#fcfcfc',
      fallbackColor: '#f7f7f7'
    },
    mica: { tintColor: '#f3f3f3', fallbackColor: '#f3f3f3' },
    'mica-alt': { tintColor: '#ececec', fallbackColor: '#ececec' }
  },
  dark: {
    solid: { tintColor: 'var(--bg-card-solid, #2b2b2b)', fallbackColor: '#2b2b2b' },
    acrylic: {
      tintColor: '#2c2c2c',
      luminosityColor: '#1c1c1c',
      tintOpacity: 0.66,
      luminosityOpacity: 0.35,
      fallbackColor: '#202020'
    },
    mica: { tintColor: '#202020', tintOpacity: 0.88, fallbackColor: '#202020' },
    'mica-alt': { tintColor: '#2b2b2b', tintOpacity: 0.78, fallbackColor: '#2b2b2b' },
    'liquid-glass': {
      tintColor: '#1f1f1f',
      tintOpacity: 0.38,
      luminosityColor: '#141414',
      luminosityOpacity: 0.12,
      fallbackColor: '#202020'
    }
  }
}

function resolveConfig(material: MaterialType | MaterialConfig, theme: 'light' | 'dark'): MaterialPreset & MaterialConfig {
  // Optional props from the standalone components must not erase theme defaults.
  const overrides = typeof material === 'string' ? {} : Object.fromEntries(
    Object.entries(material).filter(([, value]) => value != null && value !== '' &&
      (typeof value !== 'number' || Number.isFinite(value)))
  )
  const type = typeof material === 'string' ? material : material.type
  const base = MaterialPresets[type]?.type ? MaterialPresets[type] : MaterialPresets.solid
  return { ...base, ...MaterialPresets[theme]?.[base.type], ...overrides, type: base.type }
}

export function wallpaperImage(value: string): string {
  const image = value.trim()
  if (/^(?:url|var|(?:repeating-)?(?:linear|radial|conic)-gradient|image-set)\(/i.test(image) || image === 'none') return image
  return `url(${JSON.stringify(image)})`
}

const opacity = (value: number) => String(Math.min(1, Math.max(0, value)))

// 生成材质 CSS 变量
export function getMaterialStyles(
  material: MaterialType | MaterialConfig,
  theme: 'light' | 'dark' = 'light',
  backdropSupported = supportsBackdropFilter()
): Record<string, string> {
  const config = resolveConfig(material, theme)
  const useFallback = ((config.type === 'acrylic' || config.type === 'liquid-glass') && !backdropSupported)
    || ((config.type === 'mica' || config.type === 'mica-alt') && config.active === false)

  const styles: Record<string, string> = {
    '--material-type': config.type,
    '--material-tint-color': config.tintColor,
    '--material-tint-opacity': opacity(config.tintOpacity),
    '--material-luminosity-color': config.luminosityColor || 'transparent',
    '--material-luminosity-opacity': opacity(config.luminosityOpacity),
    '--material-blur': `${Math.max(0, config.blurAmount)}px`,
    '--material-saturate': String(Math.max(0, config.saturate)),
    '--material-fallback': config.fallbackColor,
    '--material-noise-opacity': opacity(config.noiseOpacity),
    '--material-noise': getNoiseDataUri()
  }
  if (config.wallpaper) styles['--mica-wallpaper'] = wallpaperImage(config.wallpaper)

  // 纯色回退时不再绘制滤镜或半透明层。
  if (useFallback) {
    styles['--material-blur'] = '0px'
    styles['--material-tint-opacity'] = '1'
    styles['--material-luminosity-opacity'] = '0'
    styles['--material-noise-opacity'] = '0'
    styles['--material-tint-color'] = config.fallbackColor
  }

  return styles
}

// 生成用于 <FluentCard> 类名的材质类
export function getMaterialClass(material: MaterialType | MaterialConfig): string {
  const type = typeof material === 'string' ? material : material.type
  return `material-${type}`
}
