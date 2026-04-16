import { DocumentStatus, Priority } from '../shared/status.js'

const VALID_STATUS = new Set(Object.values(DocumentStatus))
const VALID_PRIORITY = new Set(Object.values(Priority))

export function createDocument(data) {
  if (!VALID_STATUS.has(data.status)) throw new Error(`Invalid document status: ${data.status}`)
  if (!VALID_PRIORITY.has(data.priority)) throw new Error(`Invalid priority: ${data.priority}`)
  return { ...data }
}

const PENDING_STATES = new Set([
  DocumentStatus.FOR_REVIEW,
  DocumentStatus.ROUTED,
  DocumentStatus.FOR_PAYMENT
])

export function isPending(doc) { return PENDING_STATES.has(doc.status) }
export function isHighPriority(doc) { return doc.priority === Priority.HIGH }

export function transition(doc, nextStatus) {
  if (!VALID_STATUS.has(nextStatus)) throw new Error(`Invalid status: ${nextStatus}`)
  return { ...doc, status: nextStatus }
}
