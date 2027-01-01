import { computed, inject, provide, unref } from 'vue'
import { useMedia } from './useMedia'

// Teleported surfaces inherit Vue injections but not the CSS of their trigger.
export function useThemeScope(props) {
  const dark = useMedia('(prefers-color-scheme: dark)', () => props.theme === 'system')
  const effectiveTheme = computed(() => props.theme === 'system' ? (dark.value ? 'dark' : 'light') : props.theme)
  const inheritedAccent = inject('fluentAccentStyle', null)
  const accentStyle = computed(() => props.accentColor ? {
    '--fluent-accent': props.accentColor === 'system' ? 'AccentColor' : props.accentColor,
    '--accent': 'var(--fluent-accent)'
  } : unref(inheritedAccent))
  provide('theme', effectiveTheme)
  provide('fluentAccentStyle', accentStyle)
  return { effectiveTheme, accentStyle }
}
