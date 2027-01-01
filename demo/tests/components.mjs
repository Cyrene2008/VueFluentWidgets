import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { generatedComponentApi } from '../src/data/componentApi.generated.js'

// Check rendered controls, not just headings: the router redirects unknown paths to Home.
const demos = {
  'animated-visual-player': '.fluent-animated-visual-player svg',
  'capture-element': '.fluent-capture-element [role=status]',
  'chart': '.fluent-chart [role=radio]',
  'commandbar': '.shared .note',
  'context-menu': '.fluent-context-menu-wrapper[aria-haspopup=menu]',
  'file-picker': '.fluent-file-picker button',
  'ink': 'canvas.fluent-ink-canvas',
  'map-control': '.fluent-map-control .map-pin',
  'panels': '.fluent-two-pane-view .pane:visible',
  'range-tags': '.fluent-range-slider [role=slider]',
  'scroll-view': '.fluent-scroll-view img',
  'searchbox': '.fluent-search-box input',
  'shape': '.fluent-shape g path',
  'table-view': '[role=table] [role=cell]',
  'transitions': '#FluentPageTransition .page-stage strong'
}

const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome')
const browser = await chromium.launch({ channel })
const errors = []
let server
try {
  if (!process.env.DEMO_URL) {
    server = await createServer({
      root: fileURLToPath(new URL('../', import.meta.url)),
      server: { host: '127.0.0.1', port: 0, hmr: false },
      cacheDir: 'node_modules/.vite-components'
    })
    await server.listen()
  }
  const base = new URL((process.env.DEMO_URL || server.resolvedUrls.local[0]).replace(/\/?$/, '/'))
  const page = await browser.newPage({ viewport: { width: 1366, height: 800 } })
  page.setDefaultTimeout(15000)
  page.on('pageerror', error => errors.push(`${page.url()}: ${error.message}`))
  const visit = path => page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' })

  await visit('')
  for (const [name, path] of [
    ['FluentMapControl', 'map-control'],
    ['FluentVirtualList', 'table-view#FluentVirtualList'],
    ['FluentSettingsCard', 'material#FluentSettingsCard'],
    ['FluentSwipeControl', 'interaction-patterns#FluentSwipeControl'],
    ['FluentConnectedAnimation', 'transitions#FluentConnectedAnimation'],
    ['FluentFilePicker', 'file-picker'],
    ['FluentPivotItem', 'playground?component=FluentPivotItem']
  ]) {
    const search = page.locator('.navigation-dock__search input')
    await search.fill(name)
    const results = page.locator('.navigation-dock__search-result')
    await results.first().waitFor()
    assert.equal(await results.count(), 1, name)
    await search.press('ArrowDown')
    await search.press('Enter')
    await page.waitForURL(new URL(path, base).href)
    if (path.startsWith('playground?')) {
      await page.locator('.preview-stage .fluent-pivot-item:visible').waitFor()
      assert.equal(await page.locator('.playground-controls select').inputValue(), name)
    } else if (path.includes('#')) {
      // These examples start below the fold. The gallery scrolls inside main.
      await page.waitForFunction(id => {
        const main = document.querySelector('main.demo-content')
        const target = main.querySelector('#' + id)
        if (!target || !main.scrollTop) return false
        const viewport = main.getBoundingClientRect()
        const { top } = target.getBoundingClientRect()
        return top >= viewport.top && top < viewport.bottom
      }, name)
    } else {
      await page.locator(`main #${name}`).waitFor()
    }
    const menu = page.locator('.secondary-sidebar-menu.is-interactive')
    await menu.locator('a.router-link-exact-active').waitFor()
    await menu.locator('.secondary-sidebar-menu__main-back').click()
  }
  console.log('Full component names lead to a single page, section or Playground preview')

  await visit('transitions#FluentPageTransition')
  const waitForSection = id => page.waitForFunction(id => {
    const main = document.querySelector('main.demo-content')
    const section = main?.querySelector('#' + id)
    if (!section) return false
    const offset = section.getBoundingClientRect().top - main.getBoundingClientRect().top
    return offset >= 0 && offset < 100
  }, id)
  await waitForSection('FluentPageTransition')
  const backToSearch = page.locator('.secondary-sidebar-menu.is-interactive .secondary-sidebar-menu__main-back')
  const dockSearch = page.locator('.navigation-dock__search input')
  for (const term of ['Connected animation', 'FluentConnectedAnimation']) {
    // Re-selecting the same result must work even if the hash did not change.
    await backToSearch.click()
    await page.locator('main').evaluate(el => el.scrollTop = 0)
    await dockSearch.fill(term)
    await page.locator('.navigation-dock__search-result strong').filter({ hasText: 'ConnectedAnimation' }).waitFor()
    await dockSearch.press('ArrowDown')
    await dockSearch.press('Enter')
    await page.waitForURL(new URL('transitions#FluentConnectedAnimation', base).href)
    await waitForSection('FluentConnectedAnimation')
  }

  await page.setViewportSize({ width: 375, height: 667 })
  for (const [path, control] of Object.entries(demos)) {
    await visit(path)
    await page.locator(`main ${control}`).first().waitFor()
    await page.locator('main > .fluent-page-enter-active').waitFor({ state: 'detached' })
    const overflow = await page.locator('main').evaluate(el => el.scrollWidth - el.clientWidth)
    assert.ok(overflow <= 1, `${path} overflows by ${overflow}px`)
  }
  console.log(`All ${Object.keys(demos).length} demos rendered at mobile width without page overflow`)

  await visit('transitions#FluentConnectedAnimation')
  await page.waitForFunction(() => {
    const top = document.querySelector('#FluentConnectedAnimation')?.getBoundingClientRect().top
    return top >= document.querySelector('.navigation-dock__mobile-bar').getBoundingClientRect().bottom && top < innerHeight
  })
  const stage = page.locator('#FluentPageTransition .page-stage')
  await page.locator('#FluentPageTransition select').selectOption('drill-in')
  const title = await stage.locator('strong').innerText()
  await stage.getByRole('button').click()
  await stage.locator('strong').filter({ hasNotText: title }).waitFor()
  await stage.getByRole('button').click()
  await stage.locator('strong').filter({ hasText: title }).waitFor()
  const album = page.locator('#FluentConnectedAnimation .album')
  await album.locator('button').click()
  await album.locator('.expanded [data-connected=cover]').waitFor()
  await album.locator('button').click()
  assert.equal(await album.locator('button').getAttribute('aria-expanded'), 'false')

  await visit('file-picker')
  const fileDemo = page.locator('#FluentFilePicker')
  await fileDemo.getByRole('switch', { name: '允许多选' }).click()
  await fileDemo.getByRole('switch', { name: '仅选择图片' }).click()
  const dropFiles = includeImage => fileDemo.locator('.fluent-file-picker').evaluate((el, image) => {
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File(['text'], 'notes.txt', { type: 'text/plain' }))
    if (image) dataTransfer.items.add(new File(['image'], 'lake.png', { type: 'image/png' }))
    el.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }))
  }, includeImage)
  await dropFiles(false)
  await fileDemo.getByRole('alert').waitFor()
  await dropFiles(true)
  assert.deepEqual(await fileDemo.locator('li bdi').allTextContents(), ['lake.png'])
  await fileDemo.getByRole('button', { name: '清空' }).click()
  assert.equal(await fileDemo.locator('li').count(), 0)

  await visit('searchbox')
  const query = page.locator('main .fluent-search-box input')
  const mapLink = page.locator('main .demo-column a[href$="/docs/component/FluentMapControl"]')
  await mapLink.waitFor()
  await query.fill('地图')
  await query.press('Enter')
  await mapLink.waitFor()
  await query.fill('nonexistent-component')
  await page.locator('main .search-box-submit').click()
  await page.locator('main .search-box-empty').waitFor()
  await query.press('Escape')
  assert.equal(await query.inputValue(), '')

  await visit('shape')
  const shape = page.locator('main .fluent-shape')
  for (const kind of ['rectangle', 'line', 'polyline', 'polygon', 'ellipse', 'path']) {
    await page.locator('main .shape-demo select').selectOption(kind)
    await shape.locator('g > ' + (kind === 'rectangle' ? 'rect' : kind)).waitFor({ state: 'attached' })
    const fill = await shape.locator('g').getAttribute('fill')
    if (['line', 'polyline'].includes(kind)) assert.equal(fill, 'none')
    else assert.equal(fill, 'url(#' + await shape.locator('radialGradient').getAttribute('id') + ')')
  }
  await page.locator('main .shape-demo [role=switch]').first().click()
  assert.equal(await shape.locator('g').getAttribute('stroke-dasharray'), '6 4')

  await page.setViewportSize({ width: 1366, height: 800 })
  await visit('commandbar')
  const note = page.locator('main .shared .note')
  const buttons = page.locator('main .shared .command-button')
  await note.press('Delete')
  assert.doesNotMatch(await note.innerText(), /Notes\.txt/)
  assert.ok(await buttons.first().isDisabled())
  await note.click({ button: 'right' })
  const commands = page.locator('.flyout-commands [role=menuitem]')
  await commands.first().waitFor()
  assert.ok(await commands.first().isDisabled())
  await commands.last().click()
  assert.match(await note.innerText(), /Notes\.txt/)
  await buttons.first().click()
  await note.press('Control+z')
  assert.match(await note.innerText(), /Notes\.txt/)
  console.log('Catalog search, vector shapes and shared command state passed')

  const language = page.locator('.navigation-dock__language')
  for (const [term, name, path] of [
    ['File picker', 'FluentFilePicker', 'file-picker'],
    ['Connected animation', 'FluentConnectedAnimation', 'transitions#FluentConnectedAnimation']
  ]) {
    await visit('searchbox')
    await query.fill(term)
    await query.press('Enter')
    await page.locator(`main .demo-column a[href$="/docs/component/${name}"]`).click()
    const detail = page.locator('.component-detail')
    await detail.locator('h1 small').waitFor()
    assert.equal(await detail.locator('.detail-link--primary').evaluate(a => a.href), new URL(path, base).href)
    await language.click()
    await detail.getByRole('link', { name: 'Edit in Playground' }).click()
    const live = page.locator('.preview-stage')
    if (name === 'FluentFilePicker') {
      const chooser = page.waitForEvent('filechooser')
      await live.getByRole('button', { name: 'Choose files' }).click()
      await (await chooser).setFiles(['notes.txt', 'draft.txt'].map(name => ({
        name, mimeType: 'text/plain', buffer: Buffer.from('demo')
      })))
      assert.equal(await live.locator('output').innerText(), '2 selected')
      await language.click()
      assert.equal(await live.locator('output').innerText(), '已选择 2 个文件')
      await live.getByRole('button', { name: '清空' }).click()
      assert.equal(await live.locator('output').innerText(), '已选择 0 个文件')
    } else {
      const cover = live.locator('[data-connected=cover]')
      const width = await cover.evaluate(el => el.offsetWidth)
      await live.getByRole('button', { name: 'View photo' }).click()
      assert.ok(await cover.evaluate(el => el.offsetWidth) > width)
      await language.click()
      await live.getByRole('button', { name: '返回相册' }).click()
      assert.equal(await cover.evaluate(el => el.offsetWidth), width)
    }
  }
  console.log('File filtering, localized Playground state and connected animation passed')

  await visit('docs/component/FluentMapControl')
  await page.locator('.component-detail h1').waitFor()
  assert.match(await page.locator('.api-section--props').innerText(), /\bcenter\b/, 'Map API metadata')
  await page.locator('.detail-actions a[href*="playground?component=FluentMapControl"]').click()
  const preview = page.locator('.preview-stage')
  const output = preview.locator('output')
  const initial = await output.innerText()
  await preview.locator('.map-pin').first().click()
  assert.notEqual(await output.innerText(), initial, 'A marker updates the map center')
  console.log('Map API, Playground link and interactive marker passed')
  const picker = page.locator('.playground-controls select')
  const names = await picker.locator('option').allTextContents()
  assert.deepEqual([...names].sort(), Object.keys(generatedComponentApi).sort())
  let current
  page.on('console', message => {
    if (message.text().startsWith('[Vue warn]')) errors.push(current + ': ' + message.text().split('\n')[0])
  })
  for (current of names) {
    await picker.selectOption(current)
    await preview.locator(':scope > *').first().waitFor({ state: 'attached' })
    const problem = await preview.evaluate(el => {
      const error = el.querySelector('.preview-error')
      if (error) return error.textContent
      if (![...el.children].some(child => child.getClientRects().length)) return 'Empty preview'
    })
    assert.equal(problem, undefined, current + ': ' + problem)
  }
  console.log(`Mounted ${names.length} Playground templates`)
  for (const [name, selector] of [
    ['FluentContentDialog', '.fluent-content-dialog-overlay'],
    ['FluentDrawer', '.fluent-drawer-overlay'],
    ['FluentPopup', '.fluent-popup-overlay'],
    ['FluentTeachingTip', '.fluent-teaching-tip'],
    ['FluentFlyout', '.fluent-flyout-overlay']
  ]) {
    current = name
    await picker.selectOption(name)
    await preview.locator('button').first().click()
    await page.locator(selector).waitFor()
    await page.keyboard.press('Escape')
    await page.locator(selector).waitFor({ state: 'detached' })
  }
  await picker.selectOption('FluentPivotItem')
  await preview.getByRole('tab').last().click()
  assert.equal(await preview.locator('.fluent-pivot-item:visible').innerText(), 'This week')
  await picker.selectOption('FluentSelectorBarItem')
  await preview.getByRole('tab').last().click()
  assert.equal(await preview.getByRole('tab', { selected: true }).innerText(), 'Favorites')
  console.log('Dismissible overlays and contextual selection passed')
  assert.deepEqual(errors, [])
} finally {
  if (errors.length) console.error('Page errors:', errors)
  await browser.close()
  await server?.close()
}
