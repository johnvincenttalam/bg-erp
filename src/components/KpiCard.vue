<script setup>
import Icon from './Icon.vue'

defineProps({
  label: String,
  value: [String, Number],
  delta: [String, Number],
  trend: { type: String, default: 'flat' }, // up | down | flat
  hint: String,
  icon: { type: String, default: 'trend' },
  accent: { type: String, default: 'brand' } // brand | emerald | amber | red | ink
})

const accents = {
  brand: 'bg-brand-50 text-brand-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-800',
  red: 'bg-red-50 text-red-700',
  ink: 'bg-ink-100 text-ink-700'
}
</script>

<template>
  <div class="card card-pad">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="text-xs font-medium text-ink-500 uppercase tracking-wider">{{ label }}</p>
        <p class="mt-2 font-serif text-3xl font-semibold text-ink-900 leading-tight">
          {{ value }}
        </p>
        <p v-if="delta || hint" class="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
          <span
            v-if="delta"
            :class="[
              'inline-flex items-center gap-0.5 font-medium',
              trend === 'up' && 'text-emerald-700',
              trend === 'down' && 'text-red-700',
              trend === 'flat' && 'text-ink-600'
            ]"
          >
            <Icon v-if="trend === 'up'" name="arrowUp" :size="12" :stroke="2.2" />
            <Icon v-else-if="trend === 'down'" name="arrowDown" :size="12" :stroke="2.2" />
            {{ delta }}
          </span>
          <span v-if="hint">{{ hint }}</span>
        </p>
      </div>
      <div :class="['shrink-0 grid place-items-center h-10 w-10 rounded-lg', accents[accent] || accents.brand]">
        <Icon :name="icon" :size="18" />
      </div>
    </div>
  </div>
</template>
