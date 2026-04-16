<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'

const ui = useUiStore()
const auth = useAuthStore()
const route = useRoute()

// On mobile, the sidebar is full-width drawer; collapsed only applies on desktop.
const desktopCollapsed = computed(() => ui.sidebarCollapsed)

const sections = computed(() => [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: 'grid' }
    ]
  },
  {
    label: 'Modules',
    items: [
      { to: '/finance', label: 'Finance', icon: 'wallet', match: '/finance' },
      { to: '/hris', label: 'HRIS', icon: 'users', match: '/hris' },
      { to: '/dts', label: 'Documents', icon: 'files', match: '/dts' },
      { to: '/planning', label: 'Planning', icon: 'target', match: '/planning' }
    ]
  },
  ...(auth.hasRole('admin') ? [{
    label: 'Administration',
    items: [
      { to: '/admin/users', label: 'User Management', icon: 'shield' },
      { to: '/admin/audit', label: 'Audit Log', icon: 'document' }
    ]
  }] : []),
  {
    label: 'Account',
    items: [
      { to: '/settings', label: 'Settings', icon: 'settings' },
      { to: '/profile', label: 'My Profile', icon: 'user' }
    ]
  }
])

function isActive(item) {
  if (item.match) return route.path.startsWith(item.match)
  return route.path === item.to
}

// Auto-close mobile drawer when navigating
watch(() => route.fullPath, () => {
  if (ui.mobileSidebarOpen) ui.closeMobileSidebar()
})
</script>

<template>
  <!-- Mobile backdrop -->
  <transition name="fade">
    <div
      v-if="ui.mobileSidebarOpen"
      class="fixed inset-0 z-40 bg-ink-950/60 backdrop-blur-sm md:hidden"
      @click="ui.closeMobileSidebar()"
      aria-hidden="true"
    />
  </transition>

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 flex flex-col bg-ink-950 text-ink-200 transition-all duration-200 ease-out',
      // Desktop sizing
      'md:translate-x-0',
      desktopCollapsed ? 'md:w-[76px]' : 'md:w-[260px]',
      // Mobile sizing & slide
      'w-[280px] max-w-[85vw]',
      ui.mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
    ]"
    aria-label="Primary navigation"
  >
    <!-- Brand -->
    <div class="flex items-center gap-3 h-16 px-4 border-b border-white/5 shrink-0">
      <div class="grid place-items-center h-9 w-9 rounded-lg bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30 shrink-0">
        <span class="font-serif font-bold text-[11px] tracking-wide">BG</span>
      </div>
      <div v-if="!desktopCollapsed || ui.mobileSidebarOpen" class="min-w-0 flex-1">
        <p class="font-serif font-semibold text-white text-sm leading-none">BG-ERP</p>
        <p class="text-[10px] uppercase tracking-widest text-ink-400 mt-1">Bangsamoro Government</p>
      </div>
      <!-- Mobile close -->
      <button
        class="md:hidden p-1.5 rounded-lg text-ink-300 hover:bg-white/10 hover:text-white"
        @click="ui.closeMobileSidebar()"
        aria-label="Close navigation"
      >
        <Icon name="x" :size="18" />
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto py-4 px-2.5">
      <div v-for="(section, idx) in sections" :key="idx" class="mb-5">
        <p
          v-if="!desktopCollapsed || ui.mobileSidebarOpen"
          class="px-2.5 mb-1.5 text-[10px] uppercase tracking-widest text-ink-500 font-semibold"
        >
          {{ section.label }}
        </p>
        <ul class="space-y-0.5">
          <li v-for="item in section.items" :key="item.to">
            <RouterLink
              :to="item.to"
              :class="[
                'group flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors',
                isActive(item)
                  ? 'bg-white/10 text-white'
                  : 'text-ink-300 hover:bg-white/5 hover:text-white'
              ]"
              :title="desktopCollapsed && !ui.mobileSidebarOpen ? item.label : ''"
            >
              <Icon :name="item.icon" :size="18"
                    :class="isActive(item) ? 'text-gold-400' : 'text-ink-400 group-hover:text-ink-200'" />
              <span v-if="!desktopCollapsed || ui.mobileSidebarOpen" class="truncate">{{ item.label }}</span>
              <span
                v-if="(!desktopCollapsed || ui.mobileSidebarOpen) && isActive(item)"
                class="ml-auto h-1.5 w-1.5 rounded-full bg-gold-400"
              />
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Desktop collapse toggle -->
    <div class="hidden md:block p-3 border-t border-white/5">
      <button
        @click="ui.toggleSidebar()"
        class="w-full flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-xs text-ink-300 hover:bg-white/5 hover:text-white transition-colors"
        :title="desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-label="desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      >
        <Icon :name="desktopCollapsed ? 'chevronRight' : 'chevronLeft'" :size="14" />
        <span v-if="!desktopCollapsed">Collapse</span>
      </button>
    </div>
  </aside>
</template>
