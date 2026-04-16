<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
  dot: { type: Boolean, default: true }
})

const STYLES = {
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Present: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'On Track': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Released: 'bg-emerald-50 text-emerald-700 ring-emerald-200',

  Pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  'For Review': 'bg-amber-50 text-amber-800 ring-amber-200',
  'For Payment': 'bg-amber-50 text-amber-800 ring-amber-200',
  Routed: 'bg-blue-50 text-blue-700 ring-blue-200',
  'On Leave': 'bg-blue-50 text-blue-700 ring-blue-200',
  Leave: 'bg-blue-50 text-blue-700 ring-blue-200',
  Acknowledged: 'bg-blue-50 text-blue-700 ring-blue-200',

  Late: 'bg-orange-50 text-orange-700 ring-orange-200',
  'At Risk': 'bg-orange-50 text-orange-700 ring-orange-200',

  Rejected: 'bg-red-50 text-red-700 ring-red-200',
  Delayed: 'bg-red-50 text-red-700 ring-red-200',
  High: 'bg-red-50 text-red-700 ring-red-200',

  Normal: 'bg-ink-100 text-ink-700 ring-ink-200',
  Filed: 'bg-ink-100 text-ink-700 ring-ink-200',
  Low: 'bg-ink-100 text-ink-700 ring-ink-200'
}

const DOTS = {
  emerald: 'bg-emerald-500', amber: 'bg-amber-500', blue: 'bg-blue-500',
  orange: 'bg-orange-500', red: 'bg-red-500', ink: 'bg-ink-400'
}

const cls = computed(() => STYLES[props.status] || 'bg-ink-100 text-ink-700 ring-ink-200')
const dotCls = computed(() => {
  const c = cls.value
  if (c.includes('emerald')) return DOTS.emerald
  if (c.includes('amber')) return DOTS.amber
  if (c.includes('blue')) return DOTS.blue
  if (c.includes('orange')) return DOTS.orange
  if (c.includes('red')) return DOTS.red
  return DOTS.ink
})
</script>

<template>
  <span :class="['badge ring-1', cls]">
    <span v-if="dot" :class="['h-1.5 w-1.5 rounded-full', dotCls]" aria-hidden="true" />
    {{ status }}
  </span>
</template>
