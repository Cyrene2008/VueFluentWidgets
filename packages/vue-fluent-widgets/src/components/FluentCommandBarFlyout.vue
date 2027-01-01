<template>
  <div class="fluent-command-bar-flyout-wrapper" ref="wrapperRef">
    <div @click="toggle">
      <slot name="trigger"></slot>
    </div>

    <Teleport to="body">
      <Transition name="flyout">
        <div v-if="isOpen" class="fluent-command-bar-flyout-overlay" @click.self="close">
          <AcrylicFlyout
            class="fluent-command-bar-flyout"
            :target="wrapperRef" :placement="placement.includes('-') ? placement : placement + '-start'" :offset="4"
            @dismiss="close"
          >
            <div class="flyout-commands">
              <template v-for="(command, index) in commands" :key="index">
                <div v-if="command.type === 'separator'" class="command-separator"></div>
                <button
                  v-else
                  type="button" class="command-item"
                  :class="{ 'is-disabled': command.disabled }"
                  :disabled="command.disabled"
                  @click="onCommandClick(command)"
                >
                  <FluentIcon v-if="command.icon" :icon="command.icon" :width="16" />
                  <span class="command-label">{{ command.label }}</span>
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
import { ref } from 'vue'
import AcrylicFlyout from './AcrylicFlyout.vue'
import FluentIcon from './FluentIcon.vue'

defineProps({
  commands: { type: Array, required: true },
  placement: { type: String, default: 'bottom-end' }
})

const emit = defineEmits(['command', 'open', 'close'])

const wrapperRef = ref(null)
const isOpen = ref(false)

function toggle() {
  if (isOpen.value) return close()
  isOpen.value = true
  emit('open')
}

function close() {
  isOpen.value = false
  emit('close')
}

const onCommandClick = (command) => {
  if (command.disabled) return
  close()
  emit('command', command)
  if (command.click) {
    command.click()
  }
}
</script>

<style scoped>
.fluent-command-bar-flyout-wrapper {
  display: inline-flex;
}

.fluent-command-bar-flyout-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.fluent-command-bar-flyout {
  min-width: min(200px, 100vw - 8px);
  max-width: calc(100vw - 8px);
}

.flyout-commands {
  max-height: calc(100vh - 10px);
  overflow: auto;
  padding: 4px 0;
}

.command-separator {
  height: 1px;
  background: var(--border-strong);
  margin: 4px 0;
}

.command-item {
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

.command-item:hover {
  background: var(--bg-hover);
}

.command-item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.command-label {
  flex: 1;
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
