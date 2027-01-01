<template>
  <FluentMaterialBackdrop
    class="fluent-theme" :class="getMaterialClass(material)"
    :style="themeStyles" :theme="effectiveTheme" :material="material" :wallpaper="wallpaper"
  >
    <slot />
  </FluentMaterialBackdrop>
</template>

<script setup>
import { computed, provide, watch } from 'vue'
import { getMaterialClass } from '../utils/material'
import { useThemeScope } from '../utils/useThemeScope'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'

const props = defineProps({
  theme: { type: String, default: 'system' },
  material: { type: [String, Object], default: 'acrylic' },
  wallpaper: { type: String, default: '' },
  accentColor: { type: String, default: '' },
  locale: { type: String, default: 'zh-CN' }
})
const emit = defineEmits(['theme-change', 'material-change'])
const { effectiveTheme, accentStyle } = useThemeScope(props)
const themeStyles = computed(() => {
  const type = typeof props.material === 'string' ? props.material : props.material.type
  return {
    ...accentStyle.value,
    '--bg-material': {
      acrylic: 'var(--bg-acrylic)', mica: 'var(--bg-mica)', 'mica-alt': 'var(--bg-mica-alt)',
      solid: 'var(--bg-card-solid)', none: 'transparent'
    }[type] || 'var(--bg-card)'
  }
})

provide('material', computed(() => props.material))
provide('locale', computed(() => props.locale))
watch(effectiveTheme, value => emit('theme-change', value))
watch(() => props.material, value => emit('material-change', value))
</script>

<style scoped>
.fluent-theme { min-height: 100%; }
</style>
