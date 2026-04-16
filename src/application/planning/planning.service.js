import { planningRepository } from '@/infrastructure/repositories/planning.repository.js'
import { createProject, isAtRisk, isActive, averageProgress, statusBreakdown } from '@/domain/planning/project.js'
import { createKpi, isOnTrack } from '@/domain/planning/kpi.js'

export const planningService = {
  async getProjects() {
    const rows = await planningRepository.listProjects()
    return rows.map(createProject)
  },

  async getKpis() {
    const rows = await planningRepository.listKpis()
    return rows.map(createKpi)
  },

  async getOverview() {
    const [projects, kpis] = await Promise.all([
      this.getProjects(),
      this.getKpis()
    ])
    return {
      projects,
      kpis,
      atRiskCount: projects.filter(isAtRisk).length,
      activeProjects: projects.filter(isActive).length,
      avgProgress: averageProgress(projects),
      statusBreakdown: statusBreakdown(projects),
      onTrackKpis: kpis.filter(k => isOnTrack(k)).length
    }
  }
}
