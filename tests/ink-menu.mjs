import assert from 'node:assert/strict'

export async function testInk(t, mount) {
  const { page, set } = await mount(t, `
    <FluentInkToolbar locale="en" v-model:tool="tool" :size="8" v-bind="history"
      :can-clear="strokes.length > 0" @undo="$refs.ink.undo()" @redo="$refs.ink.redo()" @clear="$refs.ink.clear()" />
    <FluentInkCanvas ref="ink" v-model="strokes" :tool="tool" :size="8" @history-change="history = $event" />
    <button @click="png = $refs.ink.toDataURL()">Export</button>
  `, { strokes: [], history: {}, tool: 'pen', png: '' })
  const canvas = page.locator('canvas')
  const button = name => page.getByRole('button', { name, exact: true })
  const { x, y, width, height } = await canvas.boundingBox()
  const cx = x + width / 2, cy = y + height / 2
  const line = async (dx, dy) => {
    await page.mouse.move(cx - dx, cy - dy)
    await page.mouse.down()
    await page.mouse.move(cx + dx, cy + dy, { steps: 6 })
    await page.mouse.up()
  }
  const alpha = () => canvas.evaluate(el => {
    const ctx = el.getContext('2d')
    return [0.5, 0.6].map(x => ctx.getImageData(x * el.width, el.height / 2, 1, 1).data[3])
  })
  assert.ok(await button('Undo').isDisabled())
  await line(width / 4, 0)
  assert.deepEqual(await alpha(), [255, 255])
  await button('Eraser').click()
  await line(0, height / 4)
  assert.deepEqual(await alpha(), [0, 255])
  assert.deepEqual(await page.evaluate(() => model.strokes.map(s => s.tool)), ['pen', 'eraser'])
  await canvas.press('Control+z')
  assert.deepEqual(await alpha(), [255, 255])
  await button('Redo').click()
  assert.deepEqual(await alpha(), [0, 255])
  await button('Export').click()
  assert.equal(await canvas.evaluate(el => model.png.startsWith('data:image/png;base64,') && model.png === el.toDataURL()), true)
  await button('Clear canvas').click()
  assert.deepEqual(await alpha(), [0, 0])
  await button('Undo').click()
  assert.deepEqual(await alpha(), [0, 255])

  // Loading a new document must prevent both undo and redo from restoring old ink.
  await set({ strokes: [] })
  assert.deepEqual(await alpha(), [0, 0])
  assert.ok(await button('Undo').isDisabled())
  assert.ok(await button('Redo').isDisabled())
}

export async function testMenus(t, mount) {
  const { page, set } = await mount(t, `
    <FluentContextMenu v-model:items="items" :disabled="disabled" @select="selected.push($event.label)">
      <button>Note</button>
    </FluentContextMenu>
    <FluentMenuFlyout v-model:items="items" @select="selected.push($event.label)">
      <template #trigger><button>Options</button></template>
    </FluentMenuFlyout>
  `, {
    items: [
      { label: 'Copy', disabled: true },
      { type: 'checkbox', label: 'Pin' },
      { type: 'separator' },
      { label: 'Move', children: [
        { type: 'radio', group: 'folder', label: 'Home', checked: true },
        { type: 'radio', group: 'folder', label: 'Work' }
      ] }
    ], selected: [], disabled: false
  })
  const note = page.getByRole('button', { name: 'Note' })
  const options = page.getByRole('button', { name: 'Options' })
  const pin = page.getByRole('menuitemcheckbox', { name: 'Pin' })
  const move = page.getByRole('menuitem', { name: 'Move' })
  const focused = locator => locator.evaluate(el => el === document.activeElement)
  await note.click({ button: 'right' })
  assert.ok(await focused(pin))
  await page.keyboard.press('Space')
  assert.ok(await focused(note))
  await options.press('ArrowUp')
  assert.ok(await focused(move))
  assert.equal(await pin.getAttribute('aria-checked'), 'true')
  await page.keyboard.press('ArrowRight')
  assert.ok(await focused(page.getByRole('menuitemradio', { name: 'Home' })))
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  assert.ok(await focused(options))
  assert.deepEqual(await page.evaluate(() => model.selected), ['Pin', 'Work'])

  await note.press('Shift+F10')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.getByRole('menuitemradio', { checked: true }).count(), 1)
  assert.equal(await page.getByRole('menuitemradio', { name: 'Work' }).getAttribute('aria-checked'), 'true')
  await page.keyboard.press('Escape')
  assert.equal(await page.getByRole('menu').count(), 1)
  assert.ok(await focused(move))
  await page.keyboard.press('Escape')
  assert.equal(await page.getByRole('menu').count(), 0)
  assert.ok(await focused(note))
  await note.press('Shift+F10')
  await pin.waitFor()
  await set({ disabled: true })
  await set({ disabled: false })
  assert.equal(await page.getByRole('menu').count(), 0)
}
