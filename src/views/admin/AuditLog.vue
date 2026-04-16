<script setup>
import { ref, computed } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'

const logs = ref([
  { ts: '2026-04-16 09:12:04', actor: 'norhana.s@bangsamoro.gov.ph', action: 'LOGIN', target: 'auth', ip: '10.10.5.12', tone: 'info' },
  { ts: '2026-04-16 09:08:51', actor: 'aida.m@bangsamoro.gov.ph', action: 'EXPENDITURE.APPROVE', target: 'EX-10241', ip: '10.10.5.18', tone: 'success' },
  { ts: '2026-04-16 09:01:23', actor: 'system', action: 'PAYROLL.GENERATE', target: 'PR-2026-04', ip: '127.0.0.1', tone: 'info' },
  { ts: '2026-04-16 08:54:10', actor: 'faisal.l@bangsamoro.gov.ph', action: 'LEAVE.APPROVE', target: 'LR-221', ip: '10.10.5.32', tone: 'success' },
  { ts: '2026-04-15 17:48:02', actor: 'bashir.s@bangsamoro.gov.ph', action: 'PROJECT.UPDATE', target: 'PRJ-002', ip: '10.10.5.41', tone: 'info' },
  { ts: '2026-04-15 16:22:55', actor: 'admin@bangsamoro.gov.ph', action: 'USER.SUSPEND', target: 'U-1006', ip: '10.10.5.12', tone: 'warn' },
  { ts: '2026-04-15 11:04:33', actor: 'andrea.c@bangsamoro.gov.ph', action: 'DOCUMENT.ROUTE', target: 'DOC-2026-00412', ip: '10.10.5.27', tone: 'info' },
  { ts: '2026-04-15 09:18:09', actor: 'unknown', action: 'LOGIN.FAIL', target: 'auth', ip: '203.0.113.41', tone: 'error' }
])

const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return logs.value
  return logs.value.filter(l => Object.values(l).join(' ').toLowerCase().includes(q))
})

const tones = {
  info: 'bg-brand-50 text-brand-700',
  success: 'bg-emerald-50 text-emerald-700',
  warn: 'bg-amber-50 text-amber-800',
  error: 'bg-red-50 text-red-700'
}
</script>

<template>
  <PageHeader
    eyebrow="Administration"
    title="Audit Log"
    subtitle="Immutable trail of system activities for compliance and forensics."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="relative">
      <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
      <input v-model="search" class="input pl-9" placeholder="Search by user, action, target, IP…" />
    </div>
  </div>

  <div class="card overflow-hidden">
    <table class="table-base">
      <thead><tr><th>Timestamp</th><th>Actor</th><th>Action</th><th>Target</th><th>IP</th></tr></thead>
      <tbody>
        <tr v-for="(l, i) in filtered" :key="i">
          <td class="font-mono text-xs text-ink-600">{{ l.ts }}</td>
          <td class="text-sm">{{ l.actor }}</td>
          <td>
            <span :class="['badge ring-1 ring-current/10 font-mono text-[11px]', tones[l.tone]]">
              {{ l.action }}
            </span>
          </td>
          <td class="font-mono text-xs">{{ l.target }}</td>
          <td class="font-mono text-xs text-ink-500">{{ l.ip }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
