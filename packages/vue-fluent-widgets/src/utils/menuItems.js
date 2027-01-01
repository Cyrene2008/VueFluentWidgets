export const checkable = item => ['checkbox', 'toggle', 'radio'].includes(item.type)

export function checkedItem(item) {
  return { ...item, checked: item.type === 'radio' || !item.checked }
}

// Preserve all unaffected command objects, including their reactive disabled getters.
export function replaceMenuItem(items, index, replacement) {
  return items.map((item, i) => {
    if (i === index) return replacement
    if (replacement.type === 'radio' && item.type === 'radio' && item.group === replacement.group && item.checked) {
      return { ...item, checked: false }
    }
    return item
  })
}
