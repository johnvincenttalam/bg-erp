<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  open: Boolean,
  title: String,
  description: String,
  size: { type: String, default: 'md' } // sm | md | lg
})
const emit = defineEmits(['close'])

function onKey(e) { if (e.key === 'Escape' && props.open) emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(() => props.open, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
})

const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }
</script>

<template>
  <transition name="fade">
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
      <div class="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" @click="emit('close')" />
      <div :class="['relative w-full bg-white rounded-xl2 shadow-pop border border-ink-100', sizes[size]]">
        <div class="flex items-start justify-between gap-4 p-5 border-b border-ink-100">
          <div>
            <h3 class="font-serif text-lg font-semibold text-ink-900">{{ title }}</h3>
            <p v-if="description" class="text-sm text-ink-500 mt-0.5">{{ description }}</p>
          </div>
          <button class="btn-ghost p-1.5" @click="emit('close')" aria-label="Close">
            <Icon name="x" :size="18" />
          </button>
        </div>
        <div class="p-5">
          <slot />
        </div>
        <div v-if="$slots.footer" class="px-5 py-4 bg-ink-50/60 border-t border-ink-100 rounded-b-xl2 flex justify-end gap-2">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </transition>
</template>
