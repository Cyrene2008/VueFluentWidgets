<template>
  <MenuPresenter
    v-bind="$props" context
    @update:model-value="emit('update:modelValue', $event)"
    @update:items="emit('update:items', $event)"
    @select="emit('select', $event)" @open="emit('open')" @close="emit('close')"
  >
    <slot />
  </MenuPresenter>
</template>

<script setup>
import MenuPresenter from './MenuPresenter.vue'

defineProps({
  modelValue: { type: Boolean, default: undefined },
  items: { type: Array, required: true },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'update:items', 'select', 'open', 'close'])
</script>
