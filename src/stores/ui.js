import { defineStore } from 'pinia'
import { ref } from 'vue'

let idCounter = 0

export const useUiStore = defineStore('ui', () => {
  // Desktop: collapse to icon rail. Mobile: slide-in drawer.
  const sidebarCollapsed = ref(false)
  const mobileSidebarOpen = ref(false)
  const commandOpen = ref(false)
  const toasts = ref([])
  const navigating = ref(false)

  function toggleSidebar() { sidebarCollapsed.value = !sidebarCollapsed.value }
  function openMobileSidebar() { mobileSidebarOpen.value = true }
  function closeMobileSidebar() { mobileSidebarOpen.value = false }
  function toggleMobileSidebar() { mobileSidebarOpen.value = !mobileSidebarOpen.value }

  function openCommand() { commandOpen.value = true }
  function closeCommand() { commandOpen.value = false }

  function notify({ title, message = '', type = 'info', timeout = 4500 }) {
    const id = ++idCounter
    toasts.value.push({ id, title, message, type })
    if (timeout > 0) setTimeout(() => dismiss(id), timeout)
    return id
  }
  function success(title, message) { return notify({ title, message, type: 'success' }) }
  function error(title, message) { return notify({ title, message, type: 'error' }) }
  function info(title, message) { return notify({ title, message, type: 'info' }) }
  function dismiss(id) { toasts.value = toasts.value.filter(t => t.id !== id) }

  function startNavigation() { navigating.value = true }
  function endNavigation() { navigating.value = false }

  return {
    sidebarCollapsed, mobileSidebarOpen, commandOpen, toasts, navigating,
    toggleSidebar, openMobileSidebar, closeMobileSidebar, toggleMobileSidebar,
    openCommand, closeCommand,
    startNavigation, endNavigation,
    notify, success, error, info, dismiss
  }
})
