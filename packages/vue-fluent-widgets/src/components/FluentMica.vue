<template>
  <FluentMaterialBackdrop class="fluent-mica" :material="material" :theme="theme" :radius="radius">
    <slot />
  </FluentMaterialBackdrop>
</template>

<script setup>
import { computed } from 'vue'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'

const props = defineProps({
  variant: { type: String, default: 'base', validator: v => ['base', 'alt'].includes(v) },
  theme: String,
  wallpaper: String,
  active: { type: Boolean, default: undefined },
  blurAmount: Number,
  saturate: Number,
  tintColor: String,
  tintOpacity: Number,
  fallbackColor: String,
  radius: String
})

const material = computed(() => ({
  type: props.variant === 'alt' ? 'mica-alt' : 'mica',
  wallpaper: props.wallpaper, active: props.active,
  blurAmount: props.blurAmount, saturate: props.saturate,
  tintColor: props.tintColor, tintOpacity: props.tintOpacity, fallbackColor: props.fallbackColor
}))
</script>
