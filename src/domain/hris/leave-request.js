import { LeaveStatus } from '../shared/status.js'

const VALID = new Set(Object.values(LeaveStatus))

export function createLeaveRequest(data) {
  if (data.days < 0) throw new Error('Leave days cannot be negative')
  if (!VALID.has(data.status)) throw new Error(`Invalid leave status: ${data.status}`)
  return { ...data }
}

export function isPending(l) { return l.status === LeaveStatus.PENDING }

export function transition(req, nextStatus) {
  if (!VALID.has(nextStatus)) throw new Error(`Invalid leave status: ${nextStatus}`)
  if (!isPending(req)) throw new Error(`Leave already ${req.status}`)
  return { ...req, status: nextStatus }
}
