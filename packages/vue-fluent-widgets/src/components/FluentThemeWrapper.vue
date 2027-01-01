<template>
  <div
    class="fluent-theme-wrapper"
    :class="'theme-' + effectiveTheme"
    :style="[accentStyle, fontFamily && { '--font-ui': fontFamily }]"
  >
    <slot />
  </div>
</template>

<script setup>
import { useThemeScope } from '../utils/useThemeScope'

const props = defineProps({
  theme: { type: String, default: 'system', validator: value => ['light', 'dark', 'system'].includes(value) },
  accentColor: { type: String, default: '' },
  fontFamily: { type: String, default: '' }
})

const { effectiveTheme, accentStyle } = useThemeScope(props)
</script>

<style scoped>
.fluent-theme-wrapper {
  color: var(--text-primary);
  font-family: var(--font-ui);
}

.theme-light {
  color-scheme: light;
}

.theme-dark {
  color-scheme: dark;
}
</style>
