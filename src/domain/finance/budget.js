/**
 * @typedef {Object} Budget
 * @property {string} id
 * @property {string} office
 * @property {number} fy
 * @property {number} allocated
 * @property {number} utilized
 * @property {'Active'|'Pending'|'Closed'} status
 */

export function createBudget(data) {
  if (data.allocated < 0 || data.utilized < 0) {
    throw new Error('Budget amounts cannot be negative')
  }
  return { ...data }
}

export function utilizationPct(budget) {
  if (!budget?.allocated) return 0
  return Math.round((budget.utilized / budget.allocated) * 100)
}

export function remainingBalance(budget) {
  return Math.max(0, (budget?.allocated ?? 0) - (budget?.utilized ?? 0))
}

export function utilizationTone(budget) {
  const p = utilizationPct(budget)
  if (p >= 85) return 'red'
  if (p >= 65) return 'amber'
  return 'emerald'
}

export function aggregateBudgets(budgets = []) {
  const allocated = budgets.reduce((s, b) => s + b.allocated, 0)
  const utilized = budgets.reduce((s, b) => s + b.utilized, 0)
  return {
    allocated,
    utilized,
    remaining: Math.max(0, allocated - utilized),
    utilizationPct: allocated ? Math.round((utilized / allocated) * 100) : 0
  }
}
