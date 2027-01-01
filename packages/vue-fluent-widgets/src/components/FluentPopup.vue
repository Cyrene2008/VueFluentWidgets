<template>
  <Teleport to="body">
    <Transition name="popup">
      <div
        v-if="modelValue"
        class="fluent-popup-overlay"
        @click.self="closeOnOverlay && close()"
      >
        <AcrylicFlyout
          class="fluent-popup" :class="'placement-' + placement"
          :target="target" :placement="placement" :offset="offset"
          :close-on-escape="closeOnEscape" @dismiss="close"
        >
          <div class="popup-content"><slot /></div>
        </AcrylicFlyout>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'
import AcrylicFlyout from './AcrylicFlyout.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  placement: { type: String, default: 'bottom' },
  target: { type: [Object, String], default: null },
  offset: { type: Number, default: 8 },
  closeOnOverlay: { type: Boolean, default: true },
  closeOnEscape: { type: Boolean, default: true }
})

const emit = defineEmits(['update:modelValue', 'open', 'close'])

watch(() => props.modelValue, open => {
  if (open) emit('open')
})

function close() {
  emit('update:modelValue', false)
  emit('close')
}
</script>

<style scoped>
.fluent-popup-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.fluent-popup {
  min-width: 100px;
  min-height: 50px;
  max-width: 90vw;
}

.popup-content {
  max-height: calc(90vh - 2px);
  overflow: auto;
}

.popup-enter-active {
  transition: all 0.2s ease;
}

.popup-leave-active {
  transition: all 0.15s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
