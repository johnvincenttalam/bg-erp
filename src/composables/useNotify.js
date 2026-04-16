import { useUiStore } from '@/stores/ui'

/**
 * Façade so views never import the UI store directly for toasts.
 * If the notification mechanism changes (e.g. moves to a portal),
 * only this composable needs to update.
 */
export function useNotify() {
  const ui = useUiStore()
  return {
    success: (title, message) => ui.success(title, message),
    error: (title, message) => ui.error(title, message),
    info: (title, message) => ui.info(title, message)
  }
}
