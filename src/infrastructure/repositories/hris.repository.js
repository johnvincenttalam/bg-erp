import { employeeSeed, attendanceSeed, leaveRequestSeed, payrollSeed } from '../seed/hris.seed.js'
import { simulateLatency } from '../http/latency.js'

const employees = employeeSeed.map(e => ({ ...e }))
const attendance = attendanceSeed.map(a => ({ ...a }))
const leaves = leaveRequestSeed.map(l => ({ ...l }))
const payroll = payrollSeed.map(p => ({ ...p }))

export const hrisRepository = {
  async listEmployees() {
    await simulateLatency()
    return employees.map(e => ({ ...e }))
  },

  async findEmployee(id) {
    await simulateLatency(40, 100)
    const e = employees.find(x => x.id === id)
    return e ? { ...e } : null
  },

  async listAttendance() {
    await simulateLatency()
    return attendance.map(a => ({ ...a }))
  },

  async listLeaveRequests() {
    await simulateLatency()
    return leaves.map(l => ({ ...l }))
  },

  async updateLeaveStatus(id, status) {
    await simulateLatency(120, 240)
    const idx = leaves.findIndex(l => l.id === id)
    if (idx === -1) throw new Error(`Leave ${id} not found`)
    leaves[idx] = { ...leaves[idx], status }
    return { ...leaves[idx] }
  },

  async listPayroll() {
    await simulateLatency()
    return payroll.map(p => ({ ...p }))
  }
}
