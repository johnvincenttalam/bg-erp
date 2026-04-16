import { EmployeeStatus, LeaveStatus } from '@/domain/shared/status.js'

export const employeeSeed = [
  { id: 'EMP-0001', name: 'Norhana Sangki', position: 'Chief of Staff', division: 'Office of the Chief Minister', status: EmployeeStatus.ACTIVE, email: 'norhana.s@bangsamoro.gov.ph', employment: 'Permanent', hired: '2019-03-15' },
  { id: 'EMP-0002', name: 'Aida Macapado', position: 'Finance Director IV', division: 'Finance', status: EmployeeStatus.ACTIVE, email: 'aida.m@bangsamoro.gov.ph', employment: 'Permanent', hired: '2019-06-01' },
  { id: 'EMP-0003', name: 'Faisal Lumna', position: 'HR Director III', division: 'HR', status: EmployeeStatus.ACTIVE, email: 'faisal.l@bangsamoro.gov.ph', employment: 'Permanent', hired: '2020-09-12' },
  { id: 'EMP-0004', name: 'Bashir Sumalindao', position: 'Planning Officer III', division: 'Planning', status: EmployeeStatus.ON_LEAVE, email: 'bashir.s@bangsamoro.gov.ph', employment: 'Permanent', hired: '2020-01-20' },
  { id: 'EMP-0005', name: 'Andrea Cruz', position: 'Administrative Aide VI', division: 'Records', status: EmployeeStatus.ACTIVE, email: 'andrea.c@bangsamoro.gov.ph', employment: 'Permanent', hired: '2021-07-05' },
  { id: 'EMP-0006', name: 'Hassanor Mamao', position: 'IT Officer II', division: 'ICT', status: EmployeeStatus.ACTIVE, email: 'hassanor.m@bangsamoro.gov.ph', employment: 'Contractual', hired: '2022-02-14' },
  { id: 'EMP-0007', name: 'Karla Villanueva', position: 'Accountant II', division: 'Finance', status: EmployeeStatus.ACTIVE, email: 'karla.v@bangsamoro.gov.ph', employment: 'Permanent', hired: '2020-08-03' },
  { id: 'EMP-0008', name: 'Datu Saidona Pendaliday', position: 'Engineer III', division: 'Public Works', status: EmployeeStatus.ACTIVE, email: 'datu.p@bangsamoro.gov.ph', employment: 'Permanent', hired: '2018-11-11' },
  { id: 'EMP-0009', name: 'Grace Tan', position: 'Records Officer I', division: 'Records', status: EmployeeStatus.ACTIVE, email: 'grace.t@bangsamoro.gov.ph', employment: 'Permanent', hired: '2021-05-22' },
  { id: 'EMP-0010', name: 'Sittie Aishah Mangudadatu', position: 'Admin Officer V', division: 'Office of the Chief Minister', status: EmployeeStatus.ACTIVE, email: 'sittie.m@bangsamoro.gov.ph', employment: 'Permanent', hired: '2019-04-18' }
]

export const attendanceSeed = [
  { id: 'A-1', date: '2026-04-16', empId: 'EMP-0001', timeIn: '08:02', timeOut: '17:10', status: 'Present' },
  { id: 'A-2', date: '2026-04-16', empId: 'EMP-0002', timeIn: '07:58', timeOut: '17:05', status: 'Present' },
  { id: 'A-3', date: '2026-04-16', empId: 'EMP-0003', timeIn: '08:15', timeOut: '17:15', status: 'Late' },
  { id: 'A-4', date: '2026-04-16', empId: 'EMP-0004', timeIn: '', timeOut: '', status: 'Leave' },
  { id: 'A-5', date: '2026-04-16', empId: 'EMP-0005', timeIn: '07:45', timeOut: '16:58', status: 'Present' },
  { id: 'A-6', date: '2026-04-16', empId: 'EMP-0006', timeIn: '08:30', timeOut: '', status: 'Late' },
  { id: 'A-7', date: '2026-04-16', empId: 'EMP-0007', timeIn: '08:00', timeOut: '17:02', status: 'Present' },
  { id: 'A-8', date: '2026-04-16', empId: 'EMP-0008', timeIn: '07:55', timeOut: '17:15', status: 'Present' }
]

export const leaveRequestSeed = [
  { id: 'LR-221', empId: 'EMP-0004', type: 'Vacation Leave', from: '2026-04-14', to: '2026-04-17', days: 4, status: LeaveStatus.APPROVED },
  { id: 'LR-222', empId: 'EMP-0009', type: 'Sick Leave', from: '2026-04-20', to: '2026-04-21', days: 2, status: LeaveStatus.PENDING },
  { id: 'LR-223', empId: 'EMP-0006', type: 'Emergency Leave', from: '2026-04-23', to: '2026-04-23', days: 1, status: LeaveStatus.PENDING }
]

export const payrollSeed = [
  { period: 'Mar 2026', released: true, total: 4215000, employees: 120 },
  { period: 'Feb 2026', released: true, total: 4185400, employees: 119 },
  { period: 'Jan 2026', released: true, total: 4167250, employees: 118 }
]
