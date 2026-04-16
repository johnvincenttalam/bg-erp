// Pure status enums and helpers shared across modules.
// Keeping these in domain/shared lets every layer agree on terminology
// without depending on Vue or Pinia.

export const ExpenditureStatus = Object.freeze({
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
})

export const DocumentStatus = Object.freeze({
  FOR_REVIEW: 'For Review',
  ROUTED: 'Routed',
  APPROVED: 'Approved',
  FOR_PAYMENT: 'For Payment',
  ACKNOWLEDGED: 'Acknowledged',
  FILED: 'Filed'
})

export const Priority = Object.freeze({
  HIGH: 'High',
  NORMAL: 'Normal',
  LOW: 'Low'
})

export const LeaveStatus = Object.freeze({
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
})

export const ProjectStatus = Object.freeze({
  ON_TRACK: 'On Track',
  AT_RISK: 'At Risk',
  DELAYED: 'Delayed',
  COMPLETED: 'Completed'
})

export const EmployeeStatus = Object.freeze({
  ACTIVE: 'Active',
  ON_LEAVE: 'On Leave',
  SUSPENDED: 'Suspended',
  SEPARATED: 'Separated'
})
