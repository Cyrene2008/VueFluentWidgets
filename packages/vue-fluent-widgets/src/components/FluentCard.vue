<template>
  <FluentMaterialBackdrop
    class="fluent-card padding" :class="[getMaterialClass(effective), { hoverable }]"
    :material="effective" :wallpaper="wallpaper" @click="$emit('click', $event)"
  >
    <div class="fluent-card-content"><slot /></div>
  </FluentMaterialBackdrop>
</template>

<script setup>
import { computed, inject, unref } from 'vue'
import FluentMaterialBackdrop from './FluentMaterialBackdrop.vue'
import { getMaterialClass } from '../utils/material'

const props = defineProps({
  hoverable: { type: Boolean, default: false },
  material: { type: [String, Object] },
  wallpaper: { type: String, default: '' }
})
defineEmits(['click'])
const inherited = inject('material', 'acrylic')
const effective = computed(() => props.material || unref(inherited) || 'acrylic')
</script>

<style scoped>
.fluent-card {
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-4);
  overflow: hidden;
}
.fluent-card.padding { padding: 20px; }
.fluent-card.hoverable:hover {
  box-shadow: var(--shadow-8);
  border-color: var(--border-strong);
}
.fluent-card.hoverable:active { box-shadow: var(--shadow-4); }
@media (prefers-reduced-motion: no-preference) {
  .fluent-card.hoverable {
    transition-property: box-shadow, border-color, transform;
    transition-duration: var(--duration-normal);
    transition-timing-function: var(--ease-standard);
  }
  .fluent-card.hoverable:hover { transform: translateY(-1px); }
  .fluent-card.hoverable:active { transform: translateY(0); }
}
</style>
