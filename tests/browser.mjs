import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { testScrollView } from './scroll-view.mjs'
import { testRangeTags } from './range-tags.mjs'
import { testDataViews, testChart, testMovingRow, testColumnResize, testTallRows } from './data-views.mjs'
import { testPanels } from './panels.mjs'
import { testInk, testMenus } from './ink-menu.mjs'
import { testAnimatedVisualPlayer } from './animated-visual-player.mjs'
import { testCaptureElement } from './capture-element.mjs'
import { testFilePicker } from './file-picker.mjs'
import { testMapControl } from './map-control.mjs'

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

test('zoom preserves the center and annotated scrolling follows its target', t => testScrollView(t, mount))
test('file picker supports repeated selections, cancellation, folders and keyboard input', t => testFilePicker(t, mount))
test('range bounds, IME input and multi-tag paste respect limits', t => testRangeTags(t, mount))
test('table edits target source rows, paging and virtual scrolling handle data changes', t => testDataViews(t, mount))
test('a table edit follows its row through insertions and stops on replacement', t => testMovingRow(t, mount))
test('resizing a column keeps virtual rows aligned and leaves the input columns intact', t => testColumnResize(t, mount))
test('virtual lists align rows taller than the viewport', t => testTallRows(t, mount))
test('charts retain data indices across invalid points and keyboard navigation', t => testChart(t, mount))
test('panels reflow and scale when their available dimensions change', t => testPanels(t, mount))
test('ink strokes support undo, redo and PNG export', t => testInk(t, mount))
test('menus support keyboard navigation, checkable items and submenus', t => testMenus(t, mount))

test('Escape cancels a captured ink stroke before dismissing its dialog', async t => {
  const { page } = await mount(t, `
    <FluentContentDialog v-model="open" title="Draw">
      <FluentInkCanvas v-model="strokes" style="height: 100px" />
    </FluentContentDialog>
  `, { open: true, strokes: [] })
  const canvas = page.locator('canvas')
  await canvas.waitFor()
  await canvas.focus()
  const { x, y } = await canvas.boundingBox()
  await page.mouse.move(x + 12, y + 12)
  await page.mouse.down()
  await page.mouse.move(x + 50, y + 50)
  await page.keyboard.press('Escape')
  await page.mouse.up()
  assert.deepEqual(await page.evaluate(() => [model.open, model.strokes]), [true, []])
  await page.keyboard.press('Escape')
  await canvas.waitFor({ state: 'detached' })
})

test('a draggable title bar keeps its controls accessible without covering the page or submitting forms', async t => {
  const { page, set } = await mount(t, `
    <FluentTheme :locale="locale" material="none">
      <form @submit.prevent="submitted++">
        <FluentTitleBar show-window-controls @minimize="actions.push('min')" @maximize="actions.push('max')" @close="actions.push('close')">
          <button type="button" @click="actions.push('menu')">Menu</button>
        </FluentTitleBar>
        <button type="button" @click="actions.push('outside')">Outside</button>
      </form>
    </FluentTheme>
  `, { locale: 'zh-CN', submitted: 0, actions: [] })
  const button = name => page.getByRole('button', { name, exact: true })
  await button('Menu').click()
  await button('最小化').click()
  await set({ locale: 'en-US' })
  await button('Maximize').press('Enter')
  await button('Close').press('Space')
  await button('Outside').click()
  assert.deepEqual(await page.evaluate(() => [model.actions, model.submitted]), [['menu', 'min', 'max', 'close', 'outside'], 0])
})

test('pivot and selector tabs skip disabled choices and never submit a form', async t => {
  const { page } = await mount(t, `
    <form @submit.prevent="submitted++">
      <FluentPivot v-model="index" :items="tabs">
        <FluentPivotItem item-key="last">Last panel</FluentPivotItem>
      </FluentPivot>
      <FluentSelectorBar v-model="key">
        <FluentSelectorBarItem v-for="item in tabs" :key="item.key"
          :item-key="item.key" :disabled="item.disabled" :label="item.label" />
      </FluentSelectorBar>
    </form>
  `, { submitted: 0, index: 0, key: 'first', tabs: [
    { label: 'First', key: 'first' }, { label: 'Hidden', key: 'skip', disabled: true }, { label: 'Last', key: 'last' }
  ] })
  for (const list of await page.getByRole('tablist').all()) {
    const current = list.locator('[tabindex="0"]')
    await current.press('ArrowRight')
    assert.equal(await current.innerText(), 'Last')
    assert.equal(await current.getAttribute('aria-selected'), 'true')
    await current.press('Home')
    assert.equal(await current.innerText(), 'First')
    await current.press('End')
    assert.equal(await current.innerText(), 'Last')
  }
  assert.ok(await page.getByText('Last panel').isVisible())
  assert.deepEqual(await page.evaluate(() => [model.index, model.key, model.submitted]), [2, 'last', 0])
})

async function mountConnectedAnimation(t) {
  const { page, set } = await mount(t, `
    <FluentConnectedAnimation v-if="shown" ref="motion" :transition-key="detail"
      :duration="duration" :disabled="disabled" :class="{ 'perf-no-anim': noMotion }">
      <div :key="detail">
        <div data-connected="photo" :style="detail
          ? { width: '200px', height: '80px', marginLeft: '100px', transformOrigin: '25% 75%', transform: 'translate(-10px, 6px) scale(.8)' }
          : { width: '50px', height: '40px' }"></div>
        <div :data-connected="detail ? 'a' : 'b'" style="height:10px"></div>
      </div>
    </FluentConnectedAnimation>
    <button @click="$refs.motion.cancel()">Cancel</button>
  `, { detail: false, duration: 5000, shown: true, disabled: false, noMotion: false })
  const photo = page.locator('[data-connected=photo]')
  const seek = time => photo.evaluate((el, time) => {
    const [move] = el.getAnimations()
    move.pause()
    move.currentTime = time
  }, time)
  return { page, set, photo, seek }
}

test('connected elements move from thumbnail to detail and back, including an interrupted return', async t => {
  const { page, set, photo, seek } = await mountConnectedAnimation(t)
  const thumbnail = await photo.boundingBox()
  const checkBounds = async expected => {
    const actual = await photo.boundingBox()
    for (const prop of ['x', 'y', 'width', 'height']) {
      assert.ok(Math.abs(actual[prop] - expected[prop]) < 0.1, `${prop}: ${actual[prop]} ≈ ${expected[prop]}`)
    }
  }
  await set({ detail: true })
  await seek(0)
  await checkBounds(thumbnail)
  assert.equal(await page.evaluate(() => document.getAnimations().length), 1)
  await photo.evaluate(el => el.getAnimations()[0].finish())
  const detail = { x: thumbnail.x + 100, y: thumbnail.y + 18, width: 160, height: 64 }
  await checkBounds(detail)
  await set({ detail: false })
  await seek(0)
  await checkBounds(detail)
  await photo.evaluate(el => el.getAnimations()[0].finish())
  await checkBounds(thumbnail)

  await set({ detail: true })
  await seek(500)
  const interrupted = await photo.boundingBox()
  assert.ok(interrupted.width > thumbnail.width && interrupted.width < detail.width)
  const old = await photo.evaluateHandle(el => el.getAnimations()[0])
  await set({ detail: false })
  assert.equal(await old.evaluate(move => move.playState), 'idle')
  await seek(0)
  await checkBounds(interrupted)
  await page.getByText('Cancel').click()
  assert.equal(await photo.evaluate(el => el.getAnimations().length), 0)
  await checkBounds(thumbnail)
})

test('connected elements respect motion settings and cancel active animations on unmount', async t => {
  const { page, set, photo } = await mountConnectedAnimation(t)
  const count = () => photo.evaluate(el => el.getAnimations().length)
  await set({ detail: true, noMotion: true })
  assert.equal(await count(), 0)
  await set({ detail: false, noMotion: false })
  assert.equal(await count(), 1)
  await set({ noMotion: true })
  assert.equal(await count(), 0)
  await set({ detail: true, noMotion: false, duration: 0 })
  assert.equal(await count(), 0)
  await set({ detail: false, duration: 5000, disabled: true })
  assert.equal(await count(), 0)
  await set({ detail: true, disabled: false })
  await page.locator('#app').evaluate(el => el.classList.add('perf-no-anim'))
  assert.equal(await count(), 0)
  await page.locator('#app').evaluate(el => el.classList.remove('perf-no-anim'))
  await set({ detail: false })
  const active = await photo.evaluateHandle(el => el.getAnimations()[0])
  await set({ shown: false })
  assert.equal(await active.evaluate(move => move.playState), 'idle')

  await set({ shown: true, detail: false })
  await set({ detail: true })
  assert.equal(await count(), 1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForFunction(() => !document.getAnimations().length)
  await set({ detail: false })
  assert.equal(await count(), 0)
})

test('connected elements pair within their own instance and cancel independently', async t => {
  const { page, set } = await mount(t, `
    <FluentConnectedAnimation ref="album" :transition-key="detail" :duration="5000">
      <div :key="detail" style="height:100px">
        <div id="cover" data-connected="photo" :style="{height:detail?'40px':'20px'}"></div>
        <div id="title" data-connected="title" :style="{height:detail?'30px':'15px'}"></div>
        <div :data-connected="detail?'new':'old'" style="height:10px"></div>
      </div>
      <FluentConnectedAnimation :transition-key="zoom" :duration="5000">
        <div id="preview" :key="zoom" data-connected="photo" :style="{height:zoom?'80px':'40px'}"></div>
      </FluentConnectedAnimation>
    </FluentConnectedAnimation>
    <button @click="$refs.album.cancel()">Cancel album</button>
  `, { detail: false, zoom: false })
  const moving = () => page.evaluate(() => document.getAnimations().map(a => a.effect.target.id).sort())
  await set({ detail: true, zoom: true })
  assert.deepEqual(await moving(), ['cover', 'preview', 'title'])
  await page.getByText('Cancel album').click()
  assert.deepEqual(await moving(), ['preview'])
})

test('connected SVG shapes start at their previous screen bounds and restore CSS on completion', async t => {
  const { page } = await mount(t, `
    <FluentConnectedAnimation :transition-key="detail" :duration="120">
      <svg :key="detail" width="300" height="180" viewBox="0 0 150 90">
        <g transform="translate(5 10)">
          <rect data-connected="shape" :x="detail?55:4" :y="detail?20:5"
            :width="detail?60:20" :height="detail?30:16"
            style="transform:translate(3px, 2px) scale(.9);transform-origin:20% 30%;transform-box:fill-box" />
        </g>
      </svg>
    </FluentConnectedAnimation>
  `, { detail: false })
  const result = await page.evaluate(async () => {
    const bounds = el => {
      const { x, y, width, height } = el.getBoundingClientRect()
      return [x, y, width, height].map(n => Math.round(n * 100))
    }
    const source = document.querySelector('rect')
    const before = bounds(source)
    const css = source.style.cssText
    model.detail = true
    await Vue.nextTick()
    const target = document.querySelector('rect')
    const [move] = target.getAnimations()
    move.pause()
    move.currentTime = 0
    const first = bounds(target)
    move.play()
    await move.finished
    return { before, first, width: target.getBoundingClientRect().width,
      restored: target.style.cssText === css && !target.getAnimations().length }
  })
  assert.deepEqual(result.first, result.before)
  assert.ok(Math.abs(result.width - 108) < 0.1)
  assert.ok(result.restored)
})

test('keyed page transitions reverse direction and respect reduced motion', async t => {
  const { page, set } = await mount(t, `
    <FluentPageTransition effect="slide" :reverse="back" @after-enter="entered++">
      <article :key="id">{{ id }}</article>
    </FluentPageTransition>
  `, { id: 1, back: false, entered: 0 })
  await page.evaluate(() => {
    window.starts = []
    new MutationObserver(changes => {
      for (const change of changes) for (const node of change.addedNodes) {
        if (node.tagName === 'ARTICLE') window.starts.push(node.className)
      }
    }).observe(document.querySelector('#app'), { childList: true })
  })
  await set({ id: 2 })
  await page.waitForFunction(() => model.entered === 1)
  await set({ id: 1, back: true })
  await page.waitForFunction(() => model.entered === 2)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  await set({ id: 3 })
  await page.waitForFunction(() => model.entered === 3)
  const starts = await page.evaluate(() => window.starts)
  assert.match(starts[0], /fluent-page-slide-from/)
  assert.match(starts[1], /fluent-page-slide-to/)
  assert.equal(starts[2], '')
  assert.equal(await page.locator('article').innerText(), '3')
})
test('animated visuals support playback, seeking and reduced motion', t => testAnimatedVisualPlayer(t, mount))
test('camera preview captures frames and releases only owned streams', t => testCaptureElement(t, mount))
test('offline maps project features and support navigation and marker selection', t => testMapControl(t, mount))

test('suggestions stay selectable when focus returns before the previous blur finishes', async t => {
  const { page } = await mount(t, `
    <FluentAutoSuggestBox v-model="query" :suggestions="['Files', 'Folders']" @select="selected = $event" />
  `, { query: '', selected: null })
  await page.clock.install()
  const input = page.getByRole('textbox')
  await input.fill('fo')
  await input.evaluate(el => {
    el.blur()
    el.focus()
  })
  await input.press('ArrowDown')
  await page.clock.fastForward(500)
  await input.press('Enter')
  assert.deepEqual(await page.evaluate(() => [model.query, model.selected]), ['Folders', 'Folders'])
})

test('search preserves composition and read-only text, submits once and restores focus on clear', async t => {
  const { page, set } = await mount(t, `
    <FluentSearchBox v-model="query" label="Files" show-submit :clearable="clearable"
      :readonly="locked" :disabled="disabled" :loading="busy" @submit="searches.push($event)" @clear="clears++" />
  `, { query: '文', searches: [], clears: 0, locked: false, disabled: false, clearable: true, busy: false })
  const input = page.getByRole('searchbox', { name: 'Files' })
  const clear = page.getByRole('button', { name: 'Clear search' })
  await input.dispatchEvent('compositionstart')
  await input.dispatchEvent('keydown', { key: 'Enter' })
  await input.dispatchEvent('keydown', { key: 'Escape', isComposing: true })
  await input.dispatchEvent('compositionend')
  await input.fill('文件')
  await input.press('Enter')
  await set({ busy: true })
  await input.press('Enter')
  await set({ busy: false, locked: true })
  await input.press('Escape')
  assert.equal(await clear.count(), 0)
  await set({ locked: false, clearable: false })
  await input.press('Escape')
  assert.equal(await input.inputValue(), '文件')
  await set({ disabled: true, clearable: true })
  assert.equal(await clear.count(), 0)
  await set({ disabled: false })
  await clear.click()
  assert.deepEqual(await page.evaluate(() => [model.searches, model.query, model.clears]), [['文件'], '', 1])
  assert.ok(await input.evaluate(el => el === document.activeElement))
})

test('Escape cancels composition, then clears the search, then closes its dialog', async t => {
  const { page, set } = await mount(t, `
    <FluentContentDialog v-model="open" title="Search">
      <FluentSearchBox v-model="query" :clearable="clearable" :readonly="locked" />
    </FluentContentDialog>
  `, { open: true, query: '文', clearable: true, locked: false })
  const input = page.getByRole('searchbox')
  await input.dispatchEvent('keydown', { key: 'Escape', isComposing: true })
  assert.equal(await input.inputValue(), '文')
  await input.press('Escape')
  assert.equal(await input.inputValue(), '')
  await input.press('Escape')
  await input.waitFor({ state: 'detached' })
  for (const locked of [true, false]) {
    await set({ open: true, query: 'Keep', locked, clearable: locked })
    await input.press('Escape')
    await input.waitFor({ state: 'detached' })
    assert.equal(await page.evaluate(() => model.query), 'Keep')
  }
})

test('scoped shortcuts respect editing, composition and command availability', async t => {
  const { page } = await mount(t, '<input /><button>File</button>', {})
  const calls = await page.evaluate(() => {
    const { createCommand, createStandardCommand, executeShortcut } = VueFluentWidgets
    const log = []
    const commands = [
      createStandardCommand('delete', { canExecute: () => !log.length, execute: () => log.push('deleted') }),
      createCommand({ label: 'Pin', shortcut: 'Ctrl+P', execute: () => log.push('pinned') })
    ]
    document.addEventListener('keydown', event => executeShortcut(event, commands))
    const press = (selector, init) => !document.querySelector(selector).dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true, ...init })
    )
    const handled = [press('input'), press('button', { isComposing: true }), press('button', { repeat: true }),
      press('button'), press('button'), press('button', { key: 'p', ctrlKey: true })]
    return { log, handled }
  })
  assert.deepEqual(calls, { log: ['deleted', 'pinned'], handled: [false, false, false, true, false, true] })
})

test('system theme is SSR safe and local accents follow a teleported menu', async t => {
  const require = createRequire(new URL('package.json', pkg))
  const { h } = require('vue')
  const { renderToString } = require('vue/server-renderer')
  const { FluentThemeWrapper } = await import(new URL('dist/vue-fluent-widgets.js', pkg))
  assert.match(await renderToString(h(FluentThemeWrapper)), /theme-light/)
  const { page } = await mount(t, `
    <FluentThemeWrapper accent-color="#7952b3">
      <FluentMenuFlyout :items="[{label:'Edit'}]"><template #trigger><button>Options</button></template></FluentMenuFlyout>
    </FluentThemeWrapper>
  `, {})
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.getByRole('button', { name: 'Options' }).click()
  const menu = page.locator('.acrylic-flyout.theme-dark')
  assert.equal(await menu.evaluate(el => getComputedStyle(el).getPropertyValue('--accent').trim()), '#7952b3')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.locator('.acrylic-flyout.theme-light').waitFor()
})

test('the narrow toolbar keeps commands accessible and returns them when resized', async t => {
  const { page, set } = await mount(t, `
    <FluentCommandBar :style="{ width }" :primary-commands="commands" @command-click="selected.push($event.label)" />
  `, { width: '118px', commands: [{ label: 'Open' }, { type: 'separator' }, { label: 'Save draft' }], selected: [] })
  const more = page.getByRole('button', { name: 'More commands' })
  await more.press('ArrowDown')
  const item = page.getByRole('menuitem', { name: 'Save draft' })
  const box = await item.boundingBox()
  assert.ok(box.x >= 0 && box.x + box.width <= page.viewportSize().width)
  await item.press('Enter')
  assert.deepEqual(await page.evaluate(() => model.selected), ['Save draft'])
  await set({ width: '460px' })
  await more.waitFor({ state: 'detached' })
  await page.getByRole('button', { name: 'Open' }).press('ArrowRight')
  assert.equal(await page.locator(':focus').textContent(), 'Save draft')
})

test('toolbar submenus and checked commands survive moves into and out of More', async t => {
  const { page, set } = await mount(t, `
    <FluentCommandBar :style="{ width }" v-model:primary-commands="commands" @command-click="selected.push($event.label)" />
  `, { width: '520px', selected: [], commands: [
    { type: 'header', label: 'View' },
    { type: 'radio', group: 'size', label: 'Small', checked: true },
    { type: 'radio', group: 'size', label: 'Large' },
    { label: 'Options', children: [{ label: 'Pin', type: 'checkbox' }] }
  ] })
  const button = name => page.getByRole('button', { name, exact: true })
  const pin = page.getByRole('menuitemcheckbox', { name: 'Pin' })
  await button('Options').press('ArrowDown')
  await pin.press('Enter')
  await set({ width: '80px' })
  await button('More commands').click()
  await page.getByRole('menuitem', { name: 'Options' }).press('ArrowRight')
  assert.equal(await pin.getAttribute('aria-checked'), 'true')
  await pin.press('Enter')
  await button('More commands').click()
  await page.getByRole('menuitemradio', { name: 'Large' }).click()
  await set({ width: '520px' })
  await button('More commands').waitFor({ state: 'detached' })
  assert.equal(await button('Large').getAttribute('aria-pressed'), 'true')
  await button('Small').click()
  assert.equal(await button('Large').getAttribute('aria-pressed'), 'false')
  assert.deepEqual(await page.evaluate(() => [model.commands[3].children[0].checked, model.selected]),
    [false, ['Pin', 'Pin', 'Large', 'Small']])
})

test('an initially open menu renders on the server without trying to focus the DOM', async () => {
  const require = createRequire(new URL('package.json', pkg))
  const { createSSRApp, h } = require('vue')
  const { renderToString } = require('vue/server-renderer')
  const { FluentMenuFlyout } = await import(new URL('dist/vue-fluent-widgets.js', pkg))
  const app = createSSRApp(() => h(FluentMenuFlyout, { modelValue: true, items: [{ label: 'Copy' }] }))
  const errors = []
  app.config.errorHandler = error => errors.push(error.message)
  const context = {}
  await renderToString(app, context)
  assert.match(context.teleports.body, /role="menuitem".*Copy/s)
  assert.deepEqual(errors, [])
})

test('initial menu focus, command selection, split toggles and radio groups work by keyboard', async t => {
  const { page } = await mount(t, `
    <FluentMenuFlyout v-model="open" :items="actions">
      <template #trigger><button>Open</button></template>
    </FluentMenuFlyout>
    <FluentCommandBarFlyout :commands="actions" @command="command = $event.value">
      <template #trigger><button>Commands</button></template>
    </FluentCommandBarFlyout>
    <FluentToggleSplitButton v-model="bold" label="Bold" :items="actions" @select="option = $event.value" />
    <FluentRadioButtons v-model="mode" label="View" :items="['List', 'Grid']" />
  `, { open: true, actions: [{ label: 'Copy', value: 1 }], command: null, bold: false, option: null, mode: 'List' })
  assert.equal(await page.locator('[role=menuitem]:focus').textContent(), 'Copy')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Commands' }).press('Enter')
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Bold' }).press('Space')
  await page.getByRole('button', { name: 'More options' }).press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.getByRole('radio', { name: 'List' }).press('ArrowDown')
  assert.deepEqual(await page.evaluate(() => [model.open, model.command, model.bold, model.option, model.mode]),
    [false, 1, true, 1, 'Grid'])
})

test('item containers distinguish selection, invocation and disabled state', async t => {
  const { page, set } = await mount(t, `
    <FluentItemContainer v-model="picked" :selectable="selectable" :disabled="disabled"
      show-check @invoke="calls++">Draft</FluentItemContainer>
  `, { picked: false, selectable: true, disabled: false, calls: 0 })
  const item = page.getByRole('button', { name: 'Draft' })
  await item.press('Space')
  assert.equal(await item.getAttribute('aria-pressed'), 'true')
  await set({ selectable: false })
  await item.press('Enter')
  assert.equal(await item.getAttribute('aria-pressed'), null)
  await set({ disabled: true, selectable: true })
  await item.dispatchEvent('click')
  assert.deepEqual(await page.evaluate(() => [model.picked, model.calls]), [true, 2])
})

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
