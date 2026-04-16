<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useNotify } from '@/composables/useNotify'
import { userInitials } from '@/domain/auth/user'

defineProps({ breadcrumbs: { type: Array, default: () => [] } })

const auth = useAuthStore()
const ui = useUiStore()
const notify = useNotify()
const router = useRouter()

const profileOpen = ref(false)
const notifOpen = ref(false)
const notifications = ref([
  { id: 1, title: 'Budget proposal awaiting your review', time: '5m ago', unread: true, icon: 'wallet', tone: 'amber' },
  { id: 2, title: 'New leave request from G. Tan', time: '32m ago', unread: true, icon: 'calendar', tone: 'blue' },
  { id: 3, title: 'Audit findings acknowledged', time: '2h ago', unread: false, icon: 'shield', tone: 'emerald' }
])

const unreadCount = computed(() => notifications.value.filter(n => n.unread).length)

const initials = computed(() => userInitials(auth.user))

function logout() {
  auth.logout()
  notify.success('Signed out', 'You have been securely logged out.')
  router.push({ name: 'login' })
}

function clickAway(e) {
  if (!e.target.closest('[data-pop="profile"]')) profileOpen.value = false
  if (!e.target.closest('[data-pop="notif"]')) notifOpen.value = false
}

onMounted(() => document.addEventListener('click', clickAway))
onBeforeUnmount(() => document.removeEventListener('click', clickAway))

const toneCls = {
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-blue-50 text-blue-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  red: 'bg-red-50 text-red-700'
}
</script>

<template>
  <header class="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-ink-100">
    <div class="h-16 px-3 sm:px-5 md:px-8 flex items-center gap-2 sm:gap-4">
      <button
        class="md:hidden btn-ghost p-2"
        @click="ui.toggleMobileSidebar()"
        :aria-label="ui.mobileSidebarOpen ? 'Close navigation' : 'Open navigation'"
        :aria-expanded="ui.mobileSidebarOpen"
      >
        <Icon :name="ui.mobileSidebarOpen ? 'x' : 'menu'" :size="20" />
      </button>

      <!-- Mobile brand wordmark (since sidebar is hidden) -->
      <div class="md:hidden flex items-center gap-2 min-w-0">
        <div class="grid place-items-center h-7 w-7 rounded-md bg-ink-950 text-gold-400 font-serif font-bold text-[10px] shrink-0">BG</div>
        <p class="font-serif font-semibold text-ink-900 text-sm truncate">BG-ERP</p>
      </div>

      <!-- Breadcrumbs -->
      <nav aria-label="Breadcrumb" class="hidden md:flex items-center gap-1.5 text-sm text-ink-500 min-w-0 truncate">
        <RouterLink to="/dashboard" class="hover:text-ink-900 transition-colors">BG-ERP</RouterLink>
        <template v-for="(c, i) in breadcrumbs" :key="i">
          <Icon name="chevronRight" :size="12" class="text-ink-300" />
          <RouterLink
            :to="c.to"
            :class="['truncate', i === breadcrumbs.length - 1 ? 'text-ink-900 font-medium' : 'hover:text-ink-900']"
          >
            {{ c.label }}
          </RouterLink>
        </template>
      </nav>

      <!-- Search trigger -->
      <button
        @click="ui.openCommand()"
        class="ml-auto hidden lg:flex items-center gap-3 w-64 xl:w-72 px-3 py-2 rounded-lg border border-ink-200 bg-ink-50 text-sm text-ink-500 hover:bg-white transition"
      >
        <Icon name="search" :size="16" />
        <span class="flex-1 text-left">Search or jump to…</span>
        <span class="kbd">⌘ K</span>
      </button>

      <button @click="ui.openCommand()" class="lg:hidden btn-ghost p-2 ml-auto" aria-label="Search">
        <Icon name="search" :size="18" />
      </button>

      <!-- Notifications -->
      <div class="relative" data-pop="notif">
        <button class="btn-ghost p-2 relative" @click="notifOpen = !notifOpen" aria-label="Notifications">
          <Icon name="bell" :size="18" />
          <span
            v-if="unreadCount"
            class="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-semibold grid place-items-center"
          >{{ unreadCount }}</span>
        </button>
        <transition name="fade">
          <div v-if="notifOpen" class="absolute right-0 mt-2 w-[calc(100vw-1.5rem)] sm:w-80 max-w-sm bg-white border border-ink-100 rounded-xl2 shadow-pop overflow-hidden">
            <div class="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
              <p class="font-semibold text-sm text-ink-900">Notifications</p>
              <button class="text-xs text-brand-700 hover:underline" @click="notifications.forEach(n => n.unread = false)">Mark all read</button>
            </div>
            <ul class="max-h-80 overflow-y-auto">
              <li v-for="n in notifications" :key="n.id" class="px-4 py-3 hover:bg-ink-50 flex gap-3 border-b border-ink-100 last:border-0">
                <div :class="['shrink-0 grid place-items-center h-9 w-9 rounded-lg', toneCls[n.tone] || toneCls.blue]">
                  <Icon :name="n.icon" :size="16" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-ink-900 leading-snug">{{ n.title }}</p>
                  <p class="text-[11px] text-ink-500 mt-0.5">{{ n.time }}</p>
                </div>
                <span v-if="n.unread" class="shrink-0 h-2 w-2 rounded-full bg-brand-600 mt-2" aria-label="Unread" />
              </li>
            </ul>
            <div class="px-4 py-2.5 bg-ink-50/60 border-t border-ink-100 text-center">
              <button class="text-xs text-brand-700 hover:underline">View all activity</button>
            </div>
          </div>
        </transition>
      </div>

      <!-- Profile -->
      <div class="relative" data-pop="profile">
        <button
          class="flex items-center gap-2.5 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-ink-50 transition"
          @click="profileOpen = !profileOpen"
          aria-haspopup="true" :aria-expanded="profileOpen"
        >
          <div class="grid place-items-center h-8 w-8 rounded-lg bg-brand-700 text-white text-xs font-semibold">
            {{ initials }}
          </div>
          <div class="hidden md:block text-left">
            <p class="text-sm font-semibold text-ink-900 leading-none">{{ auth.user?.name }}</p>
            <p class="text-[11px] text-ink-500 mt-1">{{ auth.roleLabel }}</p>
          </div>
          <Icon name="chevronDown" :size="14" class="text-ink-400 hidden md:block" />
        </button>
        <transition name="fade">
          <div v-if="profileOpen" class="absolute right-0 mt-2 w-[calc(100vw-1.5rem)] sm:w-64 max-w-xs bg-white border border-ink-100 rounded-xl2 shadow-pop overflow-hidden">
            <div class="px-4 py-3 border-b border-ink-100">
              <p class="font-semibold text-sm text-ink-900">{{ auth.user?.name }}</p>
              <p class="text-xs text-ink-500 truncate">{{ auth.user?.email }}</p>
              <span :class="['badge ring-1 mt-2', auth.roleBadge]">{{ auth.roleLabel }}</span>
            </div>
            <div class="py-1">
              <RouterLink to="/profile" class="flex items-center gap-2.5 px-4 py-2 text-sm text-ink-700 hover:bg-ink-50">
                <Icon name="user" :size="16" /> Profile
              </RouterLink>
              <RouterLink to="/settings" class="flex items-center gap-2.5 px-4 py-2 text-sm text-ink-700 hover:bg-ink-50">
                <Icon name="settings" :size="16" /> Settings
              </RouterLink>
            </div>
            <div class="border-t border-ink-100 py-1">
              <button class="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-700 hover:bg-red-50" @click="logout">
                <Icon name="logout" :size="16" /> Sign out
              </button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>
