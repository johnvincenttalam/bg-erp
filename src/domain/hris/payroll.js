export function createPayrollPeriod(data) {
  return { ...data }
}

export function totalDisbursedYTD(periods = []) {
  return periods.reduce((s, p) => s + (p.total || 0), 0)
}
