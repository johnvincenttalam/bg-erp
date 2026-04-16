import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { planningService } from '@/application/planning/planning.service.js'
import { isAtRisk, isActive, averageProgress } from '@/domain/planning/project.js'

export const usePlanningStore = defineStore('planning', () => {
  const projects = ref([])
  const kpis = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref(null)

  const atRiskCount = computed(() => projects.value.filter(isAtRisk).length)
  const activeProjects = computed(() => projects.value.filter(isActive).length)
  const avgProgress = computed(() => averageProgress(projects.value))

  async function load(force = false) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      const overview = await planningService.getOverview()
      projects.value = overview.projects
      kpis.value = overview.kpis
      loaded.value = true
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    projects, kpis, loading, loaded, error,
    atRiskCount, activeProjects, avgProgress,
    load
  }
})
