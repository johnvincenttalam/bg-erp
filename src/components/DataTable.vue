<script setup>
import { computed, ref } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  columns: { type: Array, required: true }, // [{ key, label, align?, render?, sortable? }]
  rows: { type: Array, required: true },
  pageSize: { type: Number, default: 8 },
  empty: { type: String, default: 'No records found.' },
  rowKey: { type: String, default: 'id' }
})

const sortKey = ref(null)
const sortDir = ref('asc')
const page = ref(1)

const sorted = computed(() => {
  if (!sortKey.value) return props.rows
  const k = sortKey.value
  const dir = sortDir.value === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => {
    const av = a[k], bv = b[k]
    if (av == null) return 1
    if (bv == null) return -1
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
    return String(av).localeCompare(String(bv)) * dir
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(sorted.value.length / props.pageSize)))
const paged = computed(() => {
  const start = (page.value - 1) * props.pageSize
  return sorted.value.slice(start, start + props.pageSize)
})

function toggleSort(col) {
  if (!col.sortable) return
  if (sortKey.value === col.key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = col.key
    sortDir.value = 'asc'
  }
}

function alignClass(a) {
  if (a === 'right') return 'text-right'
  if (a === 'center') return 'text-center'
  return 'text-left'
}
</script>

<template>
  <div class="card overflow-hidden">
    <div class="overflow-x-auto">
      <table class="table-base">
        <thead>
          <tr>
            <th
              v-for="col in columns" :key="col.key"
              :class="[alignClass(col.align), col.sortable && 'cursor-pointer select-none hover:text-ink-900']"
              @click="toggleSort(col)"
              :aria-sort="sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'"
            >
              <span class="inline-flex items-center gap-1">
                {{ col.label }}
                <Icon
                  v-if="col.sortable"
                  :name="sortKey === col.key ? (sortDir === 'asc' ? 'arrowUp' : 'arrowDown') : 'chevronDown'"
                  :size="12" :stroke="2"
                  :class="sortKey === col.key ? 'text-brand-700' : 'text-ink-300'"
                />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!paged.length">
            <td :colspan="columns.length" class="py-10 text-center text-ink-500 italic">{{ empty }}</td>
          </tr>
          <tr v-for="row in paged" :key="row[rowKey]">
            <td v-for="col in columns" :key="col.key" :class="alignClass(col.align)">
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                <template v-if="col.render">{{ col.render(row[col.key], row) }}</template>
                <template v-else>{{ row[col.key] }}</template>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="sorted.length > pageSize" class="flex items-center justify-between px-4 py-3 border-t border-ink-100 text-sm text-ink-600">
      <p>
        Showing
        <strong>{{ (page - 1) * pageSize + 1 }}</strong>
        –
        <strong>{{ Math.min(page * pageSize, sorted.length) }}</strong>
        of <strong>{{ sorted.length }}</strong>
      </p>
      <div class="flex items-center gap-1">
        <button class="btn-ghost px-2 py-1.5 disabled:opacity-40" :disabled="page === 1" @click="page--">
          <Icon name="chevronLeft" :size="16" />
        </button>
        <span class="px-2 text-xs">Page <strong>{{ page }}</strong> of {{ totalPages }}</span>
        <button class="btn-ghost px-2 py-1.5 disabled:opacity-40" :disabled="page === totalPages" @click="page++">
          <Icon name="chevronRight" :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
