import assert from 'node:assert/strict'

export async function testCaptureElement(t, mount) {
  const { page, set } = await mount(t, `
    <KeepAlive v-if="mounted">
      <FluentCaptureElement v-if="visible" ref="preview" :source="source" mirror stretch="uniformToFill"
        locale="en" @started="started++" @stopped="stopped++" @error="errors.push($event.name)"
        @captured="image = $event" />
    </KeepAlive>
    <button @click="$refs.preview.start()">Start</button>
    <button @click="$refs.preview.stop()">Stop</button>
    <button @click="result = $refs.preview.capture()">Capture</button>
  `, { mounted: true, visible: false, source: null, started: 0, stopped: 0, errors: [], image: '', result: '' })
  const click = name => page.getByRole('button', { name, exact: true }).click()
  await page.evaluate(() => {
    // Resolve requests by hand, without granting permissions or accessing a device.
    window.requests = []
    Object.defineProperty(navigator, 'mediaDevices', { value: {
      getUserMedia: constraints => new Promise((resolve, reject) => requests.push({ constraints, resolve, reject }))
    } })
    window.makeStream = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 80
      canvas.height = 48
      const ctx = canvas.getContext('2d')
      const stream = canvas.captureStream()
      ctx.fillStyle = 'red'
      ctx.fillRect(0, 0, 40, 48)
      ctx.fillStyle = 'blue'
      ctx.fillRect(40, 0, 40, 48)
      const track = stream.getVideoTracks()[0]
      const tick = () => {
        if (track.readyState === 'ended') return
        track.requestFrame()
        requestAnimationFrame(tick)
      }
      tick()
      return stream
    }
    window.trackState = stream => stream.getVideoTracks()[0].readyState
  })
  await set({ visible: true })
  assert.equal(await page.evaluate(() => requests.length), 0)
  await click('Capture')
  assert.equal(await page.evaluate(() => model.result), null)
  await click('Start')
  await click('Start')
  assert.deepEqual(await page.evaluate(() => requests.map(req => req.constraints)), [{ video: true, audio: false }])
  await click('Stop')
  await page.evaluate(() => requests[0].resolve(window.lateStream = makeStream()))
  assert.equal(await page.evaluate(() => trackState(lateStream)), 'ended')
  await click('Start')
  await page.evaluate(() => requests[1].reject(new DOMException('Denied', 'NotAllowedError')))
  assert.deepEqual(await page.evaluate(() => model.errors), ['NotAllowedError'])
  await click('Start')
  await page.evaluate(() => requests[2].resolve(window.camera = makeStream()))
  await page.waitForFunction(() => model.started === 1)
  await click('Capture')
  const photo = await page.evaluate(async () => {
    const img = new Image()
    img.src = model.image
    await img.decode()
    const ctx = document.createElement('canvas').getContext('2d')
    ctx.drawImage(img, 0, 0)
    const [r, , b] = ctx.getImageData(8, 8, 1, 1).data
    return [model.result === model.image, img.width, img.height, b > r]
  })
  assert.deepEqual(photo, [true, 80, 48, true])
  await page.evaluate(() => { model.source = window.externalStream = makeStream() })
  await page.waitForFunction(() => model.started === 2)
  assert.equal(await page.evaluate(() => trackState(camera)), 'ended')
  await click('Stop')
  assert.equal(await page.locator('video').evaluate(el => el.srcObject), null)
  assert.equal(await page.evaluate(() => trackState(externalStream)), 'live')
  await click('Start')
  await page.waitForFunction(() => model.started === 3)
  await set({ source: null })
  assert.deepEqual(await page.evaluate(() => [requests.length, model.stopped, trackState(externalStream)]), [3, 4, 'live'])
  await click('Start')
  await page.evaluate(() => requests[3].resolve(window.cachedStream = makeStream()))
  await page.waitForFunction(() => model.started === 4)
  await set({ visible: false })
  assert.equal(await page.evaluate(() => trackState(cachedStream)), 'ended')
  await set({ visible: true })
  assert.equal(await page.evaluate(() => requests.length), 4, 'reactivation must not request camera access')
  await page.evaluate(() => { model.source = externalStream })
  await page.waitForFunction(() => model.started === 5)
  await set({ visible: false })
  assert.equal(await page.evaluate(() => trackState(externalStream)), 'live')
  await set({ visible: true })
  await page.waitForFunction(() => model.started === 6)
  assert.equal(await page.locator('video').evaluate(el => el.srcObject === externalStream), true)
  await set({ source: null })
  await click('Start')
  await page.evaluate(() => requests[4].resolve(window.finalStream = makeStream()))
  await page.waitForFunction(() => model.started === 7)
  await set({ mounted: false })
  assert.deepEqual(await page.evaluate(() => [trackState(finalStream), model.errors]), ['ended', ['NotAllowedError']])
}
