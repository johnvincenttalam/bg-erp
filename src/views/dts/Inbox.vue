<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import Modal from '@/components/Modal.vue'
import Icon from '@/components/Icon.vue'
import { useDtsStore } from '@/stores/dts'
import { useNotify } from '@/composables/useNotify'
import { DocumentStatus } from '@/domain/shared/status'

const dts = useDtsStore()
const notify = useNotify()

onMounted(() => dts.load())

const search = ref('')
const status = ref('All')
const priority = ref('All')
const detail = ref(null)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return dts.documents.filter(d =>
    (status.value === 'All' || d.status === status.value) &&
    (priority.value === 'All' || d.priority === priority.value) &&
    (!q || d.title.toLowerCase().includes(q) || d.id.toLowerCase().includes(q) || d.from.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'Reference', sortable: true },
  { key: 'title', label: 'Document', sortable: true },
  { key: 'from', label: 'From', sortable: true },
  { key: 'to', label: 'To', sortable: true },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'due', label: 'Due', sortable: true },
  { key: 'actions', label: '' }
]

async function acknowledge(id) {
  try {
    await dts.updateStatus(id, DocumentStatus.ACKNOWLEDGED)
    notify.success('Acknowledged', `${id} marked as acknowledged.`)
  } catch (e) {
    notify.error('Action failed', e.message)
  }
}
async function route(id) {
  try {
    await dts.updateStatus(id, DocumentStatus.ROUTED)
    notify.info('Routed', `${id} has been forwarded to the next office.`)
  } catch (e) {
    notify.error('Action failed', e.message)
  }
}
</script>

<template>
  <PageHeader
    eyebrow="DTS · Inbox"
    title="Document Inbox"
    subtitle="All incoming and in-process documents currently routed to your office."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="filter" :size="14"/>Saved filters</button>
      <button class="btn-primary"><Icon name="plus" :size="14"/>Receive document</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[220px]">
        <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input v-model="search" class="input pl-9" placeholder="Search by reference or title…" />
      </div>
      <select v-model="status" class="input max-w-[180px]">
        <option>All</option>
        <option>For Review</option>
        <option>Routed</option>
        <option>For Payment</option>
        <option>Approved</option>
        <option>Acknowledged</option>
        <option>Filed</option>
      </select>
      <select v-model="priority" class="input max-w-[140px]">
        <option>All</option>
        <option>High</option>
        <option>Normal</option>
        <option>Low</option>
      </select>
    </div>
  </div>

  <DataTable :columns="columns" :rows="filtered" :page-size="10">
    <template #cell-id="{ row }"><span class="font-mono text-xs text-ink-700">{{ row.id }}</span></template>
    <template #cell-title="{ row }">
      <p class="font-medium text-ink-900 text-sm">{{ row.title }}</p>
      <p class="text-[11px] text-ink-500">{{ row.type }} · received {{ row.received }}</p>
    </template>
    <template #cell-priority="{ row }"><StatusBadge :status="row.priority" /></template>
    <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
    <template #cell-actions="{ row }">
      <div class="flex justify-end gap-1">
        <button class="btn-ghost px-2 py-1.5" @click="detail = row" aria-label="View"><Icon name="eye" :size="14"/></button>
        <button class="btn-ghost px-2 py-1.5 text-brand-700" @click="route(row.id)" aria-label="Route"><Icon name="send" :size="14"/></button>
        <button class="btn-ghost px-2 py-1.5 text-emerald-700" @click="acknowledge(row.id)" aria-label="Acknowledge"><Icon name="check" :size="14"/></button>
      </div>
    </template>
  </DataTable>

  <Modal :open="!!detail" :title="detail?.title" :description="detail?.id" @close="detail = null" size="lg">
    <div v-if="detail" class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div><p class="label">Type</p><p class="text-sm">{{ detail.type }}</p></div>
      <div><p class="label">Priority</p><StatusBadge :status="detail.priority"/></div>
      <div><p class="label">From</p><p class="text-sm">{{ detail.from }}</p></div>
      <div><p class="label">To</p><p class="text-sm">{{ detail.to }}</p></div>
      <div><p class="label">Received</p><p class="text-sm">{{ detail.received }}</p></div>
      <div><p class="label">Due</p><p class="text-sm">{{ detail.due }}</p></div>
      <div class="sm:col-span-2"><p class="label">Status</p><StatusBadge :status="detail.status"/></div>
    </div>
    <template #footer>
      <button class="btn-secondary" @click="detail = null">Close</button>
      <button class="btn-primary"><Icon name="send" :size="14"/>Forward</button>
    </template>
  </Modal>
</template>
