import assert from 'node:assert/strict'

export async function testAnimatedVisualPlayer(t, mount) {
  const frames = ['red', 'blue'].map(color => 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle r="10" fill="${color}"/></svg>`))
  const { page, set } = await mount(t, `
    <KeepAlive v-if="mounted">
      <FluentAnimatedVisualPlayer v-if="visible" :ref="el => player = el"
        :auto-play="auto" :playback-rate="rate" :frames="frames" alt="Sample"
        @progress="position = $event" @ended="ends.push($event)" @playing-change="playing = $event">
        <template v-if="custom" #default="{ progress, isPlaying, frameIndex }">
          <output>{{ progress.toFixed(2) }} / {{ isPlaying }} / {{ frameIndex }}</output>
        </template>
      </FluentAnimatedVisualPlayer>
    </KeepAlive>
  `, { mounted: true, visible: true, player: null, frames, rate: 1, playing: false, ends: [], position: 0, auto: false, custom: true })
  await page.clock.install({ time: new Date('2025-06-01T00:00:00Z') })
  await page.clock.pauseAt(new Date('2025-06-01T00:01:00Z'))
  const position = () => page.evaluate(() => model.position)
  await page.evaluate(() => model.player.play(0.8, 0.2))
  await page.clock.runFor(160)
  await page.evaluate(() => model.player.pause())
  const paused = await position()
  assert.ok(paused > 0.6 && paused < 0.7)
  assert.equal(await page.locator('output').textContent(), paused.toFixed(2) + ' / false / 1')
  await page.clock.runFor(1000)
  assert.equal(await position(), paused)
  await page.evaluate(() => model.player.resume())
  await page.clock.runFor(500)
  assert.deepEqual(await page.evaluate(() => [model.player.progress, model.player.isPlaying, model.ends]), [0.2, false, [0.2]])

  await set({ rate: -1, custom: false })
  await page.evaluate(() => model.player.play(0.25, 0.75, true))
  await page.clock.runFor(640)
  assert.ok(Math.abs(await position() - 0.61) < 0.02)
  await page.evaluate(() => model.player.setProgress(2))
  assert.equal(await page.getByAltText('Sample').getAttribute('src'), frames[1])
  await page.evaluate(() => model.player.stop())
  assert.equal(await page.getByAltText('Sample').getAttribute('src'), frames[0])
  assert.deepEqual(await page.evaluate(() => [model.position, model.playing, model.ends]), [0, false, [0.2]])

  await set({ mounted: false })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await set({ mounted: true, auto: true, rate: 1 })
  assert.equal(await page.evaluate(() => model.player.isPlaying), false)
  await page.evaluate(() => model.player.play())
  await page.clock.runFor(80)
  const last = await position()
  assert.ok(last > 0)
  await set({ visible: false })
  await page.clock.runFor(1500)
  assert.equal(await position(), last)
  await set({ visible: true })
  await page.clock.runFor(80)
  const resumed = await position()
  assert.ok(resumed > last && resumed < last + 0.1)
  await set({ mounted: false })
  await page.clock.runFor(1500)
  assert.equal(await position(), resumed)
}
