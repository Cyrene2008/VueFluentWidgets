<template>
  <div class="fluent-split-view" :class="{ 'is-pane-open': isPaneOpen, 'pane-right': panePlacement === 'right' }">
    <div class="split-view-pane" :style="{ '--pane-width': cssLength(paneWidth) }" :inert="!isPaneOpen">
      <slot name="pane"></slot>
    </div>
    <div class="split-view-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  paneWidth: { type: [Number, String], default: 250 },
  isPaneOpen: { type: Boolean, default: true },
  panePlacement: { type: String, default: 'left' } // left, right
})

const cssLength = (value) => {
  if (typeof value === 'number') return `${value}px`
  return value
}

</script>

<style scoped>
.fluent-split-view {
  display: flex;
  position: relative;
  overflow: hidden;
}

.split-view-pane {
  box-sizing: border-box;
  flex-shrink: 0;
  width: var(--pane-width);
  background: var(--bg-card);
  border-right: 1px solid var(--border-strong);
  overflow-y: auto;
}

.pane-right > .split-view-pane {
  order: 1;
  border-right: none;
  border-left: 1px solid var(--border-strong);
}

/* Slide the pane out at its full width so its contents don't reflow. */
.fluent-split-view:not(.is-pane-open) > .split-view-pane {
  visibility: hidden;
  margin-left: calc(-1 * var(--pane-width));
}

.fluent-split-view.pane-right:not(.is-pane-open) > .split-view-pane {
  margin-left: 0;
  margin-right: calc(-1 * var(--pane-width));
}

@media (prefers-reduced-motion: no-preference) {
  .split-view-pane {
    transition-property: width, margin-left, margin-right, visibility;
    transition-duration: var(--duration-normal);
    transition-timing-function: var(--ease-standard);
  }
}

.split-view-content {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
}
</style>
