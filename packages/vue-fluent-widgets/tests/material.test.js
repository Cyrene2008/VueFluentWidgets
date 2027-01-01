import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'

// Load the actual .ts and Vue sources without requiring a prebuilt dist directory.
const vite = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
})
after(() => vite.close())
const { getMaterialStyles } = await vite.ssrLoadModule('/src/utils/material.ts')
const component = async name => (await vite.ssrLoadModule('/src/components/' + name + '.vue')).default

test('Mica uses its wallpaper without backdrop filters and turns solid only when inactive', () => {
  const config = { type: 'mica-alt', wallpaper: '/sky (blue).webp', blurAmount: 12, fallbackColor: '#123456' }
  const active = getMaterialStyles(config, 'dark', false)
  assert.equal(active['--mica-wallpaper'], 'url("/sky (blue).webp")')
  assert.equal(active['--material-blur'], '12px')
  assert.notEqual(active['--material-tint-color'], config.fallbackColor)
  const inactive = getMaterialStyles({ ...config, active: false }, 'dark', true)
  assert.equal(inactive['--material-tint-color'], config.fallbackColor)
  assert.equal(inactive['--material-tint-opacity'], '1')
  assert.equal(inactive['--material-blur'], '0px')
})

test('Acrylic keeps dark theme defaults for omitted options, but honors explicit zeroes', () => {
  const dark = getMaterialStyles('acrylic', 'dark', true)
  const light = getMaterialStyles('acrylic', 'light', true)
  const custom = getMaterialStyles({
    type: 'acrylic', tintColor: undefined, luminosityColor: '', blurAmount: 0,
    tintOpacity: 0, noiseOpacity: 0, luminosityOpacity: 0
  }, 'dark', true)
  assert.notEqual(dark['--material-tint-color'], light['--material-tint-color'])
  assert.equal(custom['--material-tint-color'], dark['--material-tint-color'])
  assert.equal(custom['--material-luminosity-color'], dark['--material-luminosity-color'])
  assert.equal(custom['--material-blur'], '0px')
  for (const layer of ['tint', 'noise', 'luminosity']) {
    assert.equal(custom['--material-' + layer + '-opacity'], '0')
  }
})

test('unsupported backdrop filters remove blur, grain and lighting from translucent surfaces', () => {
  for (const type of ['acrylic', 'liquid-glass']) {
    const styles = getMaterialStyles({ type, fallbackColor: '#123456' }, 'light', false)
    assert.equal(styles['--material-tint-color'], '#123456')
    assert.equal(styles['--material-tint-opacity'], '1')
    assert.equal(styles['--material-blur'], '0px')
    assert.equal(styles['--material-luminosity-opacity'], '0')
    assert.equal(styles['--material-noise-opacity'], '0')
  }
})

test('server rendering preserves the Mica wallpaper, inherited theme and foreground content', async () => {
  const Theme = await component('FluentTheme')
  const Mica = await component('FluentMica')
  const Acrylic = await component('FluentAcrylic')
  const wallpaper = 'linear-gradient(red, blue)'
  const html = await renderToString(h(Theme, { theme: 'dark', material: 'none', wallpaper }, () => [
    h(Mica, { variant: 'alt' }, () => 'Window'),
    h(Acrylic, {}, () => 'Toolbar')
  ]))
  assert.ok(html.includes('--mica-wallpaper:' + wallpaper))
  assert.match(html, /mb-mica-alt[^>]*>.*mb-wallpaper.*Window/s)
  assert.ok(html.includes('--material-tint-color:' + getMaterialStyles('mica-alt', 'dark')['--material-tint-color']))
  assert.match(html, /mb-acrylic[^>]*mb-fallback.*Toolbar/s)
  assert.doesNotMatch(html, /acrylic-brush|mb-noise/)
})
