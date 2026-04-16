<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import { useHrisStore } from '@/stores/hris'
import { useNotify } from '@/composables/useNotify'

const hris = useHrisStore()
const notify = useNotify()

onMounted(() => hris.load())

const tab = ref('attendance')

const attendanceRows = computed(() =>
  hris.attendance.map(a => ({
    ...a,
    name: hris.employeeById(a.empId)?.name,
    division: hris.employeeById(a.empId)?.division
  }))
)

const attCols = [
  { key: 'empId', label: 'ID' },
  { key: 'name', label: 'Employee', sortable: true },
  { key: 'division', label: 'Division', sortable: true },
  { key: 'timeIn', label: 'Time In' },
  { key: 'timeOut', label: 'Time Out' },
  { key: 'status', label: 'Status' }
]

const leaveRows = computed(() => hris.leaveRequests.map(l => ({
  ...l, name: hris.employeeById(l.empId)?.name
})))

const leaveCols = [
  { key: 'id', label: 'Ref' },
  { key: 'name', label: 'Employee', sortable: true },
  { key: 'type', label: 'Type', sortable: true },
  { key: 'from', label: 'From', sortable: true },
  { key: 'to', label: 'To', sortable: true },
  { key: 'days', label: 'Days', align: 'right' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '' }
]

const present = computed(() => hris.attendance.filter(a => a.status === 'Present').length)
const late = computed(() => hris.attendance.filter(a => a.status === 'Late').length)
const onLeave = computed(() => hris.attendance.filter(a => a.status === 'Leave').length)
</script>

<template>
  <PageHeader
    eyebrow="HRIS · Attendance"
    title="Attendance & Leave"
    subtitle="Daily attendance log, leave applications and absence tracking."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export DTR</button>
      <button class="btn-primary"><Icon name="plus" :size="14"/>File leave</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
    <KpiCard label="Present" :value="present" hint="On time" icon="check" accent="emerald" />
    <KpiCard label="Late" :value="late" hint="Past 8:00 AM cutoff" icon="clock" accent="amber" />
    <KpiCard label="On Leave" :value="onLeave" hint="Approved" icon="calendar" accent="brand" />
    <KpiCard label="Pending Requests" :value="hris.pendingLeaves.length" hint="Need action" icon="alert" accent="red" />
  </div>

  <div class="card overflow-hidden">
    <div class="border-b border-ink-100 px-4 flex items-center gap-1">
      <button
        v-for="t in [{k:'attendance',l:'Daily Attendance'},{k:'leave',l:'Leave Requests'}]"
        :key="t.k"
        @click="tab = t.k"
        :class="['px-4 py-3 text-sm font-medium border-b-2 -mb-px transition',
                 tab === t.k ? 'text-brand-700 border-brand-700' : 'text-ink-500 hover:text-ink-900 border-transparent']"
      >{{ t.l }}</button>
    </div>

    <div v-if="tab === 'attendance'" class="p-5">
      <DataTable :columns="attCols" :rows="attendanceRows" :page-size="10">
        <template #cell-empId="{ row }"><span class="font-mono text-xs text-ink-600">{{ row.empId }}</span></template>
        <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
        <template #cell-timeIn="{ row }"><span class="font-mono text-sm">{{ row.timeIn || '—' }}</span></template>
        <template #cell-timeOut="{ row }"><span class="font-mono text-sm">{{ row.timeOut || '—' }}</span></template>
      </DataTable>
    </div>

    <div v-else class="p-5">
      <DataTable :columns="leaveCols" :rows="leaveRows" :page-size="10">
        <template #cell-id="{ row }"><span class="font-mono text-xs">{{ row.id }}</span></template>
        <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
        <template #cell-actions="{ row }">
          <div class="flex justify-end gap-1" v-if="row.status === 'Pending'">
            <button class="btn-ghost text-emerald-700 px-2 py-1.5"
                    @click="hris.approveLeave(row.id).then(() => notify.success('Leave approved')).catch(e => notify.error('Action failed', e.message))">
              <Icon name="check" :size="14" />
            </button>
            <button class="btn-ghost text-red-700 px-2 py-1.5"
                    @click="hris.rejectLeave(row.id).then(() => notify.error('Leave rejected')).catch(e => notify.error('Action failed', e.message))">
              <Icon name="x" :size="14" />
            </button>
          </div>
        </template>
      </DataTable>
    </div>
  </div>
</template>
