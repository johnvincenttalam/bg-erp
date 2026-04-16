import { ProjectStatus } from '../shared/status.js'

const VALID = new Set(Object.values(ProjectStatus))

export function createProject(data) {
  if (data.progress < 0 || data.progress > 100) {
    throw new Error('Project progress must be 0–100')
  }
  if (!VALID.has(data.status)) throw new Error(`Invalid project status: ${data.status}`)
  return { ...data }
}

export function isAtRisk(p) {
  return p.status === ProjectStatus.AT_RISK || p.status === ProjectStatus.DELAYED
}

export function isActive(p) {
  return p.status !== ProjectStatus.COMPLETED
}

export function averageProgress(projects = []) {
  if (!projects.length) return 0
  return Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length)
}

export function statusBreakdown(projects = []) {
  const map = new Map()
  for (const p of projects) map.set(p.status, (map.get(p.status) || 0) + 1)
  return [...map.entries()].map(([status, count]) => ({ status, count }))
}
