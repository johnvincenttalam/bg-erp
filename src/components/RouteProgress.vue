<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()

// Two-phase visibility: while navigating we show indeterminate motion;
// when navigation ends we briefly drive width to 100% then fade out.
const visible = ref(false)
const completing = ref(false)
let completeTimer = null
let hideTimer = null

function clearTimers() {
  if (completeTimer) { clearTimeout(completeTimer); completeTimer = null }
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
}

watch(() => ui.navigating, (now) => {
  clearTimers()
  if (now) {
    visible.value = true
    completing.value = false
  } else if (visible.value) {
    completing.value = true
    // Let the bar animate to 100%, then fade and unmount.
    completeTimer = setTimeout(() => {
      visible.value = false
      completing.value = false
    }, 320)
  }
})

onBeforeUnmount(clearTimers)
</script>

<template>
  <transition name="rp-fade">
    <div v-if="visible" class="rp-root" role="progressbar" aria-label="Loading page">
      <div class="rp-track">
        <div :class="['rp-bar', completing ? 'rp-complete' : 'rp-loading']" />
        <div v-if="!completing" class="rp-glow" />
      </div>
    </div>
  </transition>
</template>

<style scoped>
.rp-root {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 200;
  pointer-events: none;
}
.rp-track {
  position: relative;
  height: 2.5px;
  width: 100%;
  background: transparent;
  overflow: hidden;
}
.rp-bar {
  position: absolute;
  inset: 0 auto 0 0;
  height: 100%;
  background: linear-gradient(90deg, #1a348c 0%, #1f4bd6 35%, #5a8eff 60%, #e6c671 100%);
  box-shadow: 0 0 8px rgba(31, 75, 214, 0.55), 0 0 2px rgba(230, 198, 113, 0.7);
  border-top-right-radius: 2px;
  border-bottom-right-radius: 2px;
  will-change: transform, width;
}
.rp-loading {
  width: 30%;
  animation: rp-slide 1.2s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;
}
.rp-complete {
  width: 100%;
  transition: width .3s cubic-bezier(0.4, 0.0, 0.2, 1);
}
.rp-glow {
  position: absolute;
  top: 0;
  height: 100%;
  width: 80px;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%);
  filter: blur(4px);
  animation: rp-glow 1.2s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;
}
@keyframes rp-slide {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(380%); }
}
@keyframes rp-glow {
  0%   { transform: translateX(-200%); opacity: 0.4; }
  50%  { opacity: 1; }
  100% { transform: translateX(900%); opacity: 0.4; }
}

.rp-fade-enter-active, .rp-fade-leave-active { transition: opacity .25s ease; }
.rp-fade-enter-from, .rp-fade-leave-to { opacity: 0; }
</style>
