<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import KpiCard from '@/components/KpiCard.vue'
import Icon from '@/components/Icon.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import Donut from '@/components/charts/Donut.vue'
import { usePlanningStore } from '@/stores/planning'

const planning = usePlanningStore()
onMounted(() => planning.load())

const segments = computed(() => {
  const map = {}
  planning.projects.forEach(p => map[p.status] = (map[p.status] || 0) + 1)
  const colors = { 'On Track':'#22c55e','At Risk':'#f97316','Delayed':'#ef4444','Completed':'#1f4bd6' }
  return Object.entries(map).map(([label, value]) => ({ label, value, color: colors[label] || '#94a3b8' }))
})
</script>

<template>
  <PageHeader
    eyebrow="Planning Module"
    title="Planning & Monitoring"
    subtitle="Track projects, monitor KPIs and align programs to your agency mandate."
  >
    <template #actions>
      <RouterLink to="/planning/projects" class="btn-secondary"><Icon name="target" :size="14"/>Projects</RouterLink>
      <RouterLink to="/planning/kpis" class="btn-primary"><Icon name="trend" :size="14"/>KPIs</RouterLink>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
    <KpiCard label="Active Projects" :value="planning.activeProjects" hint="In progress" icon="target" accent="brand" />
    <KpiCard label="Avg. Completion" :value="planning.avgProgress + '%'" delta="+6% MoM" trend="up" icon="trend" accent="emerald" />
    <KpiCard label="At Risk / Delayed" :value="planning.atRiskCount" delta="Requires attention" trend="up" icon="alert" accent="red" />
    <KpiCard label="KPIs Tracked" :value="planning.kpis.length" hint="Across all units" icon="grid" accent="amber" />
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
    <div class="card card-pad lg:col-span-2">
      <h2 class="section-title mb-4">Project Progress</h2>
      <div class="space-y-4">
        <div v-for="p in planning.projects" :key="p.id">
          <div class="flex items-center justify-between text-sm">
            <div class="min-w-0">
              <p class="font-medium text-ink-900 truncate">{{ p.name }}</p>
              <p class="text-[11px] text-ink-500">{{ p.owner }} · {{ p.start }} → {{ p.end }}</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <StatusBadge :status="p.status" />
              <span class="font-mono text-xs text-ink-600 w-9 text-right">{{ p.progress }}%</span>
            </div>
          </div>
          <ProgressBar :value="p.progress" :max="100" class="mt-2" />
        </div>
      </div>
    </div>

    <div class="card card-pad">
      <h2 class="section-title mb-4">Status Breakdown</h2>
      <Donut :segments="segments" center-label="Projects" :center-value="String(planning.projects.length)" />
    </div>
  </div>
</template>
