import { projectSeed, kpiSeed } from '../seed/planning.seed.js'
import { simulateLatency } from '../http/latency.js'

const projects = projectSeed.map(p => ({ ...p }))
const kpis = kpiSeed.map(k => ({ ...k }))

export const planningRepository = {
  async listProjects() {
    await simulateLatency()
    return projects.map(p => ({ ...p }))
  },

  async listKpis() {
    await simulateLatency()
    return kpis.map(k => ({ ...k }))
  }
}
