import assert from 'node:assert/strict'

export async function testDataViews(t, mount) {
  const { page, set } = await mount(t, `
    <FluentTableView v-model="selected" v-model:items="rows" item-key="code" label="Scores"
      :height="120" filterable :columns="columns" @cell-edit="edits.push($event)" @sort="sort = $event">
      <template #cell-name="{ value, index }">{{ index }}: {{ value }}</template>
    </FluentTableView>
    <FluentPagerControl v-model="current" :total-pages="total" :display-mode="mode"
      label="Pages" @change="pages.push($event)" />
    <FluentVirtualList ref="list" :items="entries" :height="120" :item-height="24"
      :overscan="1" label="Directory" @range-change="range = $event">
      <template #default="{ item, index }">{{ index }}: {{ item }}</template>
    </FluentVirtualList>
    <button @click="$refs.list.scrollToIndex(5000, 'center')">Jump</button>
  `, {
    columns: [{ key: 'name', label: 'Name', editable: true }, { key: 'score', label: 'Score', sortable: true, editable: true }],
    rows: [{ code: 'a', name: 'Red', score: 1 }, { code: 'b', name: 'Blue A', score: 10 },
      { code: 'c', name: 'Blue B', score: 2 }],
    selected: null, edits: [], sort: null, current: 4, total: 20, mode: 'buttons', pages: [],
    entries: Array.from({ length: 10000 }, (_, i) => 'Item ' + i), range: null
  })
  const table = page.getByRole('table', { name: 'Scores' })
  const cells = table.getByRole('cell')

  // Confirming or cancelling an IME candidate must leave the cell editor open.
  await cells.first().press('Enter')
  const name = table.getByRole('textbox', { name: 'Name' })
  await name.fill('红色')
  for (const key of ['Escape', 'Enter']) {
    await name.dispatchEvent('keydown', { key, isComposing: true })
    await name.dispatchEvent('keydown', { key, keyCode: 229 })
  }
  assert.equal(await name.evaluate(el => el === document.activeElement), true)
  assert.equal(await name.inputValue(), '红色')
  assert.equal(await page.evaluate(() => model.edits.length), 0)
  await name.press('Escape')
  assert.equal(await cells.first().textContent(), '0: Red')

  // Some candidate keys arrive without isComposing or keyCode 229.
  await cells.first().press('Enter')
  await name.dispatchEvent('compositionstart')
  await name.fill('红色')
  await page.keyboard.press('Escape')
  await page.keyboard.press('Enter')
  assert.equal(await name.evaluate(el => el === document.activeElement), true)
  assert.deepEqual(await page.evaluate(() => [model.rows[0].name, model.edits]), ['Red', []])
  await name.dispatchEvent('compositionend', { data: '红色' })
  await name.press('Enter')
  assert.equal(await cells.first().textContent(), '0: 红色')
  assert.deepEqual(await page.evaluate(() => model.edits.map(edit => edit.value)), ['红色'])
  await set({ edits: [] })

  await page.getByRole('searchbox').fill('BLUE')
  await table.getByRole('button', { name: 'Score' }).click()
  assert.equal(await table.getAttribute('aria-rowcount'), '3')
  assert.deepEqual(await page.evaluate(() => model.sort), { key: 'score', direction: 'asc' })
  assert.deepEqual(await cells.allTextContents(), ['2: Blue B', '2', '1: Blue A', '10'])
  await cells.first().press('Space')
  assert.equal(await page.evaluate(() => model.selected), 'c')
  await cells.nth(1).press('Enter')
  const editor = table.getByRole('spinbutton', { name: 'Score' })
  await editor.fill('21')
  await editor.press('Enter')
  assert.deepEqual(await page.evaluate(() => model.rows.map(row => row.score)), [1, 10, 21])
  assert.deepEqual(await page.evaluate(() => model.edits), [
    { index: 2, key: 'score', value: 21, row: { code: 'c', name: 'Blue B', score: 21 } }
  ])
  assert.deepEqual(await cells.allTextContents(), ['1: Blue A', '10', '2: Blue B', '21'])
  await cells.nth(1).dblclick()
  await editor.fill('99')
  await editor.press('Escape')
  assert.equal(await cells.nth(1).textContent(), '10')
  assert.equal(await page.evaluate(() => model.edits.length), 1)

  // Scroll far enough to recycle the editor, with the source order reversed by sorting.
  await page.getByRole('searchbox').clear()
  await set({ rows: Array.from({ length: 60 }, (_, i) => ({ code: i, name: 'Item ' + i, score: 60 - i })) })
  await cells.nth(1).press('Enter')
  await editor.fill('87')
  await table.getByRole('rowgroup').evaluate(el => { el.scrollTop = el.scrollHeight })
  await page.waitForFunction(() => model.edits.length === 2)
  assert.deepEqual(await page.evaluate(() => [model.rows[59].score, model.rows[0].score]), [87, 60])
  assert.equal(await editor.count(), 0)

  const pager = page.getByRole('navigation', { name: 'Pages' })
  const active = pager.locator('[aria-current="page"]')
  await active.press('ArrowRight')
  assert.equal(await active.textContent(), '6')
  await page.keyboard.press('End')
  assert.equal(await active.evaluate(el => el === document.activeElement), true)
  assert.deepEqual(await page.evaluate(() => [model.current, model.pages]), [19, [5, 19]])
  await set({ total: 3, mode: 'number-box' })
  const number = pager.getByRole('spinbutton')
  assert.equal(await number.inputValue(), '3')
  assert.equal(await page.evaluate(() => model.current), 2)
  await number.fill('1')
  await number.press('Enter')
  await set({ mode: 'combo-box' })
  await pager.getByRole('combobox').selectOption({ label: '2' })
  assert.deepEqual(await page.evaluate(() => [model.current, model.pages]), [1, [5, 19, 0, 1]])
  await set({ total: 0, current: 4 })
  await set({ total: 10 })
  assert.equal(await pager.getByRole('combobox').inputValue(), '4')
  assert.deepEqual(await page.evaluate(() => model.pages), [5, 19, 0, 1])

  const list = page.getByRole('list', { name: 'Directory' })
  const items = list.getByRole('listitem')
  await page.getByRole('button', { name: 'Jump' }).click()
  assert.equal(await list.evaluate(el => el.scrollTop), (5000 - 2) * 24)
  assert.equal(await items.nth(3).textContent(), '5000: Item 5000')
  assert.deepEqual(await page.evaluate(() => model.range), { start: 4997, end: 5004 })
  assert.equal(await items.count(), 7)
  await list.evaluate(el => { el.scrollTop = el.scrollHeight })
  await list.getByText('9999: Item 9999', { exact: true }).waitFor()
  assert.equal(await items.last().getAttribute('aria-posinset'), '10000')
  await set({ entries: ['New', 'Data'] })
  assert.deepEqual(await items.allTextContents(), ['0: New', '1: Data'])
  assert.equal(await list.evaluate(el => el.scrollTop), 0)
}

export async function testMovingRow(t, mount) {
  const { page } = await mount(t, `
    <FluentTableView v-model:items="rows" :columns="columns" @cell-edit="edits.push($event)" />
  `, {
    rows: [{ id: 1, name: 'First' }, { id: 2, name: 'Second' }],
    columns: [{ key: 'name', label: 'Name', editable: true }], edits: []
  })
  const editor = page.getByRole('textbox')
  await page.getByRole('cell', { name: 'Second' }).press('Enter')
  await editor.fill('Changed')
  await page.evaluate(() => model.rows.unshift({ id: 0, name: 'New' }))
  await editor.press('Enter')
  assert.deepEqual(await page.evaluate(() => model.rows.map(row => row.name)), ['New', 'First', 'Changed'])
  assert.deepEqual(await page.evaluate(() => model.edits), [
    { index: 2, key: 'name', value: 'Changed', row: { id: 2, name: 'Changed' } }
  ])
  await page.getByRole('cell', { name: 'First' }).press('Enter')
  await editor.fill('Stale')
  await page.evaluate(() => { model.rows[1] = { id: 1, name: 'Replacement' } })
  assert.equal(await editor.count(), 0)
  assert.deepEqual(await page.evaluate(() => [model.rows[1].name, model.edits.length]), ['Replacement', 1])
}

export async function testColumnResize(t, mount) {
  const { page, set } = await mount(t, `
    <FluentTableView :items="rows" :columns="columns" :height="100" style="width:340px"
      @column-resize="sizes.push($event)" @sort="sorts++" />
  `, {
    columns: [{ key: 'id', label: 'ID', resizable: true, sortable: true }, { key: 'name', label: 'Name' }],
    rows: Array.from({ length: 60 }, (_, id) => ({ id, name: 'Row ' + id })), sizes: [], sorts: 0
  })
  const handle = page.getByRole('separator')
  const header = page.getByRole('columnheader').first()
  const assertAligned = async width => {
    assert.equal(await handle.getAttribute('aria-valuenow'), String(width))
    const top = await header.boundingBox()
    const cell = await page.getByRole('cell').first().boundingBox()
    assert.equal(top.width, width)
    assert.equal(cell.width, width)
    assert.equal(cell.x, top.x)
  }
  const drag = async dx => {
    const { x, y, width, height } = await handle.boundingBox()
    await page.mouse.move(x + width / 2, y + height / 2)
    await page.mouse.down()
    await page.mouse.move(x + width / 2 + dx, y + height / 2)
  }
  await assertAligned(160)
  await drag(48)
  await assertAligned(208)
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await assertAligned(160)
  await drag(100)
  await page.mouse.up()
  await handle.press('ArrowRight')
  await assertAligned(268)
  assert.deepEqual(await page.evaluate(() => [model.sizes, model.sorts, 'width' in model.columns[0]]),
    [[{ key: 'id', width: 260 }, { key: 'id', width: 268 }], 0, false])
  await page.getByRole('rowgroup').evaluate(el => { el.scrollTop = el.scrollHeight })
  await page.getByText('Row 59', { exact: true }).waitFor()
  await page.getByRole('table').evaluate(el => { el.scrollLeft = el.scrollWidth })
  await assertAligned(268)
  await handle.press('Home')
  await assertAligned(64)
  await page.evaluate(() => { document.documentElement.dir = 'rtl' })
  await handle.press('ArrowLeft')
  await assertAligned(72)
  await set({ columns: [{ key: 'id', label: 'ID', resizable: true, width: 128 }, { key: 'name', label: 'Name' }] })
  await assertAligned(128)
}

export async function testTallRows(t, mount) {
  const { page } = await mount(t, `
    <FluentVirtualList ref="list" :items="[1, 2, 3, 4]" :height="100" :item-height="200" />
    <button v-for="align in ['start', 'center', 'end']" @click="$refs.list.scrollToIndex(2, align)">{{ align }}</button>
  `, {})
  for (const [name, top] of [['start', 400], ['center', 450], ['end', 500]]) {
    await page.getByRole('button', { name }).click()
    assert.equal(await page.getByRole('list').evaluate(el => el.scrollTop), top, name)
  }
}

export async function testChart(t, mount) {
  const { page, set } = await mount(t, `
    <FluentChart label="Growth" v-model="selected" :items="points" :type="type" @change="changes.push($event)">
      <template #empty>No readings</template>
    </FluentChart>
  `, {
    points: [{ label: 'Jan', value: -3 }, { label: 'Missing', value: null },
      { label: 'Mar', value: 6 }, { label: 'Apr', value: 0 }],
    selected: 0, type: 'bar', changes: []
  })
  const group = page.getByRole('radiogroup', { name: 'Growth' })
  const radios = group.getByRole('radio')
  const checked = group.getByRole('radio', { checked: true })
  assert.equal(await radios.count(), 3)
  await radios.nth(1).hover()
  assert.equal(await page.locator('output').textContent(), 'Mar · 6')
  assert.equal(await page.evaluate(() => model.selected), 0)
  await radios.nth(1).click()
  assert.deepEqual(await page.evaluate(() => model.changes), [{ index: 2, item: { label: 'Mar', value: 6 } }])
  await checked.press('End')
  assert.equal(await checked.getAttribute('aria-label'), 'Apr: 0')
  await page.keyboard.press('ArrowRight')
  assert.equal(await checked.evaluate(el => el === document.activeElement), true)
  assert.equal(await page.evaluate(() => model.selected), 0)
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.evaluate(() => model.selected), 2)
  await set({ type: 'area', points: [{ label: 'Only', value: 0 }] })
  assert.equal(await radios.count(), 1)
  assert.equal(await radios.first().getAttribute('tabindex'), '0')
  assert.equal(await page.locator('output').textContent(), 'Only · 0')
  await radios.first().press('Space')
  assert.equal(await page.evaluate(() => model.selected), 0)
  await set({ points: [] })
  assert.equal(await group.count(), 0)
  assert.ok(await page.getByText('No readings').isVisible())
  await set({ type: 'line', points: [{ label: 'New', value: 12 }] })
  assert.equal(await checked.getAttribute('aria-label'), 'New: 12')
}
