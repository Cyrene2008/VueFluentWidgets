<template>
  <div class="fluent-border" :style="{
    background,
    borderColor: borderBrush,
    borderWidth: length(borderThickness),
    borderRadius: length(cornerRadius),
    padding: length(padding)
  }">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  background: { type: String, default: 'transparent' },
  borderBrush: { type: String, default: 'var(--border-strong)' },
  borderThickness: { type: [Number, String], default: 1 },
  cornerRadius: { type: [Number, String], default: 0 },
  padding: { type: [Number, String], default: 0 }
})

const length = value => typeof value === 'number' ? Math.max(0, value) + 'px' : value
</script>

<style scoped>
.fluent-border {
  box-sizing: border-box;
  border-style: solid;
  min-width: 0;
  overflow: clip;
}
</style>
