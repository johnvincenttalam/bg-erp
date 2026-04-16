export function createAttendance(data) {
  return { ...data }
}

export function isLate(timeIn, cutoff = '08:00') {
  if (!timeIn) return false
  return timeIn > cutoff
}

export function summarize(records = []) {
  const summary = { Present: 0, Late: 0, Leave: 0, Absent: 0 }
  for (const r of records) summary[r.status] = (summary[r.status] || 0) + 1
  return summary
}
