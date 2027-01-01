import test from 'node:test'
import assert from 'node:assert/strict'
import { paintGlassMap } from '../packages/vue-fluent-widgets/src/utils/glassMap.js'

function sample(corners) {
  const pixels = new Uint8ClampedArray(160 * 80 * 4)
  paintGlassMap(pixels, 160, 80, corners)
  return (x, y) => {
    const index = (y * 160 + x) * 4
    return [...pixels.subarray(index, index + 2)]
  }
}

test('the glass bevel bends each edge inward without displacing the flat center', () => {
  const at = sample(Array(4).fill('16px'))
  assert.deepEqual(at(80, 40), [128, 128])
  assert.ok(at(0, 40)[0] > at(10, 40)[0] && at(10, 40)[0] > 128)
  assert.ok(at(159, 40)[0] < 128)
  assert.ok(at(80, 0)[1] > 128 && at(80, 79)[1] < 128)
  assert.equal(at(80, 0)[0], 128)
  assert.equal(at(0, 40)[1], 128)
})

test('rounded and square corners can coexist; a percentage ellipse uses both axes', () => {
  const mixed = sample(['0px', '32px', '0px', '32px'])
  assert.ok(mixed(1, 2)[0] > 128 && mixed(158, 77)[0] < 128)
  assert.deepEqual(mixed(158, 2), [128, 128])
  assert.deepEqual(mixed(1, 77), [128, 128])
  const ellipse = sample(Array(4).fill('50%'))
  assert.deepEqual(ellipse(40, 1), [128, 128]) // outside the ellipse, inside a pill
  const [x, y] = ellipse(40, 6)
  assert.ok(y > x && x > 128)
  assert.deepEqual(ellipse(80, 40), [128, 128])
})
