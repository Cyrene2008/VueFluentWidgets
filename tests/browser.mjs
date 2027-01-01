import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

// Exercise the public plugin and compiled styles together, without a dev server.
const pkg = new URL('../packages/vue-fluent-widgets/', import.meta.url)
const resolve = createRequire(new URL('package.json', pkg)).resolve
const dist = name => fileURLToPath(new URL('dist/vue-fluent-widgets.' + name, pkg))
let browser
before(async () => {
  const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome')
  browser = await chromium.launch({ channel })
})
after(() => browser?.close())

async function mount(t, template, state) {
  const page = await browser.newPage({ viewport: { width: 640, height: 480 }, timezoneId: 'America/Denver' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  page.setDefaultTimeout(5000)
  await page.setContent('<!doctype html><div id="app"></div>')
  await page.addStyleTag({ path: dist('css') })
  await page.addScriptTag({ path: resolve('vue/dist/vue.global.prod.js') })
  await page.addScriptTag({ path: resolve('@iconify/vue/dist/offline.js') })
  await page.evaluate(() => { window.IconifyVue = window.Icon })
  await page.addScriptTag({ path: dist('umd.cjs') })
  await page.evaluate(({ template, state }) => {
    window.model = Vue.reactive(state)
    Vue.createApp({ template, setup: () => window.model }).use(VueFluentWidgets.default).mount('#app')
  }, { template, state })
  const set = changes => page.evaluate(async changes => {
    Object.assign(window.model, changes)
    await Vue.nextTick()
  }, changes)
  return { page, set }
}

test('date wheels preserve a draft across range changes and only commit on acceptance', async t => {
  const { page, set } = await mount(t, `
    <FluentDatePicker v-model="date" :min="min" :max="max" />
  `, { date: '2024-01-31', min: '2024-01-01', max: '2025-12-31' })
  await page.setViewportSize({ width: 320, height: 220 })
  const open = () => page.locator('.date-trigger [data-field=month]').click()
  const draft = () => page.getByRole('spinbutton').evaluateAll(wheels =>
    Object.fromEntries(wheels.map(el => [el.dataset.field, Number(el.getAttribute('aria-valuenow'))])))
  await open()
  await page.keyboard.press('ArrowDown')
  await set({ max: '2024-12-31' })
  assert.deepEqual(await draft(), { year: 2024, month: 2, day: 29 })
  const centers = await page.locator('.date-wheel .current').evaluateAll(rows =>
    rows.map(row => row.getBoundingClientRect().top + row.offsetHeight / 2))
  assert.ok(centers.every(y => y === centers[0] && y > 0 && y < 220))
  await set({ max: '2024-02-15' })
  assert.deepEqual(await draft(), { year: 2024, month: 2, day: 15 })
  await page.keyboard.press('Escape')
  assert.equal(await page.evaluate(() => model.date), '2024-01-31')
  await open()
  await set({ date: '2024-01-20' })
  assert.deepEqual(await draft(), { year: 2024, month: 1, day: 20 })
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => model.date), '2024-02-15')
})

test('calendar follows a new selection but keeps keyboard focus on a locally deselected day', async t => {
  const { page, set } = await mount(t, `
    <FluentCalendarView v-model="dates" :selection-mode="mode" />
  `, { mode: 'single', dates: '2026-08-08' })
  await set({ mode: 'multiple', dates: ['2023-11-01', '2024-01-05'] })
  const selected = page.locator('.day-button.is-selected')
  assert.equal(await selected.textContent(), '5')
  await selected.press('Space')
  assert.deepEqual(await page.evaluate(() => model.dates), ['2023-11-01'])
  assert.equal(await page.locator('.day-button:focus').textContent(), '5')
  await set({ dates: ['2025-11-15'] })
  assert.equal(await selected.textContent(), '15')
})

test('flyouts avoid the trigger and only the top panel responds to Escape', async t => {
  const { page, set } = await mount(t, `
    <FluentFlyout v-model="outer" style="position:fixed;bottom:4px;left:20px">
      <template #trigger><button id="trigger">Open</button></template>
      <button id="nested" @click="inner = true">Details</button>
      <FluentPopup v-model="inner" :close-on-escape="canClose">Details</FluentPopup>
    </FluentFlyout>
  `, { outer: false, inner: false, canClose: false })
  const panels = () => page.evaluate(() => [model.outer, model.inner])
  await page.locator('#trigger').click()
  const flyout = page.locator('.fluent-flyout')
  await flyout.waitFor()
  await flyout.evaluate(el => Promise.all(el.parentElement.getAnimations().map(a => a.finished)))
  const box = await flyout.boundingBox()
  assert.ok(box.y + box.height <= (await page.locator('#trigger').boundingBox()).y)
  await page.locator('#nested').click()
  await page.keyboard.press('Escape')
  assert.deepEqual(await panels(), [true, true])
  await set({ canClose: true })
  await page.keyboard.press('Escape')
  assert.deepEqual(await panels(), [true, false])
  await page.keyboard.press('Escape')
  assert.deepEqual(await panels(), [false, false])
})

test('modals share Escape and restore the previous scroll setting on unmount', async t => {
  const { page, set } = await mount(t, `
    <FluentContentDialog v-if="mounted" v-model="dialog">
      <FluentDrawer v-model="drawer">
        <FluentMenuFlyout v-model="menu" :items="[{ label: 'Item' }]">
          <template #trigger><button>Menu</button></template>
        </FluentMenuFlyout>
      </FluentDrawer>
    </FluentContentDialog>
  `, { mounted: false, dialog: true, drawer: true, menu: true })
  const state = () => page.evaluate(() => [model.dialog, model.drawer, model.menu, document.body.style.overflow])
  await page.evaluate(() => { document.body.style.overflow = 'auto' })
  await set({ mounted: true })
  assert.deepEqual(await state(), [true, true, true, 'hidden'])
  await page.keyboard.press('Escape')
  assert.deepEqual(await state(), [true, true, false, 'hidden'])
  await page.keyboard.press('Escape')
  assert.deepEqual(await state(), [true, false, false, 'hidden'])
  await set({ mounted: false })
  await page.keyboard.press('Escape')
  assert.deepEqual(await state(), [true, false, false, 'auto'])
})

test('popup accepts a Vue component ref as its anchor', async t => {
  const { page } = await mount(t, `
    <FluentButton ref="anchor" style="position:fixed;top:20px;left:120px"
      @click="open = true">Open</FluentButton>
    <FluentPopup v-model="open" :target="$refs.anchor" placement="bottom-start">Details</FluentPopup>
  `, { open: false })
  const anchor = page.getByRole('button', { name: 'Open' })
  await anchor.click()
  const button = await anchor.boundingBox()
  const popup = page.locator('.fluent-popup')
  await popup.waitFor()
  const position = await popup.evaluate(el => [el.offsetLeft, el.offsetTop])
  assert.deepEqual(position, [button.x, button.y + button.height + 8])
})

test('Mica isolates wallpaper, Acrylic samples the background, and both honor forced colors', async t => {
  const { page, set } = await mount(t, `
    <div :style="{ background }">
      <FluentTheme theme="light" id="root" :class="{ 'perf-no-blur': opaque }">
        <FluentAcrylic id="child" style="height:80px" />
      </FluentTheme>
      <FluentMica id="mica" :active="active" :wallpaper="wallpaper" style="height:80px" />
      <FluentAcrylic id="acrylic" style="height:80px" :noise-opacity="0" />
    </div>
  `, { background: 'red', wallpaper: 'linear-gradient(green, green)', active: true, opaque: false })
  const mica = page.locator('#mica')
  const acrylic = page.locator('#acrylic')
  const green = await mica.screenshot()
  const red = await acrylic.screenshot()
  await set({ background: 'blue' })
  assert.ok(green.equals(await mica.screenshot()))
  assert.ok(!red.equals(await acrylic.screenshot()))
  await set({ wallpaper: 'linear-gradient(orange, orange)' })
  assert.ok(!green.equals(await mica.screenshot()))
  await set({ active: false, opaque: true })
  assert.equal(await mica.locator('.mb-wallpaper').count(), 0)
  for (const id of ['root', 'child']) {
    const layers = page.locator('#' + id + ' > .mb-layers')
    assert.equal(await layers.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(247, 247, 247)')
    assert.equal(await layers.locator(':scope > *:visible').count(), 0)
  }
  await set({ active: true, opaque: false })
  await page.emulateMedia({ forcedColors: 'active' })
  await page.locator('#mica.mb-fallback').waitFor()
  await page.locator('#acrylic.mb-fallback').waitFor()
})

// Compositor rounding can change a gradient by one channel level even between
// two flat frames. Compare decoded pixels, not PNG bytes, across the whole area.
async function maxChannelDelta(page, before, after) {
  return page.evaluate(async images => {
    const [a, b] = await Promise.all(images.map(async data => {
      const image = await createImageBitmap(new Blob([new Uint8Array(data)], { type: 'image/png' }))
      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0)
      image.close()
      return ctx.getImageData(0, 0, canvas.width, canvas.height).data
    }))
    if (a.length !== b.length) throw new Error('Screenshot sizes differ')
    let max = 0
    for (let i = 0; i < a.length; i++) max = Math.max(max, Math.abs(a[i] - b[i]))
    return max
  }, [[...before], [...after]])
}

test('Liquid Glass refracts the rim of a striped background without moving the center', async t => {
  const { page, set } = await mount(t, `
    <div style="padding:40px;background:repeating-linear-gradient(90deg,black 0 5px,white 5px 10px)">
      <FluentLiquidGlass variant="clear" radius="24px" style="height:160px"
        :blur="0" :animated="false" :noise="false" :pointer-tracking="false"
        :refraction="refraction" :dispersion="dispersion" />
    </div>
  `, { refraction: false, dispersion: false })
  const rim = () => page.screenshot({ clip: { x: 40, y: 80, width: 30, height: 80 } })
  const center = () => page.screenshot({ clip: { x: 80, y: 80, width: 480, height: 80 } })
  const flatRim = await rim()
  const flatCenter = await center()
  await set({ refraction: true })
  await page.locator('.glass-lens feImage').waitFor({ state: 'attached' })
  const bentRim = await rim()
  assert.ok(await maxChannelDelta(page, flatRim, bentRim) > 100, 'refraction should bend the stripes at the rim')
  assert.ok(await maxChannelDelta(page, flatCenter, await center()) <= 1, 'the center should remain unchanged')
  await set({ dispersion: true })
  assert.ok(await maxChannelDelta(page, bentRim, await rim()) > 100, 'dispersion should separate colors at the rim')
  assert.ok(await maxChannelDelta(page, flatCenter, await center()) <= 1, 'dispersion should leave the center flat')
})
