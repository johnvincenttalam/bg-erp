import { Role } from '@/domain/auth/roles.js'

// Demo accounts — credentials are intentionally weak for the prototype.
// In production these would come from an identity provider (e.g. PhilGEPS SSO,
// Bangsamoro Government IdP, or a SAML provider).
export const demoAccounts = [
  { email: 'admin@bangsamoro.gov.ph', password: 'admin123', name: 'Norhana Sangki', role: Role.ADMIN, agency: 'Office of the Chief Minister' },
  { email: 'finance@bangsamoro.gov.ph', password: 'finance123', name: 'Aida Macapado', role: Role.FINANCE_OFFICER, agency: 'Ministry of Finance, Budget & Management' },
  { email: 'hr@bangsamoro.gov.ph', password: 'hr123', name: 'Faisal Lumna', role: Role.HR_OFFICER, agency: 'Bangsamoro Human Resource Management Office' },
  { email: 'planner@bangsamoro.gov.ph', password: 'plan123', name: 'Bashir Sumalindao', role: Role.PLANNING_OFFICER, agency: 'Bangsamoro Planning and Development Authority' },
  { email: 'staff@bangsamoro.gov.ph', password: 'staff123', name: 'Andrea Cruz', role: Role.EMPLOYEE, agency: 'Records Management Division' }
]
