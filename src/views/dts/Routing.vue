<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'
import { useDtsStore } from '@/stores/dts'

const dts = useDtsStore()
onMounted(() => dts.load())
const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return dts.routing
  return dts.routing.filter(r =>
    r.docId.toLowerCase().includes(q) ||
    r.actor.toLowerCase().includes(q) ||
    r.office.toLowerCase().includes(q) ||
    r.action.toLowerCase().includes(q)
  )
})
</script>

<template>
  <PageHeader
    eyebrow="DTS · Audit"
    title="Routing Logs"
    subtitle="Complete chain-of-custody trail for every document received and routed."
  >
    <template #actions>
      <button class="btn-secondary"><Icon name="download" :size="14"/>Export logs</button>
    </template>
  </PageHeader>

  <div class="card card-pad mb-4">
    <div class="relative">
      <Icon name="search" :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
      <input v-model="search" class="input pl-9" placeholder="Search by document, actor or office…" />
    </div>
  </div>

  <div class="card card-pad">
    <ol class="relative border-l-2 border-ink-100 ml-3 space-y-5">
      <li v-for="r in filtered" :key="r.id" class="ml-5">
        <span class="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-white" />
        <div class="flex flex-wrap items-center gap-2">
          <p class="text-sm font-semibold text-ink-900">{{ r.action }}</p>
          <span class="font-mono text-[11px] text-ink-500">· {{ r.docId }}</span>
        </div>
        <p class="text-xs text-ink-600 mt-1">
          <span class="font-medium text-ink-800">{{ r.actor }}</span> at {{ r.office }}
        </p>
        <p class="text-[11px] text-ink-400 font-mono mt-0.5">{{ r.date }}</p>
      </li>
      <li v-if="!filtered.length" class="ml-5 text-ink-500 italic">No matching routing entries.</li>
    </ol>
  </div>
</template>
