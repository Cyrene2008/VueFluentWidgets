import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

// Run with bun run test:appearance, or point DEMO_URL at a built preview.
const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome')
const browser = await chromium.launch({ channel })
const errors = []
let server
try {
  if (!process.env.DEMO_URL) {
    server = await createServer({
      root: fileURLToPath(new URL('../', import.meta.url)),
      server: { host: '127.0.0.1', port: 0, hmr: false },
      cacheDir: 'node_modules/.vite-appearance'
    })
    await server.listen()
  }
  const base = new URL((process.env.DEMO_URL || server.resolvedUrls.local[0]).replace(/\/?$/, '/'))
  const page = await browser.newPage({ viewport: { width: 1366, height: 800 }, colorScheme: 'light' })
  page.setDefaultTimeout(15000)
  page.on('pageerror', error => errors.push(error.message))
  const panel = page.locator('.personalize-panel:visible')
  const trigger = () => page.locator('.personalize-trigger:visible')
  const radio = value => panel.locator('input[type=radio][value="' + value + '"]')
  const wait = selector => page.locator(selector).first().waitFor({ state: 'attached' })
  async function open() {
    if (!await panel.isVisible()) await trigger().click()
    await panel.waitFor()
    await page.waitForFunction(() => {
      const r = document.querySelector('.personalize-panel')?.getBoundingClientRect()
      if (!r) return false
      return r.width > 0 && r.height > 0 && r.left >= -1 && r.top >= -1 &&
        r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1
    })
  }
  async function escape() {
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'hidden' })
    assert.ok(await trigger().evaluate(el => el === document.activeElement), 'focus restored')
  }
  async function choose(value) {
    await open()
    await radio(value).locator('xpath=ancestor::label[1]').click()
    assert.ok(await radio(value).isChecked(), value)
  }
  await page.goto(base.href)
  await open()
  await wait('.feature-card.mb-mica')
  await panel.locator('.wallpaper-options label').nth(1).click()
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.demo-app > .mb-layers .mb-wallpaper')).backgroundImage.includes('Cyrene02.webp'))
  const chineseText = await panel.innerText()
  await escape()
  await page.locator('.navigation-dock__toggle').click()
  await open()
  await escape()
  await page.locator('.navigation-dock__toggle').click()
  await trigger().focus()
  await page.keyboard.press('Enter')
  await panel.waitFor()
  await page.waitForFunction(() => document.activeElement.matches('[value=light]'))
  await page.keyboard.press('ArrowRight')
  await wait('html.theme-dark')
  await page.keyboard.press('Tab')
  await page.waitForFunction(() => document.activeElement.matches('[value=mica]'))
  await page.keyboard.press('Tab')
  await page.waitForFunction(() => document.activeElement.matches('[name=demo-wallpaper]'))
  await page.keyboard.press('Tab')
  await page.waitForFunction(() => document.activeElement.matches('.personalize-panel button'))
  await escape()
  for (const theme of ['dark', 'light', 'system']) {
    await choose(theme)
    await wait('html.theme-' + (theme === 'system' ? 'light' : theme))
  }
  await page.emulateMedia({ colorScheme: 'dark' })
  await wait('html.theme-dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await wait('html.theme-light')
  await choose('dark')
  for (const material of ['solid', 'acrylic', 'mica', 'liquid-glass', 'none', 'mica-alt']) {
    await choose(material)
    await wait('html.theme-dark .demo-app.mb-' + material)
    await wait('.feature-card.mb-' + material)
    await wait('.navigation-dock__surface.mb-' + material)
    if (material === 'liquid-glass') {
      for (const surface of ['.demo-app', '.navigation-dock__surface', '.feature-card', '.category-card']) {
        const lens = page.locator(surface + ' > .glass-lens').first()
        const filter = await lens.evaluate(el => getComputedStyle(el).backdropFilter)
        assert.match(filter, /blur\(/, surface)
        assert.doesNotMatch(filter, /url\(/, surface)
        assert.equal(await page.locator(surface + ' > .mb-layers > .mb-specular').count(), 0)
      }
      assert.equal(await page.evaluate(() => document.body.scrollHeight - innerHeight), 0)
      const sample = () => page.screenshot({ clip: { x: 780, y: 15, width: 570, height: 72 } })
      const before = await sample()
      await panel.locator('.wallpaper-options label').nth(2).click()
      await page.waitForFunction(() => getComputedStyle(document.querySelector('.demo-app')).backgroundImage.includes('Cyrene03.webp'))
      await panel.locator('img').nth(2).evaluate(img => img.decode())
      assert.ok(!(await sample()).equals(before), 'glass wallpaper visibly changed')
      await escape()
      const preview = page.locator('.material-preview-grid .fluent-liquid-glass').first()
      const map = preview.locator('feImage')
      assert.equal(await page.locator('.demo-app feDisplacementMap').count(), 0, 'no offscreen filters at startup')
      await preview.scrollIntoViewIfNeeded()
      await map.waitFor({ state: 'attached' })
      assert.equal(await preview.locator('feDisplacementMap').count(), 3, 'explicit preview keeps dispersion')
      const original = await map.getAttribute('href')
      // Changing the dock width resizes both visible previews continuously.
      // Only the final dimensions should replace the shared refraction map.
      const changes = await map.evaluateHandle(image => {
        let count = 0
        const observer = new MutationObserver(records => { count += records.length })
        observer.observe(image, { attributes: true, attributeFilter: ['href'] })
        return () => { observer.disconnect(); return count }
      })
      const toggle = page.locator('.navigation-dock__toggle')
      await toggle.click()
      await page.locator('.navigation-dock.collapsed').evaluate(el =>
        Promise.all(el.getAnimations().map(animation => animation.finished)))
      await page.waitForFunction(href => document.querySelector('.material-preview-grid feImage')?.getAttribute('href') !== href, original)
      assert.ok(await map.evaluate(async image => {
        const texture = new Image()
        texture.src = image.getAttribute('href')
        await texture.decode()
        return texture.naturalWidth === image.closest('.glass-lens').clientWidth
      }), 'map matches the settled width')
      await toggle.click()
      await page.waitForFunction(href => document.querySelector('.material-preview-grid feImage')?.getAttribute('href') === href, original)
      assert.equal(await changes.evaluate(finish => finish()), 2, 'one update per dock transition')
      await changes.dispose()
      await page.locator('.demo-content').evaluate(el => { el.scrollTop = 0 })
      await map.waitFor({ state: 'detached' })
      await page.setViewportSize({ width: 1190, height: 760 })
      await preview.scrollIntoViewIfNeeded()
      await map.waitFor({ state: 'attached' })
      assert.notEqual(await map.getAttribute('href'), original, 'resized preview uses current dimensions')
      await page.setViewportSize({ width: 1366, height: 800 })
      await page.locator('.demo-content').evaluate(el => { el.scrollTop = 0 })
    }
  }
  await page.reload()
  await wait('html.theme-dark .demo-app.mb-mica-alt')
  await open()
  assert.ok(await panel.locator('.wallpaper-options input').nth(2).isChecked())
  for (const value of ['dark', 'mica-alt']) assert.ok(await radio(value).isChecked(), 'persisted ' + value)
  await escape()
  await page.locator('.navigation-dock__language:visible').first().click()
  await wait('html[lang^="en"]')
  await open()
  const englishText = await panel.innerText()
  assert.notEqual(englishText, chineseText)
  assert.match(englishText, /material|appearance|theme|personaliz/i)
  await escape()
  console.log('Desktop: theme, system changes, all materials, reload, English and Escape passed')

  await page.goto(new URL('card', base).href)
  await wait('.card-demo .example-display .fluent-card.mb-mica-alt')
  assert.equal(await page.locator('.card-demo .example-display .fluent-card.mb-mica-alt').count(), 2)
  await open()
  await escape()
  assert.ok(await page.locator('.secondary-sidebar-menu.is-interactive').isVisible())
  const menu = await page.locator('.secondary-sidebar-menu').boundingBox()
  const footer = await page.locator('.navigation-dock__footer').boundingBox()
  assert.ok(menu.y + menu.height <= footer.y + 1)
  await page.goto(new URL('material', base).href)
  await wait('.demo-app.mb-mica-alt .material-comparison')
  for (const value of ['solid', 'acrylic', 'mica', 'liquid-glass']) {
    await wait('.material-comparison .demo-card.mb-' + value)
  }
  console.log('Routes: default cards inherited material; explicit examples kept their own')

  const preview = page.locator('.lens-preview')
  const controls = page.locator('.control-example-root').filter({ has: preview }).locator('.example-options')
  const map = preview.locator('feImage')
  await preview.scrollIntoViewIfNeeded()
  await map.waitFor({ state: 'attached' })
  await controls.getByText('Dispersion', { exact: true }).click()
  assert.equal(await preview.locator('feDisplacementMap').count(), 1)
  const strength = controls.locator('input[type=range]').first()
  await strength.press('Home')
  await map.waitFor({ state: 'detached' })
  await strength.press('End')
  await map.waitFor({ state: 'attached' })
  await controls.getByText('Edge refraction', { exact: true }).click()
  await map.waitFor({ state: 'detached' })
  assert.ok(await strength.isDisabled())
  await controls.getByText('Edge refraction', { exact: true }).click()
  await map.waitFor({ state: 'attached' })
  await preview.hover()
  await preview.locator('.mb-specular[style*="--glass-x"]').waitFor()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await preview.locator('.mb-specular').waitFor({ state: 'detached' })
  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' })
  await wait('.lens-preview.mb-fallback')
  assert.equal(await preview.locator('.glass-lens, .mb-specular').count(), 0)
  await page.emulateMedia({ forcedColors: 'none' })
  await map.waitFor({ state: 'attached' })
  console.log('Glass: resize, refraction, dispersion, pointer highlights and accessibility passed')

  await page.setViewportSize({ width: 375, height: 667 })
  await trigger().waitFor()
  assert.equal(await page.locator('.navigation-dock.mobile-open').count(), 0)
  await open()
  await choose('acrylic')
  await wait('.demo-app.mb-acrylic')
  await open()
  await escape()
  assert.equal(await page.locator('.navigation-dock.mobile-open').count(), 0)
  await page.setViewportSize({ width: 320, height: 330 })
  await open()
  await choose('liquid-glass')
  await escape()
  await page.getByRole('button', { name: '打开导航' }).click()
  await page.locator('.navigation-dock__footer .personalize-trigger').click()
  await panel.waitFor()
  await choose('solid')
  assert.ok(await panel.locator('.wallpaper-options input').first().isDisabled())
  await escape()
  assert.equal(await page.locator('.navigation-dock.mobile-open').count(), 1)
  assert.deepEqual(errors, [])
  console.log('Mobile: top bar, bounds, material and Escape passed; no page errors')
} finally {
  if (errors.length) console.error('Page errors:', errors)
  await browser.close()
  await server?.close()
}
