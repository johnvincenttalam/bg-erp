<script setup>
import { computed } from 'vue'

const props = defineProps({
  values: { type: Array, required: true },
  width: { type: Number, default: 160 },
  height: { type: Number, default: 44 },
  color: { type: String, default: '#1f4bd6' },
  fill: { type: String, default: 'rgba(31,75,214,0.10)' }
})

const path = computed(() => {
  const w = props.width, h = props.height
  const max = Math.max(...props.values)
  const min = Math.min(...props.values)
  const range = max - min || 1
  const step = w / (props.values.length - 1 || 1)
  return props.values
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${(h - ((v - min) / range) * (h - 6) - 3).toFixed(1)}`)
    .join(' ')
})

const areaPath = computed(() => `${path.value} L${props.width},${props.height} L0,${props.height} Z`)
</script>

<template>
  <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" preserveAspectRatio="none">
    <path :d="areaPath" :fill="fill" />
    <path :d="path" :stroke="color" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
