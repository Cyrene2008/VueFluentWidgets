import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { compile } from '@vue/compiler-dom'
import { componentCatalog, Widgets } from '../src/data/componentCatalog.js'
import { generatedComponentApi } from '../src/data/componentApi.generated.js'

// Deliberately resolve from demo, without the Vite source alias. A stale installed
// package can otherwise silently drop components from the gallery.
const expected = Object.keys(generatedComponentApi).sort()

test('ESM and CommonJS register every documented component in the demo workspace', () => {
  const require = createRequire(import.meta.url)
  for (const widgets of [Widgets, require('vue-fluent-widgets')]) {
    const registered = new Map()
    widgets.default.install({ component: (name, component) => registered.set(name, component) })
    assert.deepEqual([...registered.keys()].sort(), expected)
    for (const [name, component] of registered) {
      assert.ok(component, name)
      assert.equal(component, widgets[name], name)
    }
  }
  assert.deepEqual(componentCatalog.map(item => item.name).sort(), expected)
})

test('the complete props and interactive templates compile for the whole catalog', () => {
  for (const { name, api } of componentCatalog) {
    for (const key of ['example', 'playgroundTemplate']) {
      assert.ok(api[key]?.includes('<' + name), name + ' ' + key)
      assert.doesNotThrow(() => new Function('Vue', compile(api[key]).code), name + ' ' + key)
    }
  }
})
