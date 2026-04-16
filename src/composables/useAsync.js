import { ref } from 'vue'

/**
 * Wraps an async operation in reactive loading/error state.
 * Use in views to drive skeletons, disabled buttons, and toast errors.
 */
export function useAsync() {
  const loading = ref(false)
  const error = ref(null)

  async function run(promiseOrFn) {
    loading.value = true
    error.value = null
    try {
      const value = await (typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn)
      return value
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return { loading, error, run }
}
