<script setup>
defineProps({
  title: String,
  subtitle: String,
  eyebrow: String
})
</script>

<template>
  <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5 sm:mb-6">
    <div class="min-w-0">
      <p v-if="eyebrow" class="text-xs font-semibold text-brand-700 uppercase tracking-wider truncate">{{ eyebrow }}</p>
      <h1 class="font-serif text-xl sm:text-2xl md:text-3xl font-semibold text-ink-900 mt-1 leading-tight">{{ title }}</h1>
      <p v-if="subtitle" class="text-ink-500 mt-1.5 text-sm md:text-base max-w-2xl">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
