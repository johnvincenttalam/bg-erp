<script setup>
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import BarChart from '@/components/charts/BarChart.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useFinanceStore } from '@/stores/finance'
import { formatCurrencyCompact, formatCurrency } from '@/shared/format'
import { computed, onMounted } from 'vue'

const finance = useFinanceStore()
onMounted(() => finance.load())

const fmt = formatCurrencyCompact

const monthlyDisbursements = [
  { label: 'Nov', value: 3.1 },
  { label: 'Dec', value: 4.2 },
  { label: 'Jan', value: 3.6 },
  { label: 'Feb', value: 4.5 },
  { label: 'Mar', value: 5.1 },
  { label: 'Apr', value: 4.8 }
]

const recent = computed(() => finance.expenditures.slice(0, 6))
</script>

<template>
  <PageHeader
    eyebrow="Finance Module"
    title="Financial Operations"
    subtitle="Monitor your agency's budget, manage disbursements, and produce statutory reports."
  >
    <template #actions>
      <RouterLink to="/finance/budget" class="btn-secondary"><Icon name="wallet" :size="14"/>Budget</RouterLink>
      <RouterLink to="/finance/expenditures" class="btn-primary"><Icon name="plus" :size="14"/>New disbursement</RouterLink>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <KpiCard label="Allocated" :value="fmt(finance.totalAllocated)" hint="FY 2026" icon="wallet" accent="brand" />
    <KpiCard label="Utilized" :value="fmt(finance.totalUtilized)" delta="+8.4% MoM" trend="up" icon="trend" accent="emerald" />
    <KpiCard label="Utilization Rate" :value="finance.utilizationPct + '%'" hint="of allocated" icon="target" accent="amber" />
    <KpiCard label="Pending Approvals" :value="finance.pendingExpenditures.length" delta="2 high value" trend="up" icon="alert" accent="red" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card card-pad lg:col-span-2">
      <div class="flex items-center justify-between mb-4">
        <h2 class="section-title">Disbursement Trend</h2>
        <p class="text-xs text-ink-500">Last 6 months · ₱M</p>
      </div>
      <BarChart :data="monthlyDisbursements" :height="220" :format-value="(v) => '₱'+v+'M'" />
    </div>

    <div class="card card-pad">
      <div class="flex items-center justify-between mb-4">
        <h2 class="section-title">Quick Actions</h2>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <RouterLink to="/finance/budget" class="card card-pad hover:shadow-pop transition text-sm">
          <Icon name="wallet" :size="18" class="text-brand-700" />
          <p class="font-semibold mt-2">Budget Allocation</p>
          <p class="text-xs text-ink-500 mt-0.5">View & manage office budgets.</p>
        </RouterLink>
        <RouterLink to="/finance/expenditures" class="card card-pad hover:shadow-pop transition text-sm">
          <Icon name="trend" :size="18" class="text-emerald-700" />
          <p class="font-semibold mt-2">Expenditures</p>
          <p class="text-xs text-ink-500 mt-0.5">Review & approve disbursements.</p>
        </RouterLink>
        <RouterLink to="/finance/reports" class="card card-pad hover:shadow-pop transition text-sm">
          <Icon name="document" :size="18" class="text-amber-700" />
          <p class="font-semibold mt-2">Reports</p>
          <p class="text-xs text-ink-500 mt-0.5">Generate statutory & ad-hoc reports.</p>
        </RouterLink>
        <a class="card card-pad hover:shadow-pop transition text-sm cursor-pointer">
          <Icon name="upload" :size="18" class="text-indigo-700" />
          <p class="font-semibold mt-2">Import Voucher</p>
          <p class="text-xs text-ink-500 mt-0.5">Upload disbursement voucher.</p>
        </a>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
    <div class="card card-pad">
      <h2 class="section-title mb-4">Top Offices · Utilization</h2>
      <div class="space-y-4">
        <div v-for="b in finance.budgets.slice(0,5)" :key="b.id">
          <div class="flex items-center justify-between text-sm mb-1.5">
            <span class="text-ink-800 font-medium">{{ b.office }}</span>
            <span class="font-mono text-xs text-ink-500">
              {{ Math.round((b.utilized/b.allocated)*100) }}% · {{ fmt(b.utilized) }} / {{ fmt(b.allocated) }}
            </span>
          </div>
          <ProgressBar :value="b.utilized" :max="b.allocated" />
        </div>
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="flex items-center justify-between p-5 border-b border-ink-100">
        <h2 class="section-title">Recent Expenditures</h2>
        <RouterLink to="/finance/expenditures" class="text-xs text-brand-700 hover:underline">View all</RouterLink>
      </div>
      <table class="table-base">
        <thead><tr><th>ID</th><th>Payee</th><th class="text-right">Amount</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="e in recent" :key="e.id">
            <td class="font-mono text-xs text-ink-500">{{ e.id }}</td>
            <td class="text-sm">{{ e.payee }}</td>
            <td class="text-right font-mono text-sm">{{ formatCurrency(e.amount) }}</td>
            <td><StatusBadge :status="e.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
