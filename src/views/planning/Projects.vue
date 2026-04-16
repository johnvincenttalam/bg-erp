<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import Icon from '@/components/Icon.vue'
import { usePlanningStore } from '@/stores/planning'
import { formatCurrencyCompact } from '@/shared/format'

const planning = usePlanningStore()
onMounted(() => planning.load())

const search = ref('')
const status = ref('All')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return planning.projects.filter(p =>
    (status.value === 'All' || p.status === status.value) &&
    (!q || p.name.toLowerCase().includes(q) || p.owner.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'Code', sortable: true },
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'progress', label: 'Progress', sortable: true },
  { key: 'budget', label: 'Budget', sortable: true, align: 'right' },
  { key: 'status', label: 'Status' }
]

const fmt = formatCurrencyCompact
</script>

<template>
  <PageHeader
    eyebrow="Planning · Projects"
    title="Project Portfolio"
    subtitle="Track program & project execution across all divisions."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export</button>
      <button class="btn-primary"><Icon name="plus" :size="14"/>New project</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[220px]">
        <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input v-model="search" class="input pl-9" placeholder="Search project, owner, code…" />
      </div>
      <select v-model="status" class="input max-w-[180px]">
        <option>All</option>
        <option>On Track</option>
        <option>At Risk</option>
        <option>Delayed</option>
        <option>Completed</option>
      </select>
    </div>
  </div>

  <DataTable :columns="columns" :rows="filtered" :page-size="10">
    <template #cell-id="{ row }"><span class="font-mono text-xs text-ink-600">{{ row.id }}</span></template>
    <template #cell-name="{ row }">
      <p class="font-medium text-ink-900 text-sm">{{ row.name }}</p>
      <p class="text-[11px] text-ink-500">{{ row.start }} → {{ row.end }}</p>
    </template>
    <template #cell-progress="{ row }">
      <div class="w-44">
        <div class="flex items-center justify-between text-xs mb-1 text-ink-500">
          <span>{{ row.progress }}%</span>
          <span class="font-mono">{{ fmt(row.spent) }} / {{ fmt(row.budget) }}</span>
        </div>
        <ProgressBar :value="row.progress" :max="100" :tone="row.status === 'Delayed' ? 'red' : row.status === 'At Risk' ? 'amber' : 'emerald'" />
      </div>
    </template>
    <template #cell-budget="{ row }">
      <span class="font-mono text-sm">{{ fmt(row.budget) }}</span>
    </template>
    <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
  </DataTable>
</template>
