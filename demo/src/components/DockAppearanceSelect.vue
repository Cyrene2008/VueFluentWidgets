<template>
  <div ref="host" class="dock-appearance" :class="{ compact }">
    <FluentButton
      type="button" variant="secondary" class="personalize-trigger"
      aria-haspopup="dialog" :aria-controls="open ? 'demo-personalization' : undefined"
      :aria-expanded="open" :title="title" :aria-label="title + ': ' + text(...materials[material])"
      @click="open = !open"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
      <template v-if="!compact">
        {{ title }}
        <span class="current-material">{{ text(...materials[material]) }}</span>
        <FluentIcon icon="chevron-down" :width="14" />
      </template>
    </FluentButton>
  </div>
  <FluentPopup v-model="open" :target="host" :placement="mobile ? 'bottom-end' : 'right'">
    <section id="demo-personalization" ref="panel" class="personalize-panel" role="dialog"
      aria-modal="true" aria-labelledby="personalize-title" @keydown.tab="cycleFocus">
      <header>
        <h2 id="personalize-title">{{ title }}</h2>
        <FluentButton type="button" variant="subtle" icon-only :aria-label="text('关闭', 'Close')" @click="open = false">
          <FluentIcon icon="dismiss-20-regular" :width="16" />
        </FluentButton>
      </header>
      <fieldset>
        <legend>{{ text('颜色模式', 'Color mode') }}</legend>
        <FluentRadioButtons v-model="themeMode" :items="colorModes" :aria-label="text('颜色模式', 'Color mode')" />
      </fieldset>
      <fieldset>
        <legend>{{ text('页面材质', 'Page material') }}</legend>
        <div class="material-options">
          <label v-for="(label, value) in materials" :key="value" class="material-option">
            <input v-model="material" type="radio" name="demo-material" :value="value" />
            <span class="swatch" :class="value" aria-hidden="true">
              <FluentIcon v-if="value === material" icon="check" :width="16" />
            </span>
            {{ text(...label) }}
          </label>
        </div>
      </fieldset>
      <fieldset :disabled="!usesWallpaper">
        <legend>{{ text('背景壁纸', 'Wallpaper') }}</legend>
        <div class="wallpaper-options">
          <label v-for="(image, index) in wallpapers" :key="image">
            <input v-model="wallpaper" type="radio" name="demo-wallpaper" :value="image"
              :aria-label="text('壁纸 ', 'Wallpaper ') + (index + 1)" />
            <img :src="image" alt="" loading="lazy" />
          </label>
        </div>
      </fieldset>
    </section>
  </FluentPopup>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { FluentButton, FluentIcon, FluentPopup, FluentRadioButtons } from 'vue-fluent-widgets'
import { materials, modes, useDemoAppearance, wallpapers } from '../composables/useDemoAppearance.js'
import { useDemoLocale } from '../composables/useDemoLocale.js'

const props = defineProps({ compact: Boolean, mobile: Boolean })
const { text } = useDemoLocale()
const { themeMode, material, wallpaper } = useDemoAppearance()
const title = computed(() => text('个性化', 'Personalize'))
const colorModes = computed(() => Object.entries(modes).map(([value, label]) => ({ value, label: text(...label) })))
const usesWallpaper = computed(() => !['solid', 'none'].includes(material.value))
const host = ref(null)
const panel = ref(null)
const open = ref(false)

// A radio group contributes one tab stop, even when its selection changes.
function cycleFocus(event) {
  const stops = panel.value.querySelectorAll('button, input:checked:enabled')
  const last = stops[stops.length - 1]
  if (event.target !== (event.shiftKey ? stops[0] : last)) return
  event.preventDefault()
  const next = event.shiftKey ? last : stops[0]
  next.focus()
}

watch(() => props.compact, () => { open.value = false })
watch(open, visible => {
  const target = visible ? panel.value?.querySelector('input:checked') : host.value?.querySelector('button')
  target?.focus({ preventScroll: true })
}, { flush: 'post' })
</script>

<style scoped>
.dock-appearance { min-width: 0; }
.personalize-trigger.fluent-btn {
  width: 100%;
  height: 38px;
  padding: 0 9px;
  justify-content: flex-start;
  font-size: 13px;
  background: var(--bg-card);
}
.personalize-trigger svg { flex: none; }
.personalize-trigger.fluent-btn:is(:hover, [aria-expanded=true]) { background: var(--bg-hover); }
.current-material {
  margin-left: auto;
  color: var(--text-secondary);
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.compact .personalize-trigger { width: 40px; justify-content: center; padding: 0; }

.personalize-panel {
  --selection: color-mix(in srgb, var(--accent) 14%, transparent);
  width: min(22rem, calc(90vw - 2px));
  max-height: calc(90vh - 2px);
  max-height: calc(90dvh - 2px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 16px;
  color: var(--text-primary);
}
header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
h2 { font-size: 18px; font-weight: 650; }
fieldset { min-width: 0; border: 0; }
fieldset + fieldset { margin-top: 16px; }
legend { margin-bottom: 7px; font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.material-options, .wallpaper-options, :deep(.radio-buttons-items) {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.material-option, .wallpaper-options label, :deep(.radio-button-item) {
  position: relative;
  display: flex;
  justify-content: center;
  min-height: 38px;
  padding: 4px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
}
:deep(.radio-indicator) { display: none; }
:deep(.radio-label) { font-size: 13px; }
fieldset:enabled :deep(label:hover) { background: var(--bg-hover); }
fieldset:enabled :deep(label:has(:checked)) {
  border-color: var(--accent);
  background: var(--selection);
  font-weight: 600;
}
:deep(label:has(:focus-visible)) { outline: 2px solid var(--text-primary); outline-offset: 1px; }
input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.material-option { flex-direction: column; gap: 5px; padding-bottom: 6px; }
.swatch {
  position: relative;
  height: 42px;
  overflow: hidden;
  border-radius: 5px;
  background:
    radial-gradient(circle at 68% 100%, #ffb4cc 0 35%, transparent 36%),
    linear-gradient(120deg, #75bde7 10%, #9374d8 65%, #ff99c6);
}
.swatch::before {
  content: '';
  position: absolute;
  inset: 8px 16% -6px;
  border-radius: 6px;
  border: 1px solid #ffffffab;
  background: var(--bg-card-solid);
  box-shadow: 0 2px 6px #32185130;
}
.acrylic::before { background: #fff6; backdrop-filter: blur(5px); }
.mica::before { background: linear-gradient(120deg, #d8e2f6, #f9e4f3); }
.mica-alt::before { background: linear-gradient(120deg, #b1c2ec, #e4bada); }
.liquid-glass::before { background: #fff2; box-shadow: inset 0 1px 4px white, 0 1px 5px #291e7240; }
.none::before { content: none; }
.swatch .fluent-icon {
  position: absolute;
  top: 4px;
  right: 4px;
  border-radius: 50%;
  background: var(--text-primary);
  color: var(--bg-card-solid);
}
.wallpaper-options { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.wallpaper-options img { width: 100%; height: 44px; object-fit: cover; border-radius: 5px; }
fieldset:disabled { opacity: .55; }
fieldset:disabled label { cursor: default; }
</style>
