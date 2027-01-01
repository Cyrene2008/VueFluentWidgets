<template>
  <div class="fluent-flyout-wrapper" ref="wrapperRef">
    <div class="flyout-trigger" @click="toggle">
      <slot name="trigger">
        <FluentButton>打开弹出框</FluentButton>
      </slot>
    </div>

    <Teleport to="body">
      <Transition name="flyout">
        <div v-if="isOpen" class="fluent-flyout-overlay" @click.self="closeOnOverlay && close()">
          <AcrylicFlyout
            class="fluent-flyout" :class="'placement-' + placement"
            :target="wrapperRef" :placement="placement"
            :close-on-escape="closeOnEscape" @dismiss="close"
          >
            <div v-if="title" class="flyout-header">
              <h3 class="flyout-title">{{ title }}</h3>
              <button v-if="closable" type="button" class="flyout-close" @click="close">
                <FluentIcon icon="dismiss-16-regular" :width="16" />
              </button>
            </div>
            <div class="flyout-content">
              <slot></slot>
            </div>
            <div v-if="$slots.footer" class="flyout-footer">
              <slot name="footer"></slot>
            </div>
          </AcrylicFlyout>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AcrylicFlyout from './AcrylicFlyout.vue'
import FluentIcon from './FluentIcon.vue'
import FluentButton from './FluentButton.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  title: { type: String, default: '' },
  placement: { type: String, default: 'bottom' },
  closable: { type: Boolean, default: true },
  closeOnEscape: { type: Boolean, default: true },
  closeOnOverlay: { type: Boolean, default: true }
})

const emit = defineEmits(['update:modelValue', 'open', 'close'])

const wrapperRef = ref(null)
const localIsOpen = ref(false)
const isOpen = computed(() => props.modelValue ?? localIsOpen.value)

function toggle() {
  if (isOpen.value) return close()
  localIsOpen.value = true
  emit('update:modelValue', true)
  emit('open')
}

function close() {
  localIsOpen.value = false
  emit('update:modelValue', false)
  emit('close')
}
</script>

<style scoped>
.fluent-flyout-wrapper {
  display: inline-flex;
}

.flyout-trigger {
  cursor: pointer;
}

.fluent-flyout-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.fluent-flyout {
  display: flex;
  flex-direction: column;
  min-width: min(200px, 100vw - 16px);
  max-width: min(400px, 100vw - 16px);
  max-height: 80vh;
}

.flyout-header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--border-strong);
}

.flyout-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.flyout-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.2s ease;
}

.flyout-close:hover {
  background: var(--bg-hover);
}

.flyout-content {
  padding: 16px;
  overflow-y: auto;
  min-height: 0;
}

.flyout-footer {
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--border-strong);
}

.flyout-enter-active {
  transition: all 0.2s ease;
}

.flyout-leave-active {
  transition: all 0.15s ease;
}

.flyout-enter-from,
.flyout-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
