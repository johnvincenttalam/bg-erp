<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import Donut from '@/components/charts/Donut.vue'
import { useHrisStore } from '@/stores/hris'

const hris = useHrisStore()
onMounted(() => hris.load())

const divisionSegments = computed(() => {
  const map = {}
  hris.employees.forEach(e => map[e.division] = (map[e.division] || 0) + 1)
  const colors = ['#1f4bd6','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316','#22c55e']
  return Object.entries(map).map(([label, value], i) => ({ label, value, color: colors[i % colors.length] }))
})
</script>

<template>
  <PageHeader
    eyebrow="HRIS Module"
    title="Human Resources"
    subtitle="Manage personnel data, monitor attendance and process payroll with confidence."
  >
    <template #actions>
      <RouterLink to="/hris/employees" class="btn-secondary"><Icon name="users" :size="14"/>Directory</RouterLink>
      <button class="btn-primary"><Icon name="plus" :size="14"/>Add employee</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <KpiCard label="Total Personnel" :value="hris.employees.length" hint="Permanent + contractual" icon="users" accent="brand" />
    <KpiCard label="Active Today" :value="hris.activeHeadcount" delta="98% attendance" trend="up" icon="check" accent="emerald" />
    <KpiCard label="On Leave" :value="hris.onLeaveCount" hint="Approved & active" icon="calendar" accent="amber" />
    <KpiCard label="Pending Leaves" :value="hris.pendingLeaves.length" delta="Awaiting approval" trend="up" icon="alert" accent="red" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card card-pad lg:col-span-2">
      <h2 class="section-title mb-4">Today's Attendance</h2>
      <table class="table-base">
        <thead><tr><th>Employee</th><th>Time In</th><th>Time Out</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="a in hris.attendance" :key="a.id">
            <td>
              <p class="font-medium text-ink-900 text-sm">{{ hris.employeeById(a.empId)?.name }}</p>
              <p class="text-[11px] text-ink-500">{{ hris.employeeById(a.empId)?.position }}</p>
            </td>
            <td class="font-mono text-sm">{{ a.timeIn || '—' }}</td>
            <td class="font-mono text-sm">{{ a.timeOut || '—' }}</td>
            <td><StatusBadge :status="a.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card card-pad">
      <h2 class="section-title mb-4">Headcount by Division</h2>
      <Donut :segments="divisionSegments" center-label="Personnel" :center-value="String(hris.employees.length)" />
    </div>
  </div>

  <div class="card card-pad mt-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="section-title">Leave Requests</h2>
      <RouterLink to="/hris/attendance" class="text-xs text-brand-700 hover:underline">View all</RouterLink>
    </div>
    <table class="table-base">
      <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th class="text-right">Days</th><th>Status</th></tr></thead>
      <tbody>
        <tr v-for="l in hris.leaveRequests" :key="l.id">
          <td class="text-sm">{{ hris.employeeById(l.empId)?.name }}</td>
          <td class="text-sm">{{ l.type }}</td>
          <td class="text-sm">{{ l.from }}</td>
          <td class="text-sm">{{ l.to }}</td>
          <td class="text-right text-sm font-mono">{{ l.days }}</td>
          <td><StatusBadge :status="l.status" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
