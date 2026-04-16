// Role catalog. Used by services for authorization checks
// and by the presentation layer for badges/labels.

export const Role = Object.freeze({
  ADMIN: 'admin',
  FINANCE_OFFICER: 'finance_officer',
  HR_OFFICER: 'hr_officer',
  PLANNING_OFFICER: 'planning_officer',
  EMPLOYEE: 'employee'
})

const META = {
  [Role.ADMIN]: { label: 'System Administrator', tone: 'red' },
  [Role.FINANCE_OFFICER]: { label: 'Finance Officer', tone: 'emerald' },
  [Role.HR_OFFICER]: { label: 'HR Officer', tone: 'indigo' },
  [Role.PLANNING_OFFICER]: { label: 'Planning Officer', tone: 'amber' },
  [Role.EMPLOYEE]: { label: 'Employee', tone: 'ink' }
}

export function describeRole(role) {
  return META[role] || { label: 'User', tone: 'ink' }
}

export function isPrivileged(role) {
  return role === Role.ADMIN
}
