<template>
  <div class="player-demo">
    <h1>{{ text('AnimatedVisualPlayer 动画播放器', 'AnimatedVisualPlayer') }}</h1>
    <p>{{ text(
      '播放一圈轨道动画，或拖动进度条停在任意位置。默认插槽会收到 0 到 1 之间的播放进度。',
      'Play one orbit or scrub to any point. The default slot receives the playback progress from 0 to 1.'
    ) }}</p>
    <FluentControlExample id="FluentAnimatedVisualPlayer" :header-text="text('行星轨道', 'Planetary orbit')" :source-code="source">
      <template #example>
        <div class="preview">
          <FluentAnimatedVisualPlayer ref="player" v-slot="{ progress: position }" class="sky"
            :duration="5000" :loop="loop" @progress="progress = $event" @playing-change="playing = $event">
            <svg viewBox="0 0 360 200" role="img" :aria-label="text('绕太阳旋转的行星', 'A planet orbiting the sun')">
              <g fill="#dbeafe">
                <circle v-for="([x, y, r], i) in stars" :key="i" :cx="x" :cy="y" :r="r" />
              </g>
              <g transform="translate(180 100) rotate(-14)">
                <ellipse rx="132" ry="54" fill="none" stroke="#a4bef5" stroke-dasharray="3 5" />
                <circle r="36" fill="#ffab47" opacity=".15" />
                <circle r="29" fill="#ffb04d" />
                <circle cx="-4" cy="-4" r="24" fill="#ffda82" />
                <g :transform="`translate(${132 * Math.cos(position * 2 * Math.PI)} ${54 * Math.sin(position * 2 * Math.PI)})`">
                  <circle r="14" fill="#50b6de" />
                  <path d="M-12 -7 Q1 -3 12 -7 M-12 7 Q0 10 12 5" fill="none" stroke="#a9eaf6" stroke-width="3" />
                  <circle cx="17" cy="-14" r="4" fill="#e2e8f0" />
                </g>
              </g>
            </svg>
          </FluentAnimatedVisualPlayer>
          <label class="timeline">
            {{ text('进度', 'Progress') }}
            <input type="range" min="0" max="1" step="0.001" :value="progress"
              @input="player.setProgress($event.target.valueAsNumber)" />
            <span>{{ Math.round(progress * 100) }}%</span>
          </label>
          <div class="controls">
            <FluentButton @click="togglePlayback">
              {{ playing ? text('暂停', 'Pause') : progress > 0 && progress < 1 ? text('继续', 'Resume') : text('播放', 'Play') }}
            </FluentButton>
            <FluentButton variant="secondary" @click="player.stop()">{{ text('重置', 'Reset') }}</FluentButton>
            <FluentToggleSwitch v-model="loop" :label="text('循环播放', 'Loop')" />
          </div>
        </div>
      </template>
    </FluentControlExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FluentAnimatedVisualPlayer, FluentButton, FluentControlExample, FluentToggleSwitch } from 'vue-fluent-widgets'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const { text } = useDemoLocale()
const player = ref(null)
const playing = ref(false)
const progress = ref(0)
const loop = ref(false)
const stars = [
  [26, 36, 1], [93, 23, 2], [54, 75, 1.5], [149, 42, 1], [215, 18, 1.5], [320, 35, 1],
  [25, 159, 2], [105, 180, 1], [201, 168, 1.5], [260, 140, 1], [320, 163, 2], [340, 112, 1]
]

function togglePlayback() {
  if (playing.value) player.value.pause()
  else if (progress.value >= 1) player.value.play()
  else player.value.resume()
}

const source = `<FluentAnimatedVisualPlayer v-slot="{ progress }" :duration="5000" auto-play loop>
  <svg width="240" viewBox="0 0 240 140">
    <circle cx="120" cy="70" r="24" fill="#ffb04d" />
    <circle :cx="120 + 100 * Math.cos(progress * 2 * Math.PI)"
      :cy="70 + 46 * Math.sin(progress * 2 * Math.PI)" r="12" fill="#50b6de" />
  </svg>
</FluentAnimatedVisualPlayer>`
</script>

<style scoped>
.player-demo { max-width: 900px; }
h1 { font-size: 28px; font-weight: 600; overflow-wrap: anywhere; }
p { font-size: 14px; color: var(--text-secondary); margin: 8px 0; }
.preview { display: grid; gap: 14px; width: 100%; min-width: 0; }
.sky { border-radius: var(--radius-md); background: radial-gradient(ellipse at 45% 60%, #304277, #101936); }
svg { width: 100%; max-width: 480px; display: block; }
.timeline, .controls { display: flex; align-items: center; gap: 12px; }
.timeline { font-size: 13px; color: var(--text-secondary); }
.timeline input { flex: 1; min-width: 0; accent-color: var(--accent); cursor: pointer; }
.timeline span { width: 4ch; text-align: right; font-variant-numeric: tabular-nums; }
.controls { flex-wrap: wrap; }
</style>
