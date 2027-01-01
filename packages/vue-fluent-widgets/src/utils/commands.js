// StandardUICommand metadata. Applications supply the operation; nothing listens globally.
const standard = {
  cut: ['Cut', '剪切', 'cut', 'Ctrl+X'],
  copy: ['Copy', '复制', 'copy', 'Ctrl+C'],
  paste: ['Paste', '粘贴', 'clipboard-paste', 'Ctrl+V'],
  selectAll: ['Select all', '全选', 'select-all-on', 'Ctrl+A'],
  delete: ['Delete', '删除', 'delete', 'Delete'],
  share: ['Share', '共享', 'share'],
  save: ['Save', '保存', 'save', 'Ctrl+S'],
  open: ['Open', '打开', 'folder-open', 'Ctrl+O'],
  close: ['Close', '关闭', 'dismiss', 'Ctrl+W'],
  pause: ['Pause', '暂停', 'pause'],
  play: ['Play', '播放', 'play'],
  stop: ['Stop', '停止', 'stop'],
  forward: ['Forward', '前进', 'arrow-right', 'Alt+ArrowRight'],
  backward: ['Back', '后退', 'arrow-left', 'Alt+ArrowLeft'],
  undo: ['Undo', '撤销', 'arrow-undo', 'Ctrl+Z'],
  redo: ['Redo', '重做', 'arrow-redo', 'Ctrl+Y']
}

export function createCommand({ label, icon, shortcut, execute, canExecute = () => true }) {
  if (typeof execute !== 'function') throw new TypeError('A command requires an execute callback')
  return {
    label, icon, shortcut,
    get disabled() { return !canExecute() },
    click() {
      if (canExecute()) execute()
    }
  }
}

export function createStandardCommand(kind, { locale = 'en-US', ...options }) {
  if (!Object.hasOwn(standard, kind)) throw new RangeError('Unknown standard command: ' + kind)
  const [en, zh, icon, shortcut] = standard[kind]
  return createCommand({
    label: locale.startsWith('zh') ? zh : en, icon: icon + '-20-regular', shortcut, ...options
  })
}

// Call from the desired focus scope. Do not steal IME or native editing shortcuts.
export function executeShortcut(event, commands) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.repeat ||
      event.target?.isContentEditable || event.target?.closest?.('input, textarea, select')) return false
  for (const command of commands) {
    if (!command.shortcut || !command.click || command.disabled) continue
    const keys = command.shortcut.toLowerCase().split('+').map(key => key.trim())
    if (keys.pop() !== event.key.toLowerCase()) continue
    const modifiers = { ctrl: event.ctrlKey, alt: event.altKey, shift: event.shiftKey, meta: event.metaKey }
    if (keys.some(key => !modifiers[key]) ||
        Object.entries(modifiers).some(([key, pressed]) => !!pressed !== keys.includes(key))) continue
    event.preventDefault()
    command.click()
    return true
  }
  return false
}
