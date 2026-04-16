<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import Icon from '@/components/Icon.vue'
import Modal from '@/components/Modal.vue'
import { useFinanceStore } from '@/stores/finance'
import { useNotify } from '@/composables/useNotify'
import { formatCurrency } from '@/shared/format'

const finance = useFinanceStore()
const notify = useNotify()

onMounted(() => finance.load())

const search = ref('')
const statusFilter = ref('All')
const confirmOpen = ref(false)
const action = ref(null) // { type: 'approve' | 'reject', id }

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return finance.expenditures.filter(e =>
    (statusFilter.value === 'All' || e.status === statusFilter.value) &&
    (!q || e.payee.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.office.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'Voucher', sortable: true },
  { key: 'date', label: 'Date', sortable: true },
  { key: 'office', label: 'Office', sortable: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'payee', label: 'Payee', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, align: 'right' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '' }
]

function ask(type, id) {
  action.value = { type, id }
  confirmOpen.value = true
}

async function confirm() {
  if (!action.value) return
  const { type, id } = action.value
  try {
    if (type === 'approve') {
      await finance.approveExpenditure(id)
      notify.success('Approved', `Voucher ${id} marked approved.`)
    } else if (type === 'reject') {
      await finance.rejectExpenditure(id)
      notify.error('Rejected', `Voucher ${id} was rejected.`)
    }
  } catch (e) {
    notify.error('Action failed', e.message)
  } finally {
    confirmOpen.value = false
    action.value = null
  }
}
</script>

<template>
  <PageHeader
    eyebrow="Finance · Disbursements"
    title="Expenditures"
    subtitle="Review, approve, or reject disbursement vouchers across all offices."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14" />Export</button>
      <button class="btn-primary"><Icon name="plus" :size="14" />New voucher</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[220px]">
        <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input v-model="search" class="input pl-9" placeholder="Search vouchers, payees, offices…" />
      </div>
      <select v-model="statusFilter" class="input max-w-[160px]">
        <option>All</option>
        <option>Pending</option>
        <option>Approved</option>
        <option>Rejected</option>
      </select>
    </div>
  </div>

  <DataTable :columns="columns" :rows="filtered" :page-size="10">
    <template #cell-id="{ row }">
      <span class="font-mono text-xs text-ink-700">{{ row.id }}</span>
    </template>
    <template #cell-amount="{ row }">
      <span class="font-mono text-sm">{{ formatCurrency(row.amount) }}</span>
    </template>
    <template #cell-status="{ row }">
      <StatusBadge :status="row.status" />
    </template>
    <template #cell-actions="{ row }">
      <div class="flex justify-end gap-1">
        <button v-if="row.status === 'Pending'" class="btn-ghost text-emerald-700 px-2 py-1.5" @click="ask('approve', row.id)" aria-label="Approve">
          <Icon name="check" :size="14" />
        </button>
        <button v-if="row.status === 'Pending'" class="btn-ghost text-red-700 px-2 py-1.5" @click="ask('reject', row.id)" aria-label="Reject">
          <Icon name="x" :size="14" />
        </button>
        <button class="btn-ghost px-2 py-1.5" aria-label="View">
          <Icon name="eye" :size="14" />
        </button>
      </div>
    </template>
  </DataTable>

  <Modal :open="confirmOpen" :title="action?.type === 'approve' ? 'Approve voucher?' : 'Reject voucher?'"
         :description="action?.type === 'approve'
           ? 'This will mark the voucher as approved and notify the requesting office.'
           : 'The voucher will be returned to the requestor with a rejection note.'"
         @close="confirmOpen = false">
    <p class="text-sm text-ink-600">Voucher <span class="font-mono text-ink-900">{{ action?.id }}</span> will be updated.</p>
    <template #footer>
      <button class="btn-secondary" @click="confirmOpen = false">Cancel</button>
      <button :class="action?.type === 'approve' ? 'btn-primary' : 'btn-danger'" @click="confirm">
        {{ action?.type === 'approve' ? 'Approve' : 'Reject' }}
      </button>
    </template>
  </Modal>
</template>
