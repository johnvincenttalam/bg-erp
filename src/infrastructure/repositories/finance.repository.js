import { budgetSeed, expenditureSeed } from '../seed/finance.seed.js'
import { simulateLatency } from '../http/latency.js'

// Mutable in-memory copies — repositories own write access.
const budgets = budgetSeed.map(b => ({ ...b }))
const expenditures = expenditureSeed.map(e => ({ ...e }))

export const financeRepository = {
  async listBudgets() {
    await simulateLatency()
    return budgets.map(b => ({ ...b }))
  },

  async listExpenditures() {
    await simulateLatency()
    return expenditures.map(e => ({ ...e }))
  },

  async findExpenditure(id) {
    await simulateLatency(40, 100)
    const e = expenditures.find(x => x.id === id)
    return e ? { ...e } : null
  },

  async updateExpenditureStatus(id, status) {
    await simulateLatency(120, 280)
    const idx = expenditures.findIndex(x => x.id === id)
    if (idx === -1) throw new Error(`Expenditure ${id} not found`)
    expenditures[idx] = { ...expenditures[idx], status }
    return { ...expenditures[idx] }
  }
}
