<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import { useFinanceStore } from '@/stores/finance'
import { formatCurrency } from '@/shared/format'

const finance = useFinanceStore()
const search = ref('')
const fy = ref(2026)
const fmt = formatCurrency

onMounted(() => finance.load())

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return finance.budgets.filter(b =>
    b.fy === fy.value &&
    (!q || b.office.toLowerCase().includes(q) || b.id.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'Code', sortable: true },
  { key: 'office', label: 'Office / Division', sortable: true },
  { key: 'allocated', label: 'Allocated', sortable: true, align: 'right' },
  { key: 'utilized', label: 'Utilized', sortable: true, align: 'right' },
  { key: 'progress', label: 'Utilization', align: 'left' },
  { key: 'status', label: 'Status' }
]
</script>

<template>
  <PageHeader
    eyebrow="Finance · Budget"
    title="Budget Allocation"
    subtitle="Annual office budgets, utilization tracking and adjustment requests."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14" />Export CSV</button>
      <button class="btn-primary"><Icon name="plus" :size="14" />Allocate budget</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <KpiCard label="Total Allocated" :value="fmt(finance.totalAllocated)" hint="Fiscal Year 2026" icon="wallet" accent="brand" />
    <KpiCard label="Total Utilized" :value="fmt(finance.totalUtilized)" :delta="finance.utilizationPct + '% utilization'" trend="up" icon="trend" accent="emerald" />
    <KpiCard label="Remaining Balance" :value="fmt(finance.totalAllocated - finance.totalUtilized)" hint="Available for disbursement" icon="target" accent="amber" />
  </div>

  <div class="card card-pad mb-4">
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[220px]">
        <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input v-model="search" class="input pl-9" placeholder="Search by office or code…" />
      </div>
      <select v-model.number="fy" class="input max-w-[120px]">
        <option :value="2026">FY 2026</option>
        <option :value="2025">FY 2025</option>
      </select>
      <button class="btn-secondary"><Icon name="filter" :size="14" />Filters</button>
    </div>
  </div>

  <DataTable :columns="columns" :rows="filtered" :page-size="10">
    <template #cell-id="{ row }">
      <span class="font-mono text-xs text-ink-600">{{ row.id }}</span>
    </template>
    <template #cell-office="{ row }">
      <p class="font-medium text-ink-900">{{ row.office }}</p>
      <p class="text-[11px] text-ink-500">FY {{ row.fy }}</p>
    </template>
    <template #cell-allocated="{ row }">
      <span class="font-mono text-sm">{{ fmt(row.allocated) }}</span>
    </template>
    <template #cell-utilized="{ row }">
      <span class="font-mono text-sm">{{ fmt(row.utilized) }}</span>
    </template>
    <template #cell-progress="{ row }">
      <div class="w-44">
        <div class="flex items-center justify-between text-xs mb-1 text-ink-500">
          <span>{{ Math.round((row.utilized/row.allocated)*100) }}%</span>
          <span class="font-mono">{{ fmt(row.allocated - row.utilized) }} left</span>
        </div>
        <ProgressBar :value="row.utilized" :max="row.allocated" />
      </div>
    </template>
    <template #cell-status="{ row }">
      <StatusBadge :status="row.status" />
    </template>
  </DataTable>
</template>
