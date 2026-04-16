import { EmployeeStatus } from '../shared/status.js'

const VALID = new Set(Object.values(EmployeeStatus))

export function createEmployee(data) {
  if (!data.id || !data.name) throw new Error('Employee requires id and name')
  if (!VALID.has(data.status)) throw new Error(`Invalid employee status: ${data.status}`)
  return { ...data }
}

export function isActive(emp) { return emp.status === EmployeeStatus.ACTIVE }

export function fullDisplayName(emp) {
  return emp ? `${emp.name} (${emp.id})` : ''
}

export function divisionsOf(employees = []) {
  return [...new Set(employees.map(e => e.division))].sort()
}
