export function createKpi(data) {
  if (data.target <= 0) throw new Error('KPI target must be positive')
  return { ...data }
}

export function attainmentPct(kpi) {
  if (!kpi?.target) return 0
  return Math.min(100, Math.round((kpi.current / kpi.target) * 100))
}

export function isOnTrack(kpi, threshold = 0.85) {
  return kpi.target ? (kpi.current / kpi.target) >= threshold : false
}

export function trendLabel(kpi) {
  if (kpi.trend === 'up') return 'Improving'
  if (kpi.trend === 'down') return 'Declining'
  return 'Stable'
}
