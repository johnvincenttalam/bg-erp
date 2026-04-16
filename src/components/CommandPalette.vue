<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useUiStore } from '@/stores/ui'
import Icon from './Icon.vue'

const ui = useUiStore()
const router = useRouter()
const query = ref('')
const inputRef = ref(null)
const activeIdx = ref(0)

const COMMANDS = [
  { label: 'Go to Dashboard', to: '/dashboard', kw: 'home overview', icon: 'grid' },
  { label: 'Finance · Budget Allocation', to: '/finance/budget', kw: 'budget allocation', icon: 'wallet' },
  { label: 'Finance · Expenditures', to: '/finance/expenditures', kw: 'expense expenditure', icon: 'wallet' },
  { label: 'Finance · Reports', to: '/finance/reports', kw: 'report financial', icon: 'document' },
  { label: 'HRIS · Employees', to: '/hris/employees', kw: 'employee staff', icon: 'users' },
  { label: 'HRIS · Attendance & Leave', to: '/hris/attendance', kw: 'leave attendance', icon: 'calendar' },
  { label: 'HRIS · Payroll', to: '/hris/payroll', kw: 'payroll salary', icon: 'briefcase' },
  { label: 'DTS · Document Inbox', to: '/dts/inbox', kw: 'document inbox', icon: 'files' },
  { label: 'DTS · Routing Logs', to: '/dts/route', kw: 'routing logs', icon: 'send' },
  { label: 'Planning · Projects', to: '/planning/projects', kw: 'project monitoring', icon: 'target' },
  { label: 'Planning · KPIs', to: '/planning/kpis', kw: 'kpi indicators', icon: 'trend' },
  { label: 'Admin · Users', to: '/admin/users', kw: 'user accounts roles', icon: 'shield' },
  { label: 'Admin · Audit Log', to: '/admin/audit', kw: 'audit logs', icon: 'shield' },
  { label: 'Settings', to: '/settings', kw: 'settings preferences', icon: 'settings' },
  { label: 'My Profile', to: '/profile', kw: 'profile account', icon: 'user' }
]

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return COMMANDS.slice(0, 8)
  return COMMANDS.filter(c =>
    c.label.toLowerCase().includes(q) || c.kw.includes(q)
  ).slice(0, 8)
})

watch(() => ui.commandOpen, async (v) => {
  if (v) {
    query.value = ''
    activeIdx.value = 0
    await nextTick()
    inputRef.value?.focus()
  }
})

watch(query, () => { activeIdx.value = 0 })

function onKeydown(e) {
  if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    ui.commandOpen ? ui.closeCommand() : ui.openCommand()
    return
  }
  if (!ui.commandOpen) return
  if (e.key === 'Escape') ui.closeCommand()
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx.value = Math.min(results.value.length - 1, activeIdx.value + 1) }
  if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx.value = Math.max(0, activeIdx.value - 1) }
  if (e.key === 'Enter') {
    const r = results.value[activeIdx.value]
    if (r) { router.push(r.to); ui.closeCommand() }
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

function go(item) { router.push(item.to); ui.closeCommand() }
</script>

<template>
  <transition name="fade">
    <div v-if="ui.commandOpen" class="fixed inset-0 z-[80] p-4 grid place-items-start pt-[12vh]" role="dialog" aria-modal="true">
      <div class="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" @click="ui.closeCommand()" />
      <div class="relative w-full max-w-xl bg-white rounded-xl2 border border-ink-100 shadow-pop overflow-hidden">
        <div class="flex items-center gap-3 px-4 py-3 border-b border-ink-100">
          <Icon name="search" :size="18" class="text-ink-400" />
          <input
            ref="inputRef" v-model="query" type="text"
            placeholder="Jump to a page or action…"
            class="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
            aria-label="Search commands"
          />
          <span class="kbd">esc</span>
        </div>
        <ul class="max-h-80 overflow-y-auto p-1.5">
          <li v-if="!results.length" class="px-4 py-6 text-center text-ink-500 text-sm">
            No matches for "{{ query }}".
          </li>
          <li v-for="(r, i) in results" :key="r.to">
            <button
              @click="go(r)"
              @mouseenter="activeIdx = i"
              :class="['w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm',
                       activeIdx === i ? 'bg-brand-50 text-brand-900' : 'text-ink-700 hover:bg-ink-50']"
            >
              <Icon :name="r.icon" :size="16" :class="activeIdx === i ? 'text-brand-700' : 'text-ink-400'" />
              <span class="flex-1">{{ r.label }}</span>
              <Icon name="arrowRight" :size="14" class="text-ink-300" />
            </button>
          </li>
        </ul>
        <div class="flex items-center justify-between px-4 py-2 border-t border-ink-100 text-[11px] text-ink-500">
          <span class="flex items-center gap-2">
            <span class="kbd">↑↓</span> navigate
            <span class="kbd ml-2">↵</span> open
          </span>
          <span class="flex items-center gap-1">
            <span class="kbd">⌘</span><span class="kbd">K</span> toggle
          </span>
        </div>
      </div>
    </div>
  </transition>
</template>
