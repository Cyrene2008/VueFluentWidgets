import assert from 'node:assert/strict'

export async function testMapControl(t, mount) {
  const { page, set } = await mount(t, `
    <FluentMapControl ref="map" aria-label="Atlas" style="width:400px" :height="240"
      v-model:center="center" v-model:zoom="zoom" :min-zoom="1" :max-zoom="max"
      :geo-json="geometry" :route="route" :markers="markers" :interactive="interactive"
      @marker-click="(marker, index) => selected = [marker.label, index]" @map-click="clicks.push($event)" />
    <button @click="$refs.map.setView([540, 95], 9)">Locate</button>
  `, {
    center: [0, 0], zoom: 2, max: 3, interactive: true, selected: null, clicks: [],
    markers: [{ position: [150, 0], label: 'Beyond' }, { position: [11.25, 0], label: 'Port' }],
    route: [[-22.5, 0], [11.25, 0]],
    geometry: { type: 'FeatureCollection', features: [
      { type: 'Feature', properties: { fill: '#78ab90' }, geometry: { type: 'Polygon', coordinates: [
        [[-22.5, -20], [22.5, -20], [22.5, 20], [-22.5, 20], [-22.5, -20]],
        [[-5, -5], [-5, 5], [5, 5], [5, -5], [-5, -5]]
      ] } },
      { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[0, 0], [11.25, 0]] } }
    ] }
  })
  const map = page.getByRole('region', { name: 'Atlas' })
  const port = map.getByRole('button', { name: 'Port' })
  const route = map.locator('svg > path')
  const view = () => page.evaluate(() => [model.center, model.zoom])
  const markerX = () => port.evaluate(el => el.getBoundingClientRect().left + el.offsetWidth / 2 -
    el.parentElement.getBoundingClientRect().left)
  const box = await map.boundingBox()
  const x = box.x + box.width / 2, y = box.y + box.height / 2
  assert.equal(await map.getByRole('button', { name: 'Beyond' }).count(), 0)
  assert.equal(await markerX(), 232)
  assert.deepEqual(await map.locator('circle').evaluateAll(points => points.map(p => p.cx.baseVal.value)), [200, 232])
  assert.deepEqual(await map.locator('g path').evaluate(p => [
    getComputedStyle(p).fill, p.isPointInFill(new DOMPoint(150, 120)), p.isPointInFill(new DOMPoint(200, 120))
  ]), ['rgb(120, 171, 144)', true, false])
  assert.equal(await route.evaluate(p => p.getTotalLength()), 96)
  await port.click()
  assert.deepEqual(await page.evaluate(() => [model.selected, model.clicks]), [['Port', 1], []])

  // A drag moves the world with the pointer without firing a map click.
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 64, y, { steps: 4 })
  await page.mouse.up()
  assert.equal(await markerX(), 296)
  assert.deepEqual(await view(), [[-22.5, 0], 2])
  await page.mouse.click(x, y)
  assert.deepEqual(await page.evaluate(() => model.clicks), [[-22.5, 0]])
  await map.press('ArrowRight')
  await map.press('ArrowUp')
  await map.press('Enter')
  const [[lng, lat]] = await view()
  assert.equal(lng, -8.4375)
  assert.ok(lat > 13 && lat < 14)
  assert.deepEqual(await page.evaluate(() => model.clicks[1]), [lng, lat])

  // Zoom at the cursor, not the center, so the port stays under the pointer.
  await set({ center: [0, 0] })
  await page.mouse.move(x + 32, y)
  await page.keyboard.down('Control')
  await page.mouse.wheel(0, -100)
  await page.keyboard.up('Control')
  await page.waitForFunction(() => model.zoom === 3)
  assert.deepEqual(await view(), [[5.625, 0], 3])
  assert.equal(await markerX(), 232)
  const plus = map.getByText('+', { exact: true })
  assert.ok(await plus.isDisabled())
  await map.getByText('−', { exact: true }).click()
  assert.deepEqual(await view(), [[5.625, 0], 2])
  await set({ max: 1 })
  assert.deepEqual(await view(), [[5.625, 0], 1])
  await set({ max: 3 })
  await page.getByRole('button', { name: 'Locate' }).click()
  const [[west, north], level] = await view()
  assert.equal(west, -180)
  assert.ok(north > 85 && north < 85.1)
  assert.equal(level, 3)

  // A route crossing the antimeridian should meet its visible endpoint even
  // when the first vertex lies just beyond the opposite edge of the viewport.
  await set({ center: [0, 0], zoom: 1, geometry: null, route: [[170, 0], [-90, 0]],
    markers: [{ position: [-90, 0], label: 'Port' }] })
  assert.equal(await markerX(), 72)
  assert.ok(await route.evaluate(p => p.isPointInStroke(new DOMPoint(70, 120))))
  await set({ center: [179, 0], zoom: 3, route: [[179, 0], [-179, 0]] })
  const length = await route.evaluate(p => p.getTotalLength())
  assert.ok(length > 11 && length < 12)
  await map.press('ArrowRight')
  assert.deepEqual(await view(), [[-173.96875, 0], 3])

  await set({ center: [-90, 0], interactive: false, clicks: [] })
  assert.equal(await map.getAttribute('tabindex'), null)
  assert.ok(await port.isDisabled())
  assert.equal(await plus.count(), 0)
  await page.mouse.click(x - 60, y)
  await map.dispatchEvent('wheel', { ctrlKey: true, deltaY: 100, clientX: x, clientY: y })
  assert.deepEqual(await view(), [[-90, 0], 3])
  assert.deepEqual(await page.evaluate(() => model.clicks), [])
}
