<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import Icon from '@/components/Icon.vue'
import BarChart from '@/components/charts/BarChart.vue'
import Donut from '@/components/charts/Donut.vue'
import Sparkline from '@/components/charts/Sparkline.vue'
import { useAuthStore } from '@/stores/auth'
import { useFinanceStore } from '@/stores/finance'
import { useHrisStore } from '@/stores/hris'
import { useDtsStore } from '@/stores/dts'
import { usePlanningStore } from '@/stores/planning'
import { formatCurrency, formatCurrencyCompact, formatLongDate, timeOfDayGreeting } from '@/shared/format'

const auth = useAuthStore()
const finance = useFinanceStore()
const hris = useHrisStore()
const dts = useDtsStore()
const planning = usePlanningStore()

onMounted(() => {
  finance.load()
  hris.load()
  dts.load()
  planning.load()
})

const greeting = computed(() => timeOfDayGreeting())
const today = computed(() => formatLongDate(new Date()))

const monthlyExpenditures = [
  { label: 'Nov', value: 3.1, value2: 2.9 },
  { label: 'Dec', value: 4.2, value2: 3.6 },
  { label: 'Jan', value: 3.6, value2: 3.2 },
  { label: 'Feb', value: 4.5, value2: 4.0 },
  { label: 'Mar', value: 5.1, value2: 4.4 },
  { label: 'Apr', value: 4.8, value2: 4.1 }
]

const utilizationByOffice = computed(() =>
  finance.budgets.slice(0, 5).map((b, i) => ({
    label: b.office.split(' ').slice(0, 2).join(' '),
    value: Math.round((b.utilized / b.allocated) * 100)
  }))
)

const projectStatusSegments = computed(() => {
  const groups = { 'On Track': 0, 'At Risk': 0, 'Delayed': 0, 'Completed': 0 }
  planning.projects.forEach(p => groups[p.status] = (groups[p.status] || 0) + 1)
  const colors = { 'On Track': '#22c55e', 'At Risk': '#f97316', 'Delayed': '#ef4444', 'Completed': '#1f4bd6' }
  return Object.entries(groups).map(([label, value]) => ({ label, value, color: colors[label] }))
})

const trendline = [22, 28, 26, 31, 30, 38, 42, 40, 45, 48, 52, 58]

const recentDocs = computed(() => dts.documents.slice(0, 5))
const recentExp = computed(() => finance.expenditures.slice(0, 5))

const fmtCurrency = formatCurrencyCompact
</script>

<template>
  <PageHeader
    :eyebrow="today"
    :title="`${greeting}, ${auth.user?.name?.split(' ')[0] || 'User'}.`"
    subtitle="Here is what's happening across your agency today."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14" /> Export report</button>
      <button class="btn-primary"><Icon name="plus" :size="14" /> New record</button>
    </template>
  </PageHeader>

  <!-- KPI grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <KpiCard
      label="Total Budget"
      :value="fmtCurrency(finance.totalAllocated)"
      delta="+4.2%" trend="up" hint="vs FY2025"
      icon="wallet" accent="brand"
    />
    <KpiCard
      label="Utilization Rate"
      :value="finance.utilizationPct + '%'"
      :delta="`${finance.utilizationPct}% of allocated`"
      trend="up" hint="across 6 offices"
      icon="trend" accent="emerald"
    />
    <KpiCard
      label="Active Personnel"
      :value="hris.activeHeadcount"
      :delta="`${hris.onLeaveCount} on leave`"
      trend="flat" hint="permanent + contractual"
      icon="users" accent="amber"
    />
    <KpiCard
      label="Pending Documents"
      :value="dts.pendingCount"
      :delta="`${dts.highPriorityCount} high priority`"
      trend="up" hint="awaiting action"
      icon="files" accent="red"
    />
  </div>

  <!-- Mid section -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card card-pad lg:col-span-2">
      <div class="flex items-start justify-between mb-5">
        <div>
          <h2 class="section-title">Monthly Expenditures</h2>
          <p class="text-xs text-ink-500 mt-0.5">In ₱ millions · Approved vs Disbursed</p>
        </div>
        <div class="flex items-center gap-3 text-xs">
          <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-brand-600"/>Approved</span>
          <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-brand-200"/>Disbursed</span>
        </div>
      </div>
      <BarChart :data="monthlyExpenditures" :height="220" :format-value="(v) => '₱'+v+'M'" />
    </div>

    <div class="card card-pad">
      <h2 class="section-title">Project Status</h2>
      <p class="text-xs text-ink-500 mt-0.5">{{ planning.projects.length }} initiatives tracked</p>
      <div class="mt-5">
        <Donut
          :segments="projectStatusSegments"
          center-label="Active"
          :center-value="String(planning.activeProjects)"
        />
      </div>
    </div>
  </div>

  <!-- Module quick links -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
    <RouterLink to="/finance" class="card card-pad group hover:shadow-pop transition">
      <div class="flex items-center justify-between">
        <div class="grid place-items-center h-10 w-10 rounded-lg bg-emerald-50 text-emerald-700"><Icon name="wallet" :size="18" /></div>
        <Icon name="arrowRight" :size="16" class="text-ink-300 group-hover:text-brand-700 transition" />
      </div>
      <h3 class="font-serif text-base font-semibold mt-3">Finance</h3>
      <p class="text-xs text-ink-500 mt-1">Budget, disbursements, vouchers and reports.</p>
      <Sparkline :values="trendline" class="mt-3" :width="220" :height="36" color="#10b981" fill="rgba(16,185,129,0.1)" />
    </RouterLink>

    <RouterLink to="/hris" class="card card-pad group hover:shadow-pop transition">
      <div class="flex items-center justify-between">
        <div class="grid place-items-center h-10 w-10 rounded-lg bg-indigo-50 text-indigo-700"><Icon name="users" :size="18" /></div>
        <Icon name="arrowRight" :size="16" class="text-ink-300 group-hover:text-brand-700 transition" />
      </div>
      <h3 class="font-serif text-base font-semibold mt-3">HRIS</h3>
      <p class="text-xs text-ink-500 mt-1">Personnel directory, attendance and payroll.</p>
      <Sparkline :values="[40,42,41,44,45,46,46,47,48,49,49,50]" class="mt-3" :width="220" :height="36" color="#6366f1" fill="rgba(99,102,241,0.1)" />
    </RouterLink>

    <RouterLink to="/dts" class="card card-pad group hover:shadow-pop transition">
      <div class="flex items-center justify-between">
        <div class="grid place-items-center h-10 w-10 rounded-lg bg-amber-50 text-amber-700"><Icon name="files" :size="18" /></div>
        <Icon name="arrowRight" :size="16" class="text-ink-300 group-hover:text-brand-700 transition" />
      </div>
      <h3 class="font-serif text-base font-semibold mt-3">Documents</h3>
      <p class="text-xs text-ink-500 mt-1">Routing, tracking, archival and acknowledgements.</p>
      <Sparkline :values="[12,15,18,22,20,28,30,34,40,38,45,52]" class="mt-3" :width="220" :height="36" color="#f59e0b" fill="rgba(245,158,11,0.1)" />
    </RouterLink>

    <RouterLink to="/planning" class="card card-pad group hover:shadow-pop transition">
      <div class="flex items-center justify-between">
        <div class="grid place-items-center h-10 w-10 rounded-lg bg-brand-50 text-brand-700"><Icon name="target" :size="18" /></div>
        <Icon name="arrowRight" :size="16" class="text-ink-300 group-hover:text-brand-700 transition" />
      </div>
      <h3 class="font-serif text-base font-semibold mt-3">Planning</h3>
      <p class="text-xs text-ink-500 mt-1">Projects, KPIs, monitoring and evaluation.</p>
      <Sparkline :values="[18,22,24,28,32,36,40,44,48,52,56,58]" class="mt-3" :width="220" :height="36" color="#1f4bd6" fill="rgba(31,75,214,0.1)" />
    </RouterLink>
  </div>

  <!-- Lower section: utilization + activity -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card card-pad lg:col-span-2">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="section-title">Budget Utilization by Office</h2>
          <p class="text-xs text-ink-500 mt-0.5">Top offices by utilization rate</p>
        </div>
        <RouterLink to="/finance/budget" class="text-xs text-brand-700 font-medium hover:underline flex items-center gap-1">
          View all <Icon name="arrowRight" :size="12" />
        </RouterLink>
      </div>
      <div class="space-y-4">
        <div v-for="(b, i) in finance.budgets.slice(0,5)" :key="b.id" class="">
          <div class="flex items-center justify-between text-sm mb-1.5">
            <span class="text-ink-800 font-medium">{{ b.office }}</span>
            <span class="font-mono text-ink-600 text-xs">
              {{ Math.round((b.utilized / b.allocated) * 100) }}%
              <span class="text-ink-400">·</span>
              {{ fmtCurrency(b.utilized) }} / {{ fmtCurrency(b.allocated) }}
            </span>
          </div>
          <ProgressBar :value="b.utilized" :max="b.allocated" />
        </div>
      </div>
    </div>

    <div class="card card-pad">
      <div class="flex items-center justify-between mb-4">
        <h2 class="section-title">Pending Approvals</h2>
        <span class="badge bg-amber-50 text-amber-800 ring-1 ring-amber-200">{{ finance.pendingExpenditures.length + hris.pendingLeaves.length }}</span>
      </div>
      <ul class="divide-y divide-ink-100 -my-3">
        <li v-for="e in finance.pendingExpenditures.slice(0,2)" :key="e.id" class="py-3 flex items-start gap-3">
          <div class="grid place-items-center h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 shrink-0"><Icon name="wallet" :size="14" /></div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-ink-900 truncate">{{ e.payee }}</p>
            <p class="text-xs text-ink-500">{{ e.office }} · {{ formatCurrency(e.amount) }}</p>
          </div>
          <StatusBadge :status="e.status" />
        </li>
        <li v-for="l in hris.pendingLeaves" :key="l.id" class="py-3 flex items-start gap-3">
          <div class="grid place-items-center h-8 w-8 rounded-lg bg-indigo-50 text-indigo-700 shrink-0"><Icon name="calendar" :size="14" /></div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-ink-900 truncate">{{ hris.employeeById(l.empId)?.name }} · {{ l.type }}</p>
            <p class="text-xs text-ink-500">{{ l.from }} → {{ l.to }} · {{ l.days }} day(s)</p>
          </div>
          <StatusBadge :status="l.status" />
        </li>
      </ul>
    </div>
  </div>

  <!-- Recent activity tables -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
    <div class="card overflow-hidden">
      <div class="flex items-center justify-between p-5 border-b border-ink-100">
        <div>
          <h2 class="section-title">Recent Documents</h2>
          <p class="text-xs text-ink-500 mt-0.5">Latest items in the routing system</p>
        </div>
        <RouterLink to="/dts/inbox" class="text-xs text-brand-700 font-medium hover:underline">Open inbox</RouterLink>
      </div>
      <table class="table-base">
        <thead><tr><th>Document</th><th>From</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="d in recentDocs" :key="d.id">
            <td>
              <p class="font-medium text-ink-900 text-sm leading-tight">{{ d.title }}</p>
              <p class="text-[11px] text-ink-500 font-mono mt-0.5">{{ d.id }}</p>
            </td>
            <td class="text-sm text-ink-700">{{ d.from }}</td>
            <td><StatusBadge :status="d.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card overflow-hidden">
      <div class="flex items-center justify-between p-5 border-b border-ink-100">
        <div>
          <h2 class="section-title">Recent Expenditures</h2>
          <p class="text-xs text-ink-500 mt-0.5">Last approved disbursements</p>
        </div>
        <RouterLink to="/finance/expenditures" class="text-xs text-brand-700 font-medium hover:underline">View all</RouterLink>
      </div>
      <table class="table-base">
        <thead><tr><th>Payee</th><th>Office</th><th class="text-right">Amount</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="e in recentExp" :key="e.id">
            <td>
              <p class="font-medium text-ink-900 text-sm">{{ e.payee }}</p>
              <p class="text-[11px] text-ink-500 font-mono mt-0.5">{{ e.id }}</p>
            </td>
            <td class="text-sm text-ink-700">{{ e.office }}</td>
            <td class="text-right font-mono text-sm">{{ formatCurrency(e.amount) }}</td>
            <td><StatusBadge :status="e.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
