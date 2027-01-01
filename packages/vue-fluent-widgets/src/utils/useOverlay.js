import { onBeforeMount, watch } from 'vue'

// Teleports share a document even when their Vue owners are nested.
const overlays = []
let previousOverflow

function onKeyDown(event) {
  if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing ||
      event.keyCode === 229 || event.target?.composing) return
  const top = overlays.at(-1)
  if (!top?.props.closeOnEscape) return
  event.preventDefault()
  top.dismiss()
}

export function useOverlay(isOpen, props, dismiss, { lockScroll = false } = {}) {
  // Register before child panels mount, including when initially open. A
  // component-owned watcher cleans up on both close and direct unmount.
  onBeforeMount(() => {
    watch(isOpen, (open, _, onCleanup) => {
      if (!open) return
      const entry = { props, dismiss, lockScroll }
      if (!overlays.length) document.addEventListener('keydown', onKeyDown)
      if (lockScroll && !overlays.some(item => item.lockScroll)) {
        previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
      }
      overlays.push(entry)
      onCleanup(() => {
        overlays.splice(overlays.indexOf(entry), 1)
        if (!overlays.length) document.removeEventListener('keydown', onKeyDown)
        if (lockScroll && !overlays.some(item => item.lockScroll)) {
          document.body.style.overflow = previousOverflow
        }
      })
    }, { immediate: true })
  })
}
