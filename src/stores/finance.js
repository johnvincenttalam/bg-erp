import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { financeService } from '@/application/finance/finance.service.js'
import { aggregateBudgets } from '@/domain/finance/budget.js'
import { ExpenditureStatus } from '@/domain/shared/status.js'

export const useFinanceStore = defineStore('finance', () => {
  const budgets = ref([])
  const expenditures = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref(null)

  const totals = computed(() => aggregateBudgets(budgets.value))
  const totalAllocated = computed(() => totals.value.allocated)
  const totalUtilized = computed(() => totals.value.utilized)
  const utilizationPct = computed(() => totals.value.utilizationPct)
  const pendingExpenditures = computed(() =>
    expenditures.value.filter(e => e.status === ExpenditureStatus.PENDING)
  )

  async function load(force = false) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      const overview = await financeService.getOverview()
      budgets.value = overview.budgets
      expenditures.value = overview.expenditures
      loaded.value = true
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function approveExpenditure(id) {
    const updated = await financeService.approveExpenditure(id)
    replaceExpenditure(updated)
    return updated
  }

  async function rejectExpenditure(id) {
    const updated = await financeService.rejectExpenditure(id)
    replaceExpenditure(updated)
    return updated
  }

  function replaceExpenditure(updated) {
    const idx = expenditures.value.findIndex(e => e.id === updated.id)
    if (idx !== -1) expenditures.value.splice(idx, 1, updated)
  }

  return {
    budgets, expenditures, loading, loaded, error,
    totals, totalAllocated, totalUtilized, utilizationPct, pendingExpenditures,
    load, approveExpenditure, rejectExpenditure
  }
})
