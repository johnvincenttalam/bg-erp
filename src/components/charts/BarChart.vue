<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true }, // [{ label, value, value2? }]
  height: { type: Number, default: 220 },
  primaryColor: { type: String, default: '#1f4bd6' },
  secondaryColor: { type: String, default: '#bdd3ff' },
  formatValue: { type: Function, default: (v) => v.toLocaleString() }
})

const max = computed(() => Math.max(
  ...props.data.flatMap(d => [d.value, d.value2 ?? 0])
) * 1.15)
</script>

<template>
  <div class="w-full">
    <div :style="{ height: height + 'px' }" class="flex items-end gap-3 px-1">
      <div v-for="(d, i) in data" :key="i" class="flex-1 flex flex-col items-center gap-1.5 group">
        <div class="w-full flex items-end gap-1 h-full">
          <div
            class="flex-1 rounded-t-md transition-all duration-500 group-hover:opacity-90"
            :style="{
              height: ((d.value / max) * 100) + '%',
              background: primaryColor,
              minHeight: '2px'
            }"
            :title="`${d.label}: ${formatValue(d.value)}`"
          />
          <div
            v-if="d.value2 != null"
            class="flex-1 rounded-t-md transition-all duration-500"
            :style="{
              height: ((d.value2 / max) * 100) + '%',
              background: secondaryColor,
              minHeight: '2px'
            }"
            :title="`${d.label} (2): ${formatValue(d.value2)}`"
          />
        </div>
        <span class="text-[10px] text-ink-500 truncate max-w-full">{{ d.label }}</span>
      </div>
    </div>
  </div>
</template>
