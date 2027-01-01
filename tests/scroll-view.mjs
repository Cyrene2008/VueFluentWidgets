import assert from 'node:assert/strict'

export async function testScrollView(t, mount) {
  const { page, set } = await mount(t, `
    <div style="display:flex">
      <FluentScrollView id="reader" ref="view" label="Reader" style="width:220px;height:160px"
        zoom-mode="enabled" v-model:zoom-factor="zoom" :max-zoom-factor="2"
        :horizontal-scroll-mode="mode" @view-changed="state = $event">
        <div :style="{ width: '820px', height: height + 'px' }"></div>
      </FluentScrollView>
      <FluentAnnotatedScrollBar :target="target" label="Chapters" style="height:160px"
        :labels="labels" @label-click="selected = $event.label" @scroll="position = $event">
        <template #detail="{ label }">Preview: {{ label }}</template>
      </FluentAnnotatedScrollBar>
    </div>
    <button @click="$refs.view.scrollTo(100, 120)">Locate</button>
    <button @click="$refs.view.zoomTo(5)">Zoom</button>
    <button @click="$refs.view.zoomBy(0.5); $refs.view.zoomBy(0.5)">Two steps</button>
    <div v-if="other" id="other" :key="other" style="overflow:auto;height:100px">
      <div :style="{ height: other + 'px' }"></div>
    </div>
  `, {
    zoom: 1, height: 900, mode: 'auto', state: null, target: '#reader', other: 0, position: 0, selected: '',
    labels: ['A', 'B', 'C', 'D'].map((label, i) => ({ label, offset: i * 240 }))
  })
  const reader = page.getByRole('region', { name: 'Reader' })
  const bar = page.getByRole('scrollbar', { name: 'Chapters' })
  const xy = () => reader.evaluate(el => [el.scrollLeft, el.scrollTop])
  await page.getByText('Locate').click()
  assert.deepEqual(await xy(), [100, 120])
  const center = () => reader.evaluate(el => [
    (el.scrollLeft + el.clientWidth / 2) / model.zoom,
    (el.scrollTop + el.clientHeight / 2) / model.zoom
  ])
  const before = await center()
  await page.getByText('Zoom').click()
  assert.equal(await page.evaluate(() => model.zoom), 2)
  assert.ok((await center()).every((n, i) => Math.abs(n - before[i]) < 1))
  await reader.press('0')
  await page.getByText('Two steps').click()
  assert.equal(await page.evaluate(() => model.zoom), 2)
  assert.ok((await center()).every((n, i) => Math.abs(n - before[i]) < 1))
  await reader.press('0')
  await reader.press('Control+Home')
  await reader.press('ArrowRight')
  await reader.press('ArrowDown')
  assert.deepEqual(await xy(), [40, 40])
  await set({ mode: 'disabled' })
  assert.deepEqual(await xy(), [0, 40])
  await page.getByRole('button', { name: 'B', exact: true }).click()
  assert.deepEqual(await xy(), [0, 240])
  assert.deepEqual(await page.evaluate(() => [model.selected, model.position]), ['B', 240])
  await bar.press('End')
  assert.equal(await bar.getAttribute('aria-valuenow'), await bar.getAttribute('aria-valuemax'))
  await bar.press('Home')
  const box = await bar.boundingBox()
  const x = box.x + box.width / 2
  await page.mouse.move(x, box.y + 12)
  await page.getByText('Preview: A').waitFor()
  await page.mouse.down()
  await page.mouse.move(x + 40, box.y + box.height - 12, { steps: 4 })
  await page.mouse.up()
  assert.equal((await xy())[1], await page.evaluate(() => model.state.scrollableHeight))
  await reader.evaluate(el => { el.scrollTop = 120 })
  await page.waitForFunction(() => model.position === 120)
  await set({ height: 80 })
  await page.locator('[role=scrollbar][aria-disabled=true]').waitFor()
  await set({ target: '#other' })
  assert.equal(await bar.getAttribute('aria-controls'), null)
  await set({ other: 440 })
  await page.locator('[role=scrollbar][aria-controls=other]').waitFor()
  await bar.press('End')
  assert.equal(await page.locator('#other').evaluate(el => el.scrollTop), 340)
  await set({ other: 650 })
  await page.locator('[role=scrollbar][aria-valuemax="550"]').waitFor()
  await bar.press('End')
  assert.equal(await page.locator('#other').evaluate(el => el.scrollTop), 550)
  await set({ other: 0 })
  await page.locator('[role=scrollbar][aria-disabled=true]').waitFor()
  assert.deepEqual(await xy(), [0, 0])
}
