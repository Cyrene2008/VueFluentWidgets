import assert from 'node:assert/strict'

export async function testRangeTags(t, mount) {
  const { page, set } = await mount(t, `
    <FluentRangeSlider v-model="range" locale="en" :step="step" :max="1"
      :disabled="disabled" @change="commits.push($event)" />
    <FluentTagInput v-model="tags" locale="en" label="Topics" :max-tags="3"
      :disabled="disabled" @add="added.push($event)" @remove="removed.push($event)" />
  `, { range: [0.2, 0.6], step: 0.1, commits: [], tags: [], added: [], removed: [], disabled: false })

  const lower = page.getByRole('slider', { name: 'Minimum' })
  const upper = page.getByRole('slider', { name: 'Maximum' })
  await lower.press('ArrowRight')
  assert.deepEqual(await page.evaluate(() => model.range), [0.3, 0.6])
  await lower.press('End')
  assert.equal(await upper.getAttribute('aria-valuemin'), '0.6')
  await upper.press('ArrowLeft')
  assert.deepEqual(await page.evaluate(() => model.range), [0.6, 0.6])
  const thumb = await lower.boundingBox()
  const center = thumb.y + thumb.height / 2
  await page.mouse.move(thumb.x + thumb.width / 2, center)
  await page.mouse.down()
  await page.mouse.move(0, center, { steps: 5 })
  await page.mouse.up()
  assert.deepEqual(await page.evaluate(() => model.commits), [[0.3, 0.6], [0.6, 0.6], [0, 0.6]])
  await set({ step: 0.3, range: [0, 1] })
  await upper.press('ArrowLeft')
  assert.deepEqual(await page.evaluate(() => model.range), [0, 0.9])
  await upper.press('ArrowRight')
  assert.deepEqual(await page.evaluate(() => model.range), [0, 1])

  const input = page.getByRole('textbox', { name: 'Topics' })
  await input.fill('中文')
  await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true })
  assert.deepEqual(await page.evaluate(() => model.tags), [])
  await input.press('Enter')
  await input.evaluate(el => {
    const clipboardData = new DataTransfer()
    clipboardData.setData('text/plain', '中文， Vue, Vue\nCSS;HTML')
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
  })
  assert.deepEqual(await page.evaluate(() => model.added), ['中文', 'Vue', 'CSS'])
  assert.equal(await input.inputValue(), 'HTML')
  await page.getByRole('button', { name: 'Remove Vue' }).click()
  await input.press('Enter')
  assert.deepEqual(await page.evaluate(() => model.tags), ['中文', 'CSS', 'HTML'])
  await input.press('Backspace')
  assert.deepEqual(await page.evaluate(() => model.removed), ['Vue', 'HTML'])
  await set({ disabled: true })
  assert.ok(await input.isDisabled())
  assert.ok(await lower.isDisabled())
}
