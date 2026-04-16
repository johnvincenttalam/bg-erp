import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { dtsService } from '@/application/dts/dts.service.js'
import { isPending, isHighPriority } from '@/domain/dts/document.js'

export const useDtsStore = defineStore('dts', () => {
  const documents = ref([])
  const routing = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref(null)

  const pendingCount = computed(() => documents.value.filter(isPending).length)
  const highPriorityCount = computed(() => documents.value.filter(isHighPriority).length)

  async function load(force = false) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      const overview = await dtsService.getOverview()
      documents.value = overview.documents
      routing.value = overview.routing
      loaded.value = true
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateStatus(id, status) {
    const updated = await dtsService.setDocumentStatus(id, status)
    const idx = documents.value.findIndex(d => d.id === id)
    if (idx !== -1) documents.value.splice(idx, 1, updated)
    return updated
  }

  return {
    documents, routing, loading, loaded, error,
    pendingCount, highPriorityCount,
    load, updateStatus
  }
})
