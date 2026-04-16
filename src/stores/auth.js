import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/application/auth/auth.service.js'
import { describeRole } from '@/domain/auth/roles.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const hydrated = ref(false)

  const isAuthenticated = computed(() => !!user.value)
  const roleLabel = computed(() => describeRole(user.value?.role).label)
  const roleTone = computed(() => describeRole(user.value?.role).tone)
  const roleBadge = computed(() => {
    const tone = roleTone.value
    const map = {
      red: 'bg-red-50 text-red-700 ring-red-100',
      emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
      amber: 'bg-amber-50 text-amber-800 ring-amber-100',
      ink: 'bg-ink-100 text-ink-700 ring-ink-200'
    }
    return map[tone] || map.ink
  })

  const demoAccounts = computed(() => authService.listDemoAccounts())

  function hydrate() {
    if (hydrated.value) return
    user.value = authService.restoreSession()
    hydrated.value = true
  }

  async function login(credentials) {
    user.value = await authService.login(credentials)
    return user.value
  }

  function logout() {
    authService.logout()
    user.value = null
  }

  function hasRole(...roles) {
    if (!roles.length) return true
    return roles.includes(user.value?.role)
  }

  return {
    user, isAuthenticated, roleLabel, roleTone, roleBadge, demoAccounts,
    hydrate, login, logout, hasRole
  }
})
