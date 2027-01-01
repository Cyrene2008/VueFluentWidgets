<template>
  <div
    ref="trigger" :class="context ? 'fluent-context-menu-wrapper' : 'fluent-menu-flyout-wrapper'"
    :role="!context && !hasControl ? 'button' : undefined"
    :tabindex="disabled ? undefined : hasControl ? -1 : 0"
    aria-haspopup="menu" :aria-expanded="open" :aria-controls="open ? id + '-0' : undefined"
    @click="onClick" @contextmenu="onContextMenu" @keydown="onTriggerKey"
  >
    <slot :expanded="open" :controls="open ? id + '-0' : undefined" />

    <Teleport to="body">
      <div v-if="open" class="fluent-menu-flyout-overlay" @click.self="close" @contextmenu.self.prevent="close">
        <AcrylicFlyout
          v-for="(level, depth) in levels" :key="depth"
          class="fluent-menu-flyout" :class="panelClass"
          :target="level.target" :placement="depth ? 'right' : placement" :offset="4"
          @dismiss="dismiss(depth)"
        >
          <div
            :id="id + '-' + depth" class="flyout-commands" role="menu" tabindex="-1"
            :aria-label="level.label" @keydown="onMenuKey($event, depth)"
          >
            <template v-for="(item, index) in level.items" :key="index">
              <div v-if="item.type === 'separator'" class="menu-separator" role="separator" />
              <div v-else-if="item.type === 'header'" class="menu-header">{{ item.label }}</div>
              <button
                v-else type="button" class="menu-item" tabindex="-1" :disabled="item.disabled"
                :role="roleFor(item)" :aria-checked="checkable(item) ? !!item.checked : undefined"
                :aria-haspopup="item.children?.length ? 'menu' : undefined"
                :aria-expanded="item.children?.length ? path[depth]?.index === index : undefined"
                :aria-controls="path[depth]?.index === index ? id + '-' + (depth + 1) : undefined"
                :class="{ 'is-danger': item.danger }" :data-index="index"
                @click="activate(depth, index, $event.currentTarget)"
                @pointerenter="hover($event, depth, index)" @pointerleave="cancelHover"
              >
                <span v-if="level.hasIcons" class="menu-icon" aria-hidden="true">
                  <span v-if="checkable(item) && item.checked">{{ item.type === 'radio' ? '●' : '✓' }}</span>
                  <FluentIcon v-else-if="item.icon" :icon="item.icon" :width="16" />
                </span>
                <span class="menu-label">{{ item.label }}</span>
                <span v-if="item.shortcut" class="menu-shortcut" aria-hidden="true">{{ item.shortcut }}</span>
                <span v-if="item.children?.length" aria-hidden="true">›</span>
              </button>
            </template>
          </div>
        </AcrylicFlyout>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue'
import AcrylicFlyout from './AcrylicFlyout.vue'
import FluentIcon from './FluentIcon.vue'
import { checkable, checkedItem, replaceMenuItem } from '../utils/menuItems.js'

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  items: { type: Array, required: true },
  placement: { type: String, default: 'bottom-start' },
  disabled: Boolean,
  context: Boolean,
  panelClass: String
})
const emit = defineEmits(['update:modelValue', 'update:items', 'select', 'open', 'close'])
const id = useId()
const trigger = ref(null)
const hasControl = ref(false)
const focusable = 'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable=true]'
const localOpen = ref(false)
const open = computed(() => !props.disabled && (props.modelValue ?? localOpen.value))
const items = shallowRef(props.items)
watch(() => props.items, value => { items.value = value })
const point = shallowRef(null)
const path = shallowRef([])
const roleFor = item => item.type === 'radio' ? 'menuitemradio' : checkable(item) ? 'menuitemcheckbox' : 'menuitem'

const levels = computed(() => {
  const result = []
  let list = items.value
  let target = point.value ?? trigger.value
  let label
  for (const entry of [...path.value, null]) {
    result.push({ items: list, target, label, hasIcons: list.some(item => item.icon || checkable(item)) })
    if (!entry) break
    const parent = list[entry.index]
    if (!parent?.children?.length || parent.disabled) break
    list = parent.children
    label = parent.label
    target = entry.target
  }
  return result
})

const menu = depth => document.getElementById(id + '-' + depth)
const buttons = panel => [...panel.querySelectorAll('button:enabled')]
function focusMenu(depth, last = false) {
  const panel = menu(depth)
  if (panel) (buttons(panel).at(last ? -1 : 0) ?? panel).focus()
}

let hoverTimer
let returnFocus
let focusLast = false
watch(() => props.disabled, disabled => {
  if (disabled && (props.modelValue ?? localOpen.value)) close()
})
onMounted(() => {
  hasControl.value = !!trigger.value.querySelector(focusable)
  if (open.value) focusMenu(0)
})
watch(open, visible => {
  if (!visible) {
    cancelHover()
    path.value = []
    point.value = null
    focusLast = false
    return
  }
  focusMenu(0, focusLast)
}, { flush: 'post' })

function show(event, last = false) {
  if (props.disabled || open.value) return
  returnFocus = event.target.closest(focusable) ?? trigger.value
  focusLast = last
  localOpen.value = true
  emit('update:modelValue', true)
  emit('open')
}

function close() {
  cancelHover()
  localOpen.value = false
  emit('update:modelValue', false)
  emit('close')
  const control = returnFocus ?? trigger.value?.querySelector(focusable) ?? trigger.value
  control?.focus({ preventScroll: true })
}

function onClick(event) {
  if (!props.context) open.value ? close() : show(event)
}

function onContextMenu(event) {
  if (!props.context || props.disabled || event.defaultPrevented) return
  event.preventDefault()
  const { clientX: x, clientY: y } = event
  point.value = { getBoundingClientRect: () => new DOMRect(x, y, 0, 0) }
  show(event)
}

function onTriggerKey(event) {
  if (props.disabled || event.defaultPrevented) return
  if (props.context) {
    if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return
  } else if (!['ArrowDown', 'ArrowUp'].includes(event.key) &&
    !(event.target === trigger.value && ['Enter', ' '].includes(event.key))) return
  event.preventDefault()
  show(event, event.key === 'ArrowUp')
}

function cancelHover() {
  clearTimeout(hoverTimer)
}
onBeforeUnmount(cancelHover)

function dismiss(depth) {
  if (!depth) return close()
  cancelHover()
  path.value[depth - 1]?.target.focus({ preventScroll: true })
  path.value = path.value.slice(0, depth - 1)
}

function expand(depth, index, target, focus) {
  cancelHover()
  const next = path.value.slice(0, depth)
  const hasChildren = levels.value[depth].items[index].children?.length
  if (hasChildren) next.push({ index, target })
  path.value = next
  if (hasChildren && focus) nextTick(() => focusMenu(depth + 1))
}

function hover(event, depth, index) {
  cancelHover()
  if (event.pointerType !== 'mouse' || path.value[depth]?.index === index) return
  const target = event.currentTarget
  hoverTimer = setTimeout(() => {
    if (!target.isConnected || target.disabled) return
    target.focus({ preventScroll: true })
    expand(depth, index, target, false)
  }, 180)
}

function activate(depth, index, target) {
  cancelHover()
  const list = levels.value[depth].items
  let item = list[index]
  if (item.disabled) return
  if (item.children?.length) return expand(depth, index, target, true)

  if (checkable(item)) {
    // Rebuild just the changed branch so a controlled menu never mutates its input.
    item = checkedItem(item)
    let updated = replaceMenuItem(list, index, item)
    for (let d = depth - 1; d >= 0; d--) {
      const parent = path.value[d].index
      updated = levels.value[d].items.map((entry, i) => i === parent ? { ...entry, children: updated } : entry)
    }
    items.value = updated
    emit('update:items', updated, depth ? path.value[0].index : index)
  }
  close()
  emit('select', item)
  item.click?.()
}

function onMenuKey(event, depth) {
  cancelHover()
  if (event.key === 'Tab') return close()
  if (event.key === 'ArrowLeft' && depth) {
    event.preventDefault()
    return dismiss(depth)
  }
  const entries = buttons(event.currentTarget)
  if (!entries.length) return
  const current = entries.indexOf(event.target)
  if (event.key === 'ArrowRight' && current >= 0) {
    event.preventDefault()
    return expand(depth, Number(event.target.dataset.index), event.target, true)
  }
  let next
  switch (event.key) {
    case 'ArrowUp': next = entries.at(current - 1); break
    case 'ArrowDown': next = entries[(current + 1) % entries.length]; break
    case 'Home': next = entries[0]; break
    case 'End': next = entries.at(-1); break
    default:
      if (event.key.length !== 1 || event.key === ' ' || event.ctrlKey || event.metaKey || event.altKey) return
      next = [...entries.slice(current + 1), ...entries.slice(0, current + 1)]
        .find(button => button.querySelector('.menu-label').textContent.trim().toLowerCase().startsWith(event.key.toLowerCase()))
  }
  if (next) {
    event.preventDefault()
    path.value = path.value.slice(0, depth)
    next.focus()
  }
}
</script>

<style scoped>
.fluent-menu-flyout-wrapper { display: inline-flex; }
.fluent-menu-flyout-overlay { position: fixed; inset: 0; z-index: 1000; }
.fluent-menu-flyout {
  box-sizing: border-box;
  min-width: min(200px, 100vw - 8px);
  max-width: calc(100vw - 8px);
}
.flyout-commands {
  box-sizing: border-box;
  max-height: calc(100vh - 10px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px;
  font: 14px var(--font-ui);
  color: var(--text-primary);
}
.menu-separator { height: 1px; background: var(--border-strong); margin: 4px 8px; }
.menu-header { padding: 8px 10px 4px; font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.menu-item {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  gap: 10px;
  width: 100%;
  min-height: 32px;
  padding: 6px 10px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: start;
}
.menu-item:enabled:hover, .menu-item[aria-expanded=true], .menu-item:focus-visible { background: var(--bg-hover); }
.menu-item:focus-visible { outline: 2px solid var(--text-primary); outline-offset: -2px; }
.menu-item:disabled { opacity: 0.5; cursor: not-allowed; }
.menu-item.is-danger { color: var(--text-error, #c42b1c); }
.menu-icon { display: grid; place-items: center; flex: 0 0 16px; color: inherit; }
.menu-label { flex: 1; overflow-wrap: anywhere; }
.menu-shortcut { font-size: 12px; color: var(--text-muted); margin-inline-start: 12px; }
</style>
