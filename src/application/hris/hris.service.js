import { hrisRepository } from '@/infrastructure/repositories/hris.repository.js'
import { createEmployee, divisionsOf } from '@/domain/hris/employee.js'
import { createAttendance, summarize } from '@/domain/hris/attendance.js'
import { createLeaveRequest, isPending as isPendingLeave } from '@/domain/hris/leave-request.js'
import { LeaveStatus, EmployeeStatus } from '@/domain/shared/status.js'

export const hrisService = {
  async getEmployees() {
    const rows = await hrisRepository.listEmployees()
    return rows.map(createEmployee)
  },

  async getAttendance() {
    const rows = await hrisRepository.listAttendance()
    return rows.map(createAttendance)
  },

  async getLeaveRequests() {
    const rows = await hrisRepository.listLeaveRequests()
    return rows.map(createLeaveRequest)
  },

  async getPayroll() {
    return hrisRepository.listPayroll()
  },

  async getOverview() {
    const [employees, attendance, leaves, payroll] = await Promise.all([
      this.getEmployees(),
      this.getAttendance(),
      this.getLeaveRequests(),
      this.getPayroll()
    ])
    return {
      employees,
      attendance,
      leaves,
      payroll,
      activeHeadcount: employees.filter(e => e.status === EmployeeStatus.ACTIVE).length,
      onLeaveCount: employees.filter(e => e.status === EmployeeStatus.ON_LEAVE).length,
      pendingLeaves: leaves.filter(isPendingLeave),
      attendanceSummary: summarize(attendance),
      divisions: divisionsOf(employees)
    }
  },

  async approveLeave(id) {
    const all = await hrisRepository.listLeaveRequests()
    const current = all.find(l => l.id === id)
    if (!current) throw new Error(`Leave ${id} not found`)
    if (!isPendingLeave(current)) throw new Error(`Leave already ${current.status}`)
    return hrisRepository.updateLeaveStatus(id, LeaveStatus.APPROVED)
  },

  async rejectLeave(id) {
    const all = await hrisRepository.listLeaveRequests()
    const current = all.find(l => l.id === id)
    if (!current) throw new Error(`Leave ${id} not found`)
    if (!isPendingLeave(current)) throw new Error(`Leave already ${current.status}`)
    return hrisRepository.updateLeaveStatus(id, LeaveStatus.REJECTED)
  }
}
