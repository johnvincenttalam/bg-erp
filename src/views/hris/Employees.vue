<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import Icon from '@/components/Icon.vue'
import Modal from '@/components/Modal.vue'
import { useHrisStore } from '@/stores/hris'

const hris = useHrisStore()
onMounted(() => hris.load())
const search = ref('')
const division = ref('All')
const detail = ref(null)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return hris.employees.filter(e =>
    (division.value === 'All' || e.division === division.value) &&
    (!q || e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.position.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Employee', sortable: true },
  { key: 'position', label: 'Position', sortable: true },
  { key: 'division', label: 'Division', sortable: true },
  { key: 'employment', label: 'Employment', sortable: true },
  { key: 'hired', label: 'Hired', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '' }
]

function open(row) { detail.value = row }
function initials(n) { return n.split(' ').map(x => x[0]).join('').slice(0,2).toUpperCase() }
</script>

<template>
  <PageHeader
    eyebrow="HRIS · Personnel"
    title="Employee Directory"
    subtitle="Browse and manage personnel records, classifications and contact details."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="upload" :size="14"/>Import</button>
      <button class="btn-primary"><Icon name="plus" :size="14"/>Add employee</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[220px]">
        <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input v-model="search" class="input pl-9" placeholder="Search by name, ID, position…" />
      </div>
      <select v-model="division" class="input max-w-[200px]">
        <option>All</option>
        <option v-for="d in hris.divisions" :key="d">{{ d }}</option>
      </select>
    </div>
  </div>

  <DataTable :columns="columns" :rows="filtered" :page-size="10">
    <template #cell-id="{ row }"><span class="font-mono text-xs text-ink-600">{{ row.id }}</span></template>
    <template #cell-name="{ row }">
      <div class="flex items-center gap-3">
        <div class="grid place-items-center h-8 w-8 rounded-lg bg-brand-700 text-white text-xs font-semibold">
          {{ initials(row.name) }}
        </div>
        <div>
          <p class="font-medium text-ink-900 text-sm">{{ row.name }}</p>
          <p class="text-[11px] text-ink-500">{{ row.email }}</p>
        </div>
      </div>
    </template>
    <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
    <template #cell-actions="{ row }">
      <div class="flex justify-end">
        <button class="btn-ghost px-2 py-1.5" @click="open(row)" aria-label="View">
          <Icon name="eye" :size="14" />
        </button>
      </div>
    </template>
  </DataTable>

  <Modal :open="!!detail" :title="detail?.name" :description="detail?.position" @close="detail = null" size="lg">
    <div v-if="detail" class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <p class="label">Employee ID</p>
        <p class="font-mono text-sm">{{ detail.id }}</p>
      </div>
      <div>
        <p class="label">Email</p>
        <p class="text-sm">{{ detail.email }}</p>
      </div>
      <div>
        <p class="label">Division</p>
        <p class="text-sm">{{ detail.division }}</p>
      </div>
      <div>
        <p class="label">Employment</p>
        <p class="text-sm">{{ detail.employment }}</p>
      </div>
      <div>
        <p class="label">Date Hired</p>
        <p class="text-sm">{{ detail.hired }}</p>
      </div>
      <div>
        <p class="label">Status</p>
        <StatusBadge :status="detail.status" />
      </div>
    </div>
    <template #footer>
      <button class="btn-secondary" @click="detail = null">Close</button>
      <button class="btn-primary"><Icon name="pencil" :size="14"/>Edit record</button>
    </template>
  </Modal>
</template>
