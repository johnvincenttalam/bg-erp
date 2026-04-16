<script setup>
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import { usePlanningStore } from '@/stores/planning'
import { isOnTrack, trendLabel } from '@/domain/planning/kpi'
import { computed, onMounted } from 'vue'

const planning = usePlanningStore()
onMounted(() => planning.load())

const trendIcon = (t) => t === 'up' ? 'trend' : t === 'down' ? 'trendDown' : 'arrowRight'
const trendCls = (t) => t === 'up' ? 'text-emerald-700' : t === 'down' ? 'text-red-700' : 'text-ink-500'

const onTrack = computed(() => planning.kpis.filter(isOnTrack).length)
</script>

<template>
  <PageHeader
    eyebrow="Planning · KPIs"
    title="Key Performance Indicators"
    subtitle="Quantitative measures aligned with the agency's strategic objectives."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export</button>
      <button class="btn-primary"><Icon name="plus" :size="14"/>Define KPI</button>
    </template>
  </PageHeader>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <div class="card card-pad">
      <p class="text-xs text-ink-500 uppercase tracking-wider">Total KPIs</p>
      <p class="font-serif text-3xl font-semibold mt-2">{{ planning.kpis.length }}</p>
    </div>
    <div class="card card-pad">
      <p class="text-xs text-ink-500 uppercase tracking-wider">On Track</p>
      <p class="font-serif text-3xl font-semibold mt-2 text-emerald-700">{{ onTrack }}</p>
    </div>
    <div class="card card-pad">
      <p class="text-xs text-ink-500 uppercase tracking-wider">Below Target</p>
      <p class="font-serif text-3xl font-semibold mt-2 text-red-700">{{ planning.kpis.length - onTrack }}</p>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div v-for="k in planning.kpis" :key="k.id" class="card card-pad">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-xs text-ink-500 uppercase tracking-wider">{{ k.owner }}</p>
          <h3 class="font-serif text-lg font-semibold text-ink-900 mt-1">{{ k.name }}</h3>
        </div>
        <div :class="['inline-flex items-center gap-1 text-sm font-medium', trendCls(k.trend)]">
          <Icon :name="trendIcon(k.trend)" :size="14"/>
          {{ trendLabel(k) }}
        </div>
      </div>

      <div class="mt-5 flex items-end gap-3">
        <p class="font-serif text-3xl font-semibold text-ink-900 leading-none">{{ k.current }}<span class="text-ink-400 text-base">{{ k.unit }}</span></p>
        <p class="text-sm text-ink-500 pb-1">target {{ k.target }}{{ k.unit }}</p>
      </div>

      <div class="mt-3">
        <ProgressBar :value="k.current" :max="k.target" />
      </div>
    </div>
  </div>
</template>
