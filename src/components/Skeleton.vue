<script setup>
defineProps({
  rows: { type: Number, default: 3 },
  height: { type: String, default: 'h-4' }
})
</script>

<template>
  <div class="space-y-2.5">
    <div v-for="i in rows" :key="i" :class="['skeleton', height]" :style="{ width: (60 + Math.random()*40) + '%' }" />
  </div>
</template>
