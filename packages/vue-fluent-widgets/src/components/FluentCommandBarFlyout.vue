<template>
  <MenuPresenter
    class="fluent-command-bar-flyout-wrapper" panel-class="fluent-command-bar-flyout"
    :items="commands" :placement="placement.includes('-') ? placement : placement + '-start'"
    @select="emit('command', $event)" @open="emit('open')" @close="emit('close')"
  >
    <template #default="{ expanded, controls }">
      <slot name="trigger" :expanded="expanded" :controls="controls" />
    </template>
  </MenuPresenter>
</template>

<script setup>
import MenuPresenter from './MenuPresenter.vue'

defineProps({
  commands: { type: Array, required: true },
  placement: { type: String, default: 'bottom-end' }
})

const emit = defineEmits(['command', 'open', 'close'])
</script>
