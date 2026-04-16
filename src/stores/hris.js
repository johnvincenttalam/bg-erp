import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { hrisService } from '@/application/hris/hris.service.js'
import { divisionsOf } from '@/domain/hris/employee.js'
import { EmployeeStatus, LeaveStatus } from '@/domain/shared/status.js'

export const useHrisStore = defineStore('hris', () => {
  const employees = ref([])
  const attendance = ref([])
  const leaveRequests = ref([])
  const payroll = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref(null)

  const activeHeadcount = computed(() =>
    employees.value.filter(e => e.status === EmployeeStatus.ACTIVE).length
  )
  const onLeaveCount = computed(() =>
    employees.value.filter(e => e.status === EmployeeStatus.ON_LEAVE).length
  )
  const pendingLeaves = computed(() =>
    leaveRequests.value.filter(l => l.status === LeaveStatus.PENDING)
  )
  const divisions = computed(() => divisionsOf(employees.value))

  function employeeById(id) { return employees.value.find(e => e.id === id) }

  async function load(force = false) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      const overview = await hrisService.getOverview()
      employees.value = overview.employees
      attendance.value = overview.attendance
      leaveRequests.value = overview.leaves
      payroll.value = overview.payroll
      loaded.value = true
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function approveLeave(id) {
    const updated = await hrisService.approveLeave(id)
    replaceLeave(updated)
    return updated
  }

  async function rejectLeave(id) {
    const updated = await hrisService.rejectLeave(id)
    replaceLeave(updated)
    return updated
  }

  function replaceLeave(updated) {
    const idx = leaveRequests.value.findIndex(l => l.id === updated.id)
    if (idx !== -1) leaveRequests.value.splice(idx, 1, updated)
  }

  return {
    employees, attendance, leaveRequests, payroll, loading, loaded, error,
    activeHeadcount, onLeaveCount, pendingLeaves, divisions,
    employeeById, load, approveLeave, rejectLeave
  }
})
