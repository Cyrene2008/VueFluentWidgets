<template>
  <MenuPresenter
    v-bind="$props"
    @update:model-value="emit('update:modelValue', $event)"
    @update:items="emit('update:items', $event)"
    @select="emit('select', $event)" @open="emit('open')" @close="emit('close')"
  >
    <template #default="{ expanded, controls }">
      <slot name="trigger" :expanded="expanded" :controls="controls" />
    </template>
  </MenuPresenter>
</template>

<script setup>
import MenuPresenter from './MenuPresenter.vue'

defineProps({
  modelValue: { type: Boolean, default: undefined },
  items: { type: Array, required: true },
  placement: { type: String, default: 'bottom-start' },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'update:items', 'select', 'open', 'close'])
</script>
