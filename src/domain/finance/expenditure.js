import { ExpenditureStatus } from '../shared/status.js'

/**
 * @typedef {Object} Expenditure
 * @property {string} id
 * @property {string} date  ISO date
 * @property {string} office
 * @property {string} category
 * @property {string} payee
 * @property {number} amount
 * @property {string} status One of ExpenditureStatus
 */

const VALID = new Set(Object.values(ExpenditureStatus))

export function createExpenditure(data) {
  if (data.amount < 0) throw new Error('Expenditure amount must be non-negative')
  if (!VALID.has(data.status)) throw new Error(`Invalid expenditure status: ${data.status}`)
  return { ...data }
}

export function isPending(exp) { return exp.status === ExpenditureStatus.PENDING }
export function canApprove(exp) { return isPending(exp) }
export function canReject(exp) { return isPending(exp) }

export function transition(exp, nextStatus) {
  if (!VALID.has(nextStatus)) throw new Error(`Invalid status: ${nextStatus}`)
  if (!isPending(exp) && nextStatus !== ExpenditureStatus.PENDING) {
    throw new Error(`Cannot transition from ${exp.status} → ${nextStatus}`)
  }
  return { ...exp, status: nextStatus }
}

export function groupByCategory(items = []) {
  const map = new Map()
  for (const e of items) map.set(e.category, (map.get(e.category) || 0) + e.amount)
  return [...map.entries()].map(([category, total]) => ({ category, total }))
}
