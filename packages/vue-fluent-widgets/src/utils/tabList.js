// Use rendered order so slotted and array-backed tabs share a single tab stop.
const tabsIn = el => [...el.querySelectorAll(':scope > button[role="tab"]')]

function syncTabStop(el) {
  const tabs = tabsIn(el)
  const active = tabs.find(tab => !tab.disabled && tab.getAttribute('aria-selected') === 'true')
    ?? tabs.find(tab => !tab.disabled)
  for (const tab of tabs) tab.tabIndex = tab === active ? 0 : -1
}

function navigate(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
  const tabs = tabsIn(event.currentTarget).filter(tab => !tab.disabled)
  const index = tabs.indexOf(event.target)
  if (index < 0) return
  let next
  switch (event.key) {
    case 'Home': next = 0; break
    case 'End': next = tabs.length - 1; break
    case 'ArrowLeft':
    case 'ArrowRight': {
      const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
      const step = (event.key === 'ArrowRight') !== rtl ? 1 : -1
      next = (index + step + tabs.length) % tabs.length
      break
    }
    default: return
  }
  event.preventDefault()
  tabs[next].focus()
  if (tabs[next].getAttribute('aria-selected') !== 'true') tabs[next].click()
}

export const vTabList = {
  mounted(el) {
    syncTabStop(el)
    el.addEventListener('keydown', navigate)
  },
  updated: syncTabStop,
  beforeUnmount(el) { el.removeEventListener('keydown', navigate) }
}
