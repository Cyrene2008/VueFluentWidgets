import assert from 'node:assert/strict'

export async function testPanels(t, mount) {
  const { page, set } = await mount(t, `
    <FluentTwoPaneView :style="{ width: width + 'px', height: height + 'px' }"
      :min-wide-mode-width="320" :min-tall-mode-height="200" :spacing="10"
      pane1-length="*" pane2-length="2*" pane-priority="pane2"
      tall-mode-configuration="bottom-top" @mode-changed="modes.push($event)">
      <template #pane1><span>List</span></template>
      <template #pane2><span>Details</span></template>
    </FluentTwoPaneView>
    <FluentVariableSizedWrapGrid :style="{ width: gridWidth + 'px' }"
      :item-width="90" :item-height="40" :spacing="10" horizontal-children-alignment="stretch">
      <div id="wide" style="--column-span: 2"></div>
      <div id="tall" style="--row-span: 2"></div>
    </FluentVariableSizedWrapGrid>
    <FluentViewbox :width="200" :height="150" :stretch="stretch">
      <div id="art" :style="{ width: artWidth + 'px', height: '60px' }"></div>
    </FluentViewbox>
    <FluentLayoutPanel :style="{ width: layoutWidth + 'px', height: '120px' }" :padding="10"
      :layout="({ width }) => ({ gridTemplateColumns: width >= 210 ? '1fr 1fr' : '1fr',
        columnGap: '20px', gridAutoRows: '1fr' })">
      <template #default="{ width, height }">
        <FluentBorder id="frame" :border-thickness="2" :padding="4">
          <div id="measure" style="height:100%">{{ width }}:{{ height }}</div>
        </FluentBorder>
        <div></div>
      </template>
    </FluentLayoutPanel>
    <FluentWrapPanel id="wrap" style="position:relative;width:120px;height:120px" :padding="5"
      :orientation="orientation" :item-spacing="10" :line-spacing="4" stretch-child="last">
      <div v-for="n in 3" :key="n" style="width:50px;height:50px"></div>
    </FluentWrapPanel>
  `, {
    width: 400, height: 160, modes: [], gridWidth: 290, stretch: 'uniform', artWidth: 120,
    layoutWidth: 240, orientation: 'horizontal'
  })

  const list = page.getByText('List', { exact: true })
  const details = page.getByText('Details', { exact: true })
  const paneWidths = () => page.locator('[data-mode] > div').evaluateAll(els => els.map(el => el.clientWidth))
  await page.locator('[data-mode="wide"]').waitFor()
  assert.deepEqual(await paneWidths(), [130, 260])
  await set({ width: 320 })
  await list.waitFor({ state: 'hidden' })
  assert.ok(await details.isVisible())
  await set({ height: 250 })
  await page.locator('[data-mode="tall"]').waitFor()
  assert.ok((await details.boundingBox()).y < (await list.boundingBox()).y)
  assert.deepEqual(await page.evaluate(() => model.modes.slice(-2)), ['single-pane', 'tall'])

  const dimensions = async selector => {
    const { width, height } = await page.locator(selector).boundingBox()
    return [Math.round(width), Math.round(height)]
  }
  assert.deepEqual(await dimensions('#wide'), [190, 40])
  assert.deepEqual(await dimensions('#tall'), [90, 90])
  await set({ gridWidth: 110 })
  await page.waitForFunction(() => document.querySelector('#wide').offsetWidth === 110)
  assert.deepEqual(await dimensions('#tall'), [110, 90])

  assert.deepEqual(await dimensions('#art'), [200, 100])
  await set({ artWidth: 60 })
  await page.waitForFunction(() => document.querySelector('#art').getBoundingClientRect().width === 150)
  assert.deepEqual(await dimensions('#art'), [150, 150])
  await set({ stretch: 'uniform-to-fill' })
  assert.deepEqual(await dimensions('#art'), [200, 200])
  await set({ stretch: 'fill' })
  assert.deepEqual(await dimensions('#art'), [200, 150])
  await set({ stretch: 'none' })
  assert.deepEqual(await dimensions('#art'), [60, 60])

  // The layout callback and slot both receive the space inside the panel padding.
  await page.getByText('220:100', { exact: true }).waitFor()
  assert.deepEqual(await dimensions('#frame'), [100, 100])
  assert.deepEqual(await dimensions('#measure'), [88, 88])
  await set({ layoutWidth: 220 })
  await page.getByText('200:100', { exact: true }).waitFor()
  assert.deepEqual(await dimensions('#frame'), [200, 50])
  assert.deepEqual(await dimensions('#measure'), [188, 38])

  // Item and line gaps follow the axes; only the final item fills its line.
  const wrapBoxes = () => page.locator('#wrap > div').evaluateAll(items =>
    items.map(el => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight]))
  assert.deepEqual(await wrapBoxes(), [[5, 5, 50, 50], [65, 5, 50, 50], [5, 59, 110, 50]])
  await set({ orientation: 'vertical' })
  assert.deepEqual(await wrapBoxes(), [[5, 5, 50, 50], [5, 65, 50, 50], [59, 5, 50, 110]])
}
