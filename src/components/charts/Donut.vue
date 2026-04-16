<script setup>
import { computed } from 'vue'

const props = defineProps({
  segments: { type: Array, required: true }, // [{label, value, color}]
  size: { type: Number, default: 180 },
  thickness: { type: Number, default: 22 },
  centerLabel: String,
  centerValue: String
})

const total = computed(() => props.segments.reduce((s, x) => s + x.value, 0) || 1)
const radius = computed(() => (props.size - props.thickness) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)

const strokes = computed(() => {
  let acc = 0
  return props.segments.map(seg => {
    const len = (seg.value / total.value) * circumference.value
    const offset = circumference.value - acc
    acc += len
    return { ...seg, len, offset, gap: circumference.value - len }
  })
})
</script>

<template>
  <div class="flex items-center gap-5">
    <div class="relative" :style="{ width: size + 'px', height: size + 'px' }">
      <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
        <circle :cx="size/2" :cy="size/2" :r="radius" fill="none" stroke="#ebedf2" :stroke-width="thickness" />
        <circle
          v-for="(s, i) in strokes" :key="i"
          :cx="size/2" :cy="size/2" :r="radius"
          fill="none" :stroke="s.color" :stroke-width="thickness"
          :stroke-dasharray="`${s.len} ${s.gap}`"
          :stroke-dashoffset="s.offset"
          :transform="`rotate(-90 ${size/2} ${size/2})`"
          stroke-linecap="butt"
        />
      </svg>
      <div class="absolute inset-0 grid place-items-center text-center">
        <div>
          <p class="font-serif text-2xl font-semibold text-ink-900">{{ centerValue }}</p>
          <p class="text-[10px] uppercase tracking-wider text-ink-500">{{ centerLabel }}</p>
        </div>
      </div>
    </div>
    <ul class="space-y-2 text-sm">
      <li v-for="(s, i) in segments" :key="i" class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-sm" :style="{ background: s.color }" />
        <span class="text-ink-700">{{ s.label }}</span>
        <span class="text-ink-500 ml-auto font-mono text-xs">{{ Math.round((s.value / total) * 100) }}%</span>
      </li>
    </ul>
  </div>
</template>
