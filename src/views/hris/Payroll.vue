<script setup>
import { onMounted, computed } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import BarChart from '@/components/charts/BarChart.vue'
import { useHrisStore } from '@/stores/hris'
import { useNotify } from '@/composables/useNotify'
import { formatCurrency } from '@/shared/format'

const hris = useHrisStore()
const notify = useNotify()

onMounted(() => hris.load())

const fmt = formatCurrency

const latestPeriod = computed(() => hris.payroll[0] || { period: '—', total: 0, employees: 0 })
const ytdTotal = computed(() => hris.payroll.reduce((s, p) => s + p.total, 0))

const trend = [
  { label: 'Oct', value: 4.05 },
  { label: 'Nov', value: 4.12 },
  { label: 'Dec', value: 4.18 },
  { label: 'Jan', value: 4.17 },
  { label: 'Feb', value: 4.19 },
  { label: 'Mar', value: 4.22 }
]

function release() {
  notify.success('Payroll queued', 'April 2026 payroll will be released to bank disbursement next.')
}
</script>

<template>
  <PageHeader
    eyebrow="HRIS · Payroll"
    title="Payroll"
    subtitle="Run periodic payroll, review payslips and manage deductions across personnel."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export</button>
      <button class="btn-primary" @click="release"><Icon name="send" :size="14"/>Release April 2026</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <KpiCard label="Last Released" :value="latestPeriod.period" :delta="fmt(latestPeriod.total)" trend="up" hint="Mar 2026" icon="briefcase" accent="brand" />
    <KpiCard label="Personnel Paid" :value="latestPeriod.employees" hint="Latest cycle" icon="users" accent="emerald" />
    <KpiCard label="Net Disbursement" :value="fmt(ytdTotal)" delta="YTD 2026" trend="up" icon="trend" accent="amber" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="card card-pad lg:col-span-2">
      <h2 class="section-title mb-4">Payroll Trend (₱M)</h2>
      <BarChart :data="trend" :height="220" :format-value="(v) => '₱'+v.toFixed(2)+'M'" />
    </div>

    <div class="card card-pad">
      <h2 class="section-title mb-4">Cycle Schedule</h2>
      <ul class="space-y-3">
        <li v-for="(s, i) in [
          { label: 'April 2026', date: 'Apr 30, 2026', status: 'Pending' },
          { label: 'March 2026', date: 'Mar 31, 2026', status: 'Released' },
          { label: 'February 2026', date: 'Feb 28, 2026', status: 'Released' },
          { label: 'January 2026', date: 'Jan 31, 2026', status: 'Released' }
        ]" :key="i" class="flex items-center justify-between border-b border-ink-100 last:border-0 pb-3 last:pb-0">
          <div>
            <p class="text-sm font-medium text-ink-900">{{ s.label }}</p>
            <p class="text-[11px] text-ink-500 font-mono">{{ s.date }}</p>
          </div>
          <StatusBadge :status="s.status" />
        </li>
      </ul>
    </div>
  </div>

  <div class="card overflow-hidden mt-6">
    <div class="p-5 border-b border-ink-100">
      <h2 class="section-title">Payroll Cycles</h2>
    </div>
    <table class="table-base">
      <thead><tr><th>Period</th><th>Employees</th><th class="text-right">Total Disbursed</th><th>Status</th><th></th></tr></thead>
      <tbody>
        <tr v-for="p in hris.payroll" :key="p.period">
          <td class="text-sm font-medium">{{ p.period }}</td>
          <td class="text-sm">{{ p.employees }}</td>
          <td class="text-right font-mono text-sm">{{ fmt(p.total) }}</td>
          <td><StatusBadge :status="p.released ? 'Released' : 'Pending'" /></td>
          <td class="text-right">
            <button class="btn-ghost"><Icon name="eye" :size="14"/>View payslips</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
