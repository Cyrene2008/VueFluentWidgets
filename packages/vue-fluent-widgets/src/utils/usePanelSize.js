import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'

// Measure the space available to children, excluding the panel's border and padding.
export function usePanelSize() {
  const panel = ref(null)
  const size = shallowRef({ width: 0, height: 0 })
  let observer

  const update = ({ width, height }) => {
    if (size.value.width !== width || size.value.height !== height) {
      size.value = { width, height }
    }
  }

  const measure = () => {
    const el = panel.value
    if (!el) return
    const style = getComputedStyle(el)
    update({
      width: Math.max(0, el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)),
      height: Math.max(0, el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom))
    })
  }

  onMounted(() => {
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return
    }
    observer = new ResizeObserver(([entry]) => update(entry.contentRect))
    observer.observe(panel.value)
  })

  onBeforeUnmount(() => {
    if (observer) observer.disconnect()
    else window.removeEventListener('resize', measure)
  })

  return { panel, size }
}
