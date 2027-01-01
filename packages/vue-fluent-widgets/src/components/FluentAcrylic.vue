<template>
  <FluentMaterialBackdrop class="fluent-acrylic" :material="material" :theme="theme" :radius="radius">
    <slot />
  </FluentMaterialBackdrop>
</template>

<script setup>
import { computed } from 'vue'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'

const props = defineProps({
  theme: String,
  blurAmount: Number,
  saturate: Number,
  tintColor: String,
  tintOpacity: Number,
  luminosityColor: String,
  luminosityOpacity: Number,
  noiseOpacity: Number,
  fallbackColor: String,
  radius: String
})

const material = computed(() => ({
  type: 'acrylic',
  blurAmount: props.blurAmount, saturate: props.saturate,
  tintColor: props.tintColor, tintOpacity: props.tintOpacity,
  luminosityColor: props.luminosityColor, luminosityOpacity: props.luminosityOpacity,
  noiseOpacity: props.noiseOpacity, fallbackColor: props.fallbackColor
}))
</script>
