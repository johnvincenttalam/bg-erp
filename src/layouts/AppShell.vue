<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed, watch, onBeforeUnmount, onMounted } from 'vue'
import Sidebar from './Sidebar.vue'
import Topbar from './Topbar.vue'
import CommandPalette from '@/components/CommandPalette.vue'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
const route = useRoute()

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  const crumbs = []
  let acc = ''
  for (const p of parts) {
    acc += '/' + p
    crumbs.push({ label: p.charAt(0).toUpperCase() + p.slice(1), to: acc })
  }
  return crumbs
})

// Lock body scroll when mobile drawer is open
watch(() => ui.mobileSidebarOpen, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
})

// Close drawer if window resized to desktop
function onResize() {
  if (window.innerWidth >= 768 && ui.mobileSidebarOpen) ui.closeMobileSidebar()
}
onMounted(() => window.addEventListener('resize', onResize))
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
</script>

<template>
  <div class="min-h-screen flex bg-ink-50">
    <Sidebar />
    <div
      class="flex-1 flex flex-col min-w-0 transition-[padding] duration-200"
      :class="ui.sidebarCollapsed ? 'md:pl-[76px]' : 'md:pl-[260px]'"
    >
      <Topbar :breadcrumbs="breadcrumbs" />
      <main class="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8 w-full">
        <RouterView v-slot="{ Component, route: r }">
          <transition name="fade" mode="out-in">
            <div :key="r.fullPath" class="contents-wrapper">
              <component :is="Component" />
            </div>
          </transition>
        </RouterView>
      </main>
      <footer class="px-4 sm:px-6 lg:px-8 py-4 border-t border-ink-100 bg-white text-xs text-ink-500 flex flex-wrap items-center justify-between gap-2">
        <p>&copy; {{ new Date().getFullYear() }} Bangsamoro Government Enterprise Resource Planning · Bangsamoro Autonomous Region in Muslim Mindanao</p>
        <p class="font-mono">v0.1.0 — prototype build</p>
      </footer>
    </div>
    <CommandPalette />
  </div>
</template>
