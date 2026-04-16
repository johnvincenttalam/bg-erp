<script setup>
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen grid place-items-center bg-ink-50 p-6">
    <div class="text-center max-w-md">
      <p class="font-mono text-xs text-ink-500 uppercase tracking-widest">404 · Not found</p>
      <h1 class="font-serif text-4xl font-semibold text-ink-900 mt-3">This page could not be located.</h1>
      <p class="text-ink-500 mt-3">
        The link may have been moved, retired, or you may not have permission to access it.
      </p>
      <div class="mt-6 flex items-center justify-center gap-2">
        <button class="btn-secondary" @click="router.back()"><Icon name="chevronLeft" :size="14" /> Go back</button>
        <button class="btn-primary" @click="router.push('/dashboard')"><Icon name="grid" :size="14" /> Open dashboard</button>
      </div>
    </div>
  </div>
</template>
