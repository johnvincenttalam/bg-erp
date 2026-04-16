import { ExpenditureStatus } from '@/domain/shared/status.js'

export const budgetSeed = [
  { id: 'B-2026-001', office: 'Office of the Chief Minister', fy: 2026, allocated: 12500000, utilized: 7400000, status: 'Active' },
  { id: 'B-2026-002', office: 'Bangsamoro Planning and Development Authority', fy: 2026, allocated: 9800000, utilized: 3200000, status: 'Active' },
  { id: 'B-2026-003', office: 'Bangsamoro Human Resource Management Office', fy: 2026, allocated: 5400000, utilized: 2150000, status: 'Active' },
  { id: 'B-2026-004', office: 'Records Management Division', fy: 2026, allocated: 2200000, utilized: 1790000, status: 'Active' },
  { id: 'B-2026-005', office: 'Bangsamoro Information & Communications Technology Office', fy: 2026, allocated: 8600000, utilized: 6100000, status: 'Active' },
  { id: 'B-2026-006', office: 'Ministry of Public Works', fy: 2026, allocated: 21000000, utilized: 4500000, status: 'Pending' }
]

export const expenditureSeed = [
  { id: 'EX-10241', date: '2026-04-12', office: 'Bangsamoro ICT Office', category: 'Equipment', payee: 'NovaTech Solutions', amount: 425000, status: ExpenditureStatus.APPROVED },
  { id: 'EX-10242', date: '2026-04-12', office: 'HRMO', category: 'Training', payee: 'Civil Service Institute', amount: 78000, status: ExpenditureStatus.PENDING },
  { id: 'EX-10243', date: '2026-04-11', office: 'Records Management Division', category: 'Supplies', payee: 'PrimePaper Co.', amount: 12400, status: ExpenditureStatus.APPROVED },
  { id: 'EX-10244', date: '2026-04-10', office: 'Ministry of Public Works', category: 'Utilities', payee: 'Cotabato Light & Power', amount: 186500, status: ExpenditureStatus.APPROVED },
  { id: 'EX-10245', date: '2026-04-09', office: 'Bangsamoro Planning and Development Authority', category: 'Consultancy', payee: 'Mindanao Policy Advisory', amount: 320000, status: ExpenditureStatus.PENDING },
  { id: 'EX-10246', date: '2026-04-08', office: 'Office of the Chief Minister', category: 'Travel', payee: 'Reimbursement', amount: 48750, status: ExpenditureStatus.REJECTED },
  { id: 'EX-10247', date: '2026-04-07', office: 'HRMO', category: 'Services', payee: 'Wellness Partners', amount: 65000, status: ExpenditureStatus.APPROVED },
  { id: 'EX-10248', date: '2026-04-05', office: 'Bangsamoro ICT Office', category: 'Software', payee: 'Atlassian', amount: 138000, status: ExpenditureStatus.APPROVED }
]
