import { ProjectStatus } from '@/domain/shared/status.js'

export const projectSeed = [
  { id: 'PRJ-001', name: 'BARMM Digital Records Modernization', owner: 'Bangsamoro ICT Office', progress: 68, status: ProjectStatus.ON_TRACK, budget: 4200000, spent: 2650000, start: '2026-01-10', end: '2026-09-30' },
  { id: 'PRJ-002', name: 'Bangsamoro Barangay Health Integration', owner: 'Bangsamoro Planning and Development Authority', progress: 34, status: ProjectStatus.AT_RISK, budget: 6800000, spent: 2100000, start: '2026-02-01', end: '2026-11-15' },
  { id: 'PRJ-003', name: 'Bangsamoro Government Center — Phase 2', owner: 'Ministry of Public Works', progress: 82, status: ProjectStatus.ON_TRACK, budget: 18000000, spent: 14600000, start: '2025-10-05', end: '2026-06-30' },
  { id: 'PRJ-004', name: 'HR Digital Onboarding (HRMO)', owner: 'HRMO', progress: 45, status: ProjectStatus.ON_TRACK, budget: 1200000, spent: 520000, start: '2026-03-01', end: '2026-08-31' },
  { id: 'PRJ-005', name: 'Bangsamoro Fiscal Transparency Portal', owner: 'Ministry of Finance, Budget & Management', progress: 22, status: ProjectStatus.DELAYED, budget: 2800000, spent: 1450000, start: '2026-01-20', end: '2026-10-15' },
  { id: 'PRJ-006', name: 'BARMM Disaster Preparedness Drill', owner: 'Office of the Chief Minister', progress: 100, status: ProjectStatus.COMPLETED, budget: 350000, spent: 332000, start: '2026-02-15', end: '2026-03-22' }
]

export const kpiSeed = [
  { id: 'KPI-1', name: 'Budget Utilization', target: 85, current: 61, unit: '%', trend: 'up', owner: 'MFBM' },
  { id: 'KPI-2', name: 'Document Turnaround', target: 3, current: 2.4, unit: 'days', trend: 'down', owner: 'Records' },
  { id: 'KPI-3', name: 'Employee Attendance', target: 98, current: 96.2, unit: '%', trend: 'flat', owner: 'HRMO' },
  { id: 'KPI-4', name: 'Project Completion', target: 80, current: 58, unit: '%', trend: 'up', owner: 'BPDA' },
  { id: 'KPI-5', name: 'Citizen Satisfaction', target: 90, current: 87, unit: '%', trend: 'up', owner: 'OCM' },
  { id: 'KPI-6', name: 'Audit Compliance', target: 100, current: 94, unit: '%', trend: 'up', owner: 'Internal Audit' }
]
