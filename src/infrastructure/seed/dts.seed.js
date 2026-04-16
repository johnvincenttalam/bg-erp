import { DocumentStatus, Priority } from '@/domain/shared/status.js'

export const documentSeed = [
  { id: 'DOC-2026-00412', title: 'FY2026 Bangsamoro Annual Budget Proposal', type: 'Memorandum', from: 'Ministry of Finance, Budget & Management', to: 'Office of the Chief Minister', priority: Priority.HIGH, status: DocumentStatus.FOR_REVIEW, received: '2026-04-14', due: '2026-04-18' },
  { id: 'DOC-2026-00411', title: 'Procurement Request — Servers', type: 'Request', from: 'Bangsamoro ICT Office', to: 'Bangsamoro Procurement Office', priority: Priority.HIGH, status: DocumentStatus.ROUTED, received: '2026-04-13', due: '2026-04-20' },
  { id: 'DOC-2026-00410', title: 'Leave Application — B. Sumalindao', type: 'Form', from: 'Bangsamoro Planning and Development Authority', to: 'HRMO', priority: Priority.NORMAL, status: DocumentStatus.APPROVED, received: '2026-04-13', due: '2026-04-14' },
  { id: 'DOC-2026-00409', title: 'Capacity-Building Proposal Q2', type: 'Proposal', from: 'HRMO', to: 'Office of the Chief Minister', priority: Priority.NORMAL, status: DocumentStatus.FOR_REVIEW, received: '2026-04-12', due: '2026-04-19' },
  { id: 'DOC-2026-00408', title: 'Vendor Invoice #A-2241', type: 'Invoice', from: 'NovaTech Solutions', to: 'Ministry of Finance, Budget & Management', priority: Priority.NORMAL, status: DocumentStatus.FOR_PAYMENT, received: '2026-04-12', due: '2026-04-25' },
  { id: 'DOC-2026-00407', title: 'COA Audit Findings 2025 Q4', type: 'Report', from: 'Commission on Audit · BARMM', to: 'Office of the Chief Minister', priority: Priority.HIGH, status: DocumentStatus.ACKNOWLEDGED, received: '2026-04-10', due: '2026-04-15' },
  { id: 'DOC-2026-00406', title: 'Infrastructure Site Clearance — Cotabato', type: 'Certificate', from: 'Ministry of Public Works', to: 'Bangsamoro Planning and Development Authority', priority: Priority.LOW, status: DocumentStatus.FILED, received: '2026-04-08', due: '—' }
]

export const routingSeed = [
  { id: 'R-991', docId: 'DOC-2026-00412', date: '2026-04-14 09:22', action: 'Received', actor: 'Andrea Cruz', office: 'Records Management Division' },
  { id: 'R-992', docId: 'DOC-2026-00412', date: '2026-04-14 10:05', action: 'Forwarded to Office of the Chief Minister', actor: 'Andrea Cruz', office: 'Records Management Division' },
  { id: 'R-993', docId: 'DOC-2026-00411', date: '2026-04-13 14:48', action: 'Endorsed', actor: 'Hassanor Mamao', office: 'Bangsamoro ICT Office' },
  { id: 'R-994', docId: 'DOC-2026-00410', date: '2026-04-13 08:30', action: 'Approved', actor: 'Faisal Lumna', office: 'HRMO' },
  { id: 'R-995', docId: 'DOC-2026-00409', date: '2026-04-12 16:12', action: 'Received', actor: 'Sittie Aishah Mangudadatu', office: 'Office of the Chief Minister' },
  { id: 'R-996', docId: 'DOC-2026-00407', date: '2026-04-10 11:00', action: 'Acknowledged', actor: 'Norhana Sangki', office: 'Office of the Chief Minister' }
]
