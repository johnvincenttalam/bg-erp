<script setup>
import { computed } from 'vue'
const props = defineProps({
  value: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  size: { type: String, default: 'md' }, // sm | md
  tone: { type: String, default: 'auto' } // auto | brand | emerald | amber | red
})

const pct = computed(() => Math.max(0, Math.min(100, Math.round((props.value / props.max) * 100))))
const colorCls = computed(() => {
  if (props.tone !== 'auto') {
    return ({
      brand: 'bg-brand-600',
      emerald: 'bg-emerald-500',
      amber: 'bg-amber-500',
      red: 'bg-red-500'
    })[props.tone] || 'bg-brand-600'
  }
  if (pct.value >= 85) return 'bg-red-500'
  if (pct.value >= 65) return 'bg-amber-500'
  return 'bg-emerald-500'
})
const heightCls = computed(() => props.size === 'sm' ? 'h-1.5' : 'h-2')
</script>

<template>
  <div class="w-full">
    <div :class="['w-full bg-ink-100 rounded-full overflow-hidden', heightCls]" role="progressbar"
         :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
      <div :class="['h-full rounded-full transition-all duration-500', colorCls]" :style="{ width: pct + '%' }" />
    </div>
  </div>
</template>
