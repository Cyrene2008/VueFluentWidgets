<template>
  <div class="fluent-menu-flyout-wrapper" ref="wrapperRef">
    <div @click="toggle">
      <slot name="trigger"></slot>
    </div>

    <Teleport to="body">
      <Transition name="flyout">
        <div v-if="isOpen" class="fluent-menu-flyout-overlay" @click.self="close">
          <AcrylicFlyout
            class="fluent-menu-flyout"
            :target="wrapperRef" :placement="placement" :offset="4"
            @dismiss="close"
          >
            <div class="flyout-commands">
              <template v-for="(item, index) in items" :key="index">
                <div v-if="item.type === 'separator'" class="menu-separator"></div>
                <div v-else-if="item.type === 'header'" class="menu-header">{{ item.label }}</div>
                <button
                  v-else
                  type="button" class="menu-item"
                  :class="{ 'is-disabled': item.disabled, 'is-danger': item.danger }"
                  :disabled="item.disabled"
                  @click="onItemClick(item)"
                >
                  <FluentIcon v-if="item.icon" :icon="item.icon" :width="16" class="menu-item-icon" />
                  <span class="menu-item-label">{{ item.label }}</span>
                  <span v-if="item.shortcut" class="menu-item-shortcut">{{ item.shortcut }}</span>
                </button>
              </template>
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

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  items: { type: Array, required: true },
  placement: { type: String, default: 'bottom-start' }
})

const emit = defineEmits(['update:modelValue', 'select', 'open', 'close'])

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

const onItemClick = (item) => {
  if (item.disabled) return
  close()
  emit('select', item)
  if (item.click) {
    item.click()
  }
}
</script>

<style scoped>
.fluent-menu-flyout-wrapper {
  display: inline-flex;
}

.fluent-menu-flyout-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.fluent-menu-flyout {
  min-width: min(200px, 100vw - 8px);
  max-width: calc(100vw - 8px);
}

.flyout-commands {
  max-height: calc(100vh - 10px);
  overflow: auto;
  padding: 4px 0;
}

.menu-separator {
  height: 1px;
  background: var(--border-strong);
  margin: 4px 0;
}

.menu-header {
  padding: 8px 16px 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 16px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 14px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: background 0.2s ease;
  text-align: left;
}

.menu-item:hover {
  background: var(--bg-hover);
}

.menu-item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.menu-item.is-danger {
  color: #c42b1c;
}

.menu-item-icon {
  flex-shrink: 0;
  color: var(--text-secondary);
}

.menu-item-label {
  flex: 1;
}

.menu-item-shortcut {
  font-size: 12px;
  color: var(--text-muted);
  margin-left: 24px;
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
