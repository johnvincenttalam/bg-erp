<script setup>
import { useUiStore } from '@/stores/ui'
import Icon from './Icon.vue'

const ui = useUiStore()

const toneMap = {
  success: { bg: 'bg-emerald-50', text: 'text-emerald-800', ring: 'ring-emerald-200', icon: 'check' },
  error: { bg: 'bg-red-50', text: 'text-red-800', ring: 'ring-red-200', icon: 'alert' },
  info: { bg: 'bg-brand-50', text: 'text-brand-800', ring: 'ring-brand-200', icon: 'info' }
}
</script>

<template>
  <div class="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[340px] max-w-[calc(100vw-2rem)]">
    <transition-group name="fade">
      <div
        v-for="t in ui.toasts" :key="t.id"
        :class="['flex items-start gap-3 p-3.5 rounded-xl2 shadow-pop ring-1', toneMap[t.type]?.bg, toneMap[t.type]?.text, toneMap[t.type]?.ring]"
        role="status"
      >
        <div class="shrink-0 mt-0.5">
          <Icon :name="toneMap[t.type]?.icon || 'info'" :size="18" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold leading-tight">{{ t.title }}</p>
          <p v-if="t.message" class="text-xs mt-1 opacity-90">{{ t.message }}</p>
        </div>
        <button class="opacity-60 hover:opacity-100" @click="ui.dismiss(t.id)" aria-label="Dismiss">
          <Icon name="x" :size="14" />
        </button>
      </div>
    </transition-group>
  </div>
</template>
