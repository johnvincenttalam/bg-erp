<script setup>
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'
import KpiCard from '@/components/KpiCard.vue'
import Donut from '@/components/charts/Donut.vue'
import BarChart from '@/components/charts/BarChart.vue'
import { useFinanceStore } from '@/stores/finance'
import { useNotify } from '@/composables/useNotify'
import { formatCurrencyCompact } from '@/shared/format'
import { computed, onMounted } from 'vue'

const finance = useFinanceStore()
const notify = useNotify()

onMounted(() => finance.load())

const fmt = formatCurrencyCompact

const categorySegments = computed(() => {
  const map = {}
  finance.expenditures.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount })
  const colors = ['#1f4bd6','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316']
  return Object.entries(map).map(([label, value], i) => ({ label, value, color: colors[i % colors.length] }))
})

const officeBars = computed(() =>
  finance.budgets.slice(0,6).map(b => ({ label: b.office.split(' ').slice(0,2).join(' '), value: b.allocated/1_000_000, value2: b.utilized/1_000_000 }))
)

const reports = [
  { name: 'Statement of Allotment, Obligation & Balances (SAOB)', code: 'SAOB-2026-Q1', updated: '2026-04-12', size: '286 KB' },
  { name: 'Budget Execution Documents (BEDs)', code: 'BED-2026', updated: '2026-04-08', size: '512 KB' },
  { name: 'Trial Balance — March 2026', code: 'TB-2026-03', updated: '2026-04-04', size: '184 KB' },
  { name: 'Quarterly Report on Revenue & Other Receipts', code: 'QRRR-2026-Q1', updated: '2026-04-03', size: '224 KB' },
  { name: 'Annual Audit Report (Draft)', code: 'AAR-2025', updated: '2026-03-28', size: '1.2 MB' }
]

function download(r) {
  notify.info('Download started', `${r.code} — preparing PDF…`)
}
</script>

<template>
  <PageHeader
    eyebrow="Finance · Reports"
    title="Financial Reports"
    subtitle="Statutory and management reports, available for download or scheduled distribution."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="refresh" :size="14"/>Refresh</button>
      <button class="btn-primary"><Icon name="document" :size="14"/>New report</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <KpiCard label="Allocated YTD" :value="fmt(finance.totalAllocated)" icon="wallet" accent="brand" />
    <KpiCard label="Disbursed YTD" :value="fmt(finance.totalUtilized)" icon="trend" accent="emerald" />
    <KpiCard label="Reports Generated" value="42" delta="+6 this month" trend="up" icon="document" accent="amber" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
    <div class="card card-pad lg:col-span-2">
      <h2 class="section-title mb-4">Allocation vs Utilization (per office)</h2>
      <BarChart :data="officeBars" :height="240" :format-value="(v) => '₱'+v.toFixed(1)+'M'" />
      <div class="flex items-center gap-4 text-xs text-ink-500 mt-3">
        <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-brand-600"/>Allocated</span>
        <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-brand-200"/>Utilized</span>
      </div>
    </div>
    <div class="card card-pad">
      <h2 class="section-title mb-4">Spending by Category</h2>
      <Donut :segments="categorySegments" center-label="Total" :center-value="fmt(categorySegments.reduce((s,x)=>s+x.value,0))" />
    </div>
  </div>

  <div class="card overflow-hidden">
    <div class="p-5 border-b border-ink-100 flex items-center justify-between">
      <div>
        <h2 class="section-title">Available Reports</h2>
        <p class="text-xs text-ink-500 mt-0.5">Generated periodically by the system or on demand.</p>
      </div>
      <button class="btn-secondary"><Icon name="filter" :size="14"/>Filter</button>
    </div>
    <table class="table-base">
      <thead>
        <tr><th>Report</th><th>Code</th><th>Updated</th><th class="text-right">Size</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="r in reports" :key="r.code">
          <td>
            <div class="flex items-center gap-3">
              <div class="grid place-items-center h-9 w-9 rounded-lg bg-brand-50 text-brand-700"><Icon name="document" :size="16"/></div>
              <div>
                <p class="font-medium text-ink-900 text-sm">{{ r.name }}</p>
                <p class="text-[11px] text-ink-500">PDF document</p>
              </div>
            </div>
          </td>
          <td class="font-mono text-xs">{{ r.code }}</td>
          <td class="text-sm text-ink-700">{{ r.updated }}</td>
          <td class="text-right text-sm text-ink-600">{{ r.size }}</td>
          <td class="text-right">
            <button class="btn-ghost" @click="download(r)"><Icon name="download" :size="14"/>Download</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
