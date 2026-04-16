import { financeRepository } from '@/infrastructure/repositories/finance.repository.js'
import { createBudget, aggregateBudgets } from '@/domain/finance/budget.js'
import {
  createExpenditure,
  canApprove,
  canReject,
  groupByCategory
} from '@/domain/finance/expenditure.js'
import { ExpenditureStatus } from '@/domain/shared/status.js'

export const financeService = {
  async getBudgets() {
    const rows = await financeRepository.listBudgets()
    return rows.map(createBudget)
  },

  async getExpenditures() {
    const rows = await financeRepository.listExpenditures()
    return rows.map(createExpenditure)
  },

  async getOverview() {
    const [budgets, expenditures] = await Promise.all([
      this.getBudgets(),
      this.getExpenditures()
    ])
    return {
      budgets,
      expenditures,
      totals: aggregateBudgets(budgets),
      categoryTotals: groupByCategory(expenditures),
      pendingExpenditures: expenditures.filter(e => e.status === ExpenditureStatus.PENDING)
    }
  },

  async approveExpenditure(id) {
    const current = await financeRepository.findExpenditure(id)
    if (!current) throw new Error(`Expenditure ${id} not found`)
    if (!canApprove(current)) throw new Error(`Expenditure ${id} cannot be approved (status: ${current.status})`)
    return financeRepository.updateExpenditureStatus(id, ExpenditureStatus.APPROVED)
  },

  async rejectExpenditure(id) {
    const current = await financeRepository.findExpenditure(id)
    if (!current) throw new Error(`Expenditure ${id} not found`)
    if (!canReject(current)) throw new Error(`Expenditure ${id} cannot be rejected (status: ${current.status})`)
    return financeRepository.updateExpenditureStatus(id, ExpenditureStatus.REJECTED)
  }
}
