import assert from 'node:assert/strict'

export async function testFilePicker(t, mount) {
  const { page, set } = await mount(t, `
    <form @submit.prevent="submits++">
      <FluentFilePicker ref="picker" v-model="files" label="Attachments" :accept="accept"
        :multiple="multiple" :directory="directory" :disabled="disabled"
        @change="counts.push($event.length)" @cancel="cancels++" />
      <button type="button" @click="$refs.picker.open()">Open API</button>
      <button type="button" @click="$refs.picker.clear()">Clear API</button>
    </form>
  `, { files: [], counts: [], cancels: 0, submits: 0, multiple: false, directory: false, disabled: false, accept: 'image/*,.txt' })
  const picker = page.getByRole('group', { name: 'Attachments' })
  const input = picker.locator('input[type=file]')
  const trigger = picker.getByRole('button').first()
  const clear = picker.getByRole('button').nth(1)
  const status = picker.getByRole('status')
  // Intercept native activation before testing either the keyboard or the public method.
  await input.evaluate(el => {
    window.activations = 0
    el.addEventListener('click', event => { event.preventDefault(); window.activations++ })
    window.sample = new File(['abc'], 'notes.txt', { type: 'text/plain' })
  })
  const choose = count => input.evaluate((el, n) => {
    const data = new DataTransfer()
    for (let i = 0; i < n; i++) data.items.add(i ? new File([], i + '.txt') : window.sample)
    el.files = data.files
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }, count)
  const drop = (files, source = 'items') => picker.evaluate(async (el, { files, source }) => {
    const dataTransfer = new DataTransfer()
    for (const [name, type] of files) dataTransfer.items.add(new File(['sample'], name, { type }))
    if (source === 'files') Object.defineProperty(dataTransfer, 'items', { value: undefined })
    if (source === 'unavailable') Object.defineProperty(dataTransfer, 'items', {
      value: files.map(() => ({ kind: 'file', webkitGetAsEntry: () => null, getAsFile: () => null }))
    })
    const send = type => !el.dispatchEvent(new DragEvent(type, { dataTransfer, bubbles: true, cancelable: true }))
    const over = send('dragover')
    await Vue.nextTick()
    const highlighted = el.classList.contains('dragging')
    const dropped = send('drop')
    await Vue.nextTick()
    return { over, highlighted, dropped, stillHighlighted: el.classList.contains('dragging') }
  }, { files, source })
  assert.equal(await input.getAttribute('accept'), 'image/*,.txt')
  assert.equal(await input.evaluate(el => el.multiple || el.webkitdirectory), false)
  await trigger.press('Enter')
  await page.getByText('Open API').click()
  assert.equal(await page.evaluate(() => window.activations), 2)
  await choose(1)
  assert.equal(await status.textContent(), 'notes.txt')
  assert.equal(await input.evaluate(el => el.files.length), 0)
  await choose(1)
  await input.dispatchEvent('cancel')
  assert.match(await status.textContent(), /取消|cancelled/i)
  assert.equal(await status.getAttribute('aria-atomic'), 'true')
  await choose(0)
  assert.deepEqual(await page.evaluate(() => [model.files[0] instanceof File, model.files[0].name, model.files[0].size, model.counts, model.cancels]),
    [true, 'notes.txt', 3, [1, 1], 2])
  await clear.press('Space')
  assert.ok(await trigger.evaluate(el => el === document.activeElement))
  assert.equal(await page.evaluate(() => model.files.length), 0)
  await set({ multiple: true })
  assert.ok(await input.evaluate(el => el.multiple))
  await choose(2)
  assert.deepEqual(await page.evaluate(() => model.files.map(f => f.name)), ['notes.txt', '1.txt'])
  await set({ multiple: false, directory: true })
  assert.ok(await input.evaluate(el => el.multiple && el.webkitdirectory))
  await choose(200)
  assert.match(await status.textContent(), /200/)
  assert.ok(await picker.locator('*').count() < 30)
  await set({ disabled: true })
  assert.ok(await trigger.isDisabled() && await clear.isDisabled() && await input.isDisabled())
  await page.getByText('Open API').click()
  await page.getByText('Clear API').click()
  await choose(1)
  await input.dispatchEvent('cancel')
  assert.deepEqual(await drop([['blocked.txt']]), { over: true, highlighted: false, dropped: true, stillHighlighted: false })
  assert.deepEqual(await page.evaluate(() => [window.activations, model.files.length, model.cancels]), [2, 200, 2])
  await set({ disabled: false, directory: false })
  assert.equal(await input.evaluate(el => el.multiple || el.webkitdirectory), false)
  await page.getByText('Clear API').click()
  await page.getByText('Clear API').click()
  assert.deepEqual(await page.evaluate(() => [model.files, model.counts, model.submits]), [[], [1, 1, 0, 2, 200, 0], 0])

  await set({ counts: [], accept: ' IMAGE/*, .TxT, application/pdf ' })
  const mixed = [['skip.bin', 'application/octet-stream'], ['first.png', 'image/png'], ['second.TXT'], ['third.pdf', 'application/pdf']]
  assert.deepEqual(await drop(mixed), { over: true, highlighted: true, dropped: true, stillHighlighted: false })
  assert.equal(await status.textContent(), 'first.png')
  await drop(mixed)
  await input.setInputFiles({ name: 'skip.bin', mimeType: 'application/octet-stream', buffer: Buffer.from('abc') })
  const alert = picker.getByRole('alert')
  assert.match(await alert.innerText(), /application\/pdf/)
  assert.ok((await trigger.getAttribute('aria-describedby')).split(' ').includes(await alert.getAttribute('id')))
  assert.equal(await input.evaluate(el => el.files.length), 0)
  assert.deepEqual(await page.evaluate(() => [model.files[0].name, model.counts, model.cancels]), ['first.png', [1, 1], 2])
  await set({ multiple: true })
  await drop(mixed)
  assert.deepEqual(await page.evaluate(() => model.files.map(f => f.name)), ['first.png', 'second.TXT', 'third.pdf'])
  await drop([mixed[0]])
  assert.deepEqual(await page.evaluate(() => [model.files.length, model.counts]), [3, [1, 1, 3]])
  await input.setInputFiles(mixed.map(([name, mimeType]) => ({
    name, mimeType: mimeType || 'application/octet-stream', buffer: Buffer.from('sample')
  })))
  assert.deepEqual(await page.evaluate(() => model.files.map(f => f.name)), ['first.png', 'second.TXT', 'third.pdf'])
  assert.equal(await alert.count(), 0)
  assert.deepEqual(await page.evaluate(() => model.counts), [1, 1, 3, 3])

  await set({ counts: [], directory: true, multiple: false })
  await dropFolder(picker, 'empty')
  assert.match(await alert.innerText(), /包含文件|containing files/i)
  await dropFolder(picker, 'failure')
  assert.match(await alert.innerText(), /无法读取|could not read/i)
  assert.deepEqual(await page.evaluate(() => [model.files.map(f => f.name), model.counts]), [['first.png', 'second.TXT', 'third.pdf'], []])
  await input.dispatchEvent('cancel')
  assert.equal(await alert.count(), 0)
  assert.match(await status.textContent(), /取消|cancelled/i)
  assert.equal(await trigger.getAttribute('aria-describedby'), await status.getAttribute('id'))
  await dropFolder(picker)
  assert.deepEqual(await page.evaluate(() => model.files.map(f => [f instanceof File, f.webkitRelativePath])),
    [[true, 'docs/sub/report.txt'], [true, 'docs/end.txt']])
  await dropFolder(picker, 'pending')
  await set({ disabled: true })
  await set({ disabled: false })
  await page.evaluate(() => window.finishRead())
  assert.deepEqual(await page.evaluate(() => model.counts), [2])
  await dropFolder(picker, 'pending')
  await page.getByText('Clear API').click()
  await page.evaluate(() => window.finishRead())
  assert.deepEqual(await page.evaluate(() => [model.files, model.counts, model.submits]), [[], [2, 0], 0])
  await input.dispatchEvent('cancel')
  assert.match(await status.textContent(), /尚未选择文件|no file selected/i)

  // Emulate a browser that only offers the multiple-file fallback.
  await set({ directory: false, accept: '' })
  await page.evaluate(() => { delete HTMLInputElement.prototype.webkitdirectory })
  await set({ directory: true })
  assert.ok(await input.evaluate(el => el.multiple && !el.hasAttribute('webkitdirectory')))
  const hint = picker.getByText(/不支持选择文件夹|folder selection is unavailable/i)
  assert.ok((await trigger.getAttribute('aria-describedby')).split(' ').includes(await hint.getAttribute('id')))
  await choose(2)
  assert.equal(await page.evaluate(() => model.files.length), 2)
  await drop(mixed, 'files')
  assert.deepEqual(await page.evaluate(() => model.files.map(f => f.name)), mixed.map(([name]) => name))
  await drop([['fallback.txt']], 'unavailable')
  assert.equal(await status.textContent(), 'fallback.txt')
}

// Model a batched directory reader without requiring local filesystem access on about:blank.
async function dropFolder(picker, mode = 'success') {
  await picker.evaluate((el, mode) => {
    const file = path => ({
      isFile: true, fullPath: '/docs/' + path,
      file: resolve => resolve(new File(['content'], path.split('/').pop()))
    })
    const folder = (...batches) => ({
      isDirectory: true,
      createReader: () => ({
        readEntries(resolve, reject) {
          const batch = batches.shift() || []
          if (mode === 'pending') {
            mode = 'success'
            window.finishRead = () => resolve(batch)
          } else if (batch instanceof Error) reject(batch)
          else resolve(batch)
        }
      })
    })
    const last = mode === 'failure' ? new Error('unreadable') : [file('end.txt')]
    const entry = mode === 'empty' ? folder() : folder([folder([file('sub/report.txt')]), file('skip.bin')], last)
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File([], 'docs'))
    Object.defineProperty(dataTransfer, 'items', { value: [{ kind: 'file', webkitGetAsEntry: () => entry }] })
    el.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }))
  }, mode)
}
