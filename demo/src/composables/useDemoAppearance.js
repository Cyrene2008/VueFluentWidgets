import { inject, provide, ref, watch } from 'vue'

const appearanceKey = Symbol('demo-appearance')

export const modes = {
  system: ['跟随系统', 'System'],
  light: ['浅色', 'Light'],
  dark: ['深色', 'Dark']
}
export const materials = {
  solid: ['纯色', 'Solid'],
  acrylic: ['亚克力', 'Acrylic'],
  mica: ['云母', 'Mica'],
  'mica-alt': ['云母 Alt', 'Mica Alt'],
  'liquid-glass': ['液态玻璃', 'Liquid Glass'],
  none: ['无材质', 'None']
}
export const wallpapers = [1, 2, 3, 5].map(n => `${import.meta.env.BASE_URL}images/Cyrene0${n}.webp`)

export function preference(key, choices, fallback) {
  const value = ref(fallback)
  try {
    const saved = localStorage.getItem(key)
    if (choices.includes(saved)) value.value = saved
  } catch { /* Storage may be unavailable in a private browsing context. */ }
  watch(value, next => {
    try { localStorage.setItem(key, next) } catch { /* Keep the in-memory choice. */ }
  })
  return value
}

export function provideDemoAppearance() {
  const themeMode = preference('demo-theme-mode', Object.keys(modes), 'light')
  const material = preference('demo-material', Object.keys(materials), 'mica')
  const wallpaper = preference('demo-wallpaper', wallpapers, wallpapers[0])
  const appearance = { themeMode, material, wallpaper }
  provide(appearanceKey, appearance)
  return appearance
}

export const useDemoAppearance = () => inject(appearanceKey)
