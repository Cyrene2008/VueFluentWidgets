import test from 'node:test'
import assert from 'node:assert/strict'
import {
  availableDate, availableDates, changeMonth, clamp, dateAt, dateRange,
  fieldLimits, iso, parseDate, selectDates
} from '../packages/vue-fluent-widgets/src/utils/date.js'

test('date-only strings round trip without local time or automatic rollover', () => {
  for (const value of ['0001-01-01', '0099-12-31', '2000-02-29', '2024-03-10', '9999-12-31']) {
    assert.equal(iso(parseDate(value)), value)
  }
  for (const value of ['0000-01-01', '1900-02-29', '2024-04-31', '2024-2-1', '2024-01-01T00:00Z', null]) {
    assert.equal(parseDate(value), null)
  }
  assert.notEqual(iso(dateAt(10000, 1, 1)), iso(dateAt(10000, 1, 2)))
})

test('wheel changes preserve the last valid day and respect partial months', () => {
  const leap = changeMonth(dateAt(2024, 1, 31), 2024, 2)
  assert.equal(iso(leap), '2024-02-29')
  assert.equal(iso(changeMonth(leap, 2025, 2)), '2025-02-28')
  const bounds = dateRange('2024-02-15', '2024-03-10')
  assert.deepEqual(fieldLimits(leap, bounds).month, [2, 3])
  assert.deepEqual(fieldLimits(leap, bounds).day, [15, 29])
  const march = clamp(changeMonth(leap, 2024, 3), bounds)
  assert.equal(iso(march), '2024-03-10')
  assert.deepEqual(fieldLimits(march, bounds).day, [1, 10])
})

test('one-sided limits and outlying models stay reachable; explicit bounds win', () => {
  const now = dateAt(2026)
  for (const [min, max, model] of [
    ['', '1850-12-31', '1849-02-03'], ['2200-01-01', '', '2200-07-22'],
    ['', '', '0001-01-01'], ['', '', '9999-12-31']
  ]) {
    const bounds = dateRange(min, max, model, now)
    assert.ok(availableDate(model, bounds))
    assert.ok(bounds.start >= dateAt(1) && bounds.end <= dateAt(9999, 12, 31))
    assert.equal(dateRange(min, max, '', now).empty, false)
  }
  assert.equal(dateRange('2024-05-09', '2024-05-08').empty, true)
  assert.equal(dateRange('2024-05-09', '2024-05-09').empty, false)
})

test('clicking an already selected day clears a single selection but completes a one-day range', () => {
  const day = '2024-02-29'
  assert.equal(selectDates('single', [day], day), '')
  assert.equal(selectDates('single', [day], '2024-03-01'), '2024-03-01')
  assert.deepEqual(selectDates('range', [day], day), [day, day])
})

test('switching from multiple selection cannot leave three selected days in a single or range calendar', () => {
  const dates = ['2024-05-12', '2024-05-01', '2024-05-07']
  const bounds = dateRange('2024-05-01', '2024-05-31')
  const single = availableDates(dates, bounds, 'single')
  assert.deepEqual(single, ['2024-05-07'])
  assert.equal(selectDates('single', single, '2024-05-12'), '2024-05-12')
  const range = availableDates(dates, bounds, 'range')
  assert.deepEqual(range, [])
  assert.deepEqual(selectDates('range', range, '2024-05-20'), ['2024-05-20'])
  assert.deepEqual(availableDates(dates, bounds, 'multiple'), dates)
})

test('tightening bounds cannot re-submit a stale endpoint or turn an old range into a pending one', () => {
  const bounds = dateRange('2024-03-01', '2024-03-31')
  const choose = (mode, model) => selectDates(mode, availableDates(model, bounds, mode), '2024-03-05')
  assert.deepEqual(choose('range', ['2024-02-29']), ['2024-03-05'])
  assert.deepEqual(choose('range', ['2024-02-29', '2024-03-08']), ['2024-03-05'])
  assert.deepEqual(choose('range', ['2024-03-08']), ['2024-03-05', '2024-03-08'])
  assert.deepEqual(choose('multiple', ['2024-02-29', '2024-03-08']), ['2024-03-08', '2024-03-05'])
  assert.deepEqual(choose('multiple', ['2024-03-05']), [])
})
