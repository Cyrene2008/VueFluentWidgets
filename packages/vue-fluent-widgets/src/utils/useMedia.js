import { ref, watchEffect, onMounted } from 'vue'

export function useMedia(query, enabled = () => true) {
  const matches = ref(false)
  onMounted(() => {
    watchEffect(cleanup => {
      if (!enabled() || !window.matchMedia) return
      const media = window.matchMedia(query)
      const update = () => { matches.value = media.matches }
      update()
      if (media.addEventListener) {
        media.addEventListener('change', update)
        cleanup(() => media.removeEventListener('change', update))
      } else {
        media.addListener?.(update)
        cleanup(() => media.removeListener?.(update))
      }
    })
  })
  return matches
}
