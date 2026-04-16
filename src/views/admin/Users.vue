<script setup>
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import DataTable from '@/components/DataTable.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import Icon from '@/components/Icon.vue'
import Modal from '@/components/Modal.vue'
import { useNotify } from '@/composables/useNotify'

const notify = useNotify()

const users = ref([
  { id: 'U-1001', name: 'Norhana Sangki', email: 'admin@bangsamoro.gov.ph', role: 'admin', division: 'Office of the Chief Minister', status: 'Active', lastLogin: '2026-04-16 09:12' },
  { id: 'U-1002', name: 'Aida Macapado', email: 'finance@bangsamoro.gov.ph', role: 'finance_officer', division: 'MFBM', status: 'Active', lastLogin: '2026-04-16 08:54' },
  { id: 'U-1003', name: 'Faisal Lumna', email: 'hr@bangsamoro.gov.ph', role: 'hr_officer', division: 'HRMO', status: 'Active', lastLogin: '2026-04-15 17:42' },
  { id: 'U-1004', name: 'Bashir Sumalindao', email: 'planner@bangsamoro.gov.ph', role: 'planning_officer', division: 'BPDA', status: 'Active', lastLogin: '2026-04-12 13:01' },
  { id: 'U-1005', name: 'Andrea Cruz', email: 'staff@bangsamoro.gov.ph', role: 'employee', division: 'Records', status: 'Active', lastLogin: '2026-04-16 08:11' },
  { id: 'U-1006', name: 'Hassanor Mamao', email: 'hassanor.m@bangsamoro.gov.ph', role: 'employee', division: 'BICTO', status: 'Suspended', lastLogin: '2026-03-22 14:33' }
])

const inviteOpen = ref(false)

const columns = [
  { key: 'id', label: 'User ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'division', label: 'Division', sortable: true },
  { key: 'lastLogin', label: 'Last Login', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '' }
]

const roleStyle = {
  admin: 'bg-red-50 text-red-700 ring-red-100',
  finance_officer: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  hr_officer: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
  planning_officer: 'bg-amber-50 text-amber-800 ring-amber-100',
  employee: 'bg-ink-100 text-ink-700 ring-ink-200'
}

function invite() {
  inviteOpen.value = false
  notify.success('Invitation sent', 'The user will receive a setup email shortly.')
}
</script>

<template>
  <PageHeader
    eyebrow="Administration"
    title="User Management"
    subtitle="Provision system access, manage roles and review user activity."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export</button>
      <button class="btn-primary" @click="inviteOpen = true"><Icon name="plus" :size="14"/>Invite user</button>
    </template>
  </PageHeader>

  <DataTable :columns="columns" :rows="users" :page-size="10">
    <template #cell-id="{ row }"><span class="font-mono text-xs text-ink-600">{{ row.id }}</span></template>
    <template #cell-role="{ row }">
      <span :class="['badge ring-1', roleStyle[row.role]]">{{ row.role.replace('_', ' ') }}</span>
    </template>
    <template #cell-status="{ row }"><StatusBadge :status="row.status" /></template>
    <template #cell-actions="{ row }">
      <div class="flex justify-end gap-1">
        <button class="btn-ghost px-2 py-1.5" aria-label="Edit"><Icon name="pencil" :size="14"/></button>
        <button class="btn-ghost px-2 py-1.5 text-red-700" aria-label="Disable"><Icon name="trash" :size="14"/></button>
      </div>
    </template>
  </DataTable>

  <Modal :open="inviteOpen" title="Invite a new user" description="They will receive an email with sign-in instructions." @close="inviteOpen = false">
    <div class="space-y-4">
      <div>
        <label class="label">Full name</label>
        <input class="input" placeholder="Juana Reyes" />
      </div>
      <div>
        <label class="label">Email</label>
        <input class="input" placeholder="juana.r@gov.ph" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="label">Role</label>
          <select class="input">
            <option>Employee</option>
            <option>Finance Officer</option>
            <option>HR Officer</option>
            <option>Planning Officer</option>
            <option>Administrator</option>
          </select>
        </div>
        <div>
          <label class="label">Office / Ministry</label>
          <select class="input">
            <option>Office of the Chief Minister</option>
            <option>Ministry of Finance, Budget &amp; Management</option>
            <option>HRMO</option>
            <option>Bangsamoro Planning and Development Authority</option>
            <option>Bangsamoro ICT Office</option>
            <option>Records Management Division</option>
          </select>
        </div>
      </div>
    </div>
    <template #footer>
      <button class="btn-secondary" @click="inviteOpen = false">Cancel</button>
      <button class="btn-primary" @click="invite"><Icon name="send" :size="14"/>Send invitation</button>
    </template>
  </Modal>
</template>
