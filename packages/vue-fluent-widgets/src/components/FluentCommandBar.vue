<template>
  <div class="fluent-command-bar" role="toolbar" @keydown="navigate">
    <div ref="bar" class="command-bar-primary">
      <div ref="viewport" class="command-viewport">
        <div ref="row" class="command-bar-primary-content">
          <template v-for="(command, index) in primary" :key="index">
            <div v-if="command.type === 'separator'" role="separator" aria-orientation="vertical"
              class="command-separator" :class="{ 'in-overflow': index >= visibleCount }" />
            <span v-else-if="command.type === 'header'" class="command-header"
              :class="{ 'in-overflow': index >= visibleCount }">{{ command.label }}</span>
            <MenuPresenter v-else-if="command.children?.length" :items="command.children"
              :disabled="command.disabled || index >= visibleCount" :class="{ 'in-overflow': index >= visibleCount }"
              @update:items="replace(command, { ...command, children: $event })"
              @select="emit('command-click', $event)">
              <template #default="{ expanded, controls }">
                <button type="button" class="command-button" :disabled="command.disabled || index >= visibleCount"
                  :aria-label="command.label" :title="!showLabels ? command.label : undefined"
                  aria-haspopup="menu" :aria-expanded="expanded" :aria-controls="controls"
                  :data-stop="index" :tabindex="tabStop === index ? 0 : -1" @focus="active = index">
                  <FluentIcon v-if="command.icon" :icon="command.icon" :width="20" />
                  <span v-if="command.label && (showLabels || !command.icon)">{{ command.label }}</span>
                  <FluentIcon icon="chevron-down-16-regular" :width="14" />
                </button>
              </template>
            </MenuPresenter>
            <button v-else type="button" class="command-button"
              :class="{ 'in-overflow': index >= visibleCount }"
              :disabled="command.disabled || index >= visibleCount"
              :aria-pressed="checkable(command) ? !!command.checked : undefined"
              :aria-label="command.label" :title="!showLabels ? command.label : undefined"
              :data-stop="index" :tabindex="tabStop === index ? 0 : -1"
              @focus="active = index" @click="invoke(command)">
              <FluentIcon v-if="command.icon" :icon="command.icon" :width="20" />
              <span v-if="command.label && (showLabels || !command.icon)">{{ command.label }}</span>
            </button>
          </template>
        </div>
      </div>
      <MenuPresenter v-if="overflow.length" v-model="open" class="overflow-menu"
        :items="overflow" placement="bottom-end" @update:items="updateOverflow" @select="emit('command-click', $event)">
        <template #default="{ expanded, controls }">
          <button type="button" class="command-bar-overflow" data-stop="more"
            :aria-label="moreLabel" :title="moreLabel" aria-haspopup="menu"
            :aria-expanded="expanded" :aria-controls="controls"
            :tabindex="tabStop === 'more' ? 0 : -1" @focus="active = 'more'">
            <FluentIcon icon="more-horizontal-20-regular" :width="20" />
          </button>
        </template>
      </MenuPresenter>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, nextTick, onBeforeUnmount, onMounted, onUpdated, ref, shallowRef, unref, watch } from 'vue'
import FluentIcon from './FluentIcon.vue'
import MenuPresenter from './MenuPresenter.vue'
import { checkable, checkedItem, replaceMenuItem } from '../utils/menuItems.js'

const props = defineProps({
  primaryCommands: { type: Array, default: () => [] },
  secondaryCommands: { type: Array, default: () => [] },
  showLabels: { type: Boolean, default: true }
})
const emit = defineEmits(['command-click', 'update:primaryCommands', 'update:secondaryCommands'])
const locale = inject('locale', 'en-US')
const moreLabel = computed(() => String(unref(locale)).startsWith('zh') ? '更多命令' : 'More commands')
const bar = ref(null)
const viewport = ref(null)
const row = ref(null)
const open = ref(false)
const visibleCount = ref(Infinity)

function grouped(commands) {
  return commands.filter((command, i) => command.type !== 'separator' ||
    (i > 0 && commands[i - 1].type !== 'separator' && commands.slice(i + 1).some(c => c.type !== 'separator')))
}

const main = shallowRef(props.primaryCommands)
const secondary = shallowRef(props.secondaryCommands)
watch(() => props.primaryCommands, commands => { main.value = commands })
watch(() => props.secondaryCommands, commands => { secondary.value = commands })
const primary = computed(() => grouped(main.value))
const overflow = computed(() => grouped([
  ...primary.value.slice(visibleCount.value),
  { type: 'separator' },
  ...secondary.value
]))

// Update the original list, not the measured slice. Radio groups can straddle More.
function replace(command, next) {
  const index = main.value.indexOf(command)
  if (index >= 0) {
    main.value = replaceMenuItem(main.value, index, next)
    emit('update:primaryCommands', main.value)
  } else {
    secondary.value = replaceMenuItem(secondary.value, secondary.value.indexOf(command), next)
    emit('update:secondaryCommands', secondary.value)
  }
}

function updateOverflow(items, index) {
  replace(overflow.value[index], items[index])
}

// Keep one intrinsic-width row, including hidden commands, so it can expand again.
// When the last overflow item fits, reclaim the space occupied by the More button.
function measure() {
  const room = viewport.value.getBoundingClientRect()
  const children = row.value.children
  let count = children.length
  if (props.secondaryCommands.length || row.value.getBoundingClientRect().width > bar.value.getBoundingClientRect().width) {
    for (let i = 0; i < children.length; i++) {
      const { left, right } = children[i].getBoundingClientRect()
      if (left < room.left || right > room.right) {
        count = i
        break
      }
    }
  }
  if (primary.value[count - 1]?.type === 'separator') count--
  visibleCount.value = count
}

let observer
onMounted(() => {
  measure()
  if (typeof ResizeObserver === 'undefined') return window.addEventListener('resize', measure)
  observer = new ResizeObserver(measure)
  observer.observe(bar.value)
  observer.observe(row.value)
})
onUpdated(measure)
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', measure)
})

const active = ref(null)
const stops = computed(() => {
  const result = []
  primary.value.slice(0, visibleCount.value).forEach((command, index) => {
    if (!['separator', 'header'].includes(command.type) && !command.disabled) result.push(index)
  })
  if (overflow.value.length) result.push('more')
  return result
})
const tabStop = computed(() => {
  if (active.value >= visibleCount.value && overflow.value.length) return 'more'
  return stops.value.includes(active.value) ? active.value : stops.value[0]
})
const control = stop => bar.value.querySelector(`[data-stop="${stop}"]`)

watch(tabStop, (stop, previous) => {
  if (!bar.value) return
  const closing = open.value && !overflow.value.length
  if (closing) open.value = false
  if (closing || control(previous) === document.activeElement) {
    nextTick(() => bar.value && control(stop)?.focus({ preventScroll: true }))
  }
})

function navigate(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
  const items = stops.value
  const index = items.indexOf(tabStop.value)
  if (index < 0) return
  const direction = getComputedStyle(bar.value).direction === 'rtl' ? -1 : 1
  let target
  switch (event.key) {
    case 'ArrowLeft': target = (index - direction + items.length) % items.length; break
    case 'ArrowRight': target = (index + direction + items.length) % items.length; break
    case 'Home': target = 0; break
    case 'End': target = items.length - 1; break
    default: return
  }
  event.preventDefault()
  control(items[target])?.focus()
}

function invoke(command) {
  if (command.disabled) return
  if (checkable(command)) {
    const next = checkedItem(command)
    replace(command, next)
    command = next
  }
  emit('command-click', command)
  command.click?.()
}
</script>

<style scoped>
.fluent-command-bar {
  display: flex;
  align-items: center;
  min-width: 0;
  height: 48px;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-strong);
  padding: 0 8px;
}

.command-bar-primary, .command-bar-primary-content {
  display: flex;
  align-items: center;
  gap: 4px;
}
.command-bar-primary, .command-viewport { flex: 1; min-width: 0; }
.command-viewport { overflow: clip; }
.command-bar-primary-content { width: max-content; }
.in-overflow { visibility: hidden; }
.overflow-menu { flex: none; }

.command-separator {
  width: 1px;
  height: 24px;
  background: var(--border-strong);
  margin: 0 4px;
}

.command-button, .command-bar-overflow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font: 14px var(--font-ui);
  cursor: pointer;
  transition: background 0.2s ease;
  white-space: nowrap;
}

.command-bar-overflow { width: 36px; padding: 0; }
.command-header { padding-inline: 8px; font: 12px var(--font-ui); color: var(--text-secondary); }
.command-button[aria-pressed=true] { background: var(--accent); color: var(--text-on-accent); }
.command-button:enabled:not([aria-pressed=true]):hover, .command-bar-overflow:hover,
.command-bar-overflow[aria-expanded=true] { background: var(--bg-hover); }
.command-button:disabled { opacity: 0.5; cursor: not-allowed; }
button:focus-visible { outline: 2px solid var(--text-primary); outline-offset: -2px; }
</style>
