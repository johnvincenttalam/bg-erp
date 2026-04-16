import { documentSeed, routingSeed } from '../seed/dts.seed.js'
import { simulateLatency } from '../http/latency.js'

const documents = documentSeed.map(d => ({ ...d }))
const routing = routingSeed.map(r => ({ ...r }))

export const dtsRepository = {
  async listDocuments() {
    await simulateLatency()
    return documents.map(d => ({ ...d }))
  },

  async findDocument(id) {
    await simulateLatency(40, 100)
    const d = documents.find(x => x.id === id)
    return d ? { ...d } : null
  },

  async updateDocumentStatus(id, status) {
    await simulateLatency(120, 240)
    const idx = documents.findIndex(d => d.id === id)
    if (idx === -1) throw new Error(`Document ${id} not found`)
    documents[idx] = { ...documents[idx], status }
    return { ...documents[idx] }
  },

  async listRouting() {
    await simulateLatency()
    return routing.map(r => ({ ...r }))
  }
}
