<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useDtsStore } from '@/stores/dts'

const dts = useDtsStore()
onMounted(() => dts.load())

const recent = computed(() => dts.documents.slice(0, 6))
const log = computed(() => dts.routing.slice(0, 6))
</script>

<template>
  <PageHeader
    eyebrow="DTS Module"
    title="Document Tracking"
    subtitle="Receive, route and track government correspondence end-to-end."
  >
    <template #actions>
      <RouterLink to="/dts/inbox" class="btn-secondary"><Icon name="files" :size="14"/>Open inbox</RouterLink>
      <button class="btn-primary"><Icon name="plus" :size="14"/>Receive document</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
    <KpiCard label="Total Documents" :value="dts.documents.length" hint="In current cycle" icon="files" accent="brand" />
    <KpiCard label="Pending Action" :value="dts.pendingCount" delta="Awaiting review" trend="up" icon="alert" accent="amber" />
    <KpiCard label="High Priority" :value="dts.highPriorityCount" hint="Flagged urgent" icon="flag" accent="red" />
    <KpiCard label="Acknowledged Today" value="3" delta="+1 vs yesterday" trend="up" icon="check" accent="emerald" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card overflow-hidden lg:col-span-2">
      <div class="flex items-center justify-between p-5 border-b border-ink-100">
        <h2 class="section-title">Recent Documents</h2>
        <RouterLink to="/dts/inbox" class="text-xs text-brand-700 hover:underline">Open inbox</RouterLink>
      </div>
      <table class="table-base">
        <thead><tr><th>Document</th><th>From → To</th><th>Priority</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="d in recent" :key="d.id">
            <td>
              <p class="font-medium text-ink-900 text-sm">{{ d.title }}</p>
              <p class="text-[11px] text-ink-500 font-mono">{{ d.id }} · {{ d.type }}</p>
            </td>
            <td class="text-sm text-ink-700">{{ d.from }} <span class="text-ink-400">→</span> {{ d.to }}</td>
            <td><StatusBadge :status="d.priority" /></td>
            <td><StatusBadge :status="d.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card card-pad">
      <h2 class="section-title mb-4">Latest Routing Activity</h2>
      <ol class="relative border-l-2 border-ink-100 ml-2 space-y-4">
        <li v-for="r in log" :key="r.id" class="ml-4">
          <span class="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-white" />
          <p class="text-sm text-ink-900 font-medium">{{ r.action }}</p>
          <p class="text-xs text-ink-500">{{ r.actor }} · {{ r.office }}</p>
          <p class="text-[10px] text-ink-400 font-mono mt-0.5">{{ r.date }} · {{ r.docId }}</p>
        </li>
      </ol>
    </div>
  </div>
</template>
