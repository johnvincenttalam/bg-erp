import { dtsRepository } from '@/infrastructure/repositories/dts.repository.js'
import { createDocument, isPending, isHighPriority } from '@/domain/dts/document.js'
import { createRoutingEntry } from '@/domain/dts/routing.js'
import { DocumentStatus } from '@/domain/shared/status.js'

const VALID = new Set(Object.values(DocumentStatus))

export const dtsService = {
  async getDocuments() {
    const rows = await dtsRepository.listDocuments()
    return rows.map(createDocument)
  },

  async getRouting() {
    const rows = await dtsRepository.listRouting()
    return rows.map(createRoutingEntry)
  },

  async getOverview() {
    const [documents, routing] = await Promise.all([
      this.getDocuments(),
      this.getRouting()
    ])
    return {
      documents,
      routing,
      pendingCount: documents.filter(isPending).length,
      highPriorityCount: documents.filter(isHighPriority).length
    }
  },

  async setDocumentStatus(id, status) {
    if (!VALID.has(status)) throw new Error(`Invalid document status: ${status}`)
    return dtsRepository.updateDocumentStatus(id, status)
  },

  async acknowledgeDocument(id) {
    return this.setDocumentStatus(id, DocumentStatus.ACKNOWLEDGED)
  },

  async routeDocument(id) {
    return this.setDocumentStatus(id, DocumentStatus.ROUTED)
  }
}
